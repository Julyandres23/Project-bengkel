import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { getStore, DUMMY_CUSTOMER } from '@/lib/dummyData';

export async function PUT(req, { params }) {
  const store = getStore();
  try {
    const auth = getAuthUser(req) || DUMMY_CUSTOMER;

    const resolvedParams = await params;
    const id = resolvedParams.id;
    const body = await req.json();
    const { paymentStatus = 'PAID', paymentMethod = 'QRIS', referenceNo } = body;

    const refNumber = referenceNo || `REF-${Date.now()}`;

    // Try Supabase first.
    try {
      const { data: invoice, error: invoiceError } = await supabase
        .from('invoice')
        .update({
          paymentStatus,
          paymentMethod,
          paidAt: paymentStatus === 'PAID' ? new Date().toISOString() : null,
        })
        .eq('id', id)
        .select('*')
        .single();
      if (invoiceError) throw invoiceError;

      if (paymentStatus === 'PAID') {
        try {
          const { error: paymentError } = await supabase.from('payment').insert({
              invoiceId: id,
              amount: invoice.grandTotal,
              method: paymentMethod || 'QRIS',
              referenceNo: refNumber,
          });
          if (paymentError) throw paymentError;

          const { error: bookingError } = await supabase
            .from('booking')
            .update({ status: 'COMPLETED' })
            .eq('id', invoice.bookingId);
          if (bookingError) throw bookingError;

          const { error: progressError } = await supabase.from('repairprogress').insert({
              bookingId: invoice.bookingId,
              stage: 'COMPLETED',
              title: 'Pembayaran Berhasil & Layanan Selesai',
              description: `Pembayaran Lunas via ${paymentMethod || 'QRIS'} (Ref: ${refNumber})`,
              completedBy: auth.email || 'System',
          });
          if (progressError) throw progressError;
        } catch (innerErr) {
          console.warn('Supabase payment log failed, proceeding:', innerErr.message);
        }
      }

      return NextResponse.json({ success: true, invoice });
    } catch (dbErr) {
      console.warn('DB offline in /api/invoices/[id] PUT, using memory store');
    }

    // 2. Memory Store Fallback
    const targetInvoice = store.invoices.find(
      (inv) => inv.id === id || inv.invoiceNumber === id
    );

    if (targetInvoice) {
      targetInvoice.paymentStatus = paymentStatus;
      targetInvoice.paymentMethod = paymentMethod;
      targetInvoice.paidAt = paymentStatus === 'PAID' ? new Date().toISOString() : null;
      targetInvoice.referenceNo = refNumber;

      // Update associated booking
      const matchedBooking = store.bookings.find((b) => b.id === targetInvoice.bookingId);
      if (matchedBooking) {
        if (matchedBooking.invoice) {
          matchedBooking.invoice.paymentStatus = paymentStatus;
          matchedBooking.invoice.paymentMethod = paymentMethod;
        }
        if (paymentStatus === 'PAID') {
          matchedBooking.status = 'COMPLETED';
          if (!matchedBooking.progressSteps) matchedBooking.progressSteps = [];
          matchedBooking.progressSteps.push({
            id: 'st_' + Date.now(),
            stage: 'COMPLETED',
            title: 'Pembayaran Berhasil & Layanan Selesai',
            description: `Pembayaran Lunas via ${paymentMethod} (Ref: ${refNumber})`,
            completedAt: new Date().toISOString(),
          });
        }
      }

      // Update Finance stats if paid
      if (paymentStatus === 'PAID' && store.finance?.stats) {
        store.finance.stats.totalRevenue += targetInvoice.grandTotal;
      }

      return NextResponse.json({ success: true, invoice: targetInvoice });
    }

    return NextResponse.json({ success: false, message: 'Invoice tidak ditemukan' }, { status: 404 });
  } catch (err) {
    console.error('Invoice PUT error:', err);
    return NextResponse.json({ success: false, message: 'Gagal memperbarui invoice' }, { status: 500 });
  }
}
