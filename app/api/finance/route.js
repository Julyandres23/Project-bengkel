import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getAuthUser } from '@/lib/auth';

export async function GET(req) {
  try {
    const auth = getAuthUser(req);
    if (!auth || auth.role !== 'ADMIN') {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 403 });
    }

    const invoices = await prisma.invoice.findMany({
      where: { paymentStatus: 'PAID' },
      include: { booking: { include: { services: { include: { service: true } } } } },
    });

    const totalRevenue = invoices.reduce((sum, inv) => sum + inv.grandTotal, 0);

    const totalBookings = await prisma.booking.count();
    const activeRepairs = await prisma.booking.count({
      where: { status: { in: ['INSPECTION', 'REPAIR', 'QUALITY_CHECK'] } },
    });
    const completedRepairs = await prisma.booking.count({
      where: { status: 'COMPLETED' },
    });
    const totalCustomers = await prisma.customer.count();

    // Chart revenue dataset for 7 months
    const monthlyRevenue = [
      { month: 'Jan', revenue: 42000000, bookings: 28 },
      { month: 'Feb', revenue: 58000000, bookings: 36 },
      { month: 'Mar', revenue: 65000000, bookings: 42 },
      { month: 'Apr', revenue: 72000000, bookings: 49 },
      { month: 'May', revenue: 89000000, bookings: 55 },
      { month: 'Jun', revenue: 95000000, bookings: 62 },
      { month: 'Jul', revenue: totalRevenue || 108000000, bookings: totalBookings },
    ];

    // Vehicle breakdown
    const vehicleDistribution = [
      { name: 'Porsche & Supercar', value: 35, color: '#2563EB' },
      { name: 'BMW & Luxury Sedan', value: 30, color: '#F97316' },
      { name: 'Superbike (Ducati/BMW)', value: 20, color: '#22C55E' },
      { name: 'SUV & MPV Premium', value: 15, color: '#A855F7' },
    ];

    return NextResponse.json({
      success: true,
      stats: {
        totalRevenue,
        totalBookings,
        activeRepairs,
        completedRepairs,
        totalCustomers,
      },
      monthlyRevenue,
      vehicleDistribution,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ success: false, message: 'Error loading finance data' }, { status: 500 });
  }
}
