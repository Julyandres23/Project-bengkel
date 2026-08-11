'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { DollarSign, Printer, CheckCircle2, FileText, Download, TrendingUp } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import PrintInvoice from '@/components/shared/PrintInvoice';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import { formatIDR, formatDate, getPaymentBadge } from '@/lib/utils';

export default function AdminFinancePage() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.get('/api/invoices', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) setInvoices(res.data.invoices);
    } catch (err) {
      toast.error('Gagal mengambil laporan keuangan');
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsPaid = async (inv) => {
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.put(
        `/api/invoices/${inv.id}`,
        { paymentStatus: 'PAID', paymentMethod: 'QRIS' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (res.data.success) {
        toast.success(`Invoice ${inv.invoiceNumber} ditandai Lunas!`);
        fetchInvoices();
      }
    } catch (err) {
      toast.error('Gagal memperbarui pembayaran');
    }
  };

  const totalPaidRevenue = invoices
    .filter((i) => i.paymentStatus === 'PAID')
    .reduce((sum, i) => sum + i.grandTotal, 0);

  const totalPendingUnpaid = invoices
    .filter((i) => i.paymentStatus === 'UNPAID')
    .reduce((sum, i) => sum + i.grandTotal, 0);

  return (
    <AdminSidebar>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Laporan Keuangan & Faktur (Invoices)
            </h1>
            <p className="text-sm text-slate-400">
              Rekapitulasi pendapatan bersih, pajak PPN 11%, dan status pembayaran invoice pelanggan.
            </p>
          </div>
        </div>

        {/* Finance Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6 border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Pendapatan Lunas</span>
            <h3 className="text-3xl font-black text-emerald-400 font-mono">{formatIDR(totalPaidRevenue)}</h3>
            <p className="text-xs text-slate-500">Terverifikasi di rekening bank & QRIS</p>
          </Card>

          <Card className="p-6 border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Piutang Belum Bayar (Unpaid)</span>
            <h3 className="text-3xl font-black text-red-400 font-mono">{formatIDR(totalPendingUnpaid)}</h3>
            <p className="text-xs text-slate-500">Menunggu konfirmasi pembayaran customer</p>
          </Card>

          <Card className="p-6 border-slate-800 space-y-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Faktur Diterbitkan</span>
            <h3 className="text-3xl font-black text-secondary font-mono">{invoices.length} Faktur</h3>
            <p className="text-xs text-slate-500">Garansi garasi resmi aktif</p>
          </Card>
        </div>

        {/* Invoice Table */}
        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : invoices.length === 0 ? (
          <EmptyState title="Belum Ada Invoice" />
        ) : (
          <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-slate-400 text-xs font-bold uppercase border-b border-slate-800">
                  <tr>
                    <th className="p-4">No. Invoice</th>
                    <th className="p-4">Pelanggan & Kendaraan</th>
                    <th className="p-4">Tanggal</th>
                    <th className="p-4">Grand Total</th>
                    <th className="p-4">Status Pembayaran</th>
                    <th className="p-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {invoices.map((inv) => {
                    const badge = getPaymentBadge(inv.paymentStatus);
                    return (
                      <tr key={inv.id} className="hover:bg-slate-900/50 transition-colors">
                        <td className="p-4 font-mono font-bold text-secondary">{inv.invoiceNumber}</td>
                        <td className="p-4">
                          <span className="font-bold text-white block">{inv.customer?.user?.name}</span>
                          <span className="text-xs text-slate-400 font-mono">
                            {inv.booking?.vehicle?.brand} {inv.booking?.vehicle?.model} ({inv.booking?.vehicle?.plateNumber})
                          </span>
                        </td>
                        <td className="p-4 text-xs font-mono text-slate-400">
                          {formatDate(inv.createdAt, 'dd MMM yyyy')}
                        </td>
                        <td className="p-4 font-mono font-bold text-white text-base">
                          {formatIDR(inv.grandTotal)}
                        </td>
                        <td className="p-4">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${badge.color}`}>
                            {badge.label}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          {inv.paymentStatus === 'UNPAID' && (
                            <Button size="sm" variant="accent" onClick={() => handleMarkAsPaid(inv)}>
                              Set Lunas
                            </Button>
                          )}
                          <Button size="sm" variant="outline" icon={Printer} onClick={() => setSelectedInvoice(inv)}>
                            Cetak PDF
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal Print Preview */}
        <Modal
          isOpen={!!selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          title={`Faktur ${selectedInvoice?.invoiceNumber}`}
          maxWidth="max-w-4xl"
        >
          {selectedInvoice && <PrintInvoice invoice={selectedInvoice} />}
        </Modal>
      </div>
    </AdminSidebar>
  );
}
