import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function PUT(req, { params }) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Akses ditolak' }, { status: 403 });
    }

    const { id } = params;
    const body = await req.json();
    const { status, mechanicName, bayNumber, note } = body;

    const existingBooking = await prisma.booking.findUnique({ where: { id } });
    if (!existingBooking) {
      return NextResponse.json({ success: false, message: 'Booking tidak ditemukan' }, { status: 404 });
    }

    const updateData = {};
    if (status) updateData.status = status;
    if (mechanicName !== undefined) updateData.mechanicName = mechanicName;
    if (bayNumber !== undefined) updateData.bayNumber = bayNumber;

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: updateData,
    });

    // Add progress step
    if (status) {
      const stageTitles = {
        CONFIRMED: 'Terkonfirmasi & Jadwal Bay Siap',
        INSPECTION: 'Proses Inspeksi Awal Kendaraan',
        REPAIR: 'Proses Pengerjaan Perbaikan',
        QUALITY_CHECK: 'Pengujian Kualitas (QC)',
        READY_PICKUP: 'Kendaraan Selesai & Siap Diambil',
        COMPLETED: 'Servis Selesai & Lunas',
        CANCELLED: 'Booking Dibatalkan',
      };

      await prisma.repairProgress.create({
        data: {
          bookingId: id,
          stage: status,
          title: stageTitles[status] || `Status: ${status}`,
          description: note || `Diperbarui oleh ${auth.email}`,
          completedBy: auth.email,
        },
      });
    }

    return NextResponse.json({ success: true, booking: updatedBooking });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'Gagal memperbarui status booking' }, { status: 500 });
  }
}
