import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { getStore, DUMMY_CUSTOMER } from '@/lib/dummyData';

export async function GET(req) {
  const store = getStore();
  try {
    const auth = getAuthUser(req) || DUMMY_CUSTOMER;

    try {
      let vehicles;
      if (auth.role === 'ADMIN') {
        const { data, error } = await supabase
          .from('vehicle')
          .select('*, customer(*, user(*))')
          .order('createdAt', { ascending: false });
        if (error) throw error;
        vehicles = data;
      } else {
        const { data: customer, error: customerError } = await supabase
          .from('customer')
          .select('id')
          .eq('userId', auth.id)
          .maybeSingle();
        if (customerError) throw customerError;
        if (customer) {
          const { data, error } = await supabase
            .from('vehicle')
            .select('*')
            .eq('customerId', customer.id)
            .order('createdAt', { ascending: false });
          if (error) throw error;
          vehicles = data;
        }
      }

      if (vehicles && vehicles.length > 0) {
        return NextResponse.json({ success: true, vehicles });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/vehicles GET, using store.vehicles');
    }

    return NextResponse.json({ success: true, vehicles: store.vehicles });
  } catch (err) {
    return NextResponse.json({ success: true, vehicles: store.vehicles });
  }
}

export async function POST(req) {
  const store = getStore();
  try {
    const auth = getAuthUser(req) || DUMMY_CUSTOMER;

    const body = await req.json();
    const { type, brand, model, variant, year, color, plateNumber, vin, engineNumber, transmission, fuelType, mileage, photo } = body;

    if (!brand || !model || !plateNumber) {
      return NextResponse.json({ success: false, message: 'Merek, model, dan plat nomor kendaraan wajib diisi!' }, { status: 400 });
    }

    const newVehicle = {
      id: 'veh_' + Date.now(),
      customerId: body.customerId || auth.customerId || 'cust_01',
      type: type || 'CAR',
      brand: brand.trim(),
      model: model.trim(),
      variant: variant || 'Standard',
      year: parseInt(year) || 2024,
      color: color || 'Hitam',
      plateNumber: plateNumber.toUpperCase().trim(),
      vin: vin || 'VIN-' + Date.now(),
      engineNumber: engineNumber || 'ENG-' + Date.now(),
      transmission: transmission || 'AUTOMATIC',
      fuelType: fuelType || 'PETROL',
      mileage: parseInt(mileage) || 5000,
      photo: photo || (type === 'MOTORCYCLE' ? 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800' : 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800'),
      createdAt: new Date().toISOString(),
    };

    try {
      let customerId = body.customerId;
      if (!customerId) {
        let { data: customer, error: customerError } = await supabase
          .from('customer')
          .select('id')
          .eq('userId', auth.id)
          .maybeSingle();
        if (customerError) throw customerError;
        if (!customer) {
          if (auth.role === 'ADMIN') {
            const result = await supabase.from('customer').select('id').limit(1).maybeSingle();
            if (result.error) throw result.error;
            customer = result.data;
          }
          if (!customer) {
            const result = await supabase
              .from('customer')
              .insert({
                userId: auth.id,
                phone: auth.phone || '0896-3659-7402',
                referralCode: `GARASI-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
              })
              .select('id')
              .single();
            if (result.error) throw result.error;
            customer = result.data;
          }
        }
        customerId = customer?.id || 'cust_01';
      }

      const { id: ignoredId, ...vehicleData } = newVehicle;
      const { data: vehicle, error } = await supabase
        .from('vehicle')
        .insert({ ...vehicleData, customerId })
        .select('*')
        .single();
      if (error) throw error;

      store.vehicles.unshift(vehicle);
      return NextResponse.json({ success: true, vehicle });
    } catch (dbErr) {
      console.warn('DB offline in /api/vehicles POST, saving to store.vehicles');
    }

    store.vehicles.unshift(newVehicle);
    return NextResponse.json({ success: true, vehicle: newVehicle });
  } catch (err) {
    console.error('Vehicle POST error:', err);
    return NextResponse.json({ success: false, message: 'Gagal menambahkan kendaraan' }, { status: 500 });
  }
}
