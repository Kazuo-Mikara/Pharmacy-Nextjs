import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { enrichMedicineWithStock } from "@/lib/medicine/stock";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const order = searchParams.get("orderBy") ?? "id";
    const sort = searchParams.get("sortBy") ?? "asc";
    const search = searchParams.get("search");
    const limit = searchParams.get("limit");
    const inStockOnly = searchParams.get("inStock") === "true";

    const where: Record<string, unknown> = {};
    if (category) where.category = category;
    if (inStockOnly) where.quantity = { gt: 0 };

    if (search) {
      where.OR = [
        { brandName: { contains: search, mode: "insensitive" } },
        { indication: { contains: search, mode: "insensitive" } },
        { category: { contains: search, mode: "insensitive" } },
      ];
    }

    const products = await prisma.medicine.findMany({
      where,
      take: limit ? parseInt(limit) : undefined,
      orderBy: {
        [order]: sort,
      },
    });

    return NextResponse.json(products.map(enrichMedicineWithStock));
  } catch (error) {
    console.error("Database Query Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}
