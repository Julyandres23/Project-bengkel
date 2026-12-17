import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { getStore } from '@/lib/dummyData';

export async function PUT(req, { params }) {
  const store = getStore();
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const resolvedParams = await params;
    const id = resolvedParams.id;
    const body = await req.json();

    try {
      const { data: vehicle, error } = await supabase
        .from('vehicle')
        .update({
          type: body.type,
          brand: body.brand,
          model: body.model,
          variant: body.variant,
          year: parseInt(body.year) || 2024,
          color: body.color,
          plateNumber: body.plateNumber,
          vin: body.vin,
          engineNumber: body.engineNumber,
          transmission: body.transmission,
          fuelType: body.fuelType,
          mileage: parseInt(body.mileage) || 0,
          photo: body.photo,
        })
        .eq('id', id)
        .select('*')
        .single();
      if (error) throw error;

      return NextResponse.json({ success: true, vehicle });
    } catch (dbErr) {
      console.warn('DB offline in /api/vehicles/[id] PUT, using memory store');
    }

    const target = store.vehicles.find((v) => v.id === id);
    if (target) {
      Object.assign(target, body, {
        year: parseInt(body.year) || target.year,
        mileage: parseInt(body.mileage) || target.mileage,
      });
      return NextResponse.json({ success: true, vehicle: target });
    }

    return NextResponse.json({ success: false, message: 'Kendaraan tidak ditemukan' }, { status: 404 });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal memperbarui kendaraan' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  const store = getStore();
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const resolvedParams = await params;
    const id = resolvedParams.id;

    try {
      const { error } = await supabase.from('vehicle').delete().eq('id', id);
      if (error) throw error;
      store.vehicles = store.vehicles.filter((v) => v.id !== id);
      return NextResponse.json({ success: true, message: 'Kendaraan berhasil dihapus' });
    } catch (dbErr) {
      console.warn('DB offline in /api/vehicles/[id] DELETE, using memory store');
    }

    store.vehicles = store.vehicles.filter((v) => v.id !== id);
    return NextResponse.json({ success: true, message: 'Kendaraan berhasil dihapus' });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal menghapus kendaraan' }, { status: 500 });
  }
}
