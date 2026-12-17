'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import {
  Car,
  Bike,
  Wrench,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronRight,
  ShieldCheck,
  Sparkles,
  Zap,
  CreditCard,
  MessageCircle,
  FileText,
  Check,
  Sliders,
  AlertCircle,
} from 'lucide-react';
import CustomerNav from '@/components/layout/CustomerNav';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import PaymentModal from '@/components/shared/PaymentModal';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import { formatIDR } from '@/lib/utils';

export default function BookServicePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [vehicles, setVehicles] = useState([]);
  const [services, setServices] = useState([]);

  // Selected or custom vehicle state
  const [vehicleMode, setVehicleMode] = useState('preset'); // 'existing' | 'preset' | 'custom'
  const [selectedVehicleId, setSelectedVehicleId] = useState('');
  
  // Custom / editable vehicle inputs
  const [vehicleType, setVehicleType] = useState('CAR');
  const [vehicleBrand, setVehicleBrand] = useState('Porsche');
  const [vehicleModel, setVehicleModel] = useState('911 Carrera S');
  const [vehiclePlate, setVehiclePlate] = useState('B 911 PAS');

  // Booking selections
  const [selectedServices, setSelectedServices] = useState([]);
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().slice(0, 10);
  });
  const [timeSlot, setTimeSlot] = useState('10:30 AM');
  const [notes, setNotes] = useState('');

  // Modals state
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [createdInvoice, setCreatedInvoice] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Vehicle Quick Presets
  const vehiclePresets = [
    {
      id: 'pre_vario',
      name: 'Honda Vario / Matic',
      brand: 'Honda',
      model: 'Vario 160',
      type: 'MOTORCYCLE',
      plate: 'B 3456 VAR',
      icon: Bike,
    },
    {
      id: 'pre_nmax',
      name: 'Yamaha Superbike / NMAX',
      brand: 'Yamaha',
      model: 'NMAX 155 Connected',
      type: 'MOTORCYCLE',
      plate: 'B 911 PAS',
      icon: Bike,
    },
    {
      id: 'pre_porsche',
      name: 'Porsche 911 Carrera',
      brand: 'Porsche',
      model: '911 Carrera S',
      type: 'CAR',
      plate: 'B 911 PAS',
      icon: Car,
    },
    {
      id: 'pre_bmw',
      name: 'BMW M4 Competition',
      brand: 'BMW',
      model: 'M4 Competition G82',
      type: 'CAR',
      plate: 'B 1234 GRS',
      icon: Car,
    },
  ];

  // Time slots
  const timeSlots = [
    { slot: '09:00 AM', label: 'Pagi - Ready Bay 1' },
    { slot: '10:30 AM', label: 'Pagi - Terfavorit' },
    { slot: '01:00 PM', label: 'Siang - Ready Bay 2' },
    { slot: '02:30 PM', label: 'Siang - Ready Bay 3' },
    { slot: '04:00 PM', label: 'Sore - Fast Track' },
  ];

  // Popular bundled packages
  const servicePackages = [
    {
      id: 'pkg_routine',
      title: '⚡ Servis Rutin & Multi-Point 50 Titik',
      subtitle: 'Ganti Oli Synthetic + Multi-Point Check + Diagnostik Komputer',
      price: 1850000,
      serviceIds: ['srv_01'],
      tag: 'Paling Populer',
    },
    {
      id: 'pkg_tuneup',
      title: '🏎️ Tune Up Mesin & Dyno Scan',
      subtitle: 'Diagnosa Dealer Level + Kalibrasi ECU + Servis Sistem Injeksi',
      price: 1250000,
      serviceIds: ['srv_02'],
      tag: 'Rekomendasi',
    },
    {
      id: 'pkg_brakes',
      title: '🛑 Pengereman Presisi Brembo',
      subtitle: 'Kampas Rem Brembo + Skimming Rotor Disc + Flush Cairan Rem',
      price: 2450000,
      serviceIds: ['srv_03'],
      tag: 'Safety Grade A',
    },
    {
      id: 'pkg_detailing',
      title: '✨ Detailing & 9H Nano Ceramic Coating',
      subtitle: 'Paint Correction 3-Stage + Proteksi Kilau Body Garansi 3 Tahun',
      price: 4800000,
      serviceIds: ['srv_04'],
      tag: 'Luxury Glow',
    },
  ];

  useEffect(() => {
    // Ensure demo token exists so guest users never encounter 401
    let token = localStorage.getItem('garasi_token');
    if (!token) {
      token = 'demo-token-customer';
      localStorage.setItem('garasi_token', token);
      localStorage.setItem(
        'garasi_user',
        JSON.stringify({
          id: 'usr_02',
          name: 'Budi Santoso',
          email: 'budi@gmail.com',
          role: 'CUSTOMER',
          phone: '0896-3659-7402',
        })
      );
    }

    fetchInitialData(token);
  }, []);

  const fetchInitialData = async (token) => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [vehRes, srvRes] = await Promise.all([
        axios.get('/api/vehicles', { headers }).catch(() => ({ data: { success: false, vehicles: [] } })),
        axios.get('/api/services').catch(() => ({ data: { success: false, services: [] } })),
      ]);

      if (vehRes.data?.success && vehRes.data.vehicles?.length > 0) {
        setVehicles(vehRes.data.vehicles);
        const first = vehRes.data.vehicles[0];
        setSelectedVehicleId(first.id);
        setVehicleBrand(first.brand);
        setVehicleModel(first.model);
        setVehiclePlate(first.plateNumber);
        setVehicleType(first.type || 'CAR');
        setVehicleMode('existing');
      }

      if (srvRes.data?.success && srvRes.data.services?.length > 0) {
        setServices(srvRes.data.services);
        // Default select the first popular service
        setSelectedServices([srvRes.data.services[0]]);
      } else {
        // Fallback default
        setSelectedServices([
          {
            id: 'srv_01',
            name: 'Servis Berkala & Ganti Oli Full Synthetic Motul 300V',
            price: 1850000,
            estimatedMinutes: 90,
          },
        ]);
      }
    } catch (err) {
      console.warn('Booking init warning:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyPreset = (pre) => {
    setVehicleMode('preset');
    setSelectedVehicleId('');
    setVehicleBrand(pre.brand);
    setVehicleModel(pre.model);
    setVehiclePlate(pre.plate);
    setVehicleType(pre.type);
    toast.success(`Kendaraan ${pre.name} dipilih!`);
  };

  const handleSelectExistingVehicle = (v) => {
    setVehicleMode('existing');
    setSelectedVehicleId(v.id);
    setVehicleBrand(v.brand);
    setVehicleModel(v.model);
    setVehiclePlate(v.plateNumber);
    setVehicleType(v.type || 'CAR');
  };

  const handleApplyPackage = (pkg) => {
    const matched = services.filter((s) => pkg.serviceIds.includes(s.id));
    if (matched.length > 0) {
      setSelectedServices(matched);
      toast.success(`Paket "${pkg.title}" terpilih!`);
    } else {
      setSelectedServices([
        {
          id: pkg.serviceIds[0] || 'srv_01',
          name: pkg.title,
          price: pkg.price,
          estimatedMinutes: 90,
        },
      ]);
      toast.success(`Paket "${pkg.title}" terpilih!`);
    }
  };

  const toggleService = (srv) => {
    if (selectedServices.find((s) => s.id === srv.id)) {
      if (selectedServices.length === 1) {
        toast.error('Pilih minimal 1 jenis layanan servis');
        return;
      }
      setSelectedServices(selectedServices.filter((s) => s.id !== srv.id));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const setDatePreset = (daysFromNow) => {
    const target = new Date();
    target.setDate(target.getDate() + daysFromNow);
    setDate(target.toISOString().slice(0, 10));
  };

  const subtotal = selectedServices.reduce((sum, s) => sum + (s.price || 0), 0);
  const tax = Math.round(subtotal * 0.11);
  const totalAmount = subtotal + tax;

  const handleConfirmBooking = async () => {
    if (!vehicleBrand.trim() || !vehicleModel.trim() || !vehiclePlate.trim()) {
      toast.error('Harap lengkapi merek, model, dan plat nomor kendaraan');
      return;
    }
    if (selectedServices.length === 0) {
      toast.error('Pilih minimal 1 jenis layanan servis');
      return;
    }

    setSubmitting(true);
    try {
      let token = localStorage.getItem('garasi_token') || 'demo-token-customer';

      const payload = {
        vehicleId: selectedVehicleId || undefined,
        customVehicle: {
          brand: vehicleBrand.trim(),
          model: vehicleModel.trim(),
          plateNumber: vehiclePlate.toUpperCase().trim(),
          type: vehicleType,
          year: 2024,
          color: 'Hitam',
        },
        serviceIds: selectedServices.map((s) => s.id),
        date,
        timeSlot,
        notes,
      };

      const res = await axios.post('/api/bookings', payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data?.success) {
        setConfirmedBooking(res.data.booking);
        setCreatedInvoice(res.data.invoice);
        setShowSuccessModal(true);
        toast.success('Tiket reservasi berhasil diterbitkan!');
      } else {
        toast.error(res.data?.message || 'Gagal memproses booking');
      }
    } catch (err) {
      console.error('Booking error:', err);
      toast.error('Gagal memproses reservasi. Coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <CustomerNav>
        <div className="max-w-4xl mx-auto py-8">
          <LoadingSkeleton rows={5} />
        </div>
      </CustomerNav>
    );
  }

  return (
    <CustomerNav>
      <div className="max-w-4xl mx-auto space-y-8 pb-16">
        {/* Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Booking Cepat & Praktis (1 Halaman)
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Reservasi Servis Kendaraan
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Pilih kendaraan, paket servis yang dibutuhkan, serta jadwal kedatangan. Tiket servis langsung terbit seketika.
          </p>
        </div>

        {/* STEP 1: KENDARAAN */}
        <div className="glass-card p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center font-black text-sm">
                1
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Data Kendaraan yang Akan Diservis
                </h2>
                <p className="text-xs text-slate-500">Pilih dari tombol cepat atau ketik sendiri kendaraan Anda.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setVehicleType('CAR')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  vehicleType === 'CAR'
                    ? 'bg-secondary text-white shadow-glow-blue'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Car className="w-3.5 h-3.5" /> Mobil
              </button>
              <button
                type="button"
                onClick={() => setVehicleType('MOTORCYCLE')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  vehicleType === 'MOTORCYCLE'
                    ? 'bg-secondary text-white shadow-glow-blue'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                <Bike className="w-3.5 h-3.5" /> Motor
              </button>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Pilihan Cepat Populer:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {vehiclePresets.map((pre) => {
                const isSelected =
                  vehicleBrand === pre.brand && vehicleModel === pre.model && vehicleMode === 'preset';
                const IconComponent = pre.icon;
                return (
                  <button
                    key={pre.id}
                    type="button"
                    onClick={() => handleApplyPreset(pre)}
                    className={`p-3 rounded-2xl text-left border transition-all flex items-center gap-2.5 ${
                      isSelected
                        ? 'border-secondary bg-secondary/10 dark:bg-secondary/15 text-secondary shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 bg-white dark:bg-slate-900/60 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 shrink-0 opacity-80" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{pre.name}</p>
                      <p className="text-[10px] font-mono text-slate-400 truncate">{pre.plate}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Existing vehicles if user has registered some */}
          {vehicles.length > 0 && (
            <div className="space-y-2 pt-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                Atau Pilih dari Garasi Saya:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {vehicles.map((v) => {
                  const isSelected = selectedVehicleId === v.id && vehicleMode === 'existing';
                  return (
                    <div
                      key={v.id}
                      onClick={() => handleSelectExistingVehicle(v)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-secondary bg-secondary/10 dark:bg-secondary/15 shadow-sm'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-400 bg-white dark:bg-slate-900/50'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {v.type === 'MOTORCYCLE' ? (
                          <Bike className="w-6 h-6 text-secondary shrink-0" />
                        ) : (
                          <Car className="w-6 h-6 text-secondary shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-slate-900 dark:text-white text-xs truncate">
                            {v.brand} {v.model}
                          </p>
                          <p className="text-[11px] font-mono text-secondary font-bold">{v.plateNumber}</p>
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] border shrink-0 ${
                          isSelected ? 'bg-secondary text-white border-secondary' : 'border-slate-400'
                        }`}
                      >
                        {isSelected && '✓'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Editable / Direct Input Fields */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 space-y-3">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-secondary" />
              Sesuaikan Detail Kendaraan (Langsung Otomatis Terhubung ke Booking):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Merek (Brand)</label>
                <input
                  type="text"
                  value={vehicleBrand}
                  onChange={(e) => {
                    setVehicleBrand(e.target.value);
                    setVehicleMode('custom');
                    setSelectedVehicleId('');
                  }}
                  placeholder="Contoh: Honda / Yamaha / Porsche"
                  className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Model / Tipe</label>
                <input
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => {
                    setVehicleModel(e.target.value);
                    setVehicleMode('custom');
                    setSelectedVehicleId('');
                  }}
                  placeholder="Contoh: Vario 160 / NMAX / 911"
                  className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-400 mb-1">Plat Nomor Polisi</label>
                <input
                  type="text"
                  value={vehiclePlate}
                  onChange={(e) => {
                    setVehiclePlate(e.target.value.toUpperCase());
                    setVehicleMode('custom');
                    setSelectedVehicleId('');
                  }}
                  placeholder="Contoh: B 911 PAS"
                  className="w-full px-3 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-mono font-black uppercase text-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        {/* STEP 2: PILIH LAYANAN */}
        <div className="glass-card p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center font-black text-sm">
                2
              </div>
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Pilih Paket Servis & Pekerjaan
                </h2>
                <p className="text-xs text-slate-500">Pilih 1 paket rekomendasi cepat atau pilih satuan di bawah.</p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary/10 text-secondary font-mono">
              {selectedServices.length} Layanan Terpilih
            </span>
          </div>

          {/* Quick Bundles */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-secondary flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              Paket Rekomendasi 1-Klik:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {servicePackages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => handleApplyPackage(pkg)}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-secondary cursor-pointer transition-all flex flex-col justify-between gap-3 group"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-secondary transition-colors">
                        {pkg.title}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary/10 text-secondary border border-secondary/20 shrink-0">
                        {pkg.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2">{pkg.subtitle}</p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-secondary font-black text-sm font-mono">{formatIDR(pkg.price)}</span>
                    <span className="text-[11px] font-bold text-slate-400 group-hover:text-secondary flex items-center gap-1">
                      Pilih Paket <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Available Individual Services */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
              Daftar Layanan Tersedia (Bisa Pilih Lebih dari Satu):
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {services.map((srv) => {
                const isSelected = selectedServices.some((s) => s.id === srv.id);
                return (
                  <div
                    key={srv.id}
                    onClick={() => toggleService(srv)}
                    className={`p-4 rounded-2xl cursor-pointer border transition-all flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'border-secondary bg-secondary/10 dark:bg-secondary/15 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/40 hover:border-slate-400'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm leading-tight">
                        {srv.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-2">{srv.description}</p>
                      <div className="flex items-center gap-2 pt-1 font-mono text-[11px]">
                        <span className="text-secondary font-black">{formatIDR(srv.price)}</span>
                        <span className="text-slate-400">• ~{srv.estimatedMinutes} Menit</span>
                      </div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] border shrink-0 mt-0.5 ${
                        isSelected ? 'bg-secondary text-white border-secondary' : 'border-slate-400'
                      }`}
                    >
                      {isSelected && '✓'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* STEP 3: JADWAL & WAKTU KEDATANGAN */}
        <div className="glass-card p-6 sm:p-7 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div className="w-8 h-8 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center font-black text-sm">
              3
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
                Jadwal & Waktu Kedatangan
              </h2>
              <p className="text-xs text-slate-500">Pilih tanggal dan slot jam kedatangan ke bengkel.</p>
            </div>
          </div>

          {/* Quick Date Presets */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase text-slate-400">Pilih Hari Kedatangan:</label>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setDatePreset(0)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all"
              >
                ⚡ Hari Ini
              </button>
              <button
                type="button"
                onClick={() => setDatePreset(1)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold border-2 border-secondary bg-secondary/10 text-secondary transition-all"
              >
                ⭐ Besok (Rekomendasi)
              </button>
              <button
                type="button"
                onClick={() => setDatePreset(2)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 hover:border-secondary transition-all"
              >
                Lusa
              </button>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-xs focus:ring-2 focus:ring-secondary focus:outline-none"
              />
            </div>
          </div>

          {/* Time Slot Buttons */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase text-slate-400">Slot Jam Tersedia (Alokasi Bay):</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {timeSlots.map((item) => {
                const isSelected = timeSlot === item.slot;
                return (
                  <button
                    key={item.slot}
                    type="button"
                    onClick={() => setTimeSlot(item.slot)}
                    className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between gap-1 ${
                      isSelected
                        ? 'bg-secondary text-white border-secondary shadow-glow-blue'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-secondary'
                    }`}
                  >
                    <span className="font-mono text-xs sm:text-sm font-extrabold">{item.slot}</span>
                    <span className={`text-[10px] truncate ${isSelected ? 'text-white/80' : 'text-slate-400'}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Special Notes (Optional) */}
          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase text-slate-400">
              Catatan Keluhan / Permintaan Khusus (Opsional):
            </label>
            <textarea
              rows={2}
              placeholder="Contoh: Ada suara mendecit saat pengereman atau getaran pada kecepatan tinggi..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
        </div>

        {/* STEP 4: RINGKASAN & 1-KLIK PESAN */}
        <div className="glass-card p-6 sm:p-7 rounded-3xl border-2 border-secondary/40 bg-gradient-to-br from-secondary/5 via-transparent to-transparent space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-secondary">
                Konfirmasi Instan
              </span>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                Ringkasan Pemesanan Servis
              </h2>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block">Jadwal Reservasi</span>
              <span className="font-mono font-bold text-xs sm:text-sm text-secondary">
                {date} • {timeSlot}
              </span>
            </div>
          </div>

          {/* Vehicle and Services Recap */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                Kendaraan yang Didaftarkan:
              </span>
              <div className="flex items-center gap-3">
                {vehicleType === 'MOTORCYCLE' ? (
                  <Bike className="w-6 h-6 text-secondary shrink-0" />
                ) : (
                  <Car className="w-6 h-6 text-secondary shrink-0" />
                )}
                <div>
                  <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">
                    {vehicleBrand || 'Merek'} {vehicleModel || 'Model'}
                  </h4>
                  <span className="font-mono text-secondary font-black">{vehiclePlate || 'B XXXX'}</span>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                Rincian Layanan ({selectedServices.length}):
              </span>
              <div className="space-y-1 max-h-24 overflow-y-auto pr-1">
                {selectedServices.map((s) => (
                  <div key={s.id} className="flex justify-between items-center text-[11px]">
                    <span className="text-slate-700 dark:text-slate-300 truncate max-w-[180px]">{s.name}</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white shrink-0">
                      {formatIDR(s.price || 0)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Total Cost Breakdown */}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5 font-mono text-xs">
            <div className="flex justify-between text-slate-500">
              <span>Subtotal Layanan:</span>
              <span>{formatIDR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-500">
              <span>PPN 11%:</span>
              <span>{formatIDR(tax)}</span>
            </div>
            <div className="flex justify-between items-center text-slate-900 dark:text-white text-base sm:text-xl font-black pt-2 border-t border-slate-200 dark:border-slate-800">
              <span className="font-sans font-extrabold">Total Estimasi:</span>
              <span className="text-secondary">{formatIDR(totalAmount)}</span>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3 text-xs text-emerald-500 dark:text-emerald-400">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>Garansi pengerjaan 6 bulan & suku cadang orisinal pabrikan 100%.</span>
          </div>

          {/* ONE-CLICK ACTION BUTTON */}
          <Button
            variant="accent"
            size="lg"
            isLoading={submitting}
            icon={CheckCircle2}
            className="w-full py-4 text-base font-black shadow-glow-orange"
            onClick={handleConfirmBooking}
          >
            ⚡ Pesan Tiket Servis Sekarang
          </Button>
        </div>

        {/* BOOKING SUCCESS MODAL */}
        <Modal
          isOpen={showSuccessModal}
          onClose={() => {
            setShowSuccessModal(false);
            router.push('/customer/bookings');
          }}
          title="Tiket Reservasi Berhasil Diterbitkan!"
          maxWidth="max-w-lg"
        >
          {confirmedBooking && (
            <div className="space-y-6 text-center py-2">
              <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold text-slate-400 uppercase">
                  Nomor Tiket Reservasi
                </span>
                <h3 className="text-2xl font-black text-secondary font-mono tracking-wider">
                  {confirmedBooking.bookingNumber}
                </h3>
                <p className="text-xs text-slate-400">
                  Jadwal Kedatangan:{' '}
                  <span className="font-bold text-white">
                    {confirmedBooking.date} ({confirmedBooking.timeSlot})
                  </span>
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-left space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-400">Kendaraan:</span>
                  <span className="font-bold text-white">
                    {confirmedBooking.vehicle?.brand} {confirmedBooking.vehicle?.model}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Plat Nomor:</span>
                  <span className="text-secondary font-bold">{confirmedBooking.vehicle?.plateNumber}</span>
                </div>
                <div className="flex justify-between border-t border-slate-800 pt-2 font-bold">
                  <span className="text-slate-400">Total Tagihan:</span>
                  <span className="text-emerald-400">
                    {formatIDR(createdInvoice?.grandTotal || confirmedBooking.totalAmount)}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <Button
                  variant="accent"
                  size="lg"
                  className="w-full font-bold"
                  icon={CreditCard}
                  onClick={() => {
                    setShowSuccessModal(false);
                    setShowPaymentModal(true);
                  }}
                >
                  Bayar Sekarang (QRIS / Bank VA)
                </Button>

                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="primary"
                    className="w-full text-xs"
                    icon={FileText}
                    onClick={() => router.push('/customer/bookings')}
                  >
                    Lihat Riwayat Booking
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs"
                    icon={MessageCircle}
                    onClick={() => {
                      const msg = `Halo GARASI+, saya telah memesan tiket reservasi ${confirmedBooking.bookingNumber} untuk ${confirmedBooking.vehicle?.brand} ${confirmedBooking.vehicle?.model} (${confirmedBooking.vehicle?.plateNumber}) pada ${confirmedBooking.date}. Mohon alokasikan bay servisnya. Terima kasih.`;
                      window.open(`https://wa.me/6289636597402?text=${encodeURIComponent(msg)}`, '_blank');
                    }}
                  >
                    Chat Hotline
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Modal>

        {/* Immediate Payment Modal */}
        <PaymentModal
          isOpen={showPaymentModal}
          onClose={() => {
            setShowPaymentModal(false);
            router.push('/customer/bookings');
          }}
          invoice={createdInvoice}
          onPaymentSuccess={() => {
            setTimeout(() => {
              setShowPaymentModal(false);
              router.push('/customer/invoices');
            }, 1800);
          }}
        />
      </div>
    </CustomerNav>
  );
}
