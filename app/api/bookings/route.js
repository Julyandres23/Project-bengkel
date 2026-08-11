import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    let whereClause = {};
    if (auth.role !== 'ADMIN') {
      const customer = await prisma.customer.findUnique({ where: { userId: auth.id } });
      if (!customer) return NextResponse.json({ success: true, bookings: [] });
      whereClause.customerId = customer.id;
    }

    if (status) {
      whereClause.status = status;
    }

    const bookings = await prisma.booking.findMany({
      where: whereClause,
      include: {
        customer: { include: { user: true } },
        vehicle: true,
        services: { include: { service: true } },
        progressSteps: { orderBy: { timestamp: 'asc' } },
        repairNotes: true,
        invoice: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json({ success: true, bookings });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'Error fetching bookings' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const { vehicleId, serviceIds, date, timeSlot, notes } = body;

    let customer = await prisma.customer.findUnique({ where: { userId: auth.id } });
    if (!customer && auth.role === 'ADMIN') {
      customer = await prisma.customer.findFirst();
    }

    if (!customer) {
      return NextResponse.json({ success: false, message: 'Profil customer tidak ditemukan' }, { status: 400 });
    }

    const services = await prisma.service.findMany({
      where: { id: { in: serviceIds } },
    });

    const totalAmount = services.reduce((acc, curr) => acc + curr.price, 0);
    const bookingNumber = `GRS-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;

    const booking = await prisma.booking.create({
      data: {
        bookingNumber,
        customerId: customer.id,
        vehicleId,
        date,
        timeSlot,
        notes,
        totalAmount,
        status: 'WAITING',
        services: {
          create: services.map((s) => ({
            serviceId: s.id,
            price: s.price,
          })),
        },
        progressSteps: {
          create: {
            stage: 'WAITING',
            title: 'Booking Berhasil Dibuat',
            description: `Jadwal dipesan untuk tanggal ${date} jam ${timeSlot}`,
            completedBy: 'System',
          },
        },
      },
      include: {
        vehicle: true,
        services: { include: { service: true } },
      },
    });

    // Create Invoice placeholder automatically
    const taxAmount = totalAmount * 0.11;
    const grandTotal = totalAmount + taxAmount;
    const invoiceNumber = `INV-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    await prisma.invoice.create({
      data: {
        invoiceNumber,
        bookingId: booking.id,
        customerId: customer.id,
        subtotal: totalAmount,
        taxAmount,
        discountAmount: 0,
        grandTotal,
        paymentStatus: 'UNPAID',
        paymentMethod: 'QRIS',
        qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=GARASI-${invoiceNumber}-${grandTotal}`,
      },
    });

    return NextResponse.json({ success: true, booking });
  } catch (err) {
    console.error('Create booking error:', err);
    return NextResponse.json({ success: false, message: 'Gagal membuat booking' }, { status: 500 });
  }
}
