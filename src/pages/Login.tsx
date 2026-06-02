import { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { playClick } from '@/utils/sounds';

export default function Login() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const isRegister = searchParams.get('mode') === 'register';

  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (isRegister) {
      if (!name.trim()) { setError('Nama lengkap wajib diisi'); return; }
      if (password !== confirmPassword) { setError('Kata sandi tidak cocok'); return; }
      if (!agree) { setError('Anda harus menyetujui syarat dan ketentuan'); return; }
      register(name, email, password);
    } else {
      login(email, password);
    }
    navigate('/');
  };

  const inputClass = "w-full pl-10 pr-4 py-3 bg-white/6 border border-white/10 rounded-xl text-sm text-white placeholder-white/30 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500/50 transition-all";

  return (
    <div className="min-h-screen flex bg-gradient-hero relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-600/20 rounded-full orb pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full orb orb-delay pointer-events-none" />

      {/* Left Panel - Desktop */}
      <div className="hidden lg:flex lg:w-1/2 flex-col items-center justify-center p-12 relative z-10">
        <div className="text-center max-w-md">
          <Link to="/" className="flex items-center justify-center gap-3 mb-10" onClick={playClick}>
            <div className="w-12 h-12 rounded-2xl bg-gradient-violet-cyan flex items-center justify-center shadow-glow-primary">
              <Zap className="w-7 h-7 text-white fill-white" />
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">Psikotes Hillz</span>
          </Link>

          <div className="glass rounded-3xl p-8 border border-white/15">
            <h2 className="text-2xl font-bold text-white mb-2">
              {isRegister ? 'Bergabung Sekarang' : 'Selamat Datang Kembali!'}
            </h2>
            <p className="text-white/50 text-sm mb-8">
              Platform psikotes terlengkap & terbaik
            </p>

            <div className="space-y-4 text-left">
              {[
                { emoji: '🎯', title: '3,240+ Soal Latihan', desc: 'Dari mudah sampai sulit' },
                { emoji: '📚', title: '12 Materi Lengkap', desc: 'Terstruktur dan mudah dipahami' },
                { emoji: '⚡', title: 'Simulasi Real-Time', desc: 'Timer dan penilaian otomatis' },
                { emoji: '⭐', title: 'Akses 100% Gratis', desc: 'Tanpa biaya, tanpa batasan' },
              ].map(item => (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-lg shrink-0">
                    {item.emoji}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="glass-dark rounded-3xl shadow-dramatic p-8 sm:p-10 border border-white/10">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center gap-2 mb-7">
              <div className="w-9 h-9 rounded-xl bg-gradient-violet-cyan flex items-center justify-center shadow-glow-primary">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">Psikotes Hillz</span>
            </div>

            <h2 className="text-2xl font-bold text-white">
              {isRegister ? 'Buat Akun Baru' : 'Masuk ke Akun'}
            </h2>
            <p className="mt-2 text-sm text-white/40">
              {isRegister ? (
                <>Sudah punya akun?{' '}
                  <Link to="/login" onClick={playClick} className="text-violet-400 font-medium hover:text-violet-300 underline underline-offset-2">Masuk</Link>
                </>
              ) : (
                <>Belum punya akun?{' '}
                  <Link to="/login?mode=register" onClick={playClick} className="text-violet-400 font-medium hover:text-violet-300 underline underline-offset-2">Daftar gratis</Link>
                </>
              )}
            </p>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl text-sm text-red-400"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {isRegister && (
                <div>
                  <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Nama Lengkap</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                    <input
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Nama lengkap kamu"
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Kata Sandi</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    className={`${inputClass} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isRegister && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Konfirmasi Kata Sandi</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div className="relative mt-0.5">
                      <input
                        type="checkbox"
                        checked={agree}
                        onChange={e => setAgree(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all ${
                        agree ? 'bg-violet-500 border-violet-500' : 'border-white/20 group-hover:border-violet-400/50'
                      }`}>
                        {agree && <span className="text-white text-xs font-bold">✓</span>}
                      </div>
                    </div>
                    <span className="text-xs text-white/40 leading-relaxed">
                      Saya setuju dengan{' '}
                      <a href="#" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">Syarat & Ketentuan</a>{' '}
                      dan{' '}
                      <a href="#" className="text-violet-400 hover:text-violet-300 underline underline-offset-2">Kebijakan Privasi</a>
                    </span>
                  </label>
                </>
              )}

              {!isRegister && (
                <div className="text-right -mt-1">
                  <a href="#" className="text-xs text-violet-400 hover:text-violet-300 transition-colors">Lupa kata sandi?</a>
                </div>
              )}

              <button
                type="submit"
                onClick={playClick}
                className="w-full py-3 bg-gradient-violet-cyan text-white font-bold rounded-xl hover:shadow-glow-primary hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 mt-2"
              >
                {isRegister ? 'Buat Akun' : 'Masuk'} <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="flex items-center gap-3 my-6">
              <div className="flex-1 h-px bg-white/8" />
              <span className="text-xs text-white/25">atau</span>
              <div className="flex-1 h-px bg-white/8" />
            </div>

            <button
              onClick={playClick}
              className="w-full flex items-center justify-center gap-2.5 py-3 bg-white/6 border border-white/10 text-white/70 font-medium rounded-xl hover:bg-white/10 hover:text-white transition-all duration-200 text-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              {isRegister ? 'Daftar dengan Google' : 'Masuk dengan Google'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
