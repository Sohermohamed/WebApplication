import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';

export default function NotFoundPage() {
  const { lang } = useLanguage();
  const tr = t[lang];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
      <div className="max-w-xl rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-orange-500">404</p>
        <h1 className="mt-4 text-3xl font-black text-slate-900">Page not found</h1>
        <p className="mt-3 text-sm text-slate-500">The page you are looking for doesn’t exist or has been moved.</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600">
          {tr.backHome}
        </Link>
      </div>
    </div>
  );
}
