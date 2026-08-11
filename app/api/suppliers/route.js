import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET() {
  try {
    const suppliers = await prisma.supplier.findMany({
      include: { spareParts: true },
      orderBy: { companyName: 'asc' },
    });
    return NextResponse.json({ success: true, suppliers });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching suppliers' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });

    const body = await req.json();
    const supplier = await prisma.supplier.create({
      data: {
        companyName: body.companyName,
        contactPerson: body.contactPerson,
        email: body.email,
        phone: body.phone,
        address: body.address,
      },
    });

    return NextResponse.json({ success: true, supplier });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal membuat supplier' }, { status: 500 });
  }
}
