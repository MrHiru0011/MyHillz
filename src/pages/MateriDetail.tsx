import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, Signal, Lightbulb, ArrowLeft, ArrowRight, CheckCircle, Zap, BookOpen } from 'lucide-react';
import { materiList, materiDetailData } from '@/data/materiData';
import { playClick } from '@/utils/sounds';

export default function MateriDetail() {
  const { id } = useParams<{ id: string }>();
  const materi = materiList.find(m => m.id === id);
  const contents = materiDetailData[id || ''] || [];

  if (!materi) return <Navigate to="/materi" replace />;

  const currentIndex = materiList.findIndex(m => m.id === id);
  const prevMateri = currentIndex > 0 ? materiList[currentIndex - 1] : null;
  const nextMateri = currentIndex < materiList.length - 1 ? materiList[currentIndex + 1] : null;

  const difficultyColor: Record<string, string> = {
    'Mudah': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    'Sedang': 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    'Sulit': 'text-red-400 bg-red-500/10 border-red-500/20',
  };

  return (
    <div className="min-h-screen bg-[#F5F3FF]">
      {/* Hero header */}
      <div className="bg-gradient-hero pt-20 pb-10 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/3 w-56 h-56 bg-cyan-400/15 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <nav className="text-sm text-white/40 mb-5 flex items-center gap-2 flex-wrap">
            <Link to="/" className="hover:text-violet-300 transition-colors" onClick={playClick}>Beranda</Link>
            <span>/</span>
            <Link to="/materi" className="hover:text-violet-300 transition-colors" onClick={playClick}>Materi</Link>
            <span>/</span>
            <span className="text-white/70">{materi.title}</span>
          </nav>
          <span className="inline-block px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-xs font-bold uppercase tracking-wide border border-violet-400/30 mb-4">
            {materi.category}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white leading-tight">{materi.title}</h1>
          <div className="flex flex-wrap gap-4 mt-4 text-xs text-white/40">
            <span className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-white/10">
              <Calendar className="w-3.5 h-3.5" /> 15 Jan 2025
            </span>
            <span className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-white/10">
              <Clock className="w-3.5 h-3.5" /> {Math.max(1, Math.ceil(contents.length * 2))} menit baca
            </span>
            <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${difficultyColor[materi.difficulty]}`}>
              <Signal className="w-3.5 h-3.5" /> {materi.difficulty}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-20">
        {/* Article Content */}
        <div className="space-y-5">
          {contents.length > 0 ? contents.map((content, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="bg-white rounded-2xl shadow-card p-6 sm:p-8 border border-transparent hover:border-violet-100 transition-colors"
            >
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-gradient-violet-cyan flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {idx + 1}
                </span>
                {content.heading}
              </h2>

              {content.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="mt-4 text-slate-600 leading-relaxed text-[15px]">{p}</p>
              ))}

              {content.examples && content.examples.map((ex, eIdx) => (
                <div key={eIdx} className="mt-5 bg-[#0D0A1E] rounded-xl p-5 border border-white/8">
                  <p className="font-semibold text-violet-300 text-xs uppercase tracking-wide mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" /> Contoh Soal
                  </p>
                  <p className="font-mono text-sm text-white/80 whitespace-pre-line leading-relaxed">{ex.question}</p>
                  <div className="mt-4 pt-4 border-t border-white/8">
                    <p className="font-semibold text-emerald-400 text-xs uppercase tracking-wide mb-1.5">Jawaban: {ex.answer}</p>
                    <p className="text-xs text-white/40 leading-relaxed">{ex.explanation}</p>
                  </div>
                </div>
              ))}

              {content.tips && (
                <div className="mt-5 bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 rounded-xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-7 h-7 rounded-lg bg-gradient-violet-cyan flex items-center justify-center">
                      <Lightbulb className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-bold text-violet-700 text-sm">Tips & Trik</span>
                  </div>
                  <ul className="space-y-2">
                    {content.tips.map((tip, tIdx) => (
                      <li key={tIdx} className="flex items-start gap-2.5 text-sm text-violet-800">
                        <CheckCircle className="w-4 h-4 mt-0.5 text-violet-500 shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-card p-10 text-center border border-violet-100"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-violet-50 flex items-center justify-center mb-4">
                <Zap className="w-7 h-7 text-violet-400" />
              </div>
              <p className="text-slate-600 font-medium">Materi untuk <strong>{materi.title}</strong> sedang dalam pengembangan.</p>
              <p className="text-slate-400 text-sm mt-1">Kami sedang menyiapkan konten terbaik untuk kamu.</p>
              <Link
                to="/latihan"
                onClick={playClick}
                className="inline-flex items-center gap-2 mt-5 px-6 py-2.5 bg-gradient-violet-cyan text-white font-semibold rounded-full hover:shadow-glow-primary transition-all duration-200"
              >
                Coba Latihan Soal <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
          {prevMateri ? (
            <Link
              to={`/materi/${prevMateri.id}`}
              onClick={playClick}
              className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600 transition-colors glass-card px-4 py-2.5 rounded-xl border border-slate-200 hover:border-violet-200"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{prevMateri.title}</span>
              <span className="sm:hidden">Sebelumnya</span>
            </Link>
          ) : <div />}
          {nextMateri ? (
            <Link
              to={`/materi/${nextMateri.id}`}
              onClick={playClick}
              className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-violet-600 transition-colors glass-card px-4 py-2.5 rounded-xl border border-slate-200 hover:border-violet-200 text-right"
            >
              <span className="hidden sm:inline">{nextMateri.title}</span>
              <span className="sm:hidden">Selanjutnya</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : <div />}
        </div>

        {/* Related Materi */}
        {materiList.filter(m => m.id !== id && m.category === materi.category).length > 0 && (
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Materi Terkait</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {materiList
                .filter(m => m.id !== id && m.category === materi.category)
                .slice(0, 3)
                .map(m => (
                  <Link
                    key={m.id}
                    to={`/materi/${m.id}`}
                    onClick={playClick}
                    className="block bg-white rounded-xl shadow-card p-5 hover:shadow-elevated transition-all border border-transparent hover:border-violet-200 gradient-border"
                  >
                    <span className="text-xs text-violet-500 font-semibold">{m.category}</span>
                    <h4 className="mt-1 font-semibold text-slate-900 text-sm leading-snug">{m.title}</h4>
                    <p className="mt-2 text-xs text-slate-400">{m.subMateriCount} Sub-materi</p>
                  </Link>
                ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
