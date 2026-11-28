import { useState } from 'react';
import { X, UserPlus, LogIn, Lock, Mail, User } from 'lucide-react';
import { loginUser, registerUser } from '../utils/storage';

export default function AuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!contact.trim() || !password) {
      setError('Mohon lengkapi Email / No. WhatsApp dan Password.');
      return;
    }

    if (mode === 'register') {
      if (!name.trim()) {
        setError('Mohon isi Nama Lengkap Anda.');
        return;
      }
      if (password.length < 4) {
        setError('Password minimal 4 karakter.');
        return;
      }

      const result = registerUser({ name, contact, password });
      if (!result.ok) {
        setError(result.error);
        return;
      }

      setName('');
      setContact('');
      setPassword('');
      onAuthSuccess(result.user);
      onClose();
      return;
    }

    const result = loginUser({ contact, password });
    if (!result.ok) {
      setError(result.error);
      return;
    }

    setContact('');
    setPassword('');
    onAuthSuccess(result.user);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Masuk atau Daftar Akun TitipOleh"
    >
      <div
        className="fixed inset-0 bg-[#1B4332]/45 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[#E6DDD0] bg-[#FAF6F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E6DDD0] bg-white px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#1B4332]">
              {mode === 'login' ? 'Masuk ke TitipOleh' : 'Daftar Akun TitipOleh'}
            </h2>
            <p className="text-xs text-[#5C665E]">
              Simpan data pemesan &amp; pantau riwayat pesanan WhatsApp Anda
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal akun"
            className="cursor-pointer rounded-lg p-2 text-[#5C665E] transition-colors hover:bg-[#F1E9DC] hover:text-[#1B4332]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 gap-2 border-b border-[#E6DDD0] bg-[#F1E9DC]/50 p-2">
          <button
            type="button"
            onClick={() => switchMode('login')}
            className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all sm:text-sm ${
              mode === 'login'
                ? 'bg-[#1B4332] text-white shadow-xs'
                : 'text-[#5C665E] hover:text-[#1B4332]'
            }`}
          >
            <LogIn className="h-4 w-4" />
            Masuk
          </button>
          <button
            type="button"
            onClick={() => switchMode('register')}
            className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition-all sm:text-sm ${
              mode === 'register'
                ? 'bg-[#C85A32] text-white shadow-xs'
                : 'text-[#5C665E] hover:text-[#1B4332]'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            Daftar Baru
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {mode === 'register' && (
            <div>
              <label
                htmlFor="auth-name"
                className="mb-1 block text-xs font-semibold text-[#3A443C]"
              >
                Nama Lengkap <span className="text-[#C85A32]">*</span>
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A7E72]" />
                <input
                  id="auth-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Siti Rahmawati"
                  className="w-full rounded-xl border border-[#DDD1BE] bg-white py-2.5 pr-3.5 pl-10 text-sm text-[#1F2421] placeholder:text-[#9A9083] focus:border-[#1B4332] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-contact"
              className="mb-1 block text-xs font-semibold text-[#3A443C]"
            >
              Email atau No. WhatsApp <span className="text-[#C85A32]">*</span>
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A7E72]" />
              <input
                id="auth-contact"
                type="text"
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="email@contoh.com atau 08123456789"
                className="w-full rounded-xl border border-[#DDD1BE] bg-white py-2.5 pr-3.5 pl-10 text-sm text-[#1F2421] placeholder:text-[#9A9083] focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1 block text-xs font-semibold text-[#3A443C]"
            >
              Password <span className="text-[#C85A32]">*</span>
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A7E72]" />
              <input
                id="auth-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 4 karakter"
                className="w-full rounded-xl border border-[#DDD1BE] bg-white py-2.5 pr-3.5 pl-10 text-sm text-[#1F2421] placeholder:text-[#9A9083] focus:border-[#1B4332] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-md transition-all active:scale-[0.99] ${
              mode === 'login'
                ? 'bg-[#1B4332] hover:bg-[#2D5A43]'
                : 'bg-[#C85A32] hover:bg-[#A94522]'
            }`}
          >
            {mode === 'login' ? (
              <>
                <LogIn className="h-4 w-4" />
                Masuk Sekarang
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                Daftar &amp; Masuk
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
