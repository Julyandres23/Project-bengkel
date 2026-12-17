import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { getStore } from '@/lib/dummyData';

export async function PUT(req, { params }) {
  const store = getStore();
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Akses ditolak' }, { status: 403 });
    }

    const resolvedParams = await params;
    const id = resolvedParams.id;
    const body = await req.json();
    const { status, mechanicName, bayNumber, note } = body;

    const stageTitles = {
      CONFIRMED: 'Terkonfirmasi & Jadwal Bay Siap',
      INSPECTION: 'Proses Inspeksi Awal Kendaraan',
      REPAIR: 'Proses Pengerjaan Perbaikan',
      QUALITY_CHECK: 'Pengujian Kualitas (QC)',
      READY_PICKUP: 'Kendaraan Selesai & Siap Diambil',
      COMPLETED: 'Servis Selesai & Lunas',
      CANCELLED: 'Booking Dibatalkan',
    };

    // Try Supabase first.
    try {
      const { data: existingBooking, error: existingError } = await supabase
        .from('booking')
        .select('id')
        .eq('id', id)
        .maybeSingle();
      if (existingError) throw existingError;
      if (existingBooking) {
        const updateData = {};
        if (status) updateData.status = status;
        if (mechanicName !== undefined) updateData.mechanicName = mechanicName;
        if (bayNumber !== undefined) updateData.bayNumber = bayNumber;

        const { data: updatedBooking, error: updateError } = await supabase
          .from('booking')
          .update(updateData)
          .eq('id', id)
          .select('*')
          .single();
        if (updateError) throw updateError;

        if (status) {
          const { error: progressError } = await supabase.from('repairprogress').insert({
              bookingId: id,
              stage: status,
              title: stageTitles[status] || `Status: ${status}`,
              description: note || `Diperbarui oleh ${auth.email}`,
              completedBy: auth.email,
          });
          if (progressError) throw progressError;
        }

        return NextResponse.json({ success: true, booking: updatedBooking });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/bookings/[id]/status, using memory store');
    }

    // 2. Memory Store Fallback
    const targetBooking = store.bookings.find((b) => b.id === id || b.bookingNumber === id);
    if (targetBooking) {
      if (status) targetBooking.status = status;
      if (mechanicName !== undefined) targetBooking.mechanicName = mechanicName;
      if (bayNumber !== undefined) targetBooking.bayNumber = bayNumber;

      if (!targetBooking.progressSteps) targetBooking.progressSteps = [];
      if (status) {
        targetBooking.progressSteps.push({
          id: 'st_' + Date.now(),
          stage: status,
          title: stageTitles[status] || `Status: ${status}`,
          description: note || `Diperbarui oleh ${auth.email || 'Admin'}`,
          completedAt: new Date().toISOString(),
        });
      }

      // If status completed, also mark invoice as PAID if exists
      if (status === 'COMPLETED') {
        const matchedInvoice = store.invoices.find((i) => i.bookingId === targetBooking.id);
        if (matchedInvoice) {
          matchedInvoice.paymentStatus = 'PAID';
          matchedInvoice.paidAt = new Date().toISOString();
        }
      }

      return NextResponse.json({ success: true, booking: targetBooking });
    }

    return NextResponse.json({ success: false, message: 'Booking tidak ditemukan' }, { status: 404 });
  } catch (err) {
    console.error('Booking status PUT error:', err);
    return NextResponse.json({ success: false, message: 'Gagal memperbarui status booking' }, { status: 500 });
  }
}
