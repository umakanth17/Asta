import fs from "node:fs";
import { NextRequest, NextResponse } from "next/server";
import { getDb, type DbOrder, type DbProductFile } from "@/lib/db";
import { resolvePrivateAssetPath, verifyDownloadToken } from "@/lib/security";

const MIME_BY_FORMAT: Record<string, string> = {
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  csv: "text/csv; charset=utf-8",
  pdf: "application/pdf",
};

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
  const payload = verifyDownloadToken(token);
  if (!payload) {
    return NextResponse.json(
      { error: "Download link is invalid or expired. Request a fresh link from My Downloads." },
      { status: 403 }
    );
  }

  const db = getDb();
  const downloadRow = db
    .prepare("SELECT * FROM downloads WHERE id = ? AND order_id = ? AND file_id = ?")
    .get(payload.downloadId, payload.orderId, payload.fileId) as
    | { id: string; order_id: string; file_id: string; expiry: string }
    | undefined;

  if (!downloadRow) {
    return NextResponse.json({ error: "Download permission not found." }, { status: 404 });
  }

  if (new Date(downloadRow.expiry).getTime() < Date.now()) {
    return NextResponse.json({ error: "Download window has expired." }, { status: 403 });
  }

  const order = db.prepare("SELECT * FROM orders WHERE id = ?").get(payload.orderId) as
    | DbOrder
    | undefined;
  if (!order || order.status !== "paid") {
    return NextResponse.json(
      { error: "Order payment is not verified or was refunded." },
      { status: 403 }
    );
  }

  const fileRecord = db
    .prepare("SELECT * FROM product_files WHERE id = ?")
    .get(payload.fileId) as DbProductFile | undefined;
  if (!fileRecord) {
    return NextResponse.json({ error: "File asset missing." }, { status: 404 });
  }

  const resolvedPath = resolvePrivateAssetPath(fileRecord.file_path);
  if (!resolvedPath || !fs.existsSync(resolvedPath)) {
    return NextResponse.json({ error: "Protected asset not found on storage." }, { status: 404 });
  }

  db.prepare("UPDATE downloads SET download_count = download_count + 1 WHERE id = ?").run(
    downloadRow.id
  );

  const fileBytes = fs.readFileSync(resolvedPath);
  const contentType = MIME_BY_FORMAT[fileRecord.format] ?? "application/octet-stream";

  return new NextResponse(fileBytes, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${fileRecord.file_path}"`,
      "Cache-Control": "no-store, private",
    },
  });
}
