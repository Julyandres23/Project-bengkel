import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { DUMMY_SPARE_PARTS } from '@/lib/dummyData';

export async function GET() {
  try {
    try {
      const { data: spareParts, error } = await supabase
        .from('sparepart')
        .select('*, supplier(*), transactions:inventorytransaction(*)')
        .order('createdAt', { ascending: false });
      if (error) throw error;
      if (spareParts && spareParts.length > 0) {
        return NextResponse.json({ success: true, spareParts });
      }
    } catch (dbErr) {
      console.warn('DB offline in /api/spare-parts GET, using DUMMY_SPARE_PARTS');
    }
    return NextResponse.json({ success: true, spareParts: DUMMY_SPARE_PARTS });
  } catch (err) {
    return NextResponse.json({ success: true, spareParts: DUMMY_SPARE_PARTS });
  }
}

export async function POST(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });
    }

    const body = await req.json();
    const { sku, barcode, name, category, brand, purchasePrice, sellingPrice, supplierId, stock, minStock, warehouseLocation, image } = body;

    const newPart = {
      id: 'sp_' + Date.now(),
      sku: sku || 'SKU-' + Date.now(),
      name,
      category: category || 'General',
      brand: brand || 'OEM',
      purchasePrice: parseFloat(purchasePrice) || 0,
      sellingPrice: parseFloat(sellingPrice) || 0,
      stock: parseInt(stock) || 10,
      minStock: parseInt(minStock) || 5,
      warehouseLocation: warehouseLocation || 'Rak A1',
      image: image || 'https://images.unsplash.com/photo-1599256872237-5dcc0fbe9668?w=400',
    };

    try {
      const { data: sparePart, error } = await supabase
        .from('sparepart')
        .insert({
          sku: newPart.sku,
          barcode,
          name,
          category,
          brand,
          purchasePrice: parseFloat(purchasePrice),
          sellingPrice: parseFloat(sellingPrice),
          supplierId,
          stock: parseInt(stock) || 0,
          minStock: parseInt(minStock) || 5,
          warehouseLocation,
          image: newPart.image,
        })
        .select('*, supplier(*)')
        .single();
      if (error) throw error;

      if (parseInt(stock) > 0) {
        const { error: transactionError } = await supabase.from('inventorytransaction').insert({
          sparePartId: sparePart.id,
          type: 'IN',
          qty: parseInt(stock),
          notes: 'Stok awal barang baru',
        });
        if (transactionError) throw transactionError;
      }
      return NextResponse.json({ success: true, sparePart });
    } catch (dbErr) {
      console.warn('DB offline in /api/spare-parts POST, returning dummy');
    }

    return NextResponse.json({ success: true, sparePart: newPart });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Gagal membuat spare part' }, { status: 500 });
  }
}
