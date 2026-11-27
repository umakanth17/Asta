import { NextRequest, NextResponse } from "next/server";
import { getDb, type DbProduct } from "@/lib/db";

export async function GET(req: NextRequest) {
  const db = getDb();
  const category = req.nextUrl.searchParams.get("category");
  const q = req.nextUrl.searchParams.get("q")?.trim().toLowerCase() ?? "";
  const sort = req.nextUrl.searchParams.get("sort") ?? "featured";

  let rows = db
    .prepare("SELECT * FROM products WHERE published = 1")
    .all() as unknown as DbProduct[];

  if (category && category !== "All") {
    rows = rows.filter((r) => r.category === category);
  }
  if (q) {
    rows = rows.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.short_description.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
    );
  }

  if (sort === "price-asc") {
    rows.sort((a, b) => a.price_cents - b.price_cents);
  } else if (sort === "price-desc") {
    rows.sort((a, b) => b.price_cents - a.price_cents);
  }

  return NextResponse.json({ products: rows });
}
