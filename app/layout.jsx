import Providers from '@/providers/Providers';
import './globals.css';

export const metadata = {
  title: 'GARASI+ | Luxury Vehicle Workshop & Supercar Service Platform',
  description: 'Platform manajemen bengkel modern untuk Mobil & Sepeda Motor Mewah. Garansi resmi, mekanik bersertifikasi, dan live tracking perbaikan.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans antialiased selection:bg-secondary selection:text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
