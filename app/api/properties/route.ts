import { prisma } from '@/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

// TODO: Add validation for query params and proper error handling
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const minPrice = searchParams.get('minPrice');
  const maxPrice = searchParams.get('maxPrice');
  const bedrooms = searchParams.get('bedrooms');
  const type = searchParams.get('type');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = 12;

  const where: any = {};

  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = Number(minPrice);
    if (maxPrice) where.price.lte = Number(maxPrice);
  }

  if (bedrooms) {
    where.bedrooms = { gte: Number(bedrooms) };
  }

  if (type && type !== 'all') {
    where.type = type;
  }

  const [properties, total] = await Promise.all([
    prisma.property.findMany({
      where,
      skip: (page - 1) * limit,
      take: limit,
      orderBy: { createdAt: 'desc' },
    }),
    prisma.property.count({ where }),
  ]);

  return NextResponse.json({
    properties,
    totalPages: Math.ceil(total / limit),
    currentPage: page,
    total,
  });
}
