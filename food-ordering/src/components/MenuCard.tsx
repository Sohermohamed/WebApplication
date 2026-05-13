import { Plus } from 'lucide-react';
import type { MenuItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';

interface MenuCardProps {
  item: MenuItem;
  onAdd: (item: MenuItem) => void;
}

export default function MenuCard({ item, onAdd }: MenuCardProps) {
  const { lang } = useLanguage();
  const tr = t[lang];
  const title = lang === 'ar' ? item.nameAr : item.nameEn;
  const description = lang === 'ar' ? item.descAr : item.descEn;

  return (
    <article className="group rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-orange-50 text-3xl">
          {item.emoji}
        </div>
        <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          {item.category}
        </div>
      </div>
      <div className="mt-5 space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm text-slate-500">{description}</p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm text-slate-500">{tr.min} {item.time}</p>
            <p className="text-base font-black text-slate-900">${item.price.toFixed(2)}</p>
          </div>
          <button
            type="button"
            onClick={() => onAdd(item)}
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600"
          >
            <Plus className="w-4 h-4" />
            {tr.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
}
