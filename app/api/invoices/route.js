import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { getStore, DUMMY_CUSTOMER } from '@/lib/dummyData';

export async function GET(req) {
  const store = getStore();
  try {
    const auth = getAuthUser(req) || DUMMY_CUSTOMER;

    try {
      let customerId;
      if (auth.role !== 'ADMIN') {
        const { data: customer, error: customerError } = await supabase
          .from('customer')
          .select('id')
          .eq('userId', auth.id)
          .maybeSingle();
        if (customerError) throw customerError;
        if (!customer) return NextResponse.json({ success: true, invoices: [] });
        customerId = customer.id;
      }

      let query = supabase
        .from('invoice')
        .select('*, customer(*, user(*)), booking(*, vehicle(*), services:bookingservice(*, service(*))), payments:payment(*)')
        .order('createdAt', { ascending: false });
      if (customerId) query = query.eq('customerId', customerId);
      const { data: invoices, error } = await query;
      if (error) throw error;

      if (invoices && invoices.length > 0) {
        return NextResponse.json({ success: true, invoices });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/invoices GET, using persistent memory store');
    }

    return NextResponse.json({ success: true, invoices: store.invoices });
  } catch (err) {
    return NextResponse.json({ success: true, invoices: store.invoices });
  }
}
