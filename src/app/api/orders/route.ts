import { NextRequest, NextResponse } from "next/server";
import { getCurrentSession } from "@/lib/auth";
import { getDb, type DbOrder } from "@/lib/db";
import { signDownloadToken } from "@/lib/security";

interface OrderRowWithDetails extends DbOrder {
  items: {
    productId: string;
    productTitle: string;
    priceCents: number;
    quantity: number;
    googleSheetsCopyUrl: string;
    googleSheetsViewUrl: string;
  }[];
  downloads: {
    downloadId: string;
    fileId: string;
    label: string;
    format: string;
    expiry: string;
    downloadCount: number;
    downloadUrl: string;
  }[];
}

function hydrateOrders(orders: DbOrder[]): OrderRowWithDetails[] {
  const db = getDb();
  const tokenExpiry = Date.now() + 60 * 60 * 1000; // 1-hour signed download URL

  return orders.map((order) => {
    const items = db
      .prepare(
        `SELECT oi.product_id, oi.product_title, oi.price_cents, oi.quantity,
                p.google_sheets_copy_url, p.google_sheets_view_url
         FROM order_items oi
         JOIN products p ON p.id = oi.product_id
         WHERE oi.order_id = ?`
      )
      .all(order.id) as {
        product_id: string;
        product_title: string;
        price_cents: number;
        quantity: number;
        google_sheets_copy_url: string;
        google_sheets_view_url: string;
      }[];

    const downloads =
      order.status === "paid"
        ? (
            db
              .prepare(
                `SELECT d.id as download_id, d.file_id, d.expiry, d.download_count,
                        pf.label, pf.format
                 FROM downloads d
                 JOIN product_files pf ON pf.id = d.file_id
                 WHERE d.order_id = ?
                 ORDER BY pf.label ASC`
              )
              .all(order.id) as {
              download_id: string;
              file_id: string;
              expiry: string;
              download_count: number;
              label: string;
              format: string;
            }[]
          ).map((dl) => {
            const signedToken = signDownloadToken({
              downloadId: dl.download_id,
              orderId: order.id,
              fileId: dl.file_id,
              exp: Math.min(tokenExpiry, new Date(dl.expiry).getTime()),
            });
            return {
              downloadId: dl.download_id,
              fileId: dl.file_id,
              label: dl.label,
              format: dl.format,
              expiry: dl.expiry,
              downloadCount: dl.download_count,
              downloadUrl: `/api/downloads/${signedToken}`,
            };
          })
        : [];

    return {
      ...order,
      items: items.map((i) => ({
        productId: i.product_id,
        productTitle: i.product_title,
        priceCents: i.price_cents,
        quantity: i.quantity,
        googleSheetsCopyUrl: i.google_sheets_copy_url,
        googleSheetsViewUrl: i.google_sheets_view_url,
      })),
      downloads,
    };
  });
}

export async function GET(req: NextRequest) {
  const db = getDb();
  const session = await getCurrentSession();
  const orderNumber = req.nextUrl.searchParams.get("orderNumber")?.trim().toUpperCase();
  const email = req.nextUrl.searchParams.get("email")?.trim().toLowerCase();

  if (orderNumber && email) {
    const order = db
      .prepare("SELECT * FROM orders WHERE UPPER(order_number) = ? AND LOWER(customer_email) = ?")
      .get(orderNumber, email) as DbOrder | undefined;
    if (!order) {
      return NextResponse.json(
        { error: "No matching order found for that order number and email." },
        { status: 404 }
      );
    }
    return NextResponse.json({ orders: hydrateOrders([order]) });
  }

  if (!session) {
    return NextResponse.json({ orders: [] });
  }

  const orders = db
    .prepare(
      "SELECT * FROM orders WHERE user_id = ? OR LOWER(customer_email) = ? ORDER BY created_at DESC"
    )
    .all(session.userId, session.email.toLowerCase()) as unknown as DbOrder[];

  return NextResponse.json({ orders: hydrateOrders(orders) });
}
