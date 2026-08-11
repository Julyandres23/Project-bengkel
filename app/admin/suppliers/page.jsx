'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Truck, Plus, Mail, Phone, MapPin } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';

export default function AdminSuppliersPage() {
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    address: '',
  });

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const res = await axios.get('/api/suppliers');
      if (res.data.success) setSuppliers(res.data.suppliers);
    } catch (err) {
      toast.error('Gagal mengambil data supplier');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.post('/api/suppliers', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        toast.success('Supplier baru berhasil ditambahkan!');
        setModalOpen(false);
        fetchSuppliers();
      }
    } catch (err) {
      toast.error('Gagal membuat supplier');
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
              Direktori Supplier & Vendor Spare Part
            </h1>
            <p className="text-sm text-slate-400">
              Daftar distributor resmi pabrikan oli, rem, dan aksesori kendaraan.
            </p>
          </div>

          <Button variant="primary" icon={Plus} onClick={() => setModalOpen(true)}>
            Tambah Supplier Baru
          </Button>
        </div>

        {loading ? (
          <LoadingSkeleton rows={3} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {suppliers.map((s) => (
              <Card key={s.id} className="p-6 space-y-4 border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center font-bold">
                    <Truck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">{s.companyName}</h3>
                    <p className="text-xs text-slate-400">PIC: <strong className="text-slate-200">{s.contactPerson}</strong></p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                    <span className="font-mono">{s.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                    <span>{s.email}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                    <span>{s.address}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Modal Add Supplier */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Tambah Supplier Baru">
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Nama Perusahaan / Supplier"
              placeholder="misal: PT Brembo Indonesia Official"
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              required
            />
            <Input
              label="Nama PIC Contact Person"
              placeholder="misal: Hendra Gunawan"
              value={formData.contactPerson}
              onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Email Perusahaan"
                type="email"
                placeholder="sales@vendor.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
              <Input
                label="Nomor Telepon"
                placeholder="+62 21-xxxx-xxxx"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-slate-400 mb-1">Alamat Kantor / Gudang</label>
              <textarea
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:ring-2 focus:ring-secondary"
                required
              />
            </div>

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary" isLoading={submitting}>
                Simpan Supplier
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </AdminSidebar>
  );
}
