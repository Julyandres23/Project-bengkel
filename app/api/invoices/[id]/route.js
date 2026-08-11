import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function PUT(req, { params }) {
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const { id } = params;
    const body = await req.json();
    const { paymentStatus, paymentMethod, referenceNo } = body;

    const invoice = await prisma.invoice.update({
      where: { id },
      data: {
        paymentStatus,
        paymentMethod,
        paidAt: paymentStatus === 'PAID' ? new Date() : null,
      },
    });

    if (paymentStatus === 'PAID') {
      await prisma.payment.create({
        data: {
          invoiceId: id,
          amount: invoice.grandTotal,
          method: paymentMethod || 'QRIS',
          referenceNo: referenceNo || `REF-${Date.now()}`,
        },
      });

      // Update associated booking status to COMPLETED
      await prisma.booking.update({
        where: { id: invoice.bookingId },
        data: { status: 'COMPLETED' },
      });

      await prisma.repairProgress.create({
        data: {
          bookingId: invoice.bookingId,
          stage: 'COMPLETED',
          title: 'Pembayaran Berhasil & Layanan Selesai',
          description: `Pembayaran Lunas via ${paymentMethod || 'QRIS'}`,
          completedBy: auth.email,
        },
      });
    }

    return NextResponse.json({ success: true, invoice });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'Gagal memperbarui invoice' }, { status: 500 });
  }
}
