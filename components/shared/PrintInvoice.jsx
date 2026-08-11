'use client';

import { Printer, CheckCircle2, Wrench, ShieldCheck, Download } from 'lucide-react';
import { formatIDR, formatDate } from '@/lib/utils';
import Button from '../ui/Button';

export default function PrintInvoice({ invoice }) {
  if (!invoice) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full space-y-6">
      <div className="flex items-center justify-between no-print">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Faktur / Invoice</h2>
        <Button variant="primary" icon={Printer} onClick={handlePrint}>
          Cetak Invoice (PDF)
        </Button>
      </div>

      {/* Invoice Card Printable Container */}
      <div className="glass-card p-8 sm:p-12 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-8 bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-luxury">
        {/* Header Branding */}
        <div className="flex flex-wrap items-start justify-between gap-6 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white shadow-glow-blue">
                <Wrench className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-2xl font-black tracking-wider">
                  GARASI<span className="text-accent">+</span>
                </span>
                <span className="block text-xs font-bold text-slate-500 uppercase tracking-widest">
                  Luxury Workshop Platform
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Jl. Sultan Iskandar Muda No. 88, Kebayoran Lama, Jakarta Selatan
              <br />
              WhatsApp: +62 812-9000-8888 | Email: service@garasiplus.id
            </p>
          </div>

          <div className="text-right space-y-1">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-secondary/10 text-secondary uppercase">
              {invoice.paymentStatus === 'PAID' ? 'LUNAS / PAID' : 'BELUM BAYAR / UNPAID'}
            </span>
            <h3 className="text-xl font-mono font-extrabold text-slate-900 dark:text-white mt-1">
              {invoice.invoiceNumber}
            </h3>
            <p className="text-xs text-slate-500">
              Tanggal: <span className="font-semibold">{formatDate(invoice.createdAt, 'dd MMMM yyyy')}</span>
            </p>
          </div>
        </div>

        {/* Customer & Vehicle Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-8 border-b border-slate-200 dark:border-slate-800 text-sm">
          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ditujukan Kepada</span>
            <p className="font-bold text-base text-slate-900 dark:text-white">{invoice.customer?.user?.name}</p>
            <p className="text-slate-500">{invoice.customer?.user?.email}</p>
            <p className="text-slate-500">{invoice.customer?.phone}</p>
          </div>

          <div className="space-y-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Detail Kendaraan</span>
            <p className="font-bold text-base text-slate-900 dark:text-white">
              {invoice.booking?.vehicle?.brand} {invoice.booking?.vehicle?.model}
            </p>
            <p className="text-slate-500">No. Polisi: <span className="font-mono font-bold text-secondary">{invoice.booking?.vehicle?.plateNumber}</span></p>
            <p className="text-slate-500">Tahun: {invoice.booking?.vehicle?.year} | Warna: {invoice.booking?.vehicle?.color}</p>
          </div>
        </div>

        {/* Services & Items Table */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rincian Pekerjaan & Spare Part</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold uppercase">
                <tr>
                  <th className="p-3.5 rounded-l-xl">Deskripsi Layanan</th>
                  <th className="p-3.5 text-center">Durasi</th>
                  <th className="p-3.5 text-right rounded-r-xl">Harga (IDR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {invoice.booking?.services?.map((item) => (
                  <tr key={item.id}>
                    <td className="p-4 font-semibold text-slate-900 dark:text-slate-100">
                      {item.service?.name}
                    </td>
                    <td className="p-4 text-center text-slate-500 font-mono">
                      {item.service?.estimatedMinutes} menit
                    </td>
                    <td className="p-4 text-right font-bold text-slate-900 dark:text-white font-mono">
                      {formatIDR(item.price)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Totals & QR Code */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-6">
          {/* QR Code Validation */}
          <div className="flex items-center gap-4 bg-slate-100 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <img
              src={invoice.qrCodeUrl || 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=GARASI-VERIFIED'}
              alt="QR Code Verification"
              className="w-20 h-20 rounded-xl bg-white p-1"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-1 text-xs font-bold text-emerald-500 uppercase">
                <ShieldCheck className="w-4 h-4" />
                <span>Verifikasi Garansi Digital</span>
              </div>
              <p className="text-xs text-slate-500 max-w-xs">
                Pindai QR ini untuk memverifikasi keaslian faktur dan klaim garansi servis GARASI+.
              </p>
            </div>
          </div>

          {/* Pricing Breakdown */}
          <div className="space-y-2 text-right w-64">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Subtotal:</span>
              <span className="font-mono font-semibold">{formatIDR(invoice.subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-500">
              <span>PPN (11%):</span>
              <span className="font-mono font-semibold">{formatIDR(invoice.taxAmount)}</span>
            </div>
            {invoice.discountAmount > 0 && (
              <div className="flex justify-between text-sm text-emerald-500">
                <span>Diskon:</span>
                <span className="font-mono font-semibold">-{formatIDR(invoice.discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-black text-slate-900 dark:text-white pt-2 border-t border-slate-200 dark:border-slate-800">
              <span>Total Pembayaran:</span>
              <span className="font-mono text-secondary">{formatIDR(invoice.grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
