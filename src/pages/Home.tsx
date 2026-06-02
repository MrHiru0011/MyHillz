import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen, Brain, Timer, FileText, TrendingUp, Gift,
  Star, ChevronDown, BookOpenCheck, Grid3x3, MessageSquare,
  Clock, Palette, Target, ShoppingCart, Store, Zap, ArrowRight
} from 'lucide-react';
import { playClick } from '@/utils/sounds';

const features = [
  {
    icon: BookOpen,
    color: 'from-violet-500 to-purple-600',
    glow: 'shadow-[0_0_20px_rgba(124,58,237,0.3)]',
    title: 'Materi Lengkap',
    description: 'Puluhan materi pembelajaran dari logika matematika, verbal analogi, tes fokus, hingga tes khusus Indomaret & Alfamart.',
  },
  {
    icon: Brain,
    color: 'from-cyan-400 to-blue-500',
    glow: 'shadow-[0_0_20px_rgba(6,182,212,0.3)]',
    title: 'Latihan Interaktif',
    description: 'Ribuan soal latihan dengan sistem penilaian otomatis, pembahasan detail, dan pelacakan progress belajar harian.',
  },
  {
    icon: Timer,
    color: 'from-amber-400 to-orange-500',
    glow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]',
    title: 'Simulasi Ujian',
    description: 'Ujian simulasi dengan timer real-time, sistem penilaian seperti ujian sebenarnya, dan laporan hasil detail.',
  },
  {
    icon: FileText,
    color: 'from-emerald-400 to-teal-500',
    glow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]',
    title: 'Pembahasan Detail',
    description: 'Setiap soal dilengkapi dengan penjelasan langkah demi langkah dan tips strategi penyelesaian.',
  },
  {
    icon: TrendingUp,
    color: 'from-rose-400 to-pink-500',
    glow: 'shadow-[0_0_20px_rgba(244,63,94,0.3)]',
    title: 'Progress Belajar',
    description: 'Pantau perkembangan belajarmu dengan dashboard statistik, grafik skor, dan rekor latihan harian.',
  },
  {
    icon: Gift,
    color: 'from-violet-400 to-fuchsia-500',
    glow: 'shadow-[0_0_20px_rgba(167,85,247,0.3)]',
    title: 'Akses Gratis',
    description: 'Akses semua materi pembelajaran dan soal latihan tanpa biaya. Mulai belajar kapan saja, di mana saja.',
  },
];

const materiPreview = [
  { title: 'Logika Matematika', icon: BookOpenCheck, color: 'from-violet-500 to-purple-600', count: '12 Materi', path: '/materi/logika-matematika' },
  { title: 'Verbal Analogi', icon: MessageSquare, color: 'from-cyan-400 to-blue-500', count: '8 Materi', path: '/materi/verbal-analogi' },
  { title: 'Angka Berkolom', icon: Grid3x3, color: 'from-amber-400 to-orange-500', count: '6 Materi', path: '/materi/angka-berkolom' },
  { title: 'Tes Kraepelin', icon: Clock, color: 'from-rose-400 to-pink-500', count: '5 Materi', path: '/materi/tes-kraepelin' },
  { title: 'Tes Wartegg', icon: Palette, color: 'from-emerald-400 to-teal-500', count: '4 Materi', path: '/materi/tes-wartegg' },
  { title: 'Tes Fokus', icon: Target, color: 'from-cyan-400 to-sky-500', count: '7 Materi', path: '/materi/tes-fokus' },
  { title: 'Tes Indomaret', icon: ShoppingCart, color: 'from-amber-400 to-yellow-500', count: '9 Materi', path: '/tes-indomaret-alfamart' },
  { title: 'Tes Alfamart', icon: Store, color: 'from-red-400 to-rose-500', count: '8 Materi', path: '/tes-indomaret-alfamart' },
];

const testimonials = [
  {
    name: 'Andi Wijaya',
    role: 'Lulus Psikotes BUMN',
    text: 'Psikotes Hillz sangat membantu saya lulus psikotes di perusahaan impian. Materinya lengkap dan pembahasannya mudah dipahami!',
    initial: 'A',
    color: 'from-violet-500 to-purple-600',
  },
  {
    name: 'Siti Rahmawati',
    role: 'Karyawan Indomaret',
    text: 'Berkat latihan di sini, saya berhasil lulus tes psikotes Indomaret. Soal-soal latihannya mirip dengan yang asli!',
    initial: 'S',
    color: 'from-cyan-400 to-blue-500',
  },
  {
    name: 'Budi Kusuma',
    role: 'Lulus CPNS 2024',
    text: 'Platform terbaik untuk belajar psikotes. Materi logika matematika dan verbal analoginya sangat lengkap dengan pembahasan yang jelas.',
    initial: 'B',
    color: 'from-emerald-400 to-teal-500',
  },
];

const stats = [
  { value: '3,240+', label: 'Soal Tersedia', icon: '📚' },
  { value: '12', label: 'Materi Lengkap', icon: '🎯' },
  { value: '50K+', label: 'Pengguna Aktif', icon: '👥' },
  { value: '4.8★', label: 'Rating Pengguna', icon: '⭐' },
];

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen bg-gradient-hero flex flex-col items-center justify-center px-4 sm:px-6 pt-16 pb-20 overflow-hidden noise-overlay">
        {/* Ambient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full orb" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full orb orb-delay" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-600/10 rounded-full orb orb-delay-2" />

        {/* Floating badges */}
        <motion.div
          className="absolute top-24 left-6 lg:left-24 glass rounded-2xl px-4 py-3 hidden sm:flex items-center gap-3 shadow-floating"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-white">3,240+ Soal</span>
        </motion.div>

        <motion.div
          className="absolute top-36 right-6 lg:right-24 glass rounded-2xl px-4 py-3 hidden sm:flex items-center gap-3 shadow-floating"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
            <Brain className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-white">12 Materi</span>
        </motion.div>

        <motion.div
          className="absolute bottom-40 left-8 lg:left-32 glass rounded-2xl px-4 py-3 hidden sm:flex items-center gap-3 shadow-floating"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
            <Timer className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-white">Simulasi Real-Time</span>
        </motion.div>

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-violet-400/30 text-violet-300 text-xs font-semibold mb-6"
          >
            <Zap className="w-3.5 h-3.5 fill-violet-300" />
            Platform Psikotes #1 di Indonesia
          </motion.div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
            Siap Hadapi{' '}
            <span className="text-gradient-light">
              Setiap Tantangan
            </span>{' '}
            Psikotes
          </h1>
          <p className="mt-5 text-lg text-white/60 max-w-xl mx-auto leading-relaxed">
            Materi pembelajaran lengkap, ribuan soal latihan, dan simulasi ujian real-time. Persiapkan dirimu untuk psikotes kerja, CPNS, Indomaret & Alfamart.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link
              to="/materi"
              onClick={playClick}
              className="px-8 py-3.5 bg-gradient-violet-cyan text-white font-semibold rounded-full transition-all duration-300 hover:shadow-glow-primary hover:-translate-y-1 flex items-center gap-2"
            >
              Mulai Belajar <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/latihan"
              onClick={playClick}
              className="px-8 py-3.5 glass border border-white/20 text-white font-semibold rounded-full transition-all duration-300 hover:bg-white/15 hover:-translate-y-0.5"
            >
              Latihan Soal
            </Link>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span className="text-xs text-white/30 uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5 text-white/30" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-28 bg-[#F5F3FF] px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 uppercase tracking-widest bg-violet-50 border border-violet-200 px-3 py-1.5 rounded-full">
              <Zap className="w-3 h-3" /> Kenapa Memilih Kami
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900 max-w-xl mx-auto leading-tight">
              Semua yang Kamu Butuhkan dalam{' '}
              <span className="text-gradient-primary">Satu Platform</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl p-7 shadow-card hover:shadow-elevated transition-all duration-300 gradient-border group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} ${f.glow} flex items-center justify-center transition-all duration-300 group-hover:scale-110`}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Materi Preview Section */}
      <section className="py-20 sm:py-28 bg-white px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 uppercase tracking-widest bg-violet-50 border border-violet-200 px-3 py-1.5 rounded-full">
              <BookOpen className="w-3 h-3" /> Materi Pembelajaran
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Pelajari Semua Jenis{' '}
              <span className="text-gradient-primary">Soal Psikotes</span>
            </h2>
            <p className="mt-3 text-slate-500 max-w-lg mx-auto text-sm">
              Dari logika matematika hingga tes khusus Indomaret & Alfamart, pelajari cara penyelesaiannya.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {materiPreview.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
              >
                <Link
                  to={m.path}
                  onClick={playClick}
                  className="group block bg-[#F5F3FF] rounded-2xl overflow-hidden hover:shadow-elevated transition-all duration-300 border border-transparent hover:border-violet-200"
                >
                  <div className={`h-28 bg-gradient-to-br ${m.color} flex items-center justify-center relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10" />
                    <m.icon className="w-9 h-9 text-white/80 group-hover:scale-110 group-hover:text-white transition-all duration-300 relative z-10" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-slate-800 group-hover:text-violet-600 transition-colors leading-tight">
                      {m.title}
                    </h3>
                    <div className="flex items-center justify-between mt-2.5">
                      <span className="text-xs text-slate-400">{m.count}</span>
                      <span className="text-violet-500 text-xs font-medium group-hover:translate-x-1 transition-transform inline-block">→</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/materi"
              onClick={playClick}
              className="inline-flex items-center gap-2 text-sm font-semibold text-violet-600 hover:text-violet-700 bg-violet-50 hover:bg-violet-100 px-5 py-2.5 rounded-full transition-all duration-200"
            >
              Lihat Semua Materi <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-stats px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-violet-500/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-cyan-400/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="text-center glass rounded-2xl p-6"
              >
                <div className="text-2xl mb-2">{s.icon}</div>
                <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{s.value}</div>
                <div className="mt-1 text-xs text-white/50 uppercase tracking-wide">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 sm:py-28 bg-[#F5F3FF] px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 uppercase tracking-widest bg-violet-50 border border-violet-200 px-3 py-1.5 rounded-full">
              <Star className="w-3 h-3 fill-violet-400" /> Testimoni
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-slate-900">
              Apa Kata Mereka?
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.12 }}
                className="bg-white rounded-2xl p-7 shadow-card hover:shadow-elevated transition-all duration-300 gradient-border"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed text-sm italic">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3 mt-5 pt-5 border-t border-slate-100">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm`}>
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-400">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-24 bg-white px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-cta rounded-3xl p-10 sm:p-16 text-center shadow-dramatic relative overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/8 rounded-full" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-white/6 rounded-full" />
            </div>
            <div className="relative z-10">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-white/20 flex items-center justify-center mb-5">
                <Zap className="w-7 h-7 text-white fill-white" />
              </div>
              <h2 className="text-3xl font-bold text-white leading-tight">Siap Mulai Belajar?</h2>
              <p className="mt-3 text-lg text-white/75 max-w-md mx-auto">
                Akses semua materi dan soal latihan sekarang. 100% gratis, tanpa registrasi.
              </p>
              <Link
                to="/latihan"
                onClick={playClick}
                className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 bg-white text-violet-700 font-bold rounded-full hover:bg-violet-50 transition-all duration-300 hover:shadow-elevated hover:-translate-y-1"
              >
                Mulai Latihan Gratis <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
