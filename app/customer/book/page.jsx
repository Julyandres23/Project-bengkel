'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import {
  Car,
  Wrench,
  Calendar,
  Clock,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  Plus,
} from 'lucide-react';
import CustomerNav from '@/components/layout/CustomerNav';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import { formatIDR } from '@/lib/utils';

export default function BookServiceWizardPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [vehicles, setVehicles] = useState([]);
  const [services, setServices] = useState([]);

  // Booking Form selections
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [selectedServices, setSelectedServices] = useState([]);
  const [date, setDate] = useState('2026-07-30');
  const [timeSlot, setTimeSlot] = useState('10:00 AM');
  const [notes, setNotes] = useState('');

  const timeSlots = ['09:00 AM', '10:30 AM', '01:00 PM', '02:30 PM', '04:00 PM'];

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      const token = localStorage.getItem('garasi_token');
      const headers = { Authorization: `Bearer ${token}` };

      const [vehRes, srvRes] = await Promise.all([
        axios.get('/api/vehicles', { headers }),
        axios.get('/api/services'),
      ]);

      if (vehRes.data.success) {
        setVehicles(vehRes.data.vehicles);
        if (vehRes.data.vehicles.length > 0) setSelectedVehicle(vehRes.data.vehicles[0]);
      }
      if (srvRes.data.success) setServices(srvRes.data.services);
    } catch (err) {
      toast.error('Gagal mengambil data reservasi');
    } finally {
      setLoading(false);
    }
  };

  const toggleService = (srv) => {
    if (selectedServices.find((s) => s.id === srv.id)) {
      setSelectedServices(selectedServices.filter((s) => s.id !== srv.id));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const totalAmount = selectedServices.reduce((sum, s) => sum + s.price, 0);

  const handleCompleteBooking = async () => {
    if (!selectedVehicle) {
      toast.error('Harap pilih kendaraan');
      return;
    }
    if (selectedServices.length === 0) {
      toast.error('Pilih setidaknya 1 layanan');
      return;
    }

    setSubmitting(true);
    try {
      const token = localStorage.getItem('garasi_token');
      const payload = {
        vehicleId: selectedVehicle.id,
        serviceIds: selectedServices.map((s) => s.id),
        date,
        timeSlot,
        notes,
      };

      const res = await axios.post('/api/bookings', payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        toast.success('Jadwal servis berhasil dipesan!');
        router.push('/customer/bookings');
      }
    } catch (err) {
      toast.error('Gagal memproses booking');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <CustomerNav><LoadingSkeleton rows={4} /></CustomerNav>;

  return (
    <CustomerNav>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <span className="text-xs font-extrabold uppercase tracking-widest text-secondary">Service Booking Wizard</span>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Reservasi Jadwal Servis GARASI+
          </h1>
          <p className="text-sm text-slate-500">
            Proses 4-langkah mudah untuk menjadwalkan mekanik & alokasi bay kendaraan Anda.
          </p>
        </div>

        {/* Wizard Step Progress Indicator */}
        <div className="flex items-center justify-between glass-card p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
          {[
            { step: 1, title: 'Kendaraan' },
            { step: 2, title: 'Layanan' },
            { step: 3, title: 'Jadwal' },
            { step: 4, title: 'Konfirmasi' },
          ].map((st) => (
            <div key={st.step} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                  step === st.step
                    ? 'bg-secondary text-white ring-4 ring-secondary/20 shadow-glow-blue'
                    : step > st.step
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-400'
                }`}
              >
                {step > st.step ? '✓' : st.step}
              </div>
              <span className={`text-xs font-semibold hidden sm:inline ${step === st.step ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                {st.title}
              </span>
            </div>
          ))}
        </div>

        {/* STEP 1: Select Vehicle */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Langkah 1: Pilih Kendaraan dari Garasi Anda</h3>
            {vehicles.length === 0 ? (
              <div className="text-center p-8 glass-card rounded-2xl">
                <p className="text-slate-400 text-sm mb-4">Anda belum mendaftarkan kendaraan di garasi.</p>
                <Button variant="primary" icon={Plus} onClick={() => router.push('/customer/vehicles')}>
                  Tambah Kendaraan Dulu
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {vehicles.map((v) => {
                  const isSelected = selectedVehicle?.id === v.id;
                  return (
                    <div
                      key={v.id}
                      onClick={() => setSelectedVehicle(v)}
                      className={`p-5 rounded-2xl glass-card cursor-pointer border-2 transition-all flex items-center gap-4 ${
                        isSelected
                          ? 'border-secondary bg-secondary/5 dark:bg-secondary/10 shadow-glow-blue'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                      }`}
                    >
                      <img
                        src={v.photo || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800'}
                        alt={v.model}
                        className="w-20 h-16 rounded-xl object-cover"
                      />
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">{v.brand} {v.model}</h4>
                        <p className="text-xs text-secondary font-mono font-bold">{v.plateNumber}</p>
                        <p className="text-[11px] text-slate-500">{v.type === 'CAR' ? 'Mobil' : 'Motor'} | {v.year}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="flex justify-end pt-4">
              <Button
                variant="primary"
                disabled={!selectedVehicle}
                icon={ChevronRight}
                onClick={() => setStep(2)}
              >
                Lanjut ke Pilih Layanan
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Select Services */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Langkah 2: Pilih Layanan & Paket Pekerjaan</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((srv) => {
                const isSelected = selectedServices.some((s) => s.id === srv.id);
                return (
                  <div
                    key={srv.id}
                    onClick={() => toggleService(srv)}
                    className={`p-5 rounded-2xl glass-card cursor-pointer border-2 transition-all space-y-3 flex flex-col justify-between ${
                      isSelected
                        ? 'border-secondary bg-secondary/5 dark:bg-secondary/10 shadow-glow-blue'
                        : 'border-slate-200 dark:border-slate-800 hover:border-slate-400'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white text-base">{srv.name}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{srv.description}</p>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                          isSelected ? 'bg-secondary text-white border-secondary' : 'border-slate-400'
                        }`}
                      >
                        {isSelected && '✓'}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-800 text-xs font-mono">
                      <span className="text-slate-400">Durasi: {srv.estimatedMinutes} Min</span>
                      <span className="font-extrabold text-secondary dark:text-blue-400 text-sm">{formatIDR(srv.price)}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(1)} icon={ChevronLeft}>
                Kembali
              </Button>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Total ({selectedServices.length}): <span className="text-secondary font-mono">{formatIDR(totalAmount)}</span>
                </span>
                <Button
                  variant="primary"
                  disabled={selectedServices.length === 0}
                  icon={ChevronRight}
                  onClick={() => setStep(3)}
                >
                  Lanjut Pilih Waktu
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Pick Date & Time */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Langkah 3: Pilih Tanggal & Slot Jam</h3>
            <div className="glass-card p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Tanggal Kedatangan</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Slot Jam Tersedia</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {timeSlots.map((slot) => {
                    const isSelected = timeSlot === slot;
                    return (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTimeSlot(slot)}
                        className={`py-3 px-4 rounded-xl font-mono text-xs font-bold border transition-all ${
                          isSelected
                            ? 'bg-secondary text-white border-secondary shadow-glow-blue'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700 hover:border-secondary'
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Catatan Keluhan / Permintaan Khusus</label>
                <textarea
                  rows={3}
                  placeholder="misal: Ada bunyi decit halus saat pengereman atau harap ganti oli filter OEM"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(2)} icon={ChevronLeft}>
                Kembali
              </Button>
              <Button variant="primary" icon={ChevronRight} onClick={() => setStep(4)}>
                Tinjau Ringkasan
              </Button>
            </div>
          </motion.div>
        )}

        {/* STEP 4: Summary & Confirmation */}
        {step === 4 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Langkah 4: Konfirmasi Tiket Booking Servis</h3>

            <div className="glass-card p-8 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <h4 className="font-extrabold text-xl text-slate-900 dark:text-white">
                    {selectedVehicle?.brand} {selectedVehicle?.model}
                  </h4>
                  <p className="text-xs text-secondary font-mono font-bold">{selectedVehicle?.plateNumber}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Jadwal Kedatangan</span>
                  <span className="font-bold text-slate-900 dark:text-white text-sm font-mono">{date} - {timeSlot}</span>
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase text-slate-400">Rincian Layanan Dipilih</span>
                {selectedServices.map((srv) => (
                  <div key={srv.id} className="flex justify-between text-sm py-2 border-b border-slate-100 dark:border-slate-800/60">
                    <span className="font-medium text-slate-800 dark:text-slate-200">{srv.name}</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{formatIDR(srv.price)}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex justify-between items-center text-lg font-extrabold text-slate-900 dark:text-white border-t border-slate-200 dark:border-slate-800">
                <span>Total Estimasi Biaya</span>
                <span className="font-mono text-secondary text-2xl">{formatIDR(totalAmount)}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(3)} icon={ChevronLeft}>
                Kembali
              </Button>
              <Button
                variant="accent"
                size="lg"
                isLoading={submitting}
                icon={CheckCircle2}
                onClick={handleCompleteBooking}
              >
                Konfirmasi & Terbitkan Tiket
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </CustomerNav>
  );
}
