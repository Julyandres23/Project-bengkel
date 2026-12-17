import Link from 'next/link';
import { Wrench, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-accent shadow-sm">
                <Wrench className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xl font-black text-slate-900 dark:text-white tracking-wider">
                  GARASI<span className="text-accent">+</span>
                </span>
                <span className="block text-[9px] font-bold text-slate-500 uppercase tracking-widest -mt-1">
                  Luxury Workshop
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Workshop spesialis kendaraan supercar, sportscar, dan motor moge Eropa. Pengerjaan berstandar dealer resmi, pengencangan baut torsi digital pabrikan, dan live tracker pengerjaan ke smartphone Anda.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-secondary transition-colors shadow-sm">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-secondary transition-colors shadow-sm">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-secondary transition-colors shadow-sm">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-slate-900 dark:text-white font-bold text-base tracking-wide uppercase text-xs">Layanan Utama</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/#services" className="hover:text-secondary transition-colors">Servis Berkala Supercar</Link></li>
              <li><Link href="/#services" className="hover:text-secondary transition-colors">Diagnosa ECU & Dyno Tuning</Link></li>
              <li><Link href="/#services" className="hover:text-secondary transition-colors">Brembo Brake System Service</Link></li>
              <li><Link href="/#services" className="hover:text-secondary transition-colors">9H Nano Ceramic Coating</Link></li>
              <li><Link href="/#services" className="hover:text-secondary transition-colors">Perbaikan Kaki-kaki & Suspensi</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h4 className="text-slate-900 dark:text-white font-bold text-base tracking-wide uppercase text-xs">Kontak Workshop</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>Jl. Sultan Iskandar Muda No. 88, Kebayoran Lama, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <a
                  href="https://wa.me/6289636597402"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-500 font-mono font-bold transition-colors"
                >
                  0896-3659-7402 (WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>service@garasiplus.id</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Business Hours */}
          <div className="space-y-4">
            <h4 className="text-slate-900 dark:text-white font-bold text-base tracking-wide uppercase text-xs">Jam Operasional</h4>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-sm shadow-sm">
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>Senin - Jumat</span>
                <span className="font-semibold text-slate-900 dark:text-white">08:00 - 18:00 WIB</span>
              </div>
              <div className="flex justify-between text-slate-700 dark:text-slate-300">
                <span>Sabtu</span>
                <span className="font-semibold text-slate-900 dark:text-white">08:00 - 17:00 WIB</span>
              </div>
              <div className="flex justify-between text-slate-500 dark:text-slate-400">
                <span>Minggu & Hari Libur</span>
                <span className="font-semibold text-accent">Tutup / Emergency Only</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-900 text-center text-xs text-slate-400">
          © 2026 GARASI+ Luxury Workshop Platform. All Rights Reserved. Designed for Supercars & Motorcycles.
        </div>
      </div>
    </footer>
  );
}
