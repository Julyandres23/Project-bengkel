'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { FileText, Printer, ShieldCheck, Download } from 'lucide-react';
import CustomerNav from '@/components/layout/CustomerNav';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import PrintInvoice from '@/components/shared/PrintInvoice';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import { formatIDR, formatDate, getPaymentBadge } from '@/lib/utils';

export default function CustomerInvoicesPage() {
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
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <CustomerNav>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Tagihan & Faktur Pembayaran (Invoices)
          </h1>
          <p className="text-sm text-slate-500">
            Lihat rincian faktur resmi bergaransi, barcode QRIS pembayaran, dan cetak dokumen PDF.
          </p>
        </div>

        {loading ? (
          <LoadingSkeleton rows={3} />
        ) : invoices.length === 0 ? (
          <EmptyState
            title="Belum Ada Invoice"
            description="Faktur pembayaran akan terbit secara otomatis setelah booking terbuat."
          />
        ) : (
          <div className="space-y-4">
            {invoices.map((inv) => {
              const badge = getPaymentBadge(inv.paymentStatus);
              return (
                <Card key={inv.id} className="p-6 flex flex-wrap items-center justify-between gap-6">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-extrabold text-slate-900 dark:text-white text-lg">{inv.invoiceNumber}</span>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${badge.color}`}>
                        {badge.label}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      Kendaraan: <span className="font-bold text-slate-700 dark:text-slate-200">{inv.booking?.vehicle?.brand} {inv.booking?.vehicle?.model} ({inv.booking?.vehicle?.plateNumber})</span>
                    </p>
                    <p className="text-xs text-slate-400">
                      Tanggal: {formatDate(inv.createdAt, 'dd MMMM yyyy')} | Metode: <span className="font-semibold text-secondary">{inv.paymentMethod || 'QRIS'}</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Tagihan</span>
                      <span className="text-xl font-black text-secondary font-mono">{formatIDR(inv.grandTotal)}</span>
                    </div>

                    <Button variant="primary" icon={Printer} onClick={() => setSelectedInvoice(inv)}>
                      Cetak Invoice
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {/* Invoice Modal Preview */}
        <Modal
          isOpen={!!selectedInvoice}
          onClose={() => setSelectedInvoice(null)}
          title={`Faktur ${selectedInvoice?.invoiceNumber}`}
          maxWidth="max-w-4xl"
        >
          {selectedInvoice && <PrintInvoice invoice={selectedInvoice} />}
        </Modal>
      </div>
    </CustomerNav>
  );
}
