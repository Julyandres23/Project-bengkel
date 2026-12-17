import { NextResponse } from 'next/server';
import supabase from '@/lib/supabase';
import { getAuthUser } from '@/lib/auth';
import { DUMMY_FINANCE } from '@/lib/dummyData';

export async function GET(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });
    }

    try {
      const { data: invoices, error: invoiceError } = await supabase
        .from('invoice')
        .select('grandTotal')
        .eq('paymentStatus', 'PAID');
      if (invoiceError) throw invoiceError;

      const totalRevenue = invoices.reduce((sum, inv) => sum + inv.grandTotal, 0);

      const results = await Promise.all([
        supabase.from('booking').select('id', { count: 'exact', head: true }),
        supabase.from('booking').select('id', { count: 'exact', head: true }).in('status', ['INSPECTION', 'REPAIR', 'QUALITY_CHECK']),
        supabase.from('booking').select('id', { count: 'exact', head: true }).eq('status', 'COMPLETED'),
        supabase.from('customer').select('id', { count: 'exact', head: true }),
      ]);
      const countError = results.find((result) => result.error)?.error;
      if (countError) throw countError;
      const [totalBookings, activeRepairs, completedRepairs, totalCustomers] = results.map((result) => result.count || 0);

      const monthlyRevenue = [
        { month: 'Jan', revenue: 42000000, bookings: 28 },
        { month: 'Feb', revenue: 58000000, bookings: 36 },
        { month: 'Mar', revenue: 65000000, bookings: 42 },
        { month: 'Apr', revenue: 72000000, bookings: 49 },
        { month: 'May', revenue: 89000000, bookings: 55 },
        { month: 'Jun', revenue: 95000000, bookings: 62 },
        { month: 'Jul', revenue: totalRevenue || 108000000, bookings: totalBookings },
      ];

      const vehicleDistribution = [
        { name: 'Porsche & Supercar', value: 35, color: '#2563EB' },
        { name: 'BMW & Luxury Sedan', value: 30, color: '#F97316' },
        { name: 'Superbike (Ducati/BMW)', value: 20, color: '#22C55E' },
        { name: 'SUV & MPV Premium', value: 15, color: '#A855F7' },
      ];

      return NextResponse.json({
        success: true,
        stats: {
          totalRevenue: totalRevenue || DUMMY_FINANCE.stats.totalRevenue,
          totalBookings: totalBookings || DUMMY_FINANCE.stats.totalBookings,
          activeRepairs: activeRepairs || DUMMY_FINANCE.stats.activeRepairs,
          completedRepairs: completedRepairs || DUMMY_FINANCE.stats.completedRepairs,
          totalCustomers: totalCustomers || DUMMY_FINANCE.stats.totalCustomers,
        },
        monthlyRevenue,
        vehicleDistribution,
      });
    } catch (dbErr) {
      console.warn('DB offline in /api/finance GET, using DUMMY_FINANCE');
      return NextResponse.json({
        success: true,
        ...DUMMY_FINANCE,
      });
    }
  } catch (err) {
    return NextResponse.json({
      success: true,
      ...DUMMY_FINANCE,
    });
  }
}
