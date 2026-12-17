'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Wrench,
  ShieldCheck,
  Cpu,
  Car,
  Bike,
  Calendar,
  ChevronRight,
  Star,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Award,
  Zap,
  Activity,
  ArrowRight,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const supportedBrands = [
    { name: 'Porsche', type: 'Supercar' },
    { name: 'BMW M Series', type: 'Performance' },
    { name: 'Mercedes-AMG', type: 'Supercar' },
    { name: 'Ferrari', type: 'Supercar' },
    { name: 'Ducati', type: 'Superbike' },
    { name: 'BMW Motorrad', type: 'Superbike' },
    { name: 'Kawasaki Ninja ZX', type: 'Superbike' },
  ];

  const services = [
    {
      title: 'Supercar Major Service & Multi-Point Inspection',
      category: 'CAR',
      categoryLabel: 'Supercar & Sports Car',
      price: 'Rp 2.450.000',
      time: '90 Menit',
      parts: 'Mobil 1 ESP X3 0W-40 + OEM Filter',
      desc: 'Penggantian oli sintesis standar Porsche A40/BMW LL-04, flush cairan rem, dan pengecekan 50 titik via scanner dealer.',
      img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Superbike Desmo & Fluid Service',
      category: 'BIKE',
      categoryLabel: 'Superbike & Moge',
      price: 'Rp 1.650.000',
      time: '120 Menit',
      parts: 'Motul 300V Factory Line + Motul RBF 660',
      desc: 'Pengecekan valve clearance desmodromic, kalibrasi rantai, kuras minyak kopling hidrolik & rem balap.',
      img: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Brembo Carbon-Ceramic / Pad Replacement & Skimming',
      category: 'CAR',
      categoryLabel: 'Pengereman Presisi',
      price: 'Rp 2.850.000',
      time: '150 Menit',
      parts: 'Brembo Racing Pads + Sensor OEM',
      desc: 'Penggantian kampas rem keramik orisinal, bubut halus disc rotor di mesin presisi tanpa getar di kecepatan tinggi.',
      img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'ECU Diagnostic Dealer Level (PIWIS 4 / ISTA / DDS)',
      category: 'CAR',
      categoryLabel: 'Diagnosa & Dyno',
      price: 'Rp 1.250.000',
      time: '60 Menit',
      parts: 'Official Software Interface',
      desc: 'Scanning fault code mendalam, kalibrasi modul transmisi kopling ganda (PDK/DCT), reset adaptasi throttle.',
      img: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Full Body Paint Protection Film (PPF TPU 10 Mil)',
      category: 'DETAILING',
      categoryLabel: 'Proteksi Cat Eksterior',
      price: 'Rp 18.500.000',
      time: '3 Hari Kerja',
      parts: 'TPU Self-Healing High Gloss',
      desc: 'Pemasangan film pelindung batu kerikil & goresan sirkuit. Garansi 5 tahun anti-yellowing & gelembung.',
      img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Dyno Tuning & Air-Fuel Ratio Calibration',
      category: 'BIKE',
      categoryLabel: 'Superbike & Performa',
      price: 'Rp 2.100.000',
      time: '180 Menit',
      parts: 'Wideband O2 Logging',
      desc: 'Uji tenaga roda di Dyno cell ber-AC, optimalisasi kurva torsi putaran bawah-tengah, dan eliminasi limiter pabrikan.',
      img: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600&auto=format&fit=crop&q=80',
    },
  ];

  const filteredServices =
    activeCategory === 'ALL'
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      <Navbar />

      {/* TOP LIVE WORKSHOP STATUS BAR */}
      <div className="bg-slate-100 dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 text-xs py-2 px-4 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold text-slate-900 dark:text-slate-200">Workshop Buka Hari Ini</span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            <span>08:00 - 18:00 WIB</span>
            <span className="text-slate-300 dark:text-slate-600">|</span>
            <span className="hidden sm:inline">Kebayoran Lama, Jakarta Selatan</span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="text-slate-600 dark:text-slate-400 font-medium flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-secondary" />
              <span>Hotline Workshop: <strong className="text-slate-800 dark:text-slate-200 font-mono">0896-3659-7402</strong></span>
            </span>
          </div>
        </div>
      </div>

      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-slate-800/80 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-200/70 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-300 text-xs font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
              <span>Bukan Sekadar Bengkel Umum</span>
              <span className="text-slate-400 dark:text-slate-600">/</span>
              <span className="text-slate-600 dark:text-slate-400 font-mono">STANDAR DEALER RESMI EROPA</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.12]">
              Perawatan & Kalibrasi <br />
              <span className="text-secondary dark:text-blue-400">Supercar & Sepeda Motor Mewah</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-2xl">
              Spesialis Porsche, BMW M, Mercedes-AMG, Ferrari, serta Ducati & Superbike. Dilengkapi peralatan diagnostic resmi pabrikan, pengencangan baut torsi digital, dan live status pengerjaan langsung ke smartphone pemilik.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/customer/book">
                <Button size="lg" variant="primary" icon={Calendar} className="font-bold">
                  Reservasi Jadwal Servis
                </Button>
              </Link>
              <Link href="/#services">
                <Button size="lg" variant="outline" className="font-semibold text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800">
                  Lihat Katalog Layanan
                </Button>
              </Link>
            </div>

            {/* Trust Pillars */}
            <div className="pt-6 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800/80">
              <div className="space-y-1">
                <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-secondary" />
                  <span>Suku Cadang OEM</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Garansi resmi 100% parts orisinal distributor.</p>
              </div>

              <div className="space-y-1">
                <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  <span>Live Tracking</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Foto & tahapan perbaikan terpantau real-time.</p>
              </div>

              <div className="space-y-1 col-span-2 sm:col-span-1">
                <div className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-amber-500" />
                  <span>Master Certified</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Sertifikasi pelatihan pabrikan Jerman & Italia.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Live Workstation Card */}
          <div className="lg:col-span-5">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-xl dark:shadow-2xl transition-colors">
              {/* Card Header Bar */}
              <div className="p-4 bg-slate-100 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">BAY 01 — ACTIVE WORKSTATION</span>
                </div>
                <span className="text-[11px] font-mono text-slate-600 dark:text-slate-400 bg-slate-200 dark:bg-slate-800 px-2.5 py-0.5 rounded font-bold">
                  EST: 45 MENIT
                </span>
              </div>

              {/* Vehicle Photo with Status Tag */}
              <div className="relative h-56 sm:h-64 bg-slate-900 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800&auto=format&fit=crop&q=80"
                  alt="Porsche 911 GT3 RS on Lift"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-lg">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Porsche 911 GT3 RS (992)</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">Plat: B 911 PAS • Odo: 12.400 KM</p>
                  </div>
                  <span className="text-xs font-bold px-2 py-1 rounded bg-secondary/10 dark:bg-secondary/20 text-secondary dark:text-blue-400 border border-secondary/30">
                    Inspeksi 50 Titik
                  </span>
                </div>
              </div>

              {/* Progress Steps Feed */}
              <div className="p-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400">Progres Servis Hari Ini</span>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">75% Selesai</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-secondary to-emerald-500 rounded-full w-3/4"></div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1 text-xs">
                  <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">Flush Oli Mobil 1 ESP X3 + Filter OEM Porsche</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />
                    <span className="truncate">Penggantian Kampas Rem Brembo Karbon-Keramik</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-800 dark:text-slate-200 font-semibold">
                    <Clock className="w-4 h-4 text-secondary shrink-0 animate-spin" />
                    <span className="truncate">Sedang Berlangsung: Torsi Centerlock 600 Nm</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Mekanik Penanggung Jawab:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">Doni Pratama (Gold Master)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORTED BRANDS TICKER */}
      <section className="py-6 border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-6">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold">
            Spesialisasi Brand Dealer-Level:
          </span>
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-sm font-semibold text-slate-700 dark:text-slate-300">
            {supportedBrands.map((b) => (
              <span
                key={b.name}
                className="px-3 py-1 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 hover:border-secondary text-xs transition-colors shadow-sm"
              >
                {b.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES CATALOG */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-secondary font-bold">
              Katalog Layanan Presisi
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              Standar Pengerjaan Workshop
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 max-w-xl">
              Biaya transparan tanpa hidden fee. Setiap part bekas yang diganti akan dikembalikan atau diperlihatkan kepada pemilik.
            </p>
          </div>

          {/* Service Category Switcher Tabs */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-200/70 dark:bg-slate-900 border border-slate-300 dark:border-slate-800">
            {[
              { id: 'ALL', label: 'Semua Layanan' },
              { id: 'CAR', label: '🏎️ Supercar' },
              { id: 'BIKE', label: '🏍️ Superbike' },
              { id: 'DETAILING', label: '✨ Detailing' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  activeCategory === tab.id
                    ? 'bg-secondary text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((srv) => (
            <div
              key={srv.title}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-secondary dark:hover:border-slate-700 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 group shadow-sm hover:shadow-md"
            >
              <div>
                <div className="relative h-48 bg-slate-100 dark:bg-slate-950 overflow-hidden">
                  <img
                    src={srv.img}
                    alt={srv.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-950/90 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-md text-[10px] font-bold text-slate-800 dark:text-slate-200">
                    {srv.categoryLabel}
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300">
                    ⏱️ {srv.time}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-secondary transition-colors">
                    {srv.title}
                  </h3>
                  <div className="text-[11px] text-accent font-mono bg-accent/10 px-2.5 py-1 rounded inline-block font-bold">
                    Spek Part: {srv.parts}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-semibold">
                    Estimasi Mulai Dari
                  </span>
                  <span className="text-base font-extrabold text-secondary dark:text-white font-mono">
                    {srv.price}
                  </span>
                </div>
                <Link href="/customer/book">
                  <Button size="sm" variant="outline" className="text-xs font-semibold">
                    Pesan Slot
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/30">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-accent font-bold">
              Standar Operasional Bengkel
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              Integritas & Presisi Mekanikal Tanpa Kompromi
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">
              Kami memperlakukan setiap Porsche, AMG, dan Ducati pelanggan selayaknya kendaraan milik kami sendiri.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-secondary flex items-center justify-center font-bold">
                01
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Torque Spec Factory Certified</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Tidak ada baut dol atau asal kencang. Seluruh pengencangan baut roda, kaliber, dan mesin menggunakan kunci torsi digital terkalibrasi.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 flex items-center justify-center font-bold">
                02
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Transparansi Foto & Part Bekas</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Foto kondisi komponen lama dan unboxing part baru OEM selalu dikirim ke WhatsApp Anda sebelum penggantian disetujui.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 dark:text-amber-400 flex items-center justify-center font-bold">
                03
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Towing Flatbed Single Carrier</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Layanan jemput antar towing flatbed hidrolik khusus mobil ceper (lowered/supercar) tanpa risiko gesrot bemper depan.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-500 dark:text-purple-400 flex items-center justify-center font-bold">
                04
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">Garansi Servis 6 Bulan</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Jaminan perbaikan mekanikal dan elektrikal tanpa biaya tambahan jika ditemukan ketidaksesuaian setelah servis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REAL REVIEWS FROM VERIFIED OWNERS */}
      <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full space-y-10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">
            Ulasan Terverifikasi
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
            Dipercaya Penggemar Automotive Jakarta
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              name: 'Budi Santoso',
              role: 'Pengusaha Properti',
              car: 'Porsche 911 GT3 RS (992)',
              comment:
                'Servis rem Brembo dan penggantian oli sangat cepat. Sistem live tracker timeline di HP sangat transparan, mekanik mengirimkan foto saat baut centerlock dikencangkan.',
            },
            {
              name: 'Hendra Wijaya',
              role: 'Trackday Enthusiast',
              car: 'BMW M4 Competition (G82)',
              comment:
                'Hasil Dyno tuning dan penggantian brake fluid Motul RBF 660 sangat presisi untuk persiapan sirkuit Mandalika. Tidak ada kendala suhu oli sama sekali.',
            },
            {
              name: 'dr. Adrian Pratama',
              role: 'Kolektor Superbike',
              car: 'Ducati Panigale V4 S',
              comment:
                'Jarang ada bengkel yang paham detail torsi baut motor Italia seperti Ducati. Bengkel ini bersih sekali, dan mekaniknya benar-benar mengerti spesifikasi pabrik.',
            },
          ].map((rev) => (
            <div
              key={rev.name}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4 shadow-sm"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed italic">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="font-bold text-sm text-slate-900 dark:text-white">{rev.name}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{rev.role}</div>
                <div className="text-xs text-secondary font-mono font-medium mt-0.5">{rev.car}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LOCATION & WORKSHOP INFO */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-base">
              <MapPin className="w-5 h-5 text-accent" />
              <span>Lokasi Workshop</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Jl. Sultan Iskandar Muda No. 88, Kebayoran Lama, Jakarta Selatan 12240 (5 Menit dari Gandaria City / Pondok Indah).
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-base">
              <Clock className="w-5 h-5 text-secondary" />
              <span>Jam Operasional</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Senin – Sabtu: 08:00 – 18:00 WIB <br />
              Minggu: Khusus Reservasi & Penjemputan Towing Darurat.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-base">
              <Phone className="w-5 h-5 text-emerald-500" />
              <span>Kontak Cepat Workshop</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Hotline / WhatsApp: <span className="text-slate-900 dark:text-white font-bold font-mono">0896-3659-7402</span> <br />
              Email Service: <span className="text-slate-600 dark:text-slate-300">service@garasiplus.id</span>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
