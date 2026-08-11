import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    let vehicles;
    if (auth.role === 'ADMIN') {
      vehicles = await prisma.vehicle.findMany({
        include: { customer: { include: { user: true } } },
        orderBy: { createdAt: 'desc' },
      });
    } else {
      const customer = await prisma.customer.findUnique({ where: { userId: auth.id } });
      if (!customer) return NextResponse.json({ success: true, vehicles: [] });

      vehicles = await prisma.vehicle.findMany({
        where: { customerId: customer.id },
        orderBy: { createdAt: 'desc' },
      });
    }

    return NextResponse.json({ success: true, vehicles });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'Error fetching vehicles' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const { type, brand, model, variant, year, color, plateNumber, vin, engineNumber, transmission, fuelType, mileage, photo } = body;

    let customerId = body.customerId;
    if (auth.role !== 'ADMIN' || !customerId) {
      const customer = await prisma.customer.findUnique({ where: { userId: auth.id } });
      if (!customer) return NextResponse.json({ success: false, message: 'Profil Customer tidak ditemukan' }, { status: 400 });
      customerId = customer.id;
    }

    const vehicle = await prisma.vehicle.create({
      data: {
        customerId,
        type: type || 'CAR',
        brand,
        model,
        variant,
        year: parseInt(year) || 2024,
        color,
        plateNumber,
        vin,
        engineNumber,
        transmission: transmission || 'AUTOMATIC',
        fuelType: fuelType || 'PETROL',
        mileage: parseInt(mileage) || 0,
        photo: photo || 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
      },
    });

    return NextResponse.json({ success: true, vehicle });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'Error creating vehicle' }, { status: 500 });
  }
}
