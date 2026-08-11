import Link from 'next/link';
import { Wrench, Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-white shadow-glow-blue">
                <Wrench className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="text-xl font-black text-white tracking-wider">
                GARASI<span className="text-accent">+</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Platform manajemen bengkel kendaraan mewah dan supercar modern. Presisi tinggi, mekanik tersertifikasi dealer resmi, dan transparansi pengerjaan real-time.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-800 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide uppercase text-xs">Layanan Utama</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/#services" className="hover:text-white transition-colors">Servis Berkala Supercar</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Diagnosa ECU & Dyno Tuning</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Brembo Brake System Service</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">9H Nano Ceramic Coating</Link></li>
              <li><Link href="/#services" className="hover:text-white transition-colors">Perbaikan Kaki-kaki & Suspensi</Link></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide uppercase text-xs">Kontak Workshop</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>Jl. Sultan Iskandar Muda No. 88, Kebayoran Lama, Jakarta Selatan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-secondary shrink-0" />
                <span>+62 812-9000-8888</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                <span>service@garasiplus.id</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Business Hours */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wide uppercase text-xs">Jam Operasional</h4>
            <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-2 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Senin - Jumat</span>
                <span className="font-semibold text-white">08:00 - 18:00 WIB</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Sabtu</span>
                <span className="font-semibold text-white">08:00 - 17:00 WIB</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Minggu & Hari Libur</span>
                <span className="font-semibold text-accent">Tutup / Emergency Only</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 text-center text-xs text-slate-500">
          © 2026 GARASI+ Luxury Workshop Platform. All Rights Reserved. Designed for Supercars & Motorcycles.
        </div>
      </div>
    </footer>
  );
}
