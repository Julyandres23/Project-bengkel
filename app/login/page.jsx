'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Wrench, Mail, Lock, LogIn, UserCheck, ShieldCheck, Check } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  };

  // Only fills form fields without instant login, so user can choose and review
  const handleSelectAdmin = () => {
    setSelectedRole('ADMIN');
    setEmail('admin@garasi.id');
    setPassword('admin123');
  };

  const handleSelectCustomer = () => {
    setSelectedRole('CUSTOMER');
    setEmail('budi@gmail.com');
    setPassword('customer123');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-4 relative transition-colors duration-200">
      <div className="w-full max-w-md bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl dark:shadow-2xl relative z-10 space-y-6 transition-colors">
        {/* Brand */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-accent shadow-sm">
              <Wrench className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="text-2xl font-black text-slate-900 dark:text-white tracking-wider">
              GARASI<span className="text-accent">+</span>
            </span>
          </Link>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight pt-2">Masuk ke Akun Anda</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Kelola reservasi & pantau progres perbaikan kendaraan</p>
        </div>

        {/* Demo Account Selector Buttons (Auto-fills inputs without instant redirect) */}
        <div className="p-3.5 rounded-2xl bg-slate-100/80 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
            <span className="uppercase tracking-wider">Pilih Akun Demo (Auto-Fill):</span>
            <span className="text-[10px] text-slate-400">Klik untuk isi form</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={handleSelectAdmin}
              type="button"
              className={`py-2.5 px-3 rounded-xl border font-bold transition-all flex items-center justify-center gap-1.5 ${
                selectedRole === 'ADMIN'
                  ? 'bg-blue-500 text-white border-blue-600 shadow-md ring-2 ring-blue-500/30'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400 hover:text-blue-500'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Akun Admin</span>
              {selectedRole === 'ADMIN' && <Check className="w-3.5 h-3.5 shrink-0 ml-0.5" />}
            </button>

            <button
              onClick={handleSelectCustomer}
              type="button"
              className={`py-2.5 px-3 rounded-xl border font-bold transition-all flex items-center justify-center gap-1.5 ${
                selectedRole === 'CUSTOMER'
                  ? 'bg-orange-500 text-white border-orange-600 shadow-md ring-2 ring-orange-500/30'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-orange-400 hover:text-orange-500'
              }`}
            >
              <UserCheck className="w-4 h-4 shrink-0" />
              <span>Akun Customer</span>
              {selectedRole === 'CUSTOMER' && <Check className="w-3.5 h-3.5 shrink-0 ml-0.5" />}
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="nama@domain.com"
            icon={Mail}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSelectedRole('');
            }}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={Lock}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setSelectedRole('');
            }}
            required
          />

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-slate-500 dark:text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-secondary focus:ring-secondary"
                defaultChecked
              />
              <span>Ingat Saya</span>
            </label>
            <span className="text-slate-400 dark:text-slate-500 text-[11px]">
              Password demo: apa saja
            </span>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full py-3 text-sm font-bold shadow-md"
            isLoading={loading}
            icon={LogIn}
          >
            Masuk Sekarang
          </Button>
        </form>

        <div className="text-center text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          Belum memiliki akun?{' '}
          <Link href="/register" className="text-secondary font-bold hover:underline">
            Daftar Akun Baru
          </Link>
        </div>
      </div>
    </div>
  );
}
