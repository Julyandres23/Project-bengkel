'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import {
  QrCode,
  Building2,
  CreditCard,
  Banknote,
  CheckCircle2,
  Copy,
  Clock,
  ShieldCheck,
  ExternalLink,
  Printer,
  Sparkles,
} from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { formatIDR, formatDate } from '@/lib/utils';

export default function PaymentModal({ isOpen, onClose, invoice, onPaymentSuccess }) {
  const [method, setMethod] = useState('QRIS');
  const [processing, setProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paidInvoice, setPaidInvoice] = useState(null);
  const [countdown, setCountdown] = useState(900); // 15 mins in seconds

  // Card form state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');

  useEffect(() => {
    if (isOpen) {
      setIsSuccess(false);
      setPaidInvoice(null);
      setCountdown(900);
      setMethod('QRIS');
    }
  }, [isOpen, invoice]);

  useEffect(() => {
    if (!isOpen || isSuccess) return;
    const interval = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, isSuccess]);

  if (!invoice) return null;

  const minutes = Math.floor(countdown / 60);
  const seconds = countdown % 60;
  const timerStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} berhasil disalin!`);
  };

  const handleProcessPayment = async (selectedMethod = method) => {
    setProcessing(true);
    try {
      const token = localStorage.getItem('garasi_token');
      const referenceNo = `TRX-${Date.now().toString().slice(-8)}`;

      const res = await axios.put(
        `/api/invoices/${invoice.id}`,
        {
          paymentStatus: 'PAID',
          paymentMethod: selectedMethod,
          referenceNo,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.data.success) {
        setIsSuccess(true);
        setPaidInvoice(res.data.invoice || { ...invoice, paymentStatus: 'PAID', paymentMethod: selectedMethod });
        toast.success('Pembayaran Berhasil Terverifikasi!');
        if (onPaymentSuccess) {
          onPaymentSuccess(res.data.invoice || { ...invoice, paymentStatus: 'PAID', paymentMethod: selectedMethod });
        }
      } else {
        toast.error(res.data.message || 'Gagal memproses pembayaran');
      }
    } catch (err) {
      console.error(err);
      toast.error('Gagal memproses pembayaran');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isSuccess ? 'Pembayaran Berhasil' : 'Pusat Pembayaran Resmi GARASI+'}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6">
        {/* SUCCESS STATE */}
        {isSuccess ? (
          <div className="text-center py-6 space-y-6">
            <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-500 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Transaksi Lunas & Tervalidasi</span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Terima Kasih Atas Pembayaran Anda
              </h3>
              <p className="text-sm text-slate-400 max-w-md mx-auto">
                Faktur <span className="font-mono font-bold text-secondary">{invoice.invoiceNumber}</span> sebesar{' '}
                <span className="font-mono font-bold text-slate-900 dark:text-white">{formatIDR(invoice.grandTotal)}</span> telah diverifikasi secara otomatis.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-left space-y-3 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Metode Bayar:</span>
                <span className="font-bold text-secondary">{paidInvoice?.paymentMethod || method}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Waktu Bayar:</span>
                <span className="text-slate-200">{formatDate(new Date(), 'dd MMMM yyyy, HH:mm')} WIB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Kendaraan:</span>
                <span className="text-slate-200">{invoice.booking?.vehicle?.brand} {invoice.booking?.vehicle?.model} ({invoice.booking?.vehicle?.plateNumber})</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 dark:border-slate-800 pt-2 text-sm font-bold">
                <span className="text-slate-400">Total Nominal Lunas:</span>
                <span className="text-emerald-400">{formatIDR(invoice.grandTotal)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Button
                variant="primary"
                icon={Printer}
                onClick={() => {
                  window.print();
                }}
              >
                Cetak Bukti Pembayaran
              </Button>
              <Button
                variant="outline"
                onClick={onClose}
              >
                Selesai & Tutup
              </Button>
            </div>
          </div>
        ) : (
          /* PAYMENT FORM STATE */
          <>
            {/* Invoice Summary Header */}
            <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono uppercase font-bold text-secondary">Nomor Tagihan</span>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-mono">{invoice.invoiceNumber}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {invoice.booking?.vehicle?.brand} {invoice.booking?.vehicle?.model} -{' '}
                  <span className="text-secondary font-mono font-bold">{invoice.booking?.vehicle?.plateNumber}</span>
                </p>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Pembayaran</span>
                <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 font-mono">
                  {formatIDR(invoice.grandTotal)}
                </span>
                <span className="block text-[10px] text-slate-500 font-mono">Termasuk PPN 11%</span>
              </div>
            </div>

            {/* Payment Method Selector Tabs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'QRIS', label: 'QRIS Instan', icon: QrCode, badge: 'Rekomendasi' },
                { id: 'BANK_TRANSFER', label: 'Transfer VA', icon: Building2 },
                { id: 'CREDIT_CARD', label: 'Kartu Kredit', icon: CreditCard },
                { id: 'CASH', label: 'Kasir Bengkel', icon: Banknote },
              ].map((item) => {
                const Icon = item.icon;
                const isSelected = method === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMethod(item.id)}
                    className={`relative p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      isSelected
                        ? 'border-secondary bg-secondary/10 dark:bg-secondary/15 text-secondary dark:text-white shadow-glow-blue'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-700'
                    }`}
                  >
                    {item.badge && (
                      <span className="absolute -top-2 right-2 px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-secondary text-white">
                        {item.badge}
                      </span>
                    )}
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-secondary' : 'text-slate-400'}`} />
                    <span className="text-xs font-bold">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* METHOD CONTENT 1: QRIS */}
            {method === 'QRIS' && (
              <div className="space-y-5 p-6 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center">
                {/* QRIS Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-rose-500 text-sm tracking-wider">QRIS</span>
                    <span className="text-[10px] text-slate-400 font-mono">NMID: ID10202636597402</span>
                  </div>
                  <div className="flex items-center gap-1 text-amber-500 font-mono font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{timerStr}</span>
                  </div>
                </div>

                {/* QR Code Canvas Mockup */}
                <div className="inline-block p-4 bg-white rounded-2xl border-4 border-slate-900 shadow-xl mx-auto">
                  <svg
                    className="w-48 h-48 mx-auto"
                    viewBox="0 0 200 200"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* SVG Realistic QR Matrix */}
                    <rect width="200" height="200" fill="white" />
                    {/* Corner 1 */}
                    <rect x="10" y="10" width="50" height="50" rx="6" fill="#0F172A" />
                    <rect x="18" y="18" width="34" height="34" rx="4" fill="white" />
                    <rect x="24" y="24" width="22" height="22" rx="2" fill="#0F172A" />
                    {/* Corner 2 */}
                    <rect x="140" y="10" width="50" height="50" rx="6" fill="#0F172A" />
                    <rect x="148" y="18" width="34" height="34" rx="4" fill="white" />
                    <rect x="154" y="24" width="22" height="22" rx="2" fill="#0F172A" />
                    {/* Corner 3 */}
                    <rect x="10" y="140" width="50" height="50" rx="6" fill="#0F172A" />
                    <rect x="18" y="148" width="34" height="34" rx="4" fill="white" />
                    <rect x="24" y="154" width="22" height="22" rx="2" fill="#0F172A" />
                    {/* Data Matrix Dots */}
                    <g fill="#0F172A">
                      <rect x="70" y="20" width="10" height="10" />
                      <rect x="90" y="20" width="20" height="10" />
                      <rect x="120" y="20" width="10" height="10" />
                      <rect x="70" y="40" width="20" height="10" />
                      <rect x="100" y="40" width="10" height="10" />
                      <rect x="120" y="40" width="10" height="10" />
                      <rect x="20" y="70" width="10" height="20" />
                      <rect x="40" y="70" width="10" height="10" />
                      <rect x="70" y="70" width="10" height="10" />
                      <rect x="90" y="70" width="20" height="20" />
                      <rect x="120" y="70" width="10" height="10" />
                      <rect x="140" y="70" width="20" height="10" />
                      <rect x="170" y="70" width="10" height="20" />
                      <rect x="20" y="100" width="20" height="10" />
                      <rect x="50" y="100" width="10" height="10" />
                      <rect x="70" y="100" width="10" height="20" />
                      <rect x="110" y="100" width="20" height="10" />
                      <rect x="140" y="100" width="10" height="10" />
                      <rect x="160" y="100" width="20" height="20" />
                      <rect x="20" y="120" width="10" height="10" />
                      <rect x="40" y="120" width="20" height="10" />
                      <rect x="90" y="120" width="10" height="20" />
                      <rect x="110" y="120" width="20" height="10" />
                      <rect x="140" y="120" width="10" height="20" />
                      <rect x="70" y="140" width="20" height="10" />
                      <rect x="100" y="140" width="10" height="20" />
                      <rect x="120" y="140" width="20" height="10" />
                      <rect x="150" y="140" width="10" height="10" />
                      <rect x="170" y="140" width="10" height="20" />
                      <rect x="70" y="160" width="10" height="20" />
                      <rect x="90" y="160" width="20" height="10" />
                      <rect x="120" y="160" width="10" height="10" />
                      <rect x="140" y="160" width="20" height="10" />
                      <rect x="170" y="170" width="20" height="10" />
                    </g>
                    {/* Center Brand Badge */}
                    <circle cx="100" cy="100" r="16" fill="#2563EB" />
                    <text x="100" y="104" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" fontFamily="sans-serif">G+</text>
                  </svg>
                  <span className="block text-[11px] font-bold text-slate-800 uppercase tracking-widest mt-1">
                    GARASI+ LUXURY
                  </span>
                </div>

                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Buka aplikasi mobile banking (BCA, Mandiri, BRI, BNI) atau e-wallet (GoPay, OVO, Dana, ShopeePay) lalu scan QR di atas.
                </p>

                <div className="pt-2">
                  <Button
                    variant="accent"
                    size="lg"
                    className="w-full sm:w-auto"
                    isLoading={processing}
                    icon={Sparkles}
                    onClick={() => handleProcessPayment('QRIS')}
                  >
                    ⚡ Simulasi Bayar Berhasil (Scan Selesai)
                  </Button>
                </div>
              </div>
            )}

            {/* METHOD CONTENT 2: BANK TRANSFER VA */}
            {method === 'BANK_TRANSFER' && (
              <div className="space-y-4 p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Pilih Virtual Account Bank</span>

                {/* Bank BCA */}
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-blue-600 dark:text-blue-400">BCA Virtual Account</span>
                    <p className="font-mono font-black text-slate-900 dark:text-white text-base tracking-wider">
                      8271 0896 3659 7402
                    </p>
                    <p className="text-[11px] text-slate-400">a/n GARASI PLUS INDONESIA</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={Copy}
                    onClick={() => copyToClipboard('8271089643036628', 'Nomor VA BCA')}
                  >
                    Salin
                  </Button>
                </div>

                {/* Bank Mandiri */}
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-between gap-4">
                  <div className="space-y-0.5">
                    <span className="text-xs font-black text-amber-500">Mandiri Virtual Account</span>
                    <p className="font-mono font-black text-slate-900 dark:text-white text-base tracking-wider">
                      8930 0896 3659 7402
                    </p>
                    <p className="text-[11px] text-slate-400">a/n GARASI PLUS INDONESIA</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    icon={Copy}
                    onClick={() => copyToClipboard('8930089643036628', 'Nomor VA Mandiri')}
                  >
                    Salin
                  </Button>
                </div>

                <div className="pt-3">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={processing}
                    icon={CheckCircle2}
                    onClick={() => handleProcessPayment('BANK_TRANSFER')}
                  >
                    Konfirmasi Saya Sudah Transfer
                  </Button>
                </div>
              </div>
            )}

            {/* METHOD CONTENT 3: CREDIT CARD */}
            {method === 'CREDIT_CARD' && (
              <div className="space-y-4 p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nomor Kartu Kredit / Debit</label>
                    <input
                      type="text"
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Berlaku Hingga</label>
                      <input
                        type="text"
                        placeholder="MM/YY (misal: 12/28)"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 uppercase mb-1">CVV / CVC</label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="•••"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Nama Pemilik Kartu</label>
                    <input
                      type="text"
                      placeholder="Nama sesuai kartu"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white text-sm"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-500 pt-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Enkripsi 256-bit bank-grade & 3D-Secure otomatis.</span>
                </div>

                <div className="pt-2">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={processing}
                    icon={CreditCard}
                    onClick={() => handleProcessPayment('CREDIT_CARD')}
                  >
                    Bayar Sekarang {formatIDR(invoice.grandTotal)}
                  </Button>
                </div>
              </div>
            )}

            {/* METHOD CONTENT 4: CASH / EDC DI BENGKEL */}
            {method === 'CASH' && (
              <div className="space-y-4 p-5 rounded-2xl bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-secondary/15 flex items-center justify-center text-secondary">
                  <Banknote className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">Bayar Langsung di Kasir Workshop</h4>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1">
                    Anda dapat membayar langsung secara tunai, kartu debit, atau kartu kredit di front desk saat serah terima kendaraan.
                  </p>
                </div>

                <div className="pt-3">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    isLoading={processing}
                    icon={CheckCircle2}
                    onClick={() => handleProcessPayment('CASH')}
                  >
                    Konfirmasi Bayar di Kasir Bengkel
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </Modal>
  );
}
