'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Car, Bike, Plus, Trash2, Edit3, Shield, Info } from 'lucide-react';
import CustomerNav from '@/components/layout/CustomerNav';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import EmptyState from '@/components/ui/EmptyState';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';

export default function MyVehiclesPage() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    type: 'CAR',
    brand: '',
    model: '',
    variant: '',
    year: '2024',
    color: '',
    plateNumber: '',
    vin: '',
    engineNumber: '',
    transmission: 'AUTOMATIC',
    fuelType: 'PETROL',
    mileage: '5000',
    photo: '',
  });

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      let token = localStorage.getItem('garasi_token');
      if (!token) {
        token = 'demo-token-customer';
        localStorage.setItem('garasi_token', token);
        localStorage.setItem('garasi_user', JSON.stringify({
          id: 'usr_02',
          name: 'Budi Santoso',
          email: 'budi@gmail.com',
          role: 'CUSTOMER',
          phone: '0896-3659-7402',
        }));
      }
      const res = await axios.get('/api/vehicles', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setVehicles(res.data.vehicles);
      }
    } catch (err) {
      console.warn('Gagal mengambil data garasi:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      let token = localStorage.getItem('garasi_token');
      if (!token) {
        token = 'demo-token-customer';
        localStorage.setItem('garasi_token', token);
        localStorage.setItem('garasi_user', JSON.stringify({
          id: 'usr_02',
          name: 'Budi Santoso',
          email: 'budi@gmail.com',
          role: 'CUSTOMER',
          phone: '0896-3659-7402',
        }));
      }
      const res = await axios.post('/api/vehicles', formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data.success) {
        toast.success('Kendaraan berhasil ditambahkan!');
        setModalOpen(false);
        fetchVehicles();
        setFormData({
          type: 'CAR',
          brand: '',
          model: '',
          variant: '',
          year: '2024',
          color: '',
          plateNumber: '',
          vin: '',
          engineNumber: '',
          transmission: 'AUTOMATIC',
          fuelType: 'PETROL',
          mileage: '5000',
          photo: '',
        });
      } else {
        toast.error(res.data.message || 'Gagal menambahkan kendaraan');
      }
    } catch (err) {
      const errMsg = err.response?.data?.message || err.message || 'Gagal menambahkan kendaraan';
      toast.error(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus kendaraan ini dari garasi?')) return;
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.delete(`/api/vehicles/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        toast.success('Kendaraan berhasil dihapus');
        fetchVehicles();
      }
    } catch (err) {
      toast.error('Gagal menghapus kendaraan');
    }
  };

  return (
    <CustomerNav>
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Garasi Kendaraan Saya
            </h1>
            <p className="text-sm text-slate-500">
              Daftarkan mobil dan motor kesayangan Anda untuk reservasi service presisi.
            </p>
          </div>

          <Button variant="primary" icon={Plus} onClick={() => setModalOpen(true)}>
            Tambah Kendaraan Baru
          </Button>
        </div>

        {loading ? (
          <LoadingSkeleton rows={3} />
        ) : vehicles.length === 0 ? (
          <EmptyState
            title="Garasi Masih Kosong"
            description="Anda belum mendaftarkan kendaraan apapun di akun GARASI+."
            action={
              <Button variant="primary" icon={Plus} onClick={() => setModalOpen(true)}>
                Tambah Kendaraan Sekarang
              </Button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((v) => (
              <Card key={v.id} className="p-6 space-y-4 relative group flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
                    <img
                      src={v.photo || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800'}
                      alt={v.model}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/90 text-[10px] font-bold text-accent border border-slate-700">
                      {v.type === 'CAR' ? '🚗 Mobil' : '🏍️ Sepeda Motor'}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-xl text-slate-900 dark:text-white">
                      {v.brand} {v.model}
                    </h3>
                    <p className="text-xs text-slate-500 font-medium">{v.variant || 'Standard Spec'}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-slate-100 dark:bg-slate-800/60 font-mono">
                    <div>
                      <span className="text-slate-400 block text-[10px]">No. Polisi</span>
                      <span className="font-bold text-secondary">{v.plateNumber}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Odometer</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200">{v.mileage?.toLocaleString('id-ID')} KM</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Tahun</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{v.year}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Transmisi</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200">{v.transmission}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Warna: <strong className="text-slate-700 dark:text-slate-200">{v.color}</strong></span>
                  <button
                    onClick={() => handleDelete(v.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                    title="Hapus Kendaraan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Modal Add Vehicle */}
        <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Tambah Kendaraan Baru">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 text-xs">
              <span className="text-slate-400 font-bold">⚡ Isi Cepat:</span>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    type: 'CAR',
                    brand: 'Porsche',
                    model: '911 GT3 RS',
                    variant: '4.0 Flat-6 Weissach',
                    year: '2024',
                    color: 'Guards Red',
                    plateNumber: 'B 911 RS',
                    vin: 'WP0ZZZ99ZLS198999',
                    engineNumber: 'MA177-9988',
                    transmission: 'DCT',
                    fuelType: 'PETROL',
                    mileage: '3500',
                    photo: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800',
                  })
                }
                className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-500 font-bold hover:bg-blue-500/20"
              >
                Porsche 911
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    type: 'CAR',
                    brand: 'BMW',
                    model: 'M4 Competition',
                    variant: '3.0 Twin-Turbo S58',
                    year: '2024',
                    color: 'Isle of Man Green',
                    plateNumber: 'B 4 M4',
                    vin: 'WBS33AZ00LCM99812',
                    engineNumber: 'S58B30T0',
                    transmission: 'AUTOMATIC',
                    fuelType: 'PETROL',
                    mileage: '5200',
                    photo: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800',
                  })
                }
                className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-500 font-bold hover:bg-amber-500/20"
              >
                BMW M4
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    type: 'MOTORCYCLE',
                    brand: 'Ducati',
                    model: 'Panigale V4 S',
                    variant: '1103cc Desmosedici',
                    year: '2024',
                    color: 'Ducati Red',
                    plateNumber: 'B 4444 DUC',
                    vin: 'ZDM123V4S009871',
                    engineNumber: 'V4S-99120',
                    transmission: 'MANUAL',
                    fuelType: 'PETROL',
                    mileage: '2100',
                    photo: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800',
                  })
                }
                className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 font-bold hover:bg-emerald-500/20"
              >
                Ducati Panigale
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Jenis Kendaraan"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                options={[
                  { label: 'Mobil (Car)', value: 'CAR' },
                  { label: 'Sepeda Motor (Motorcycle)', value: 'MOTORCYCLE' },
                ]}
              />
              <Input
                label="Merek / Brand"
                placeholder="misal: Porsche / Ducati / BMW"
                value={formData.brand}
                onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Model Kendaraan"
                placeholder="misal: 911 GT3 / Panigale V4"
                value={formData.model}
                onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                required
              />
              <Input
                label="Varian / Tipe Spesifik"
                placeholder="misal: 4.0 Flat-6 RS"
                value={formData.variant}
                onChange={(e) => setFormData({ ...formData, variant: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Input
                label="Tahun Pembuatan"
                type="number"
                placeholder="2023"
                value={formData.year}
                onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                required
              />
              <Input
                label="Warna Kendaraan"
                placeholder="misal: Black Metallic"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                required
              />
              <Input
                label="Plat Nomor Polisi"
                placeholder="B 911 PAS"
                value={formData.plateNumber}
                onChange={(e) => setFormData({ ...formData, plateNumber: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Select
                label="Transmisi"
                value={formData.transmission}
                onChange={(e) => setFormData({ ...formData, transmission: e.target.value })}
                options={[
                  { label: 'Automatic', value: 'AUTOMATIC' },
                  { label: 'Manual', value: 'MANUAL' },
                  { label: 'Dual Clutch (DCT)', value: 'DCT' },
                  { label: 'CVT', value: 'CVT' },
                ]}
              />
              <Input
                label="Odometer (KM Saat Ini)"
                type="number"
                placeholder="8500"
                value={formData.mileage}
                onChange={(e) => setFormData({ ...formData, mileage: e.target.value })}
                required
              />
            </div>

            <Input
              label="URL Foto Kendaraan (Opsional)"
              placeholder="https://images.unsplash.com/photo-..."
              value={formData.photo}
              onChange={(e) => setFormData({ ...formData, photo: e.target.value })}
            />

            <div className="pt-4 flex justify-end gap-3 border-t border-slate-200 dark:border-slate-800">
              <Button variant="ghost" onClick={() => setModalOpen(false)}>
                Batal
              </Button>
              <Button type="submit" variant="primary" isLoading={submitting}>
                Simpan Kendaraan
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </CustomerNav>
  );
}
