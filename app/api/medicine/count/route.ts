import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const categoryCounts = await prisma.medicine.groupBy({
      by: ['category'],
      _count: {
        category: true, 
      },
      orderBy: {
        category: 'asc', 
      },
    });

    
    const formattedCounts = categoryCounts.map((item) => ({
      name: item.category || "Uncategorized",
      count: item._count.category,
    }));
   
    return NextResponse.json(formattedCounts);
  } catch (error) {
    console.error("Error fetching category counts:", error);
    return NextResponse.json({ error: 'Failed to fetch category counts' }, { status: 500 });
  }
}