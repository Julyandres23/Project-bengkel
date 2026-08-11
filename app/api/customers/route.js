import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });
    }

    const customers = await prisma.customer.findMany({
      include: {
        user: true,
        vehicles: true,
        bookings: { include: { invoice: true } },
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, customers });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching customers' }, { status: 500 });
  }
}
