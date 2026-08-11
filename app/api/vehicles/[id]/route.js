import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function PUT(req, { params }) {
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const { id } = params;
    const body = await req.json();

    const vehicle = await prisma.vehicle.update({
      where: { id },
      data: {
        type: body.type,
        brand: body.brand,
        model: body.model,
        variant: body.variant,
        year: parseInt(body.year),
        color: body.color,
        plateNumber: body.plateNumber,
        vin: body.vin,
        engineNumber: body.engineNumber,
        transmission: body.transmission,
        fuelType: body.fuelType,
        mileage: parseInt(body.mileage),
        photo: body.photo,
      },
    });

    return NextResponse.json({ success: true, vehicle });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal memperbarui kendaraan' }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  try {
    const auth = getAuthUser(req);
    if (!auth) return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });

    const { id } = params;
    await prisma.vehicle.delete({ where: { id } });

    return NextResponse.json({ success: true, message: 'Kendaraan berhasil dihapus' });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal menghapus kendaraan' }, { status: 500 });
  }
}
