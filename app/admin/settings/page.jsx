'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { Settings, Save, Phone, Mail, MapPin, Percent, MessageSquare } from 'lucide-react';
import AdminSidebar from '@/components/layout/AdminSidebar';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

export default function AdminSettingsPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [settings, setSettings] = useState({
    workshop_name: 'GARASI+ Luxury Workshop',
    phone: '+62 812-9000-8888',
    whatsapp: '+6281290008888',
    email: 'service@garasiplus.id',
    address: 'Jl. Sultan Iskandar Muda No. 88, Kebayoran Lama, Jakarta Selatan',
    business_hours: 'Senin - Sabtu: 08:00 - 18:00 WIB',
    tax_rate: '11',
    whatsapp_template: 'Halo {{name}}, booking {{booking_no}} untuk kendaraan {{vehicle}} telah terkonfirmasi di GARASI+.',
  });

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const res = await axios.get('/api/settings');
      if (res.data.success && res.data.settings) {
        setSettings((prev) => ({ ...prev, ...res.data.settings }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const token = localStorage.getItem('garasi_token');
      const res = await axios.post('/api/settings', settings, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.success) {
        toast.success('Pengaturan garasi berhasil disimpan!');
      }
    } catch (err) {
      toast.error('Gagal menyimpan pengaturan');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminSidebar>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Pengaturan Workshop & Sistem
          </h1>
          <p className="text-sm text-slate-400">
            Kustomisasi profil bengkel, persentase PPN faktur, serta templat notifikasi WhatsApp.
          </p>
        </div>

        <form onSubmit={handleSave} className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nama Workshop / Garasi"
              value={settings.workshop_name}
              onChange={(e) => setSettings({ ...settings, workshop_name: e.target.value })}
              required
            />
            <Input
              label="Nomor Telepon Workshop"
              icon={Phone}
              value={settings.phone}
              onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Nomor WhatsApp Gateway"
              placeholder="+62812xxxx"
              value={settings.whatsapp}
              onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
              required
            />
            <Input
              label="Email Resmi Service"
              type="email"
              icon={Mail}
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              required
            />
          </div>

          <Input
            label="Alamat Lengkap Workshop"
            icon={MapPin}
            value={settings.address}
            onChange={(e) => setSettings({ ...settings, address: e.target.value })}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Jam Operasional"
              value={settings.business_hours}
              onChange={(e) => setSettings({ ...settings, business_hours: e.target.value })}
              required
            />
            <Input
              label="Tarif Pajak PPN (%)"
              type="number"
              icon={Percent}
              value={settings.tax_rate}
              onChange={(e) => setSettings({ ...settings, tax_rate: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-slate-400 mb-1.5 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-emerald-400" />
              <span>Templat Pesan Notifikasi WhatsApp Automatic Alert</span>
            </label>
            <textarea
              rows={3}
              value={settings.whatsapp_template}
              onChange={(e) => setSettings({ ...settings, whatsapp_template: e.target.value })}
              className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs font-mono focus:outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>

          <div className="pt-4 flex justify-end border-t border-slate-800">
            <Button type="submit" variant="primary" icon={Save} isLoading={saving}>
              Simpan Pengaturan Garasi
            </Button>
          </div>
        </form>
      </div>
    </AdminSidebar>
  );
}
