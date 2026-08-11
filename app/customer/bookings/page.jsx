'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { CalendarCheck, Clock, Eye, Wrench, FileText, CheckCircle2 } from 'lucide-react';
import CustomerNav from '@/components/layout/CustomerNav';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Timeline from '@/components/ui/Timeline';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import { formatIDR, formatDate, getStatusBadge } from '@/lib/utils';

export default function BookingHistoryPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);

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
      toast.error('Gagal mengambil riwayat booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <CustomerNav>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Riwayat Booking & Status Live Perbaikan
          </h1>
          <p className="text-sm text-slate-500">
            Pantau perkembangan pengerjaan kendaraan dan catatan teknis dari mekanik secara real-time.
          </p>
        </div>

        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : bookings.length === 0 ? (
          <EmptyState
            title="Belum Ada Riwayat Booking"
            description="Anda belum pernah membuat reservasi servis di GARASI+."
          />
        ) : (
          <div className="space-y-4">
            {bookings.map((b) => {
              const statusInfo = getStatusBadge(b.status);
              return (
                <Card key={b.id} className="p-6 flex flex-wrap items-center justify-between gap-6">
                  <div className="flex items-center gap-5">
                    <img
                      src={b.vehicle?.photo || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800'}
                      alt={b.vehicle?.model}
                      className="w-24 h-20 rounded-2xl object-cover border border-slate-200 dark:border-slate-800"
                    />
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-slate-400">{b.bookingNumber}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${statusInfo.color}`}>
                          {statusInfo.label}
                        </span>
                      </div>

                      <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                        {b.vehicle?.brand} {b.vehicle?.model}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Jadwal: <span className="font-semibold text-slate-700 dark:text-slate-300">{b.date} ({b.timeSlot})</span> | Bay: <span className="text-secondary font-bold">{b.bayNumber || 'Belum Dialokasikan'}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Biaya</span>
                      <span className="text-lg font-extrabold text-secondary font-mono">{formatIDR(b.totalAmount)}</span>
                    </div>

                    <Button
                      variant="outline"
                      icon={Eye}
                      onClick={() => setSelectedBooking(b)}
                    >
                      Detail Progress
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Detail Progress Modal */}
        <Modal
          isOpen={!!selectedBooking}
          onClose={() => setSelectedBooking(null)}
          title={`Detail Progress: ${selectedBooking?.bookingNumber}`}
          maxWidth="max-w-3xl"
        >
          {selectedBooking && (
            <div className="space-y-8 max-h-[75vh] overflow-y-auto pr-2">
              {/* Header Info */}
              <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    {selectedBooking.vehicle?.brand} {selectedBooking.vehicle?.model} ({selectedBooking.vehicle?.plateNumber})
                  </h4>
                  <p className="text-xs text-slate-500">
                    Mekanik Penanggung Jawab: <span className="font-bold text-slate-800 dark:text-slate-200">{selectedBooking.mechanicName || 'Tim Bengkel'}</span>
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-bold text-secondary">{selectedBooking.bayNumber || 'Bay Standar'}</span>
                </div>
              </div>

              {/* Timeline */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Tahapan Pengerjaan Real-Time</h4>
                <Timeline steps={selectedBooking.progressSteps || []} currentStatus={selectedBooking.status} />
              </div>

              {/* Mechanic Inspection Notes & Before/After Images */}
              {selectedBooking.repairNotes && selectedBooking.repairNotes.length > 0 && (
                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Catatan Inspeksi Mekanik</h4>
                  <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 space-y-2 text-xs font-mono">
                    <p><strong>Laporan Inspeksi:</strong> {selectedBooking.repairNotes[0].inspectionReport || 'Pemeriksaan standar selesai.'}</p>
                    <p><strong>Catatan Perbaikan:</strong> {selectedBooking.repairNotes[0].mechanicNotes || 'Tidak ada catatan tambahan.'}</p>
                  </div>

                  {/* Before / After Photos */}
                  <div className="grid grid-cols-2 gap-4">
                    {selectedBooking.repairNotes[0].beforeImage && (
                      <div>
                        <span className="text-xs font-bold text-slate-400 block mb-1">Foto Sebelum (Before)</span>
                        <img
                          src={selectedBooking.repairNotes[0].beforeImage}
                          alt="Before"
                          className="w-full h-36 rounded-xl object-cover border border-slate-700"
                        />
                      </div>
                    )}
                    {selectedBooking.repairNotes[0].afterImage && (
                      <div>
                        <span className="text-xs font-bold text-slate-400 block mb-1">Foto Sesudah (After)</span>
                        <img
                          src={selectedBooking.repairNotes[0].afterImage}
                          alt="After"
                          className="w-full h-36 rounded-xl object-cover border border-slate-700"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </Modal>
      </div>
    </CustomerNav>
  );
}
