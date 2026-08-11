import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    let whereClause = {};
    if (auth.role !== 'ADMIN') {
      const customer = await prisma.customer.findUnique({ where: { userId: auth.id } });
      if (!customer) return NextResponse.json({ success: true, invoices: [] });
      whereClause.customerId = customer.id;
    }

    const invoices = await prisma.invoice.findMany({
      where: whereClause,
      include: {
        customer: { include: { user: true } },
        booking: { include: { vehicle: true, services: { include: { service: true } } } },
        payments: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, invoices });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching invoices' }, { status: 500 });
  }
}
