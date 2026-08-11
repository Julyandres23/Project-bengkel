import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(req) {
  try {
    const services = await prisma.service.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, services });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching services' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { categoryId, name, description, price, estimatedMinutes, isPopular, image } = body;

    const service = await prisma.service.create({
      data: {
        categoryId,
        name,
        description,
        price: parseFloat(price),
        estimatedMinutes: parseInt(estimatedMinutes) || 60,
        isPopular: !!isPopular,
        image: image || 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=600',
      },
    });

    return NextResponse.json({ success: true, service });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal membuat layanan' }, { status: 500 });
  }
}
