'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import {
  DollarSign,
  Users,
  Calendar,
  Wrench,
  CheckCircle2,
  TrendingUp,
  Car,
  AlertTriangle,
  Clock,
  ArrowUpRight,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import AdminSidebar from '@/components/layout/AdminSidebar';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import { formatIDR } from '@/lib/utils';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFinanceStats();
  }, []);

  const fetchFinanceStats = async () => {
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.get('/api/finance', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setData(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const stats = data?.stats;
  const monthlyRevenue = data?.monthlyRevenue || [];
  const vehicleDistribution = data?.vehicleDistribution || [];

  return (
    <AdminSidebar>
      <div className="space-y-8">
        {/* Executive Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-secondary">Dashboard Eksekutif</span>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Ringkasan Analitik GARASI+
            </h1>
            <p className="text-sm text-slate-400">
              Performa pendapatan real-time, aktivitas bengkel, & distribusi kendaraan.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Sistem Operasional Normal</span>
            </span>
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Pendapatan"
            value={formatIDR(stats?.totalRevenue || 108000000)}
            trend="+18.4%"
            icon={DollarSign}
            color="blue"
          />
          <StatCard
            title="Total Pelanggan"
            value={stats?.totalCustomers || 124}
            trend="+12 Pelanggan Baru"
            icon={Users}
            color="orange"
          />
          <StatCard
            title="Kendaraan Sedang Servis"
            value={stats?.activeRepairs || 4}
            trend="Active Bay"
            icon={Wrench}
            color="purple"
          />
          <StatCard
            title="Perbaikan Selesai"
            value={stats?.completedRepairs || 86}
            trend="99.2% QC Pass"
            icon={CheckCircle2}
            color="emerald"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Trend Area Chart */}
          <div className="lg:col-span-2 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg text-white">Tren Pendapatan Bulanan (IDR)</h3>
                <p className="text-xs text-slate-400">Proyeksi dan pertumbuhan transaksi 7 bulan terakhir</p>
              </div>
              <span className="text-xs font-bold text-secondary font-mono bg-secondary/10 px-3 py-1 rounded-full">
                Tahun 2026
              </span>
            </div>

            <div className="h-72 w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyRevenue}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                  <YAxis stroke="#64748B" fontSize={12} tickLine={false} tickFormatter={(v) => `${v / 1000000}M`} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px', color: '#FFF' }}
                    formatter={(val) => [formatIDR(val), 'Pendapatan']}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Vehicle Distribution Pie Chart */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-lg text-white">Distribusi Jenis Kendaraan</h3>
              <p className="text-xs text-slate-400">Persentase kategori unit serviced di bengkel</p>
            </div>

            <div className="h-56 w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={6}
                    dataKey="value"
                  >
                    {vehicleDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
              {vehicleDistribution.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-slate-300 font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Workshop Activity Feed */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-white">Aktivitas Bengkel Terbaru (Real-Time Feed)</h3>
            <span className="text-xs text-slate-400">Diperbarui 1 menit lalu</span>
          </div>

          <div className="space-y-3">
            {[
              { time: '10:15 AM', title: 'Porsche 911 GT3 RS (B 911 PAS)', desc: 'Penggantian oli Mobil 1 & Brembo brake pads selesai di Bay 01', type: 'REPAIR' },
              { time: '09:40 AM', title: 'BMW M4 Competition (B 4 M4)', desc: 'Scan ECU & dyno tune lulus pengujian QC oleh Doni', type: 'QC' },
              { time: '08:30 AM', title: 'Pembayaran Lunas INV-2026-0002', desc: 'Dian Sastrowardoyo membayar Rp 1.387.500 via Transfer BCA', type: 'PAYMENT' },
            ].map((act, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center font-mono text-xs font-bold">
                    {act.time}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">{act.title}</h4>
                    <p className="text-xs text-slate-400">{act.desc}</p>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-slate-500" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminSidebar>
  );
}
