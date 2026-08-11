import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req, { params }) {
  try {
    const { bookingId } = params;
    const repairNote = await prisma.repairNote.findFirst({
      where: { bookingId },
    });

    return NextResponse.json({ success: true, repairNote });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching repair note' }, { status: 500 });
  }
}

export async function POST(req, { params }) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });
    }

    const { bookingId } = params;
    const body = await req.json();
    const { inspectionReport, mechanicNotes, beforeImage, afterImage, checklist } = body;

    const existing = await prisma.repairNote.findFirst({ where: { bookingId } });

    let repairNote;
    if (existing) {
      repairNote = await prisma.repairNote.update({
        where: { id: existing.id },
        data: {
          inspectionReport,
          mechanicNotes,
          beforeImage,
          afterImage,
          checklist: typeof checklist === 'object' ? JSON.stringify(checklist) : checklist,
        },
      });
    } else {
      repairNote = await prisma.repairNote.create({
        data: {
          bookingId,
          inspectionReport,
          mechanicNotes,
          beforeImage,
          afterImage,
          checklist: typeof checklist === 'object' ? JSON.stringify(checklist) : checklist,
        },
      });
    }

    return NextResponse.json({ success: true, repairNote });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'Gagal menyimpan catatan perbaikan' }, { status: 500 });
  }
}
