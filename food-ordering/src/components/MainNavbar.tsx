import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCartStore } from '../store/cartStore';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';
import { Globe, ShoppingCart } from 'lucide-react';

export default function MainNavbar({ onCartOpen }: { onCartOpen: () => void }) {
  const { lang, setLang } = useLanguage();
  const tr = t[lang];
  const auth = useAuth();
  const location = useLocation();
  const totalQty = useCartStore((state) => state.cart.reduce((sum, item) => sum + item.qty, 0));
  const isRtl = lang === 'ar';

  const navLinks = [
    { path: '/', label: tr.home },
    { path: '/tracking', label: tr.orders },
  ];

  if (auth.isAdmin) {
    navLinks.push({ path: '/admin', label: tr.admin });
  }

  const activePath = location.pathname;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-lg shadow-orange-200">
            🍴
          </div>
          <div>
            <p className="text-lg font-black text-slate-900">yum yum</p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`rounded-3xl px-4 py-2 text-sm font-semibold transition ${
                activePath === link.path ? 'bg-orange-50 text-orange-600' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className={`flex items-center gap-3 ${isRtl ? 'flex-row-reverse' : ''}`}>
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="inline-flex items-center gap-2 rounded-3xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:border-orange-300 hover:text-orange-600 transition"
          >
            <Globe className="h-4 w-4" />
            {lang === 'en' ? 'AR' : 'EN'}
          </button>

          {auth.isAuthenticated ? (
            <button
              type="button"
              onClick={auth.logout}
              className="rounded-3xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
            >
              {tr.signOut}
            </button>
          ) : (
            <Link
              to="/login"
              className="rounded-3xl px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition"
            >
              {tr.signIn}
            </Link>
          )}

          <button
            type="button"
            onClick={onCartOpen}
            className="relative inline-flex items-center gap-2 rounded-3xl bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-200 hover:bg-orange-600 transition"
          >
            <ShoppingCart className="h-4 w-4" />
            {tr.cart}
            {totalQty > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[11px] font-black text-white">
                {totalQty}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
