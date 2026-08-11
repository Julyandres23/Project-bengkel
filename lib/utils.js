import { format } from 'date-fns';

export function formatIDR(amount) {
  if (amount === undefined || amount === null) return 'Rp 0';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString, pattern = 'dd MMM yyyy') {
  if (!dateString) return '-';
  try {
    return format(new Date(dateString), pattern);
  } catch (e) {
    return dateString;
  }
}

export function formatDateTime(dateString) {
  return formatDate(dateString, 'dd MMM yyyy, HH:mm');
}

export function getStatusBadge(status) {
  switch (status) {
    case 'WAITING':
      return { label: 'Menunggu Konfirmasi', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20' };
    case 'CONFIRMED':
      return { label: 'Terkonfirmasi', color: 'bg-blue-500/10 text-blue-500 border-blue-500/20' };
    case 'INSPECTION':
      return { label: 'Inspeksi Awal', color: 'bg-purple-500/10 text-purple-500 border-purple-500/20' };
    case 'REPAIR':
      return { label: 'Sedang Diperbaiki', color: 'bg-orange-500/10 text-orange-500 border-orange-500/20' };
    case 'QUALITY_CHECK':
      return { label: 'Uji Kualitas (QC)', color: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20' };
    case 'READY_PICKUP':
      return { label: 'Siap Diambil', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' };
    case 'COMPLETED':
      return { label: 'Selesai', color: 'bg-green-500/10 text-green-500 border-green-500/20' };
    case 'CANCELLED':
      return { label: 'Dibatalkan', color: 'bg-red-500/10 text-red-500 border-red-500/20' };
    default:
      return { label: status, color: 'bg-slate-500/10 text-slate-500 border-slate-500/20' };
  }
}

export function getPaymentBadge(status) {
  switch (status) {
    case 'PAID':
      return { label: 'Lunas', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' };
    case 'UNPAID':
      return { label: 'Belum Bayar', color: 'bg-red-500/10 text-red-500 border-red-500/20' };
    case 'REFUNDED':
      return { label: 'Dikembalikan', color: 'bg-slate-500/10 text-slate-500 border-slate-500/20' };
    default:
      return { label: status, color: 'bg-slate-500/10 text-slate-500 border-slate-500/20' };
  }
}
