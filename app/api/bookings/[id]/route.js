import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req, { params }) {
  try {
    const { id } = params;
    const booking = await prisma.booking.findUnique({
      where: { id },
      include: {
        customer: { include: { user: true } },
        vehicle: true,
        services: { include: { service: true } },
        progressSteps: { orderBy: { timestamp: 'asc' } },
        repairNotes: true,
        invoice: { include: { payments: true } },
      },
    });

    if (!booking) {
      return NextResponse.json({ success: false, message: 'Booking tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ success: true, booking });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching booking' }, { status: 500 });
  }
}
