import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Star, Database, CheckCircle, Target,
  ChevronLeft, ChevronRight, Flag, Trophy, X, RotateCcw,
  BookOpen, AlertTriangle, Zap
} from 'lucide-react';
import { soalList, categories, getSoalByCategory } from '@/data/soalData';
import type { Soal } from '@/data/soalData';
const playCorrect = () => {};
const playWrong = () => {};
const playTimeout = () => {};
const playFinish = () => {};
const playStartQuiz = () => {};
const playClick = () => {};
const playSelect = () => {};
function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Latihan() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeQuiz, setActiveQuiz] = useState(false);
  const [quizSoal, setQuizSoal] = useState<Soal[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [showExplanation, setShowExplanation] = useState<Record<number, boolean>>({});
  const [difficultyFilter, setDifficultyFilter] = useState('Semua');
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem('psikotes_favorites');
    return saved ? JSON.parse(saved) : [];
  });
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  // Refs to always have latest values inside callbacks
  const quizSoalRef = useRef(quizSoal);
  const answersRef = useRef(answers);
  const activeCategoryRef = useRef(activeCategory);
  const quizFinishedRef = useRef(quizFinished);

  useEffect(() => { quizSoalRef.current = quizSoal; }, [quizSoal]);
  useEffect(() => { answersRef.current = answers; }, [answers]);
  useEffect(() => { activeCategoryRef.current = activeCategory; }, [activeCategory]);
  useEffect(() => { quizFinishedRef.current = quizFinished; }, [quizFinished]);

  const finishQuiz = useCallback((timedOut = false) => {
    if (quizFinishedRef.current) return;
    setQuizFinished(true);
    setActiveQuiz(false);
    if (timedOut) playTimeout(); else playFinish();
    const soal = quizSoalRef.current;
    const ans = answersRef.current;
    const correct = soal.filter(s => ans[s.id] === s.correctAnswer).length;
    const history = JSON.parse(localStorage.getItem('psikotes_history') || '[]');
    history.push({
      date: new Date().toISOString(),
      correct,
      total: soal.length,
      category: activeCategoryRef.current,
    });
    localStorage.setItem('psikotes_history', JSON.stringify(history));
  }, []);

  // Timer effect
  useEffect(() => {
    if (!activeQuiz || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          finishQuiz(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeQuiz, finishQuiz]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const startQuiz = (soal: Soal[]) => {
    const shuffled = shuffleArray(soal).slice(0, 20);
    const time = shuffled.length * 60;
    setQuizSoal(shuffled);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged([]);
    setTimeLeft(time);
    setTotalTime(time);
    setActiveQuiz(true);
    setQuizFinished(false);
    setShowExplanation({});
    playStartQuiz();
  };

  const toggleFavorite = (id: number) => {
    const newFavs = favorites.includes(id)
      ? favorites.filter(f => f !== id)
      : [...favorites, id];
    setFavorites(newFavs);
    localStorage.setItem('psikotes_favorites', JSON.stringify(newFavs));
    playClick();
  };

  const handleSelectAnswer = (soalId: number, idx: number) => {
    const wasAnswered = answers[soalId] !== undefined;
    setAnswers(prev => ({ ...prev, [soalId]: idx }));
    if (!wasAnswered) playSelect();
  };

  let filteredSoal = getSoalByCategory(activeCategory);
  if (searchQuery) {
    filteredSoal = filteredSoal.filter(s =>
      s.question.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
  if (difficultyFilter !== 'Semua') {
    filteredSoal = filteredSoal.filter(s => s.difficulty === difficultyFilter);
  }
  if (favoritesOnly) {
    filteredSoal = filteredSoal.filter(s => favorites.includes(s.id));
  }

  const difficultyBadge: Record<string, string> = {
    'Mudah': 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20',
    'Sedang': 'text-amber-400 bg-amber-500/10 border border-amber-500/20',
    'Sulit': 'text-red-400 bg-red-500/10 border border-red-500/20',
  };

  const correctCount = quizSoal.filter(s => answers[s.id] === s.correctAnswer).length;
  const wrongCount = quizSoal.length - correctCount - (quizSoal.filter(s => answers[s.id] === undefined).length);
  const skippedCount = quizSoal.filter(s => answers[s.id] === undefined).length;
  const accuracy = quizSoal.length > 0 ? Math.round((correctCount / quizSoal.length) * 100) : 0;
  const timeUsed = totalTime - timeLeft;

  // Results Screen
  if (quizFinished) {
    return (
      <div className="min-h-screen bg-gradient-hero pt-20 pb-20 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="glass-dark rounded-3xl shadow-dramatic p-8 sm:p-12 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
              className={`w-20 h-20 mx-auto rounded-2xl flex items-center justify-center ${
                accuracy >= 60
                  ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-[0_0_30px_rgba(245,158,11,0.5)]'
                  : 'bg-gradient-to-br from-slate-500 to-slate-600'
              }`}
            >
              <Trophy className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="mt-5 text-2xl sm:text-3xl font-bold text-white">
              {accuracy >= 80 ? '🎉 Luar Biasa!' : accuracy >= 60 ? '✅ Selamat, Lulus!' : '💪 Terus Berlatih!'}
            </h2>
            <div className={`text-6xl font-extrabold mt-3 ${
              accuracy >= 80 ? 'text-gradient-primary' : accuracy >= 60 ? 'text-emerald-400' : 'text-rose-400'
            }`}>
              {accuracy}%
            </div>
            <p className="mt-2 text-white/50 text-sm">
              {correctCount} benar dari {quizSoal.length} soal
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
              {[
                { val: correctCount, label: 'Benar', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
                { val: wrongCount, label: 'Salah', color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/20' },
                { val: skippedCount, label: 'Dilewati', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
                { val: formatTime(timeUsed), label: 'Waktu', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
              ].map(item => (
                <div key={item.label} className={`rounded-xl p-4 border ${item.bg}`}>
                  <div className={`text-2xl font-bold ${item.color}`}>{item.val}</div>
                  <div className={`text-xs mt-1 ${item.color} opacity-70`}>{item.label}</div>
                </div>
              ))}
            </div>

            {/* Detail per soal */}
            <div className="mt-8 text-left">
              <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-violet-400" /> Detail Jawaban
              </h3>
              <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                {quizSoal.map((s, i) => {
                  const userAnswer = answers[s.id];
                  const isCorrect = userAnswer === s.correctAnswer;
                  const isSkipped = userAnswer === undefined;
                  return (
                    <div
                      key={s.id}
                      className={`p-4 rounded-xl border transition-all ${
                        isSkipped
                          ? 'bg-amber-500/8 border-amber-500/20'
                          : isCorrect
                          ? 'bg-emerald-500/8 border-emerald-500/20'
                          : 'bg-rose-500/8 border-rose-500/20'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isSkipped ? 'bg-amber-500/20 text-amber-400' : isCorrect ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {i + 1}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm text-white/80 font-medium">{s.question}</p>
                          <p className="text-xs mt-1 text-white/50">
                            Jawabanmu:{' '}
                            <span className={isCorrect ? 'text-emerald-400 font-medium' : 'text-rose-400 font-medium'}>
                              {userAnswer !== undefined ? s.options[userAnswer] : 'Tidak dijawab'}
                            </span>
                          </p>
                          {!isCorrect && !isSkipped && (
                            <p className="text-xs text-emerald-400 mt-0.5">Benar: {s.options[s.correctAnswer]}</p>
                          )}
                          {isSkipped && (
                            <p className="text-xs text-emerald-400 mt-0.5">Jawaban: {s.options[s.correctAnswer]}</p>
                          )}
                          <button
                            onClick={() => { playClick(); setShowExplanation(prev => ({ ...prev, [s.id]: !prev[s.id] })); }}
                            className="text-xs text-violet-400 hover:text-violet-300 mt-1 underline underline-offset-2"
                          >
                            {showExplanation[s.id] ? 'Sembunyikan' : 'Lihat Pembahasan'}
                          </button>
                          {showExplanation[s.id] && (
                            <p className="text-xs text-white/50 mt-2 bg-white/5 p-3 rounded-lg border border-white/8">{s.explanation}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <button
                onClick={() => { playClick(); startQuiz(filteredSoal.length > 0 ? filteredSoal : soalList); }}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-violet-cyan text-white font-semibold rounded-full hover:shadow-glow-primary hover:-translate-y-0.5 transition-all duration-200"
              >
                <RotateCcw className="w-4 h-4" /> Ulangi Quiz
              </button>
              <button
                onClick={() => { playClick(); setQuizFinished(false); }}
                className="flex items-center gap-2 px-6 py-3 glass border border-white/20 text-white/80 font-medium rounded-full hover:bg-white/10 transition-all duration-200"
              >
                Kembali
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (activeQuiz && quizSoal.length > 0) {
    const currentSoal = quizSoal[currentIndex];
    const progress = ((currentIndex + 1) / quizSoal.length) * 100;
    const answeredCount = Object.keys(answers).length;
    const isUrgent = timeLeft < 60;

    return (
      <div className="fixed inset-0 z-50 bg-gradient-hero backdrop-blur-sm flex items-center justify-center p-4">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-violet-600/15 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-dark w-full max-w-3xl rounded-3xl shadow-dramatic overflow-hidden max-h-[92vh] flex flex-col border border-white/10"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-white/8 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-violet-cyan flex items-center justify-center">
                <Zap className="w-4 h-4 text-white fill-white" />
              </div>
              <div>
                <span className="font-bold text-white text-sm">Soal {currentIndex + 1}</span>
                <span className="text-white/40 text-xs ml-2">dari {quizSoal.length}</span>
              </div>
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${
              isUrgent
                ? 'bg-red-500/20 border border-red-500/30'
                : 'bg-white/8 border border-white/10'
            } ${isUrgent ? 'timer-urgent' : ''}`}>
              <AlertTriangle className={`w-4 h-4 ${isUrgent ? 'text-red-400' : 'text-amber-400'}`} />
              <span className={`font-bold text-sm ${isUrgent ? 'text-red-400' : 'text-amber-400'}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          {/* Progress */}
          <div className="px-6 pt-4 shrink-0">
            <div className="h-1.5 bg-white/8 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-violet-cyan rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            <div className="flex items-center justify-between mt-2">
              <p className="text-xs text-white/40">
                {answeredCount}/{quizSoal.length} terjawab
              </p>
              {flagged.length > 0 && (
                <p className="text-xs text-amber-400/70">
                  {flagged.length} ditandai
                </p>
              )}
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSoal.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center gap-2 mb-5">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${difficultyBadge[currentSoal.difficulty]}`}>
                    {currentSoal.difficulty}
                  </span>
                  <span className="text-xs text-white/30 bg-white/6 px-2.5 py-1 rounded-full">{currentSoal.category}</span>
                  {flagged.includes(currentSoal.id) && (
                    <span className="text-xs text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                      Ragu-ragu
                    </span>
                  )}
                </div>

                <p className="text-base font-medium text-white leading-relaxed mb-6">{currentSoal.question}</p>

                <div className="space-y-3">
                  {currentSoal.options.map((opt, idx) => {
                    const isSelected = answers[currentSoal.id] === idx;
                    return (
                      <motion.button
                        key={idx}
                        onClick={() => handleSelectAnswer(currentSoal.id, idx)}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center gap-3 ${
                          isSelected
                            ? 'border-violet-500 bg-violet-500/15 shadow-glow-primary'
                            : 'border-white/8 bg-white/4 hover:border-violet-400/40 hover:bg-white/8'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                          isSelected
                            ? 'border-violet-400 bg-violet-500'
                            : 'border-white/20'
                        }`}>
                          {isSelected && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="w-2.5 h-2.5 rounded-full bg-white"
                            />
                          )}
                        </div>
                        <span className={`text-sm leading-relaxed ${isSelected ? 'text-violet-200 font-medium' : 'text-white/70'}`}>
                          <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                          {opt}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="px-4 sm:px-6 py-3.5 border-t border-white/8 flex items-center justify-between gap-2 shrink-0">
            <button
              onClick={() => { playClick(); setCurrentIndex(i => Math.max(0, i - 1)); }}
              disabled={currentIndex === 0}
              className="flex items-center gap-1 sm:gap-1.5 px-3 sm:px-4 py-2.5 glass border border-white/10 rounded-xl text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Sebelumnya</span>
            </button>

            <button
              onClick={() => {
                playClick();
                setFlagged(prev =>
                  prev.includes(currentSoal.id)
                    ? prev.filter(id => id !== currentSoal.id)
                    : [...prev, currentSoal.id]
                );
              }}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                flagged.includes(currentSoal.id)
                  ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                  : 'text-white/40 hover:text-amber-400 hover:bg-amber-500/10'
              }`}
            >
              <Flag className={`w-4 h-4 shrink-0 ${flagged.includes(currentSoal.id) ? 'fill-amber-400' : ''}`} />
              <span className="hidden xs:inline">Ragu</span>
            </button>

            {currentIndex < quizSoal.length - 1 ? (
              <button
                onClick={() => { playClick(); setCurrentIndex(i => i + 1); }}
                className="flex items-center gap-1 sm:gap-1.5 px-3 sm:px-5 py-2.5 bg-gradient-violet-cyan text-white rounded-xl text-sm font-semibold hover:shadow-glow-primary hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="hidden sm:inline">Selanjutnya</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <button
                onClick={() => finishQuiz(false)}
                className="flex items-center gap-1 sm:gap-1.5 px-3 sm:px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl text-sm font-semibold hover:shadow-glow-success hover:-translate-y-0.5 transition-all duration-200"
              >
                <span className="hidden sm:inline">Selesai</span>
                <CheckCircle className="w-4 h-4 shrink-0" />
              </button>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // Main List Page
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-gradient-hero pt-28 pb-12 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-violet-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-400/15 rounded-full blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <nav className="text-sm text-white/40 mb-5 flex items-center gap-2">
            <span className="hover:text-violet-300 cursor-pointer transition-colors" onClick={() => { playClick(); navigate('/'); }}>Beranda</span>
            <span>/</span>
            <span className="text-white/70">Latihan</span>
          </nav>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-violet-cyan flex items-center justify-center shadow-glow-primary">
              <Target className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Latihan Soal</h1>
          </div>
          <p className="mt-1 text-white/60">
            Uji kemampuanmu dengan ribuan soal latihan dari berbagai jenis psikotes.
          </p>
          <div className="flex flex-wrap gap-5 mt-5 text-sm text-white/60">
            <span className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-white/10">
              <Database className="w-4 h-4 text-violet-400" /> {soalList.length} Soal
            </span>
            <span className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-white/10">
              <CheckCircle className="w-4 h-4 text-emerald-400" /> {Object.keys(answers).length} Terjawab
            </span>
            <span className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-full border border-white/10">
              <Target className="w-4 h-4 text-amber-400" /> {quizFinished ? `${accuracy}% Akurasi` : 'Belum ada sesi'}
            </span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-16 z-40 bg-[#0D0A1E]/90 backdrop-blur-xl border-b border-white/8 px-4 sm:px-6 py-3.5">
        <div className="max-w-6xl mx-auto space-y-2.5">
          {/* Row 1: Search + Start Quiz */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input
                type="text"
                placeholder="Cari soal..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white/6 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all"
              />
            </div>
            <button
              onClick={() => { if (filteredSoal.length > 0) startQuiz(filteredSoal); }}
              disabled={filteredSoal.length === 0}
              className="shrink-0 px-4 sm:px-5 py-2.5 bg-gradient-violet-cyan text-white font-semibold rounded-xl hover:shadow-glow-primary hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed text-sm whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white shrink-0" />
              <span className="hidden xs:inline">Mulai Quiz </span>
              <span>({Math.min(filteredSoal.length, 20)})</span>
            </button>
          </div>
          {/* Row 2: Filters */}
          <div className="flex items-center gap-2 flex-wrap">
            <select
              value={activeCategory}
              onChange={e => { playClick(); setActiveCategory(e.target.value); }}
              className="flex-1 min-w-0 px-3 py-2 bg-white/6 border border-white/10 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all"
            >
              {categories.map(c => <option key={c} value={c} className="bg-[#1A0A3D] text-white">{c}</option>)}
            </select>

            <select
              value={difficultyFilter}
              onChange={e => { playClick(); setDifficultyFilter(e.target.value); }}
              className="px-3 py-2 bg-white/6 border border-white/10 rounded-xl text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all"
            >
              <option value="Semua" className="bg-[#1A0A3D]">Semua Level</option>
              <option value="Mudah" className="bg-[#1A0A3D]">Mudah</option>
              <option value="Sedang" className="bg-[#1A0A3D]">Sedang</option>
              <option value="Sulit" className="bg-[#1A0A3D]">Sulit</option>
            </select>

            <button
              onClick={() => { playClick(); setFavoritesOnly(!favoritesOnly); }}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all shrink-0 ${
                favoritesOnly
                  ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                  : 'bg-white/6 text-white/60 border border-white/10 hover:text-white hover:border-white/20'
              }`}
            >
              <Star className={`w-4 h-4 ${favoritesOnly ? 'fill-amber-400' : ''}`} />
              <span className="hidden sm:inline">Favorit</span>
            </button>
          </div>
        </div>
      </section>

      {/* Soal List */}
      <section className="py-8 px-4 sm:px-6 pb-24 bg-[#F5F3FF]">
        <div className="max-w-6xl mx-auto space-y-3">
          {filteredSoal.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
                <X className="w-8 h-8 text-slate-300" />
              </div>
              <p className="text-slate-500 font-medium">Tidak ada soal yang sesuai dengan filter.</p>
              <p className="text-slate-400 text-sm mt-1">Coba ubah filter atau kategori</p>
            </div>
          ) : filteredSoal.map((soal, i) => (
            <motion.div
              key={soal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(i * 0.02, 0.4) }}
              className="bg-white rounded-2xl shadow-card p-5 hover:shadow-elevated transition-all duration-300 border border-transparent hover:border-violet-200 gradient-border"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-1 rounded-full bg-violet-50 text-violet-600 text-[10px] font-bold uppercase border border-violet-100">
                      {soal.category}
                    </span>
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${difficultyBadge[soal.difficulty]}`}>
                      {soal.difficulty}
                    </span>
                    <span className="text-[10px] text-slate-400 bg-slate-50 px-2 py-1 rounded-full">#{soal.id}</span>
                  </div>
                  <p className="mt-3 text-sm font-medium text-slate-800 leading-relaxed">{soal.question}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                    {soal.options.map((opt, idx) => (
                      <div key={idx} className="px-3 py-2 bg-slate-50 rounded-lg text-xs text-slate-600 border border-slate-100">
                        <span className="font-semibold text-violet-500">{String.fromCharCode(65 + idx)}.</span> {opt}
                      </div>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => toggleFavorite(soal.id)}
                  className="shrink-0 w-8 h-8 rounded-lg hover:bg-amber-50 flex items-center justify-center transition-all"
                >
                  <Star className={`w-5 h-5 ${favorites.includes(soal.id) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
