import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';

export default function RegisterPage() {
  const { lang } = useLanguage();
  const tr = t[lang];
  const auth = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!name.trim() || !email.trim() || !password.trim() || !phone.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      await auth.register(name, email, password, phone);
      navigate('/', { replace: true });
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center px-4 py-12">
      <div className="w-full rounded-[2rem] bg-white p-8 shadow-2xl sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-orange-500">{tr.registerBtn}</p>
            <h1 className="text-3xl font-black text-slate-900">{tr.joinUs}</h1>
            <p className="max-w-md text-sm text-slate-500">{tr.registerSub}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 rounded-[2rem] bg-slate-50 p-6">
            <div>
              <label className="text-sm font-semibold text-slate-700">{tr.fullName}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder="Ahmed"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">{tr.email}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">{tr.password}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-slate-700">{tr.phone}</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder="0100 123 4567"
              />
            </div>
            {error && <p className="text-sm text-rose-600">{error}</p>}
            <button
              type="submit"
              className="w-full rounded-3xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600"
            >
              {tr.registerBtn}
            </button>
            <p className="text-center text-sm text-slate-500">
              {tr.hasAccount}{' '}
              <Link to="/login" className="font-semibold text-orange-500 hover:text-orange-600">
                {tr.signIn}
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
