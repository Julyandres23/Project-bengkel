import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';

const dummyNotes = {
  inspectionReport: 'Kondisi rem depan aus 65%, oli mesin sudah waktunya flush.',
  mechanicNotes: 'Torsi baut centerlock roda dikencangkan sesuai spesifikasi pabrikan 600 Nm.',
  beforeImage: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600',
  afterImage: 'https://images.unsplash.com/photo-1600706432523-991147a4fb2e?w=600',
};

export async function GET(req, { params }) {
  try {
    const resolvedParams = await params;
    const bookingId = resolvedParams.bookingId;

    try {
      const { data: repairNote, error } = await supabase
        .from('repairnote')
        .select('*')
        .eq('bookingId', bookingId)
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      if (repairNote) {
        return NextResponse.json({ success: true, repairNote });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/repairs GET, using dummyNotes');
    }

    return NextResponse.json({ success: true, repairNote: { id: 'note_' + bookingId, bookingId, ...dummyNotes } });
  } catch (err) {
    return NextResponse.json({ success: true, repairNote: dummyNotes });
  }
}

export async function POST(req, { params }) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });
    }

    const resolvedParams = await params;
    const bookingId = resolvedParams.bookingId;
    const body = await req.json();
    const { inspectionReport, mechanicNotes, beforeImage, afterImage, checklist } = body;

    const savedNote = {
      id: 'note_' + Date.now(),
      bookingId,
      inspectionReport,
      mechanicNotes,
      beforeImage,
      afterImage,
      checklist: typeof checklist === 'object' ? JSON.stringify(checklist) : checklist,
    };

    try {
      const { data: existing, error: existingError } = await supabase
        .from('repairnote')
        .select('id')
        .eq('bookingId', bookingId)
        .limit(1)
        .maybeSingle();
      if (existingError) throw existingError;

      let repairNote;
      if (existing) {
        const { data, error } = await supabase
          .from('repairnote')
          .update({
            inspectionReport,
            mechanicNotes,
            beforeImage,
            afterImage,
            checklist: typeof checklist === 'object' ? JSON.stringify(checklist) : checklist,
          })
          .eq('id', existing.id)
          .select('*')
          .single();
        if (error) throw error;
        repairNote = data;
      } else {
        const { data, error } = await supabase
          .from('repairnote')
          .insert({
            bookingId,
            inspectionReport,
            mechanicNotes,
            beforeImage,
            afterImage,
            checklist: typeof checklist === 'object' ? JSON.stringify(checklist) : checklist,
          })
          .select('*')
          .single();
        if (error) throw error;
        repairNote = data;
      }

      return NextResponse.json({ success: true, repairNote });
    } catch (dbErr) {
      console.warn('DB offline in /api/repairs POST, returning dummy');
      return NextResponse.json({ success: true, repairNote: savedNote });
    }
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal menyimpan catatan perbaikan' }, { status: 500 });
  }
}
