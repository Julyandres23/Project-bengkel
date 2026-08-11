'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Wrench, Camera, CheckSquare, Save, Search, Check } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';

export default function AdminRepairsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);

  // Form Workstation state
  const [inspectionReport, setInspectionReport] = useState('');
  const [mechanicNotes, setMechanicNotes] = useState('');
  const [beforeImage, setBeforeImage] = useState('');
  const [afterImage, setAfterImage] = useState('');
  const [checklist, setChecklist] = useState([
    { item: 'Cek Ketinggian Oli Mesin & Filter', done: true },
    { item: 'Cek Sistem Pengereman & Minyak Rem', done: true },
    { item: 'Cek Tekanan Angin & Kondisi Ban (32 PSI)', done: true },
    { item: 'Skimming Disc Rotor Presisi', done: true },
    { item: 'Road Test & Quality Assurance Pass', done: false },
  ]);

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.get('/api/bookings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setBookings(res.data.bookings);
        if (res.data.bookings.length > 0) {
          selectBookingItem(res.data.bookings[0]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const selectBookingItem = async (b) => {
    setSelectedBooking(b);
    try {
      const res = await axios.get(`/api/repairs/${b.id}`);
      if (res.data.success && res.data.repairNote) {
        const note = res.data.repairNote;
        setInspectionReport(note.inspectionReport || '');
        setMechanicNotes(note.mechanicNotes || '');
        setBeforeImage(note.beforeImage || '');
        setAfterImage(note.afterImage || '');
        if (note.checklist) {
          try { setChecklist(JSON.parse(note.checklist)); } catch (e) {}
        }
      } else {
        setInspectionReport('');
        setMechanicNotes('');
        setBeforeImage('https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=600');
        setAfterImage('https://images.unsplash.com/photo-1600706432523-991147a4fb2e?w=600');
      }
    } catch (e) {}
  };

  const toggleChecklist = (idx) => {
    const updated = [...checklist];
    updated[idx].done = !updated[idx].done;
    setChecklist(updated);
  };

  const handleSaveNote = async () => {
    if (!selectedBooking) return;
    setSaving(true);
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.post(
        `/api/repairs/${selectedBooking.id}`,
        { inspectionReport, mechanicNotes, beforeImage, afterImage, checklist },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        toast.success('Catatan perbaikan & foto berhasil disimpan!');
      }
    } catch (err) {
      toast.error('Gagal menyimpan workstation note');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminSidebar>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Workstation Inspeksi & Perbaikan Mekanik
          </h1>
          <p className="text-sm text-slate-400">
            Kelola checklist QC 50-titik, unggah foto perbaikan before & after, serta buat instruksi mekanik.
          </p>
        </div>

        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Active Booking Selector */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase text-slate-400">Daftar Pengerjaan Aktif</h3>
              <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-1">
                {bookings.map((b) => {
                  const isSelected = selectedBooking?.id === b.id;
                  return (
                    <div
                      key={b.id}
                      onClick={() => selectBookingItem(b)}
                      className={`p-4 rounded-2xl cursor-pointer border transition-all ${
                        isSelected
                          ? 'bg-secondary/10 border-secondary shadow-glow-blue'
                          : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-slate-400">{b.bookingNumber}</span>
                        <span className="text-[10px] font-bold text-accent font-mono">{b.vehicle?.plateNumber}</span>
                      </div>
                      <h4 className="font-bold text-white text-sm mt-1">{b.vehicle?.brand} {b.vehicle?.model}</h4>
                      <p className="text-xs text-slate-400">Mekanik: {b.mechanicName || 'Team'}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Workstation Form */}
            {selectedBooking ? (
              <div className="lg:col-span-2 glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div>
                    <h3 className="font-extrabold text-xl text-white">
                      Workstation: {selectedBooking.vehicle?.brand} {selectedBooking.vehicle?.model}
                    </h3>
                    <p className="text-xs text-secondary font-mono">
                      No. Booking: {selectedBooking.bookingNumber} | Customer: {selectedBooking.customer?.user?.name}
                    </p>
                  </div>
                  <Button variant="primary" icon={Save} isLoading={saving} onClick={handleSaveNote}>
                    Simpan Laporan
                  </Button>
                </div>

                {/* Checklist Inspection */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                    <span>Checklist Inspeksi Standar Dealer (Multi-Point Check)</span>
                  </h4>
                  <div className="space-y-2">
                    {checklist.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => toggleChecklist(idx)}
                        className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer transition-colors ${
                          item.done
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                            : 'bg-slate-900 border-slate-800 text-slate-400'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold border ${
                            item.done ? 'bg-emerald-500 text-white border-emerald-500' : 'border-slate-600'
                          }`}
                        >
                          {item.done && '✓'}
                        </div>
                        <span className="text-xs font-semibold">{item.item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notes Input */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">Laporan Diagnosa Awal</label>
                    <textarea
                      rows={4}
                      value={inspectionReport}
                      onChange={(e) => setInspectionReport(e.target.value)}
                      placeholder="Tuliskan temuan fisik atau error code saat diagnosa awal..."
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5">Catatan Pengerjaan Mekanik</label>
                    <textarea
                      rows={4}
                      value={mechanicNotes}
                      onChange={(e) => setMechanicNotes(e.target.value)}
                      placeholder="Instruksi spesifik, torsi baut, atau spare part yang diganti..."
                      className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-secondary"
                    />
                  </div>
                </div>

                {/* Before / After Photo URLs */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-accent" />
                    <span>Upload Foto Dokumentasi (Before & After Photos)</span>
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Foto Sebelum (Before Image URL)"
                      placeholder="https://..."
                      value={beforeImage}
                      onChange={(e) => setBeforeImage(e.target.value)}
                    />
                    <Input
                      label="Foto Sesudah (After Image URL)"
                      placeholder="https://..."
                      value={afterImage}
                      onChange={(e) => setAfterImage(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </AdminSidebar>
  );
}
