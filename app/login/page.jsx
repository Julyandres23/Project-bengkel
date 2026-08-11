'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Wrench, Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await login(email, password);
    setLoading(false);
  };

  const fillQuickAdmin = () => {
    setEmail('admin@garasi.id');
    setPassword('password123');
  };

  const fillQuickCustomer = () => {
    setEmail('budi@gmail.com');
    setPassword('password123');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[140px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-card p-8 rounded-3xl border border-slate-800 shadow-2xl relative z-10 space-y-6"
      >
        {/* Brand */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white shadow-glow-blue">
              <Wrench className="w-6 h-6 stroke-[2.5]" />
            </div>
            <span className="text-2xl font-black text-white tracking-wider">
              GARASI<span className="text-accent">+</span>
            </span>
          </Link>
          <h2 className="text-xl font-bold text-white tracking-tight pt-2">Masuk ke Akun Anda</h2>
          <p className="text-xs text-slate-400">Kelola reservasi & pantau progres perbaikan kendaraan</p>
        </div>

        {/* Demo Quick Fill Helper Buttons */}
        <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block text-center">
            Demo Quick Login
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={fillQuickAdmin}
              type="button"
              className="py-1.5 px-3 rounded-xl bg-blue-500/10 text-blue-400 font-bold hover:bg-blue-500/20 transition-colors"
            >
              🔑 Login Admin
            </button>
            <button
              onClick={fillQuickCustomer}
              type="button"
              className="py-1.5 px-3 rounded-xl bg-orange-500/10 text-accent font-bold hover:bg-orange-500/20 transition-colors"
            >
              🏎️ Login Customer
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
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
              <input type="checkbox" className="rounded bg-slate-900 border-slate-700 text-secondary focus:ring-secondary" defaultChecked />
              <span>Ingat Saya</span>
            </label>
            <a href="#" className="text-secondary hover:underline">Lupa Password?</a>
          </div>

          <Button
            type="submit"
            variant="primary"
            className="w-full py-3"
            isLoading={loading}
            icon={LogIn}
          >
            Masuk Sekarang
          </Button>
        </form>

        <div className="text-center text-xs text-slate-400 pt-2 border-t border-slate-800">
          Belum memiliki akun?{' '}
          <Link href="/register" className="text-secondary font-bold hover:underline">
            Daftar Akun Baru
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
