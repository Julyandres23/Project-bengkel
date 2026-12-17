import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { DUMMY_CUSTOMERS } from '@/lib/dummyData';

export async function GET(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });
    }

    try {
      const { data: customers, error } = await supabase
        .from('customer')
        .select('*, user(*), vehicles:vehicle(*), bookings:booking(*, invoice(*))')
        .order('createdAt', { ascending: false });
      if (error) throw error;

      if (customers && customers.length > 0) {
        return NextResponse.json({ success: true, customers });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/customers GET, using DUMMY_CUSTOMERS');
    }

    return NextResponse.json({ success: true, customers: DUMMY_CUSTOMERS });
  } catch (err) {
    return NextResponse.json({ success: true, customers: DUMMY_CUSTOMERS });
  }
}
