import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { DUMMY_SUPPLIERS } from '@/lib/dummyData';

export async function GET() {
  try {
    try {
      const { data: suppliers, error } = await supabase
        .from('supplier')
        .select('*, spareParts:sparepart(*)')
        .order('companyName', { ascending: true });
      if (error) throw error;
      if (suppliers && suppliers.length > 0) {
        return NextResponse.json({ success: true, suppliers });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/suppliers GET, using DUMMY_SUPPLIERS');
    }
    return NextResponse.json({ success: true, suppliers: DUMMY_SUPPLIERS });
  } catch (err) {
    return NextResponse.json({ success: true, suppliers: DUMMY_SUPPLIERS });
  }
}

export async function POST(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });

    const body = await req.json();
    const newSup = {
      id: 'sup_' + Date.now(),
      companyName: body.companyName || 'Supplier Mitra',
      contactPerson: body.contactPerson || 'PIC',
      email: body.email || 'pic@supplier.com',
      phone: body.phone || '0812-3456-7890',
      address: body.address || 'Jakarta',
    };

    try {
      const { data: supplier, error } = await supabase
        .from('supplier')
        .insert({
          companyName: newSup.companyName,
          contactPerson: newSup.contactPerson,
          email: newSup.email,
          phone: newSup.phone,
          address: newSup.address,
        })
        .select('*')
        .single();
      if (error) throw error;
      return NextResponse.json({ success: true, supplier });
    } catch (dbErr) {
      console.warn('DB offline in /api/suppliers POST, using dummy response');
    }

    return NextResponse.json({ success: true, supplier: newSup });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal membuat supplier' }, { status: 500 });
  }
}
