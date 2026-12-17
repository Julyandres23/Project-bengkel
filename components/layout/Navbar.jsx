'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Wrench, Sun, Moon, ChevronDown, User, LogOut, ShieldCheck, Car, Calendar, Phone } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import Button from '../ui/Button';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-40 w-full bg-white/95 dark:bg-slate-950/95 border-b border-slate-200 dark:border-slate-800 backdrop-blur-sm transition-colors duration-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3.5">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-accent group-hover:border-accent transition-colors">
              <Wrench className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black tracking-tight text-slate-900 dark:text-white">
                  GARASI<span className="text-accent">+</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-150 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 uppercase tracking-wider">
                  Workshop
                </span>
              </div>
              <span className="block text-[10px] font-medium tracking-wide text-slate-500 dark:text-slate-400">
                Supercar & Superbike Specialist
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-7 font-medium text-sm">
            <Link href="/" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
              Beranda
            </Link>

            {/* Mega Menu Toggle */}
            <div className="relative" onMouseLeave={() => setMegaMenuOpen(false)}>
              <button
                onMouseEnter={() => setMegaMenuOpen(true)}
                onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white py-2"
              >
                <span>Spesialisasi Servis</span>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {megaMenuOpen && (
                <div className="absolute top-full left-0 w-96 bg-white dark:bg-slate-900 p-4 rounded-2xl shadow-xl dark:shadow-2xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 gap-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <Link
                    href="/#services"
                    onClick={() => setMegaMenuOpen(false)}
                    className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-blue-500/10 text-secondary">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white">Servis Berkala Supercar</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Oli Mobil 1 ESP, filter OEM, & 50-point scanner PIWIS/ISTA</div>
                    </div>
                  </Link>

                  <Link
                    href="/#services"
                    onClick={() => setMegaMenuOpen(false)}
                    className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-orange-500/10 text-accent">
                      <Car className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white">Diagnosa ECU & Dyno Cell</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Chassis dyno kalibrasi air-fuel & dealer fault check</div>
                    </div>
                  </Link>

                  <Link
                    href="/#services"
                    onClick={() => setMegaMenuOpen(false)}
                    className="p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-start gap-3"
                  >
                    <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 dark:text-emerald-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900 dark:text-white">Pengereman Brembo & Kaki-kaki</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Bubut disc rotor presisi, kampas rem karbon keramik</div>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            <Link href="/#reviews" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
              Ulasan Pelanggan
            </Link>
            <Link href="/#contact" className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
              Kontak & Lokasi
            </Link>
          </div>

          {/* Right Action Icons & Auth */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all shadow-sm"
              aria-label="Toggle Theme"
              title={theme === 'dark' ? 'Ganti ke Mode Terang (Light Mode)' : 'Ganti ke Mode Gelap (Dark Mode)'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 transition-transform hover:rotate-45" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 transition-transform hover:-rotate-12" />
              )}
            </button>

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <img
                    src={user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                    alt={user.name}
                    loading="lazy"
                    decoding="async"
                    className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700"
                  />
                  <span className="font-semibold text-sm text-slate-800 dark:text-slate-200 hidden sm:inline">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 text-slate-400" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 p-2 rounded-2xl shadow-xl dark:shadow-2xl border border-slate-200 dark:border-slate-800 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                      <p className="font-bold text-sm text-slate-900 dark:text-white">{user.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] font-bold rounded bg-secondary/10 text-secondary dark:text-blue-400">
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
                      <>
                        <Link
                          href="/customer/dashboard"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                        >
                          <User className="w-4 h-4 text-secondary" />
                          <span>Dashboard Saya</span>
                        </Link>
                        <Link
                          href="/customer/vehicles"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                        >
                          <Car className="w-4 h-4 text-secondary" />
                          <span>Garasi Kendaraan</span>
                        </Link>
                        <Link
                          href="/customer/bookings"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                        >
                          <Calendar className="w-4 h-4 text-secondary" />
                          <span>Riwayat Booking</span>
                        </Link>
                        <Link
                          href="/customer/invoices"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
                        >
                          <ShieldCheck className="w-4 h-4 text-secondary" />
                          <span>Tagihan & Invoice</span>
                        </Link>
                      </>
                    )}

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl transition-colors mt-1"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Keluar</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white">
                    Masuk
                  </Button>
                </Link>
                <Link href="/customer/book">
                  <Button variant="primary" size="sm" icon={Calendar} className="font-bold">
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
