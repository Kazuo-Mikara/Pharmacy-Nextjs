import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')

    const where: any = {}
    if (category) where.category = category
    if (search) {
      where.OR = [
        { product_name: { contains: search } },
        { indication: { contains: search } },
        { category: { contains: search } },
      ]
    }

    const categories = await prisma.category.findMany();
    console.log(categories);

    return NextResponse.json(categories)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 })
  }
}
