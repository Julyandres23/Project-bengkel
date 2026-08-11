'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  CalendarCheck,
  Wrench,
  Users,
  Car,
  Package,
  Truck,
  DollarSign,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

export default function AdminSidebar({ children }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { label: 'Dashboard Analytics', icon: LayoutDashboard, href: '/admin/dashboard' },
    { label: 'Manajemen Booking', icon: CalendarCheck, href: '/admin/bookings' },
    { label: 'Workstation Perbaikan', icon: Wrench, href: '/admin/repairs' },
    { label: 'Direktori Pelanggan', icon: Users, href: '/admin/customers' },
    { label: 'Data Kendaraan', icon: Car, href: '/admin/vehicles' },
    { label: 'Katalog Service', icon: Wrench, href: '/admin/services' },
    { label: 'Spare Part & Stok', icon: Package, href: '/admin/spare-parts' },
    { label: 'Supplier Inventory', icon: Truck, href: '/admin/suppliers' },
    { label: 'Laporan Keuangan', icon: DollarSign, href: '/admin/finance' },
    { label: 'Pengaturan Garasi', icon: Settings, href: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Sidebar Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-slate-900 border-r border-slate-800 p-6 fixed inset-y-0 z-30">
        {/* Brand */}
        <div className="flex items-center justify-between pb-6 border-b border-slate-800">
          <Link href="/admin/dashboard" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white shadow-glow-blue">
              <Wrench className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xl font-black text-white tracking-wider">
                GARASI<span className="text-accent">+</span>
              </span>
              <span className="block text-[9px] font-bold text-secondary uppercase tracking-widest">
                ADMIN PANEL
              </span>
            </div>
          </Link>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 py-6 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-secondary text-white shadow-glow-blue font-bold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 opacity-80" />}
              </Link>
            );
          })}
        </nav>

        {/* Profile Footer */}
        <div className="pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-800/60 border border-slate-800">
            <div className="flex items-center gap-3">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt={user?.name || 'Admin'}
                className="w-10 h-10 rounded-xl object-cover ring-2 ring-secondary/50"
              />
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-white truncate">{user?.name || 'Admin Garasi'}</p>
                <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="p-2 rounded-xl text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
              title="Keluar"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Topbar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white">
            <Wrench className="w-4 h-4" />
          </div>
          <span className="font-extrabold text-white text-lg">GARASI+ Admin</span>
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl bg-slate-800 text-slate-200"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            className="lg:hidden fixed inset-0 z-50 bg-slate-950 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <span className="text-xl font-bold text-white">Menu Admin</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-xl bg-slate-800 text-slate-300"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="mt-6 space-y-2">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-200 bg-slate-900 border border-slate-800 font-medium"
                  >
                    <item.icon className="w-5 h-5 text-secondary" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>

            <button
              onClick={() => {
                setMobileOpen(false);
                logout();
              }}
              className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-red-500/10 text-red-500 font-bold border border-red-500/20"
            >
              <LogOut className="w-5 h-5" />
              <span>Keluar dari Admin</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Viewport */}
      <main className="flex-1 lg:ml-72 p-4 sm:p-8 pt-20 lg:pt-8 max-w-7xl w-full mx-auto">
        {children}
      </main>
    </div>
  );
}
