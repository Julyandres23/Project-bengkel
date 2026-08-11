'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Users, Search, Download, Car, Phone, Mail, Award } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import { formatDate } from '@/lib/utils';

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.get('/api/customers', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setCustomers(res.data.customers);
      }
    } catch (err) {
      toast.error('Gagal mengambil data pelanggan');
    } finally {
      setLoading(false);
    }
  };

  const filteredCustomers = customers.filter(
    (c) =>
      c.user?.name.toLowerCase().includes(search.toLowerCase()) ||
      c.user?.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  const handleExportCSV = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      ['Nama,Email,Telepon,Poin Loyalty,Jumlah Kendaraan']
        .concat(
          filteredCustomers.map(
            (c) => `"${c.user?.name}","${c.user?.email}","${c.phone}",${c.loyaltyPoints},${c.vehicles?.length || 0}`
          )
        )
        .join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `GARASI_Pelanggan_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    toast.success('File CSV berhasil di-download');
  };

  return (
    <AdminSidebar>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Direktori Member & Pelanggan
            </h1>
            <p className="text-sm text-slate-400">
              Kelola data profil pelanggan, poin referral loyalty, dan riwayat garasi kendaraan.
            </p>
          </div>

          <Button variant="outline" icon={Download} onClick={handleExportCSV}>
            Export Customer (CSV)
          </Button>
        </div>

        {/* Search */}
        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
          <div className="w-full sm:w-80">
            <Input
              placeholder="Cari nama, email, no HP..."
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Customer Table */}
        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : filteredCustomers.length === 0 ? (
          <EmptyState title="Tidak Ada Pelanggan Ditemukan" />
        ) : (
          <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-slate-400 text-xs font-bold uppercase border-b border-slate-800">
                  <tr>
                    <th className="p-4">Pelanggan</th>
                    <th className="p-4">Kontak</th>
                    <th className="p-4">Poin Loyalty</th>
                    <th className="p-4">Kendaraan Registered</th>
                    <th className="p-4">Terdaftar Sejak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {filteredCustomers.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={c.user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                            alt={c.user?.name}
                            className="w-10 h-10 rounded-xl object-cover ring-2 ring-secondary/40"
                          />
                          <div>
                            <span className="font-bold text-white block">{c.user?.name}</span>
                            <span className="text-xs text-slate-400">{c.user?.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4 font-mono text-xs text-slate-300">{c.phone}</td>
                      <td className="p-4 font-mono font-bold text-accent">{c.loyaltyPoints} PTS</td>
                      <td className="p-4">
                        <Badge variant="primary">{c.vehicles?.length || 0} Unit Garasi</Badge>
                      </td>
                      <td className="p-4 text-xs text-slate-400 font-mono">
                        {formatDate(c.createdAt, 'dd MMM yyyy')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AdminSidebar>
  );
}
