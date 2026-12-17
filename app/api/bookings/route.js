import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { getStore, DUMMY_SERVICES, DUMMY_CUSTOMERS, DUMMY_CUSTOMER } from '@/lib/dummyData';

export async function GET(req) {
  const store = getStore();
  try {
    const auth = getAuthUser(req) || DUMMY_CUSTOMER;

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status');

    try {
      let customerId;
      if (auth.role !== 'ADMIN') {
        const { data: customer, error } = await supabase
          .from('customer')
          .select('id')
          .eq('userId', auth.id)
          .maybeSingle();
        if (error) throw error;
        if (!customer) return NextResponse.json({ success: true, bookings: [] });
        customerId = customer.id;
      }

      let query = supabase
        .from('booking')
        .select('*, customer(*, user(*)), vehicle(*), services:bookingservice(*, service(*)), progressSteps:repairprogress(*), repairNotes:repairnote(*), invoice(*)')
        .order('createdAt', { ascending: false });
      if (customerId) query = query.eq('customerId', customerId);
      if (status) query = query.eq('status', status);
      const { data: bookings, error } = await query;
      if (error) throw error;
      return NextResponse.json({ success: true, bookings });
    } catch (dbErr) {
      console.warn('DB offline in /api/bookings GET, using persistent memory store');
    }

    let result = store.bookings;
    if (status) {
      result = result.filter((b) => b.status === status);
    }
    return NextResponse.json({ success: true, bookings: result });
  } catch (err) {
    return NextResponse.json({ success: true, bookings: store.bookings });
  }
}

export async function POST(req) {
  const store = getStore();
  try {
    const auth = getAuthUser(req) || DUMMY_CUSTOMER;

    const body = await req.json();
    const { vehicleId, serviceIds, date, timeSlot, notes, customVehicle, vehicleInfo } = body;

    // Resolve vehicle
    let matchedVehicle = null;

    if (customVehicle || vehicleInfo) {
      const vData = customVehicle || vehicleInfo;
      matchedVehicle = {
        id: 'veh_' + Date.now(),
        customerId: auth.customerId || 'cust_01',
        brand: vData.brand || 'Motor',
        model: vData.model || 'Standar',
        plateNumber: (vData.plateNumber || 'B 1234 GRS').toUpperCase().trim(),
        year: parseInt(vData.year) || 2024,
        type: vData.type || 'CAR',
        color: vData.color || 'Hitam',
        photo: vData.photo || (vData.type === 'MOTORCYCLE' ? 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800' : 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800'),
        createdAt: new Date().toISOString(),
      };
      store.vehicles.unshift(matchedVehicle);
    } else if (vehicleId) {
      matchedVehicle = store.vehicles.find((v) => v.id === vehicleId);
    }

    if (!matchedVehicle) {
      matchedVehicle = store.vehicles[0];
    }

    // Resolve services
    const selectedSrvList = (serviceIds || []).map((id) => {
      const srv = DUMMY_SERVICES.find((s) => s.id === id) || {
        id,
        name: 'Servis Spesialis Berkala',
        price: 1500000,
        estimatedMinutes: 60,
      };
      return { service: srv };
    });

    const totalAmount = selectedSrvList.reduce((acc, curr) => acc + (curr.service?.price || 1500000), 0);
    const bookingNumber = `GRS-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;
    const bookingId = 'book_' + Date.now();

    // Prepare Invoice
    const subtotal = totalAmount;
    const taxAmount = Math.round(subtotal * 0.11);
    const grandTotal = subtotal + taxAmount;
    const invoiceNumber = `INV-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;
    const invoiceId = 'inv_' + Date.now();

    const newBooking = {
      id: bookingId,
      bookingNumber,
      customerId: auth.customerId || 'cust_01',
      vehicleId: matchedVehicle.id,
      status: 'WAITING',
      date: date || new Date().toISOString().slice(0, 10),
      timeSlot: timeSlot || '10:00 AM',
      mechanicName: 'Tim Gold Master GARASI+',
      bayNumber: 'Bay 01 - Service Lift',
      notes: notes || '',
      totalAmount,
      vehicle: matchedVehicle,
      customer: DUMMY_CUSTOMERS[0],
      services: selectedSrvList.length > 0 ? selectedSrvList : [{ service: DUMMY_SERVICES[0] }],
      progressSteps: [
        { id: 'st_' + Date.now(), stage: 'WAITING', title: 'Reservasi Dibuat Online', completedAt: new Date().toISOString() },
        { id: 'st_' + (Date.now() + 1), stage: 'CONFIRMED', title: 'Tiket Terbit & Bay Siap Dialokasikan' },
      ],
      createdAt: new Date().toISOString(),
    };

    const bookingSummaryForInvoice = {
      id: bookingId,
      bookingNumber,
      date: newBooking.date,
      timeSlot: newBooking.timeSlot,
      vehicle: matchedVehicle,
      services: newBooking.services,
    };

    const newInvoice = {
      id: invoiceId,
      invoiceNumber,
      bookingId: newBooking.id,
      customerId: newBooking.customerId,
      subtotal,
      taxAmount,
      discountAmount: 0,
      grandTotal,
      paymentStatus: 'UNPAID',
      paymentMethod: 'QRIS',
      booking: bookingSummaryForInvoice,
      createdAt: new Date().toISOString(),
    };

    newBooking.invoice = {
      id: invoiceId,
      invoiceNumber,
      subtotal,
      taxAmount,
      discountAmount: 0,
      grandTotal,
      paymentStatus: 'UNPAID',
      paymentMethod: 'QRIS',
    };

    // Persist the booking and its related records in Supabase.
    try {
      let { data: customer, error: customerError } = await supabase
        .from('customer')
        .select('id')
        .eq('userId', auth.id)
        .maybeSingle();
      if (customerError) throw customerError;
      if (!customer && auth.role === 'ADMIN') {
        const result = await supabase.from('customer').select('id').limit(1).maybeSingle();
        if (result.error) throw result.error;
        customer = result.data;
      }

      if (!customer) {
        return NextResponse.json({ success: false, message: 'Profil customer tidak ditemukan' }, { status: 400 });
      }

      const selectedServices = serviceIds?.length
        ? await supabase.from('service').select('id, price').in('id', serviceIds)
        : { data: [], error: null };
      if (selectedServices.error) throw selectedServices.error;
      if (!selectedServices.data?.length) {
        return NextResponse.json({ success: false, message: 'Pilih minimal satu layanan yang tersedia' }, { status: 400 });
      }
      const savedTotalAmount = selectedServices.data.reduce((sum, service) => sum + service.price, 0);
      const savedTaxAmount = Math.round(savedTotalAmount * 0.11);
      const savedGrandTotal = savedTotalAmount + savedTaxAmount;

      const { data: dbBooking, error: bookingError } = await supabase
        .from('booking')
        .insert({
          bookingNumber,
          customerId: customer.id,
          vehicleId: matchedVehicle.id,
          date: newBooking.date,
          timeSlot: newBooking.timeSlot,
          notes: newBooking.notes,
          totalAmount: savedTotalAmount,
          status: 'WAITING',
        })
        .select('*')
        .single();
      if (bookingError) throw bookingError;

      try {
        const { error: serviceError } = await supabase.from('bookingservice').insert(
          selectedServices.data.map((service) => ({ bookingId: dbBooking.id, serviceId: service.id, price: service.price }))
        );
        if (serviceError) throw serviceError;

        const { error: progressError } = await supabase.from('repairprogress').insert({
          bookingId: dbBooking.id,
          stage: 'WAITING',
          title: 'Booking Berhasil Dibuat',
          description: `Jadwal dipesan untuk tanggal ${newBooking.date} jam ${newBooking.timeSlot}`,
          completedBy: 'System',
        });
        if (progressError) throw progressError;

        const { data: dbInvoice, error: invoiceError } = await supabase
          .from('invoice')
          .insert({
            invoiceNumber,
            bookingId: dbBooking.id,
            customerId: customer.id,
            subtotal: savedTotalAmount,
            taxAmount: savedTaxAmount,
            discountAmount: 0,
            grandTotal: savedGrandTotal,
            paymentStatus: 'UNPAID',
            paymentMethod: 'QRIS',
          })
          .select('*')
          .single();
        if (invoiceError) throw invoiceError;

        const { data: savedBooking, error: fetchError } = await supabase
          .from('booking')
          .select('*, customer(*, user(*)), vehicle(*), services:bookingservice(*, service(*)), progressSteps:repairprogress(*), invoice(*)')
          .eq('id', dbBooking.id)
          .single();
        if (fetchError) throw fetchError;
        store.bookings.unshift(savedBooking);
        store.invoices.unshift(dbInvoice);
        return NextResponse.json({ success: true, booking: savedBooking, invoice: dbInvoice });
      } catch (relatedError) {
        await supabase.from('booking').delete().eq('id', dbBooking.id);
        throw relatedError;
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/bookings POST, using memory store');
    }

    store.bookings.unshift(newBooking);
    store.invoices.unshift(newInvoice);

    return NextResponse.json({ success: true, booking: newBooking, invoice: newInvoice });
  } catch (err) {
    console.error('Booking POST error:', err);
    return NextResponse.json({ success: false, message: 'Gagal membuat booking' }, { status: 500 });
  }
}
