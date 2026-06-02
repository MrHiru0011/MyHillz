import { Link } from 'react-router-dom';
import { Zap, Instagram, Twitter, Youtube } from 'lucide-react';
import { playClick } from '@/utils/sounds';

const menuLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/materi', label: 'Materi' },
  { to: '/latihan', label: 'Latihan' },
  { to: '/tes-indomaret-alfamart', label: 'Tes Ritel' },
];

const materiLinks = [
  { to: '/materi/logika-matematika', label: 'Logika Matematika' },
  { to: '/materi/verbal-analogi', label: 'Verbal Analogi' },
  { to: '/materi/angka-berkolom', label: 'Angka Berkolom' },
  { to: '/materi/tes-kraepelin', label: 'Tes Kraepelin' },
  { to: '/materi/tes-wartegg', label: 'Tes Wartegg' },
  { to: '/materi/tes-fokus', label: 'Tes Fokus' },
  { to: '/tes-indomaret-alfamart', label: 'Tes Indomaret' },
];

const helpLinks = [
  { to: '#', label: 'FAQ' },
  { to: '#', label: 'Panduan Pengguna' },
  { to: '#', label: 'Kebijakan Privasi' },
  { to: '#', label: 'Syarat & Ketentuan' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0D0A1E] text-white/60 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-cyan-500/8 rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          <div>
            <Link to="/" className="flex items-center gap-2.5" onClick={playClick}>
              <div className="w-9 h-9 rounded-xl bg-gradient-violet-cyan flex items-center justify-center shadow-glow-primary">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Psikotes Hillz</span>
            </Link>
            <p className="mt-4 text-sm text-white/40 leading-relaxed">
              Platform latihan psikotes terlengkap dengan materi, bank soal, dan simulasi ujian real-time.
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/6 hover:bg-violet-600/30 flex items-center justify-center text-white/40 hover:text-violet-300 transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/6 hover:bg-violet-600/30 flex items-center justify-center text-white/40 hover:text-violet-300 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/6 hover:bg-violet-600/30 flex items-center justify-center text-white/40 hover:text-violet-300 transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Menu</h4>
            <ul className="space-y-2.5">
              {menuLinks.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={playClick}
                    className="text-sm text-white/50 hover:text-violet-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Materi</h4>
            <ul className="space-y-2.5">
              {materiLinks.map(link => (
                <li key={link.to + link.label}>
                  <Link
                    to={link.to}
                    onClick={playClick}
                    className="text-sm text-white/50 hover:text-violet-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Bantuan</h4>
            <ul className="space-y-2.5">
              {helpLinks.map(link => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    onClick={playClick}
                    className="text-sm text-white/50 hover:text-violet-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/6 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/25">
            &copy; 2025 Psikotes Hillz. All rights reserved.
          </p>
          <p className="text-xs text-white/20">
            Belajar cerdas, lulus dengan percaya diri.
          </p>
        </div>
      </div>
    </footer>
  );
}
