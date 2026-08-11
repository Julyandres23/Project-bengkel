import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET() {
  try {
    const spareParts = await prisma.sparePart.findMany({
      include: { supplier: true, transactions: { take: 5, orderBy: { createdAt: 'desc' } } },
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, spareParts });
  } catch (err) {
    return NextResponse.json({ success: false, message: 'Error fetching spare parts' }, { status: 500 });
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

    const sparePart = await prisma.sparePart.create({
      data: {
        sku,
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
        image: image || 'https://images.unsplash.com/photo-1599256872237-5dcc0fbe9668?w=400',
      },
    });

    if (stock > 0) {
      await prisma.inventoryTransaction.create({
        data: {
          sparePartId: sparePart.id,
          type: 'IN',
          qty: parseInt(stock),
          notes: 'Stok awal barang baru',
        },
      });
    }

    return NextResponse.json({ success: true, sparePart });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'Gagal membuat spare part' }, { status: 500 });
  }
}
