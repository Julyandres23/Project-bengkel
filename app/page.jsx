'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Wrench,
  ShieldCheck,
  Cpu,
  Car,
  Bike,
  Sparkles,
  Calendar,
  ChevronRight,
  Star,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  Award,
  Zap,
} from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function Home() {
  const [selectedTab, setSelectedTab] = useState('ALL');

  const stats = [
    { label: 'Supercar & Luxury Serviced', value: '2,400+', icon: Car },
    { label: 'Mekanik Sertifikasi Dealer', value: '18 Master', icon: Award },
    { label: 'Tingkat Kepuasan Pelanggan', value: '99.4%', icon: Star },
    { label: 'Garansi Servis Resmi', value: '6 Bulan', icon: ShieldCheck },
  ];

  const popularServices = [
    {
      title: 'Supercar Synthetic Oil & Multi-Point Inspection',
      category: 'MAINTENANCE',
      price: 'Rp 1.850.000',
      time: '60 Menit',
      desc: 'Penggantian oli Mobil 1 Synthetic + Filter OEM Porsche/BMW/Ducati + multi-point check 50 titik presisi.',
      img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'ECU Scanning Dealer Level & Dyno Calibration',
      category: 'PERFORMANCE',
      price: 'Rp 1.250.000',
      time: '90 Menit',
      desc: 'Diagnosa error code tingkat lanjut, re-kalibrasi pembakaran, dan tuning efisiensi bahan bakar.',
      img: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: 'Brembo Brake Replacement & Disc Rotor Skimming',
      category: 'BRAKES',
      price: 'Rp 2.450.000',
      time: '120 Menit',
      desc: 'Penggantian kampas rem keramik Brembo presisi tinggi & bubut halus rotor disc bebas getaran.',
      img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&auto=format&fit=crop&q=80',
    },
    {
      title: '9H Nano Ceramic Coating 3-Layer Protection',
      category: 'DETAILING',
      price: 'Rp 4.800.000',
      time: '360 Menit',
      desc: 'Paint correction 3-stage, eliminasi baret halus, dan perlindungan kilau hydrofobik garansi 3 tahun.',
      img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?w=600&auto=format&fit=crop&q=80',
    },
  ];

  const reviews = [
    {
      name: 'Budi Santoso',
      car: 'Porsche 911 GT3 RS',
      rating: 5,
      comment: 'Servis rem Brembo dan penggantian oli sangat cepat. Sistem live tracker timeline di HP sangat transparan!',
    },
    {
      name: 'Dian Sastrowardoyo',
      car: 'BMW M4 Competition',
      rating: 5,
      comment: 'Hasil Ceramic Coating luar biasa mengkilap. Tempatnya seperti garasi Porsche di Jerman, sangat mewah!',
    },
    {
      name: 'Reza Rahadian',
      car: 'Ducati Panigale V4 S',
      rating: 5,
      comment: 'Sangat rekomendasikan untuk motor superbike. Mekanik ngerti detail torsi baut spesifikasi pabrikan.',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-4">
        {/* Animated Gradient Background Glow */}
        <div className="absolute inset-0 bg-porsche-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-secondary/30 via-accent/20 to-emerald-500/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-secondary/30 text-secondary dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest"
          >
            <Sparkles className="w-4 h-4 text-accent animate-pulse" />
            <span>The Pinnacle of Vehicle Care</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]"
          >
            Presisi Tinggi untuk <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-secondary via-blue-400 to-accent bg-clip-text text-transparent">
              Mobil & Sepeda Motor Mewah Anda
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-base sm:text-xl text-slate-600 dark:text-slate-400 font-normal leading-relaxed"
          >
            Nikmati layanan workshop standar dealer resmi supercar dengan transparansi pengerjaan real-time timeline, mekanik bersertifikasi, dan garansi penuh.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-4"
          >
            <Link href="/customer/book">
              <Button size="lg" variant="primary" icon={Calendar}>
                Reservasi Jadwal Servis
              </Button>
            </Link>
            <Link href="#services">
              <Button size="lg" variant="outline" icon={Wrench}>
                Lihat Katalog Layanan
              </Button>
            </Link>
          </motion.div>

          {/* Hero Feature Badges */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {stats.map((st, i) => (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-center"
              >
                <div className="text-2xl font-black text-slate-900 dark:text-white mb-0.5">{st.value}</div>
                <div className="text-xs text-slate-500 font-medium">{st.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 px-4 bg-slate-100/50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-secondary">Katalog Layanan Premium</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Perawatan Komprehensif Bergaransi</h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Setiap pengerjaan menggunakan suku cadang original OEM dan peralatan diagnosa komputer tercanggih.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularServices.map((srv, idx) => (
              <Card key={srv.title} className="flex flex-col justify-between overflow-hidden group">
                <div>
                  <div className="relative h-48 rounded-xl overflow-hidden mb-4">
                    <img
                      src={srv.img}
                      alt={srv.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-accent border border-slate-800">
                      {srv.category}
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2 leading-snug">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 line-clamp-3">
                    {srv.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-slate-400 font-medium">Estimasi Harga</div>
                    <div className="text-base font-extrabold text-secondary dark:text-blue-400 font-mono">{srv.price}</div>
                  </div>
                  <Link href="/customer/book">
                    <Button size="sm" variant="outline">
                      Pesan
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 px-4 max-w-7xl mx-auto w-full space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-extrabold uppercase tracking-widest text-accent">Mengapa GARASI+?</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Standar Garasi Luxury Kelas Dunia
            </h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
              Kami memadukan kenyamanan executive lounge dengan keahlian mekanik bersertifikat Eropa. Kendaraan Anda ditangani dengan perhatian penuh pada setiap torsi baut dan kebersihan fisik.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-secondary/10 text-secondary shrink-0">
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">Real-Time Progress Timeline</h4>
                  <p className="text-xs text-slate-500">Pantau proses perbaikan kendaraan Anda langsung dari smartphone lengkap dengan foto mekanik.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-500 shrink-0">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">Garansi Suku Cadang Original 100%</h4>
                  <p className="text-xs text-slate-500">Jaminan jaminan garansi penggantian baru jika terjadi cacat pabrikan pada spare part.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=1000"
              alt="Luxury Workshop Garage"
              className="rounded-3xl shadow-luxury dark:shadow-luxury-dark border border-slate-200 dark:border-slate-800 object-cover h-[450px] w-full"
            />
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="py-20 px-4 bg-slate-100/50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-500">Testimoni Pelanggan</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Dipercaya Penggemar Automotive</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <Card key={rev.name} className="p-6 space-y-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  "{rev.comment}"
                </p>
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
                  <div className="font-bold text-slate-900 dark:text-white text-sm">{rev.name}</div>
                  <div className="text-xs text-secondary font-medium">{rev.car}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BOOKING SECTION */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto glass-card rounded-3xl p-8 sm:p-14 text-center space-y-6 relative overflow-hidden border border-secondary/30">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-secondary/20 rounded-full blur-3xl pointer-events-none" />
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
            Siapkan Kendaraan Anda untuk Performa Maksimal
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Pesan slot waktu servis online hanya dalam 2 menit tanpa antre di bengkel.
          </p>
          <div className="pt-4">
            <Link href="/customer/book">
              <Button size="lg" variant="primary" icon={Calendar}>
                Book Service Sekarang
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
