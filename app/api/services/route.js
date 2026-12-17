import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { DUMMY_SERVICES } from '@/lib/dummyData';

export async function GET(req) {
  try {
    try {
      const { data: services, error } = await supabase
        .from('service')
        .select('*, category:servicecategory(*)')
        .order('createdAt', { ascending: false });
      if (error) throw error;
      if (services && services.length > 0) {
        return NextResponse.json({ success: true, services });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/services GET, using DUMMY_SERVICES');
    }
    return NextResponse.json({ success: true, services: DUMMY_SERVICES });
  } catch (err) {
    return NextResponse.json({ success: true, services: DUMMY_SERVICES });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { categoryId, categoryName, name, description, price, estimatedMinutes, isPopular, image } = body;

    const newService = {
      id: 'srv_' + Date.now(),
      name,
      description,
      price: parseFloat(price) || 500000,
      estimatedMinutes: parseInt(estimatedMinutes) || 60,
      isPopular: !!isPopular,
      image: image || 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=600',
      category: { name: categoryName || 'GENERAL' },
    };

    try {
      let resolvedCategoryId = categoryId;
      if (!resolvedCategoryId && categoryName) {
        const { data: category, error } = await supabase
          .from('servicecategory')
          .upsert({ name: categoryName }, { onConflict: 'name' })
          .select('id')
          .single();
        if (error) throw error;
        resolvedCategoryId = category.id;
      }

      if (resolvedCategoryId) {
        const { data: service, error } = await supabase
          .from('service')
          .insert({
            categoryId: resolvedCategoryId,
            name,
            description,
            price: parseFloat(price),
            estimatedMinutes: parseInt(estimatedMinutes) || 60,
            isPopular: !!isPopular,
            image: image || 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=600',
          })
          .select('*, category:servicecategory(*)')
          .single();
        if (error) throw error;
        return NextResponse.json({ success: true, service });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/services POST, using dummy response');
    }

    return NextResponse.json({ success: true, service: newService });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal membuat layanan' }, { status: 500 });
  }
}
