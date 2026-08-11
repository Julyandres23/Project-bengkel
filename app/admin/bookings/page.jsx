'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Calendar, CheckCircle2, XCircle, Wrench, UserCheck, Search, Filter } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import { formatIDR, formatDate, getStatusBadge } from '@/lib/utils';

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  // Filter & Search
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Dispatch Form State
  const [mechanicName, setMechanicName] = useState('');
  const [bayNumber, setBayNumber] = useState('Bay 01 - Supercar Lift');
  const [status, setStatus] = useState('CONFIRMED');
  const [submitting, setSubmitting] = useState(false);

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
      }
    } catch (err) {
      toast.error('Gagal mengambil daftar booking');
    } finally {
      setLoading(false);
    }
  };

  const handleOpenDispatchModal = (b) => {
    setSelectedBooking(b);
    setMechanicName(b.mechanicName || 'Master Mechanic Rian');
    setBayNumber(b.bayNumber || 'Bay 01 - Supercar Lift');
    setStatus(b.status === 'WAITING' ? 'CONFIRMED' : b.status);
    setModalOpen(true);
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();
    if (!selectedBooking) return;
    setSubmitting(true);
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.put(
        `/api/bookings/${selectedBooking.id}/status`,
        { status, mechanicName, bayNumber },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        toast.success('Status booking & alokasi mekanik berhasil diperbarui!');
        setModalOpen(false);
        fetchBookings();
      }
    } catch (err) {
      toast.error('Gagal memperbarui booking');
    } finally {
      setSubmitting(false);
    }
  };

  const filteredBookings = bookings.filter((b) => {
    const matchSearch =
      b.bookingNumber.toLowerCase().includes(search.toLowerCase()) ||
      b.customer?.user?.name.toLowerCase().includes(search.toLowerCase()) ||
      b.vehicle?.plateNumber.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <AdminSidebar>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Manajemen & Alokasi Booking (Dispatch)
            </h1>
            <p className="text-sm text-slate-400">
              Konfirmasi reservasi pelanggan, alokasikan mechanic bay, dan perbarui status pengerjaan.
            </p>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="w-full sm:w-72">
            <Input
              placeholder="Cari no. booking, customer, plat..."
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto">
            {['ALL', 'WAITING', 'CONFIRMED', 'INSPECTION', 'REPAIR', 'QUALITY_CHECK', 'READY_PICKUP', 'COMPLETED'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                  statusFilter === st
                    ? 'bg-secondary text-white shadow-glow-blue'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Booking Table / Card List */}
        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : filteredBookings.length === 0 ? (
          <EmptyState title="Tidak Ada Booking Ditemukan" />
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((b) => {
              const statusInfo = getStatusBadge(b.status);
              return (
                <Card key={b.id} className="p-6 flex flex-wrap items-center justify-between gap-6 border-slate-800">
                  <div className="flex items-center gap-5">
                    <img
                      src={b.vehicle?.photo || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800'}
                      alt={b.vehicle?.model}
                      className="w-20 h-16 rounded-xl object-cover border border-slate-800"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-slate-400 font-bold">{b.bookingNumber}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </div>
                      <h3 className="font-bold text-white text-base">
                        {b.customer?.user?.name} — <span className="text-secondary">{b.vehicle?.brand} {b.vehicle?.model}</span>
                      </h3>
                      <p className="text-xs text-slate-400">
                        Jadwal: <span className="font-semibold text-white">{b.date} ({b.timeSlot})</span> | Plat: <span className="font-mono text-accent font-bold">{b.vehicle?.plateNumber}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Bay & Mekanik</span>
                      <span className="text-xs font-bold text-white">{b.mechanicName || 'Belum Ditentukan'}</span>
                      <span className="block text-[11px] text-secondary font-mono">{b.bayNumber || 'Belum Dialokasi'}</span>
                    </div>

                    <Button variant="primary" size="sm" icon={UserCheck} onClick={() => handleOpenDispatchModal(b)}>
                      Kelola Status / Bay
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Modal Dispatch Booking */}
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={`Dispatch Booking: ${selectedBooking?.bookingNumber}`}
        >
          <form onSubmit={handleUpdateStatus} className="space-y-4">
            <Select
              label="Status Pengerjaan (Stage)"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={[
                { label: 'Menunggu Konfirmasi (WAITING)', value: 'WAITING' },
                { label: 'Terkonfirmasi & Siap Bay (CONFIRMED)', value: 'CONFIRMED' },
                { label: 'Proses Inspeksi Awal (INSPECTION)', value: 'INSPECTION' },
                { label: 'Proses Perbaikan (REPAIR)', value: 'REPAIR' },
                { label: 'Uji Kualitas (QUALITY_CHECK)', value: 'QUALITY_CHECK' },
                { label: 'Siap Diambil (READY_PICKUP)', value: 'READY_PICKUP' },
                { label: 'Selesai & Lunas (COMPLETED)', value: 'COMPLETED' },
                { label: 'Batalkan Booking (CANCELLED)', value: 'CANCELLED' },
              ]}
            />

            <Select
              label="Tentukan Mekanik Penanggung Jawab"
              value={mechanicName}
              onChange={(e) => setMechanicName(e.target.value)}
              options={[
                { label: 'Master Mechanic Rian (Porsche Certified)', value: 'Master Mechanic Rian' },
                { label: 'Senior Mechanic Doni (Tuning Specialist)', value: 'Senior Mechanic Doni' },
                { label: 'Mechanic Budi (Brembo Brake Expert)', value: 'Mechanic Budi' },
                { label: 'Detailer Hendra (Ceramic Coating Lead)', value: 'Detailer Hendra' },
              ]}
            />

            <Select
              label="Alokasi Workshop Bay"
              value={bayNumber}
              onChange={(e) => setBayNumber(e.target.value)}
              options={[
                { label: 'Bay 01 - Supercar Scissors Lift', value: 'Bay 01 - Supercar Lift' },
                { label: 'Bay 02 - Diagnostic Scan Bay', value: 'Bay 02 - Diagnostic Scan' },
                { label: 'Bay 03 - Tuning & Dyno Zone', value: 'Bay 03 - Tuning Zone' },
                { label: 'Bay 04 - 9H Ceramic Detailing Studio', value: 'Bay 04 - Detailing Studio' },
              ]}
            />

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary" isLoading={submitting}>
                Simpan Perubahan
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </AdminSidebar>
  );
}
