'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Wrench, Plus, Edit, Trash2, Sparkles, Clock } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';
import { formatIDR } from '@/lib/utils';

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    categoryId: '',
    name: '',
    description: '',
    price: '1500000',
    estimatedMinutes: '60',
    isPopular: false,
    image: '',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [srvRes, catRes] = await Promise.all([
        axios.get('/api/services'),
        axios.get('/api/services/categories'),
      ]);
      if (srvRes.data.success) setServices(srvRes.data.services);
      if (catRes.data.success) {
        setCategories(catRes.data.categories);
        if (catRes.data.categories.length > 0) {
          setFormData((prev) => ({ ...prev, categoryId: catRes.data.categories[0].id }));
        }
      }
    } catch (err) {
      toast.error('Gagal mengambil katalog service');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.post('/api/services', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        toast.success('Layanan baru berhasil ditambahkan!');
        setModalOpen(false);
        fetchData();
      }
    } catch (err) {
      toast.error('Gagal menambahkan layanan');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AdminSidebar>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Katalog Layanan & Tarif Bengkel
            </h1>
            <p className="text-sm text-slate-400">
              Kelola daftar jenis servis, paket perawatan berkala, harga, dan durasi pengerjaan.
            </p>
          </div>

          <Button variant="primary" icon={Plus} onClick={() => setModalOpen(true)}>
            Tambah Layanan Baru
          </Button>
        </div>

        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((srv) => (
              <Card key={srv.id} className="p-6 space-y-4 border-slate-800 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
                    <img
                      src={srv.image || 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80'}
                      alt={srv.name}
                      className="w-full h-full object-cover"
                    />
                    {srv.isPopular && (
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-accent text-white text-[10px] font-bold shadow-glow-orange flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>POPULAR</span>
                      </div>
                    )}
                  </div>

                  <div>
                    <span className="text-[10px] font-bold text-secondary uppercase tracking-widest">
                      {srv.category?.name}
                    </span>
                    <h3 className="font-bold text-lg text-white mt-0.5">{srv.name}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">{srv.description}</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block font-mono">Durasi: {srv.estimatedMinutes} Menit</span>
                    <span className="text-lg font-extrabold text-secondary font-mono">{formatIDR(srv.price)}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Modal Add Service */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Tambah Layanan Baru">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Select
              label="Kategori Service"
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              options={categories.map((c) => ({ label: c.name, value: c.id }))}
            />

            <Input
              label="Nama Layanan"
              placeholder="misal: Supercar Synthetic Oil Flush"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Deskripsi Ringkas</label>
              <textarea
                rows={3}
                placeholder="Rincian suku cadang dan tahap pengerjaan..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-secondary"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Harga Layanan (IDR)"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
              />
              <Input
                label="Estimasi Durasi (Menit)"
                type="number"
                value={formData.estimatedMinutes}
                onChange={(e) => setFormData({ ...formData, estimatedMinutes: e.target.value })}
                required
              />
            </div>

            <Input
              label="URL Gambar Cover (Opsional)"
              placeholder="https://images.unsplash.com/..."
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary" isLoading={submitting}>
                Simpan Layanan
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </AdminSidebar>
  );
}
