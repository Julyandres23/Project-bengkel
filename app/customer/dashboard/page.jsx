'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
  Car,
  Calendar,
  Wrench,
  Clock,
  AlertTriangle,
  Award,
  Plus,
  ChevronRight,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import CustomerNav from '@/components/layout/CustomerNav';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Timeline from '@/components/ui/Timeline';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import { useAuth } from '@/context/AuthContext';
import { formatIDR, getStatusBadge } from '@/lib/utils';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('garasi_token');
      const headers = { Authorization: `Bearer ${token}` };

      const [vehRes, bookRes] = await Promise.all([
        axios.get('/api/vehicles', { headers }),
        axios.get('/api/bookings', { headers }),
      ]);

      if (vehRes.data.success) setVehicles(vehRes.data.vehicles);
      if (bookRes.data.success) setBookings(bookRes.data.bookings);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const activeBooking = bookings.find((b) => b.status !== 'COMPLETED' && b.status !== 'CANCELLED');

  return (
    <CustomerNav>
      <div className="space-y-8">
        {/* Welcome Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 glass-card p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-widest text-secondary">Dashboard Member</span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Selamat Datang, {user?.name || 'Pelanggan'}! 👋
            </h1>
            <p className="text-sm text-slate-500">
              Poin Loyalty: <span className="font-bold text-accent font-mono">{user?.loyaltyPoints || 350} PTS</span> | Garasi Terdaftar: <span className="font-bold text-slate-900 dark:text-white">{vehicles.length} Kendaraan</span>
            </p>
          </div>

          <div className="flex gap-3">
            <Link href="/customer/book">
              <Button variant="primary" icon={Plus}>
                Book Service Baru
              </Button>
            </Link>
          </div>
        </div>

        {/* Active Live Repair Tracker Section */}
        {activeBooking ? (
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-secondary/30 space-y-6 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-white shadow-glow-blue animate-pulse">
                  <Wrench className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg text-white">
                    Pengerjaan Aktif: {activeBooking.vehicle?.brand} {activeBooking.vehicle?.model}
                  </h3>
                  <p className="text-xs text-slate-400 font-mono">
                    No. Polisi: <span className="text-accent font-bold">{activeBooking.vehicle?.plateNumber}</span> | Bay: <span className="text-blue-400 font-bold">{activeBooking.bayNumber || 'Persiapan Bay'}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Badge variant="primary" className="py-1 px-3 text-xs">
                  Mekanik: {activeBooking.mechanicName || 'Tim GARASI+'}
                </Badge>
              </div>
            </div>

            {/* Live Progress Timeline */}
            <div className="pt-2">
              <Timeline steps={activeBooking.progressSteps || []} currentStatus={activeBooking.status} />
            </div>
          </div>
        ) : (
          <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Semua Kendaraan Dalam Kondisi Prima</h4>
                <p className="text-xs text-slate-500">Tidak ada servis aktif saat ini. Pesan reservasi untuk servis berkala berikutnya.</p>
              </div>
            </div>
            <Link href="/customer/book">
              <Button size="sm" variant="outline">
                Jadwalkan Servis
              </Button>
            </Link>
          </div>
        )}

        {/* Maintenance Reminders */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>Pengingat Perawatan Kendaraan (Maintenance Reminders)</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-5 space-y-2 border-l-4 border-l-amber-500">
              <span className="text-[10px] font-bold uppercase text-amber-500 tracking-wider">Oli Mesin</span>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Porsche 911 GT3 RS</h4>
              <p className="text-xs text-slate-500">Jadwal ganti oli berikutnya pada 10,000 KM (Sisa 1,550 KM lagi).</p>
            </Card>

            <Card className="p-5 space-y-2 border-l-4 border-l-blue-500">
              <span className="text-[10px] font-bold uppercase text-blue-500 tracking-wider">Minyak Rem & Rotor</span>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Ducati Panigale V4 S</h4>
              <p className="text-xs text-slate-500">Pengecekan ketebalan kampas rem disarankan tiap 6 bulan.</p>
            </Card>

            <Card className="p-5 space-y-2 border-l-4 border-l-emerald-500">
              <span className="text-[10px] font-bold uppercase text-emerald-500 tracking-wider">Masa Garansi Coating</span>
              <h4 className="font-bold text-sm text-slate-900 dark:text-white">Perlindungan Ceramic 9H</h4>
              <p className="text-xs text-slate-500">Garansi aktif hingga Desember 2027. Jadwal maintenance 6 bulanan gratis.</p>
            </Card>
          </div>
        </div>

        {/* Registered Garage Vehicles Preview */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Car className="w-5 h-5 text-secondary" />
              <span>Kendaraan di Garasi Saya</span>
            </h3>
            <Link href="/customer/vehicles" className="text-xs font-bold text-secondary hover:underline flex items-center gap-1">
              <span>Kelola Garasi ({vehicles.length})</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {vehicles.map((v) => (
              <Card key={v.id} className="p-5 flex items-center gap-5">
                <img
                  src={v.photo || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800'}
                  alt={v.model}
                  className="w-28 h-24 rounded-2xl object-cover border border-slate-200 dark:border-slate-800"
                />
                <div className="space-y-1 overflow-hidden">
                  <span className="px-2 py-0.5 rounded-md bg-secondary/10 text-secondary text-[10px] font-bold">
                    {v.type}
                  </span>
                  <h4 className="font-bold text-base text-slate-900 dark:text-white truncate">
                    {v.brand} {v.model}
                  </h4>
                  <p className="text-xs text-slate-400 font-mono font-bold">{v.plateNumber}</p>
                  <p className="text-xs text-slate-500">Tahun: {v.year} | Odometer: {v.mileage?.toLocaleString('id-ID')} KM</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </CustomerNav>
  );
}
