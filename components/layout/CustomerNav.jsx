'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Car, CalendarPlus, FileText, User, Wrench } from 'lucide-react';
import Navbar from './Navbar';

export default function CustomerNav({ children }) {
  const pathname = usePathname();

  const mobileTabs = [
    { label: 'Beranda', icon: Home, href: '/customer/dashboard' },
    { label: 'Garasi', icon: Car, href: '/customer/vehicles' },
    { label: 'Book', icon: CalendarPlus, href: '/customer/book' },
    { label: 'Riwayat', icon: Wrench, href: '/customer/bookings' },
    { label: 'Invoice', icon: FileText, href: '/customer/invoices' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-20 md:pb-0">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 border-t border-slate-200 dark:border-slate-800 px-3 py-2 flex items-center justify-around transform-gpu">
        {mobileTabs.map((tab) => {
          const isActive = pathname === tab.href;
          const Icon = tab.icon;

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'text-secondary dark:text-blue-400 scale-105'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
