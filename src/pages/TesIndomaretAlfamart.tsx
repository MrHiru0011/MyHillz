import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ShoppingCart, Store, ChevronRight, ChevronDown,
  Clock, FileQuestion, Users, TrendingUp, PlayCircle,
  AlertTriangle, CheckCircle, Star, Zap
} from 'lucide-react';
import { playClick } from '@/utils/sounds';

const indomaretMateri = [
  {
    title: 'Tes Logika Matematika',
    count: 5,
    duration: '30 menit',
    items: [
      { title: 'Pola Bilangan dan Deret', duration: '8 menit' },
      { title: 'Aritmatika Dasar', duration: '6 menit' },
      { title: 'Persentase dan Diskon', duration: '6 menit' },
      { title: 'Perbandingan dan Proporsi', duration: '5 menit' },
      { title: 'Matematika Toko/Retail', duration: '5 menit' },
    ],
  },
  {
    title: 'Tes Angka Berkolom (Kraepelin)',
    count: 3,
    duration: '15 menit',
    items: [
      { title: 'Teknik Dasar Penjumlahan', duration: '5 menit' },
      { title: 'Latihan Kecepatan', duration: '5 menit' },
      { title: 'Simulasi Tes Kraepelin', duration: '5 menit' },
    ],
  },
  {
    title: 'Tes Wartegg',
    count: 2,
    duration: '20 menit',
    items: [
      { title: 'Pengenalan 8 Kotak Wartegg', duration: '10 menit' },
      { title: 'Tips Menggambar yang Baik', duration: '10 menit' },
    ],
  },
  {
    title: 'Tes Kepribadian (EPPS)',
    count: 4,
    duration: '15 menit',
    items: [
      { title: 'Pengenalan Tes EPPS', duration: '4 menit' },
      { title: 'Cara Menjawab yang Benar', duration: '4 menit' },
      { title: 'Latihan Soal EPPS', duration: '4 menit' },
      { title: 'Tips Menjawab Jujur', duration: '3 menit' },
    ],
  },
  {
    title: 'Tes Sikap dan Perilaku',
    count: 3,
    duration: '10 menit',
    items: [
      { title: 'Sikap dalam Bekerja', duration: '3 menit' },
      { title: 'Kerja Sama Tim', duration: '3 menit' },
      { title: 'Pelayanan Pelanggan', duration: '4 menit' },
    ],
  },
];

const alfamartMateri = [
  {
    title: 'Tes Logika Matematika',
    count: 5,
    duration: '25 menit',
    items: [
      { title: 'Deret Angka', duration: '7 menit' },
      { title: 'Hitungan Dasar', duration: '6 menit' },
      { title: 'Konversi Satuan', duration: '6 menit' },
      { title: 'Perhitungan Keuangan', duration: '6 menit' },
    ],
  },
  {
    title: 'Tes Verbal Analogi',
    count: 3,
    duration: '15 menit',
    items: [
      { title: 'Hubungan Kata', duration: '5 menit' },
      { title: 'Sinonim dan Antonim', duration: '5 menit' },
      { title: 'Analogi Verbal', duration: '5 menit' },
    ],
  },
  {
    title: 'Tes Angka Berkolom',
    count: 3,
    duration: '15 menit',
    items: [
      { title: 'Teknik Penjumlahan', duration: '5 menit' },
      { title: 'Latihan Cepat', duration: '5 menit' },
      { title: 'Simulasi Full', duration: '5 menit' },
    ],
  },
  {
    title: 'Tes Kepribadian',
    count: 4,
    duration: '15 menit',
    items: [
      { title: 'Tes Kepribadian Dasar', duration: '4 menit' },
      { title: 'Tes Minat Bakat', duration: '4 menit' },
      { title: 'Situasi Kerja', duration: '4 menit' },
      { title: 'Latihan Soal', duration: '3 menit' },
    ],
  },
];

const tipsIndomaret = [
  'Kenali format tes: logika matematika, Kraepelin, Wartegg, dan EPPS',
  'Latih kecepatan menghitung untuk tes angka berkolom',
  'Jawab tes kepribadian dengan JUJUR, jangan mencoba terlihat "sempurna"',
  'Baca petunjuk dengan teliti sebelum memulai setiap bagian tes',
  'Kelola waktu dengan baik, jangan terlalu lama di satu soal',
  'Tidur cukup sebelum hari tes untuk konsentrasi optimal',
  'Bawa perlengkapan yang diminta (pensil, penghapus, dll)',
  'Datang minimal 15 menit lebih awal untuk tenang sebelum tes',
];

const tipsAlfamart = [
  'Alfamart biasanya menggunakan tes logika, verbal, angka berkolom, dan kepribadian',
  'Persiapkan mental untuk mengerjakan soal dalam waktu terbatas',
  'Tes verbal: pelajari hubungan kata, sinonim, dan antonim',
  'Tes angka berkolom: latih penjumlahan cepat setiap hari',
  'Tes kepribadian: konsisten dalam menjawab, jangan bertentangan',
  'Kenali visi dan misi Alfamart sebelum tes',
  'Tunjukkan sikap positif dan semangat kerja saat tes',
  'Jangan melihat jawaban orang lain selama tes berlangsung',
];

export default function TesIndomaretAlfamart() {
  const [activeTab, setActiveTab] = useState<'indomaret' | 'alfamart'>('indomaret');
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  const currentMateri = activeTab === 'indomaret' ? indomaretMateri : alfamartMateri;
  const currentTips = activeTab === 'indomaret' ? tipsIndomaret : tipsAlfamart;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-hero pt-28 pb-14 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet-500/15 rounded-full blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <nav className="text-sm text-white/40 mb-5 flex items-center gap-2">
            <Link to="/" className="hover:text-violet-300 transition-colors" onClick={playClick}>Beranda</Link>
            <span>/</span>
            <span className="text-white/70">Tes Indomaret & Alfamart</span>
          </nav>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.4)]">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Tes Psikotes Indomaret & Alfamart
            </h1>
          </div>
          <p className="mt-1 text-white/60 max-w-2xl">
            Persiapkan dirimu untuk seleksi psikotes Indomaret dan Alfamart dengan materi dan soal latihan yang sesuai.
          </p>

          {/* Toggle Tab */}
          <div className="inline-flex mt-8 rounded-2xl overflow-hidden glass border border-white/15 p-1">
            <button
              onClick={() => { playClick(); setActiveTab('indomaret'); setOpenAccordion(0); }}
              className={`flex items-center gap-2 px-6 py-2.5 text-sm font-semibold transition-all rounded-xl ${
                activeTab === 'indomaret'
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-[0_0_16px_rgba(245,158,11,0.4)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <ShoppingCart className="w-4 h-4" /> Indomaret
            </button>
            <button
              onClick={() => { playClick(); setActiveTab('alfamart'); setOpenAccordion(0); }}
              className={`flex items-center gap-2 px-6 py-2.5 text-sm font-semibold transition-all rounded-xl ${
                activeTab === 'alfamart'
                  ? 'bg-gradient-to-r from-red-400 to-rose-500 text-white shadow-[0_0_16px_rgba(244,63,94,0.4)]'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              <Store className="w-4 h-4" /> Alfamart
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-10 sm:py-12 bg-[#F5F3FF] px-4 sm:px-6 pb-24">
        <div className="max-w-6xl mx-auto">
          {/* Info Card */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-card p-6 sm:p-8 mb-6 border border-transparent hover:border-violet-100 transition-colors"
          >
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Tentang Tes Psikotes {activeTab === 'indomaret' ? 'Indomaret' : 'Alfamart'}
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed text-[15px]">
              {activeTab === 'indomaret'
                ? 'Tes psikotes Indomaret biasanya terdiri dari beberapa bagian: tes logika matematika, tes angka berkolom (Kraepelin), tes Wartegg, dan tes kepribadian. Waktu pengerjaan sekitar 60-90 menit. Tes ini dirancang untuk mengukur kemampuan kognitif, konsentrasi, dan kesesuaian kepribadian calon karyawan.'
                : 'Tes psikotes Alfamart meliputi tes logika matematika, tes verbal analogi, tes angka berkolom, dan tes kepribadian. Total waktu sekitar 60-75 menit. Alfamart mencari karyawan yang memiliki kemampuan dasar yang baik dan sikap kerja yang positif.'
              }
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {[
                { icon: FileQuestion, val: activeTab === 'indomaret' ? '80' : '75', label: 'Soal', color: 'text-violet-500', bg: 'bg-violet-50' },
                { icon: Clock, val: activeTab === 'indomaret' ? '60-90' : '60-75', label: 'Menit', color: 'text-amber-500', bg: 'bg-amber-50' },
                { icon: Users, val: String(currentMateri.length), label: 'Bagian', color: 'text-emerald-500', bg: 'bg-emerald-50' },
                { icon: TrendingUp, val: '60%+', label: 'Passing Grade', color: 'text-rose-500', bg: 'bg-rose-50' },
              ].map(item => (
                <div key={item.label} className={`flex items-center gap-3 p-4 ${item.bg} rounded-xl`}>
                  <item.icon className={`w-7 h-7 ${item.color} shrink-0`} />
                  <div>
                    <div className="text-lg font-bold text-slate-900">{item.val}</div>
                    <div className="text-xs text-slate-500">{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Materi Accordion */}
          <div className="space-y-3">
            {currentMateri.map((section, idx) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl shadow-card overflow-hidden border border-transparent hover:border-violet-100 transition-colors"
              >
                <button
                  onClick={() => { playClick(); setOpenAccordion(openAccordion === idx ? null : idx); }}
                  className="w-full flex items-center justify-between p-5 hover:bg-violet-50/50 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <ChevronDown
                      className={`w-5 h-5 text-violet-400 transition-transform duration-200 ${openAccordion === idx ? 'rotate-180' : ''}`}
                    />
                    <span className="font-semibold text-slate-900">{section.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/80 bg-gradient-violet-cyan px-2.5 py-1 rounded-full font-medium">{section.count} Materi</span>
                    <span className="text-xs text-slate-400">{section.duration}</span>
                  </div>
                </button>
                {openAccordion === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-slate-100"
                  >
                    <div className="p-5 pt-3 space-y-1">
                      {section.items.map((item, iIdx) => (
                        <div
                          key={iIdx}
                          className="flex items-center justify-between py-2.5 border-b border-slate-50 last:border-0"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-lg bg-violet-50 flex items-center justify-center">
                              <PlayCircle className="w-3.5 h-3.5 text-violet-500" />
                            </div>
                            <span className="text-sm text-slate-700">{item.title}</span>
                          </div>
                          <span className="text-xs text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">{item.duration}</span>
                        </div>
                      ))}
                      <Link
                        to="/latihan"
                        onClick={playClick}
                        className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors"
                      >
                        Latihan Soal <ChevronRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Tips Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-white rounded-2xl shadow-card p-6 sm:p-8 border border-transparent hover:border-violet-100 transition-colors"
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">
                Tips Lulus Tes {activeTab === 'indomaret' ? 'Indomaret' : 'Alfamart'}
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentTips.map((tip, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 leading-relaxed">{tip}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-8 bg-gradient-cta rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/8 rounded-full" />
              <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-white/6 rounded-full" />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-white/20 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-white fill-white" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                Siap Ujian {activeTab === 'indomaret' ? 'Indomaret' : 'Alfamart'}?
              </h3>
              <p className="mt-3 text-white/75 max-w-lg mx-auto text-sm">
                Coba latihan soal khusus {activeTab === 'indomaret' ? 'Indomaret' : 'Alfamart'} dengan materi dan tingkat kesulitan yang sesuai.
              </p>
              <Link
                to="/latihan"
                onClick={playClick}
                className="inline-flex items-center gap-2 mt-6 px-7 py-3 bg-white text-violet-700 font-bold rounded-full hover:bg-violet-50 transition-all hover:shadow-elevated hover:-translate-y-0.5"
              >
                Mulai Latihan Soal <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          {/* Testimonials */}
          <div className="mt-10">
            <h3 className="text-lg font-bold text-slate-900 mb-5 text-center">
              Cerita Sukses Lulus {activeTab === 'indomaret' ? 'Indomaret' : 'Alfamart'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {(activeTab === 'indomaret' ? [
                { name: 'Rina S.', text: 'Latihan di sini sangat mirip dengan soal asli. Saya lulus tes Indomaret di kota Bandung!', rating: 5 },
                { name: 'Agus T.', text: 'Tips Kraepelin-nya sangat membantu. Saya jadi lebih cepat menjumlahkan.', rating: 5 },
                { name: 'Maya L.', text: 'Pembahasan Wartegg yang paling berkesan. Saya jadi paham cara menggambarnya.', rating: 5 },
              ] : [
                { name: 'Dedi K.', text: 'Alhamdulillah lulus tes Alfamart berkat latihan di Psikotes Hillz. Soal logikanya mirip!', rating: 5 },
                { name: 'Nina W.', text: 'Tes verbalnya membantu banget. Saya jadi lebih percaya diri saat ujian.', rating: 5 },
                { name: 'Rudi H.', text: 'Materi lengkap dan latihannya banyak. Sangat recommended!', rating: 5 },
              ]).map((t, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-card p-5 border border-transparent hover:border-violet-100 gradient-border transition-all">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-slate-600 italic leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                  <p className="mt-3 text-xs font-bold text-slate-900">{t.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
