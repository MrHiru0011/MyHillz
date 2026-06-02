import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, Menu, X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { playClick } from '@/utils/sounds';

const navLinks = [
  { path: '/', label: 'Beranda' },
  { path: '/materi', label: 'Materi' },
  { path: '/latihan', label: 'Latihan' },
  { path: '/tes-indomaret-alfamart', label: 'Tes Ritel' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 h-16 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D0A1E]/90 backdrop-blur-xl shadow-[0_4px_24px_rgba(124,58,237,0.2)] border-b border-white/8'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5" onClick={playClick}>
            <div className="w-9 h-9 rounded-xl bg-gradient-violet-cyan flex items-center justify-center shadow-glow-primary">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-xl font-bold text-gradient-primary hidden sm:block tracking-tight">
              Psikotes Hillz
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={playClick}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-white bg-white/10'
                    : 'text-white/70 hover:text-white hover:bg-white/8'
                }`}
              >
                {link.label}
                {isActive(link.path) && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet-400" />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden sm:flex items-center gap-3">
                <span className="text-sm text-white/70">Halo, {user.name}</span>
                <button
                  onClick={() => { playClick(); logout(); }}
                  className="text-sm font-semibold text-white/70 hover:text-white transition-colors"
                >
                  Keluar
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <Link
                  to="/login"
                  onClick={playClick}
                  className="text-sm font-semibold text-white/80 hover:text-white transition-colors px-3 py-2"
                >
                  Masuk
                </Link>
                <Link
                  to="/login?mode=register"
                  onClick={playClick}
                  className="text-sm font-semibold text-white bg-gradient-violet-cyan px-5 py-2 rounded-full transition-all duration-200 hover:shadow-glow-primary hover:-translate-y-0.5"
                >
                  Daftar
                </Link>
              </div>
            )}

            <button
              onClick={() => { playClick(); setMobileOpen(!mobileOpen); }}
              className="lg:hidden p-2 text-white/80 hover:text-white"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-16 bottom-0 w-72 bg-[#0D0A1E] border-l border-white/10 p-6 flex flex-col gap-1.5">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => { playClick(); setMobileOpen(false); }}
                className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-violet-600/20 text-violet-300 border border-violet-500/30'
                    : 'text-white/70 hover:bg-white/8 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-white/10 mt-4 pt-4">
              {user ? (
                <>
                  <p className="px-4 text-sm text-white/50 mb-2">Halo, {user.name}</p>
                  <button
                    onClick={() => { playClick(); logout(); setMobileOpen(false); }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                  >
                    Keluar
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => { playClick(); setMobileOpen(false); }}
                    className="block px-4 py-3 text-sm font-medium text-white/70 hover:bg-white/8 rounded-xl"
                  >
                    Masuk
                  </Link>
                  <Link
                    to="/login?mode=register"
                    onClick={() => { playClick(); setMobileOpen(false); }}
                    className="block px-4 py-3 text-sm font-semibold text-white bg-gradient-violet-cyan rounded-xl mt-1 text-center"
                  >
                    Daftar Gratis
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
