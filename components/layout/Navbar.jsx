'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Wrench, Sun, Moon, ChevronDown, User, LogOut, ShieldCheck, Car, Calendar } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import Button from '../ui/Button';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white shadow-glow-blue group-hover:scale-105 transition-transform">
              <Wrench className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="text-xl font-black tracking-wider bg-gradient-to-r from-slate-900 via-secondary to-accent dark:from-white dark:via-blue-400 dark:to-accent bg-clip-text text-transparent">
                GARASI<span className="text-accent">+</span>
              </span>
              <span className="block text-[9px] font-bold tracking-widest text-slate-500 dark:text-slate-400 uppercase -mt-1">
                Luxury Workshop
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm">
            <Link href="/" className="text-slate-700 dark:text-slate-200 hover:text-secondary transition-colors">
              Beranda
            </Link>

            {/* Mega Menu Toggle */}
            <div className="relative" onMouseLeave={() => setMegaMenuOpen(false)}>
              <button
                onMouseEnter={() => setMegaMenuOpen(true)}
                onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-secondary py-2"
              >
                <span>Layanan Supercar & Motor</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              <AnimatePresence>
                {megaMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 w-96 glass-card p-4 rounded-2xl shadow-luxury border border-slate-200 dark:border-slate-800 grid grid-cols-1 gap-2"
                  >
                    <Link
                      href="/#services"
                      className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors flex items-start gap-3"
                    >
                      <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                        <Wrench className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white">Servis Berkala Premium</div>
                        <div className="text-xs text-slate-500">Ganti oli flush, filter OEM, & 50-point inspection</div>
                      </div>
                    </Link>
                    <Link
                      href="/#services"
                      className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors flex items-start gap-3"
                    >
                      <div className="p-2 rounded-lg bg-orange-500/10 text-accent">
                        <Car className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white">ECU & Performance Tuning</div>
                        <div className="text-xs text-slate-500">Diagnosa dealer level & kalibrasi performa</div>
                      </div>
                    </Link>
                    <Link
                      href="/#services"
                      className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors flex items-start gap-3"
                    >
                      <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-slate-900 dark:text-white">9H Nano Ceramic Coating</div>
                        <div className="text-xs text-slate-500">Perlindungan cat 3-layer & paint correction</div>
                      </div>
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/#gallery" className="text-slate-700 dark:text-slate-200 hover:text-secondary transition-colors">
              Galeri Workshop
            </Link>
            <Link href="/#reviews" className="text-slate-700 dark:text-slate-200 hover:text-secondary transition-colors">
              Ulasan
            </Link>
            <Link href="/#contact" className="text-slate-700 dark:text-slate-200 hover:text-secondary transition-colors">
              Kontak & Lokasi
            </Link>
          </div>

          {/* Right Action Icons & Auth */}
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:scale-105 transition-all"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                    alt={user.name}
                    className="w-8 h-8 rounded-lg object-cover ring-2 ring-secondary/40"
                  />
                  <span className="font-semibold text-sm text-slate-800 dark:text-slate-200 hidden sm:inline">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 glass-card p-2 rounded-2xl shadow-luxury border border-slate-200 dark:border-slate-800 z-50"
                    >
                      <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 mb-1">
                        <p className="font-bold text-sm text-slate-900 dark:text-white">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded-md bg-secondary/10 text-secondary">
                          {user.role}
                        </span>
                      </div>

                      {user.role === 'ADMIN' ? (
                        <Link
                          href="/admin/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                        >
                          <ShieldCheck className="w-4 h-4 text-secondary" />
                          <span>Admin Portal</span>
                        </Link>
                      ) : (
                        <Link
                          href="/customer/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                        >
                          <User className="w-4 h-4 text-secondary" />
                          <span>Dashboard Saya</span>
                        </Link>
                      )}

                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-xl transition-colors mt-1"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Keluar</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Masuk
                  </Button>
                </Link>
                <Link href="/customer/book">
                  <Button variant="primary" size="sm" icon={Calendar}>
                    Book Service
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
