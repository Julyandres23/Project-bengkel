import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const categories = await prisma.serviceCategory.findMany({
      include: { services: true },
    });
    return NextResponse.json({ success: true, categories });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching categories' }, { status: 500 });
  }
}
