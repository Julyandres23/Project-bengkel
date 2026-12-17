import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';

export async function GET(req, { params }) {
  try {
    const resolvedParams = await params;
    const id = resolvedParams.id;
    const { data: booking, error } = await supabase
      .from('booking')
      .select('*, customer(*, user(*)), vehicle(*), services:bookingservice(*, service(*)), progressSteps:repairprogress(*), repairNotes:repairnote(*), invoice(*, payments:payment(*))')
      .eq('id', id)
      .maybeSingle();
    if (error) throw error;

    if (!booking) {
      return NextResponse.json({ success: false, message: 'Booking tidak ditemukan' }, { status: 404 });
    }

    booking.progressSteps.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    return NextResponse.json({ success: true, booking });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching booking' }, { status: 500 });
  }
}
