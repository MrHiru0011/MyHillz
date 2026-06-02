import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Calculator, MessageSquare, Grid3x3, Clock, Palette,
  Target, User, Brain, Shapes, ChevronRight, Signal, Zap
} from 'lucide-react';
import { materiList, categories } from '@/data/materiData';
import { playClick } from '@/utils/sounds';

const iconMap: Record<string, React.ElementType> = {
  Calculator, MessageSquare, Grid3x3, Clock, Palette,
  Target, User, Brain, Shapes,
};

const difficultyColor: Record<string, string> = {
  'Mudah': 'text-emerald-400 bg-emerald-500/10',
  'Sedang': 'text-amber-400 bg-amber-500/10',
  'Sulit': 'text-red-400 bg-red-500/10',
};

const cardGradients = [
  'from-violet-500 to-purple-600',
  'from-cyan-400 to-blue-500',
  'from-amber-400 to-orange-500',
  'from-emerald-400 to-teal-500',
  'from-rose-400 to-pink-500',
  'from-violet-400 to-fuchsia-500',
  'from-sky-400 to-blue-500',
  'from-lime-400 to-green-500',
  'from-orange-400 to-red-500',
];

export default function Materi() {
  const [activeCategory, setActiveCategory] = useState('Semua');

  const filtered = activeCategory === 'Semua'
    ? materiList
    : materiList.filter(m => m.category === activeCategory);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-hero pt-28 pb-14 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <nav className="text-sm text-white/40 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-violet-300 transition-colors" onClick={playClick}>Beranda</Link>
            <span>/</span>
            <span className="text-white/70">Materi</span>
          </nav>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-violet-cyan flex items-center justify-center shadow-glow-primary">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Materi Psikotes</h1>
          </div>
          <p className="mt-1 text-white/60 max-w-xl">
            Pelajari semua jenis soal psikotes dengan materi pembelajaran terstruktur dan mudah dipahami.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mt-7">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { playClick(); setActiveCategory(cat); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-gradient-violet-cyan text-white shadow-glow-primary'
                    : 'glass text-white/70 hover:text-white border border-white/15 hover:border-violet-400/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Materi List */}
      <section className="py-10 sm:py-12 bg-[#F5F3FF] px-4 sm:px-6 pb-24">
        <div className="max-w-6xl mx-auto space-y-4">
          {filtered.map((materi, i) => {
            const Icon = iconMap[materi.icon] || Brain;
            const gradient = cardGradients[i % cardGradients.length];
            return (
              <motion.div
                key={materi.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <Link
                  to={`/materi/${materi.id}`}
                  onClick={playClick}
                  className="group flex flex-col sm:flex-row bg-white rounded-2xl shadow-card overflow-hidden hover:shadow-elevated transition-all duration-300 border border-transparent hover:border-violet-200"
                >
                  <div className={`sm:w-52 h-36 sm:h-auto bg-gradient-to-br ${gradient} flex items-center justify-center shrink-0 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/15" />
                    <Icon className="w-12 h-12 text-white/70 group-hover:text-white group-hover:scale-110 transition-all duration-300 relative z-10" />
                  </div>
                  <div className="flex-1 p-6">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="inline-block px-3 py-1 rounded-full bg-violet-50 text-violet-600 text-[10px] font-bold uppercase tracking-wide border border-violet-100">
                        {materi.category}
                      </span>
                      <span className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${difficultyColor[materi.difficulty]}`}>
                        <Signal className="w-3 h-3" />
                        {materi.difficulty}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
                      {materi.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-500 line-clamp-2">{materi.description}</p>
                    <div className="flex items-center justify-between mt-5">
                      <span className="text-xs text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
                        {materi.subMateriCount} Sub-materi &bull; {materi.soalCount} Soal
                      </span>
                      <span className="flex items-center gap-1.5 text-sm font-bold text-violet-500 group-hover:gap-2.5 transition-all">
                        Pelajari <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
