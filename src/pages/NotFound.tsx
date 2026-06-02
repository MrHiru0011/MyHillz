import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Zap } from 'lucide-react';
import { playClick } from '@/utils/sounds';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-hero flex flex-col items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/15 rounded-full orb pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full orb orb-delay pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center glass-dark rounded-3xl p-10 sm:p-14 border border-white/10 shadow-dramatic max-w-md relative z-10"
      >
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-violet-cyan flex items-center justify-center shadow-glow-primary mb-6">
          <Zap className="w-8 h-8 text-white fill-white" />
        </div>
        <div className="text-7xl font-black text-gradient-primary mb-3">404</div>
        <h1 className="text-2xl font-bold text-white">Halaman Tidak Ditemukan</h1>
        <p className="mt-3 text-white/50 text-sm leading-relaxed">
          Halaman yang kamu cari tidak tersedia atau telah dipindahkan. Silakan kembali ke beranda.
        </p>
        <Link
          to="/"
          onClick={playClick}
          className="inline-flex items-center gap-2 mt-7 px-6 py-3 bg-gradient-violet-cyan text-white font-semibold rounded-full hover:shadow-glow-primary hover:-translate-y-0.5 transition-all duration-200"
        >
          <Home className="w-4 h-4" /> Kembali ke Beranda
        </Link>
      </motion.div>
    </div>
  );
}
