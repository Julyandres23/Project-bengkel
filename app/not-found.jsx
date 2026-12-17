import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-slate-950 text-white text-center">
      <h2 className="text-4xl font-extrabold mb-2">404 - Halaman Tidak Ditemukan</h2>
      <p className="text-slate-400 mb-6 text-sm">Halaman yang Anda tuju tidak tersedia atau telah dipindahkan.</p>
      <Link href="/" className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 transition-colors">
        Kembali ke Beranda
      </Link>
    </div>
  );
}
