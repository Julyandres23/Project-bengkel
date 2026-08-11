'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Package, AlertTriangle, Plus, Search, Tag, Barcode, Warehouse } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Badge from '@/components/ui/Badge';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import EmptyState from '@/components/ui/EmptyState';
import { formatIDR } from '@/lib/utils';

export default function AdminSparePartsPage() {
  const [spareParts, setSpareParts] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    sku: `SKU-${Math.floor(1000 + Math.random() * 9000)}`,
    barcode: '8880011223344',
    name: '',
    category: 'Fluids & Lubricants',
    brand: 'Mobil 1',
    purchasePrice: '500000',
    sellingPrice: '750000',
    supplierId: '',
    stock: '15',
    minStock: '5',
    warehouseLocation: 'Rak A-01',
    image: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [spRes, supRes] = await Promise.all([
        axios.get('/api/spare-parts'),
        axios.get('/api/suppliers'),
      ]);
      if (spRes.data.success) setSpareParts(spRes.data.spareParts);
      if (supRes.data.success) {
        setSuppliers(supRes.data.suppliers);
        if (supRes.data.suppliers.length > 0) {
          setFormData((prev) => ({ ...prev, supplierId: supRes.data.suppliers[0].id }));
        }
      }
    } catch (err) {
      toast.error('Gagal mengambil data inventaris spare part');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.post('/api/spare-parts', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        toast.success('Spare part berhasil ditambahkan!');
        setModalOpen(false);
        fetchData();
      }
    } catch (err) {
      toast.error('Gagal menambahkan suku cadang');
    } finally {
      setSubmitting(false);
    }
  };

  const filtered = spareParts.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
  );

  const lowStockCount = spareParts.filter((p) => p.stock <= p.minStock).length;

  return (
    <AdminSidebar>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Stok Inventaris & Suku Cadang (Spare Parts)
            </h1>
            <p className="text-sm text-slate-400">
              Pencegahan kehabisan stok otomatis, lacak barcode SKU, lokasi rak gudang, dan margin keuntungan.
            </p>
          </div>

          <Button variant="primary" icon={Plus} onClick={() => setModalOpen(true)}>
            Tambah Spare Part
          </Button>
        </div>

        {/* Low Stock Warning Alert Banner */}
        {lowStockCount > 0 && (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-4 text-amber-400">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <div>
                <h4 className="font-bold text-sm">Peringatan Stok Rendah (Low Stock Warning)!</h4>
                <p className="text-xs opacity-90">
                  Terdapat <strong className="underline">{lowStockCount} item suku cadang</strong> yang sudah menyentuh batas minimum stok.
                </p>
              </div>
            </div>
            <Button size="sm" variant="accent" onClick={() => setSearch('')}>
              Tinjau Barang
            </Button>
          </div>
        )}

        {/* Search */}
        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
          <div className="w-full sm:w-80">
            <Input
              placeholder="Cari SKU, nama barang, merek..."
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Table / Grid view */}
        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : filtered.length === 0 ? (
          <EmptyState title="Tidak Ada Spare Part Ditemukan" />
        ) : (
          <div className="glass-card rounded-3xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-slate-400 text-xs font-bold uppercase border-b border-slate-800">
                  <tr>
                    <th className="p-4">SKU / Barang</th>
                    <th className="p-4">Merek & Kategori</th>
                    <th className="p-4">Harga Beli</th>
                    <th className="p-4">Harga Jual</th>
                    <th className="p-4">Stok / Minimal</th>
                    <th className="p-4">Lokasi Rak</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-slate-200">
                  {filtered.map((p) => {
                    const isLow = p.stock <= p.minStock;
                    return (
                      <tr key={p.id} className="hover:bg-slate-900/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image || 'https://images.unsplash.com/photo-1599256872237-5dcc0fbe9668?w=400'}
                              alt={p.name}
                              className="w-12 h-12 rounded-xl object-cover border border-slate-800"
                            />
                            <div>
                              <span className="font-bold text-white block">{p.name}</span>
                              <span className="text-xs text-secondary font-mono font-bold">{p.sku}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-xs">
                          <span className="font-bold text-slate-200 block">{p.brand}</span>
                          <span className="text-slate-400">{p.category}</span>
                        </td>
                        <td className="p-4 font-mono text-slate-400">{formatIDR(p.purchasePrice)}</td>
                        <td className="p-4 font-mono font-bold text-emerald-400">{formatIDR(p.sellingPrice)}</td>
                        <td className="p-4 font-mono">
                          <span className={`font-bold text-base ${isLow ? 'text-red-400' : 'text-white'}`}>
                            {p.stock} Unit
                          </span>
                          <span className="text-[11px] text-slate-500 block">Min: {p.minStock}</span>
                        </td>
                        <td className="p-4 text-xs font-mono font-bold text-slate-300">
                          {p.warehouseLocation || 'Rak A-01'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modal Add Spare Part */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Tambah Suku Cadang Baru">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Kode SKU Barcode"
                value={formData.sku}
                onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                required
              />
              <Input
                label="Merek Brand"
                placeholder="misal: Brembo / Mobil 1"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                required
              />
            </div>

            <Input
              label="Nama Barang Spare Part"
              placeholder="misal: Mobil 1 FS 0W-40 Synthetic (4L)"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Harga Beli (Modal)"
                type="number"
                value={formData.purchasePrice}
                onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                required
              />
              <Input
                label="Harga Jual Bengkel"
                type="number"
                value={formData.sellingPrice}
                onChange={(e) => setFormData({ ...formData, sellingPrice: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Input
                label="Jumlah Stok Awal"
                type="number"
                value={formData.stock}
                onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                required
              />
              <Input
                label="Batas Minimal Stok"
                type="number"
                value={formData.minStock}
                onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                required
              />
              <Input
                label="Lokasi Rak Gudang"
                placeholder="Rak A-01"
                value={formData.warehouseLocation}
                onChange={(e) => setFormData({ ...formData, warehouseLocation: e.target.value })}
              />
            </div>

            <Select
              label="Supplier Penyuplai"
              value={formData.supplierId}
              onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
              options={suppliers.map((s) => ({ label: s.companyName, value: s.id }))}
            />

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary" isLoading={submitting}>
                Simpan Spare Part
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </AdminSidebar>
  );
}
