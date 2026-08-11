'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Car, Bike, Search, Download } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import LoadingSkeleton from '@/components/ui/LoadingSkeleton';

export default function AdminVehiclesPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.get('/api/vehicles', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        setVehicles(res.data.vehicles);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filtered = vehicles.filter(
    (v) =>
      v.brand.toLowerCase().includes(search.toLowerCase()) ||
      v.model.toLowerCase().includes(search.toLowerCase()) ||
      v.plateNumber.toLowerCase().includes(search.toLowerCase()) ||
      v.customer?.user?.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AdminSidebar>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Direktori Seluruh Kendaraan (Cars & Motorcycles)
          </h1>
          <p className="text-sm text-slate-400">
            Daftar lengkap kendaraan pelanggan yang terdaftar di platform GARASI+.
          </p>
        </div>

        <div className="glass-card p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-4">
          <div className="w-full sm:w-80">
            <Input
              placeholder="Cari merek, model, plat nomor..."
              icon={Search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <LoadingSkeleton rows={4} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((v) => (
              <Card key={v.id} className="p-6 space-y-4 border-slate-800">
                <div className="relative h-44 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
                  <img
                    src={v.photo || 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=800'}
                    alt={v.model}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-accent border border-slate-700">
                    {v.type === 'CAR' ? '🚗 Mobil' : '🏍️ Motor'}
                  </div>
                </div>

                <div>
                  <h3 className="font-extrabold text-xl text-white">
                    {v.brand} {v.model}
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">Pemilik: <strong className="text-slate-200">{v.customer?.user?.name || 'Customer'}</strong></p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs p-3 rounded-xl bg-slate-900 font-mono border border-slate-800">
                  <div>
                    <span className="text-slate-500 block text-[10px]">No. Polisi</span>
                    <span className="font-bold text-secondary">{v.plateNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Odometer</span>
                    <span className="font-bold text-white">{v.mileage?.toLocaleString('id-ID')} KM</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Transmisi</span>
                    <span className="font-semibold text-slate-300">{v.transmission}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[10px]">Bahan Bakar</span>
                    <span className="font-semibold text-slate-300">{v.fuelType}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminSidebar>
  );
}
