import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';

const DUMMY_CATEGORIES = [
  { id: 'cat_01', name: 'MAINTENANCE', description: 'Perawatan Berkala & Oli' },
  { id: 'cat_02', name: 'PERFORMANCE', description: 'Diagnosa & Dyno Tuning' },
  { id: 'cat_03', name: 'BRAKES', description: 'Sistem Pengereman Presisi' },
  { id: 'cat_04', name: 'DETAILING', description: 'Coating & Paint Correction' },
  { id: 'cat_05', name: 'SUPERBIKE', description: 'Perawatan Khusus Superbike' },
];

export async function GET() {
  try {
    try {
      const { data: categories, error } = await supabase
        .from('servicecategory')
        .select('*, services:service(*)');
      if (error) throw error;
      if (categories && categories.length > 0) {
        return NextResponse.json({ success: true, categories });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/services/categories GET, using fallback');
    }
    return NextResponse.json({ success: true, categories: DUMMY_CATEGORIES });
  } catch (err) {
    return NextResponse.json({ success: true, categories: DUMMY_CATEGORIES });
  }
}
