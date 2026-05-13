import { useEffect, useMemo, useState } from 'react';
import { useCartStore } from '../store/cartStore';
import { useMenuStore } from '../store/menuStore';
import { useLanguage } from '../contexts/LanguageContext';
import MenuCard from '../components/MenuCard';
import { t } from '../i18n';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const { lang } = useLanguage();
  const tr = t[lang];
  const { items, loadMenuItems, loading, error } = useMenuStore();
  const { addToCart, totalItems } = useCartStore();
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadMenuItems();
  }, [loadMenuItems]);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );

  const filteredItems = useMemo(
    () =>
      items.filter((item) =>
        (activeCategory === 'All' || item.category === activeCategory) &&
        (item.nameEn.toLowerCase().includes(search.toLowerCase()) ||
          item.nameAr.includes(search))
      ),
    [activeCategory, items, search]
  );

  return (
    <div className="space-y-10">
      {loading && (
        <div className="rounded-[2rem] bg-white p-6 text-center shadow-xl">
          <p className="text-lg font-semibold text-slate-900">Loading menu...</p>
        </div>
      )}
      {error && (
        <div className="rounded-[2rem] bg-rose-50 p-6 text-center shadow-xl">
          <p className="text-lg font-semibold text-rose-700">{error}</p>
        </div>
      )}
      <section className="rounded-[2.5rem] bg-gradient-to-br from-orange-500 to-rose-500 p-8 text-white shadow-2xl shadow-orange-200">
        <div className="max-w-4xl mx-auto text-center py-12 space-y-6">
          <h1 className="text-4xl sm:text-6xl font-black leading-tight">
            {tr.heroTitle} <span className="text-slate-100">{tr.heroTitle2}</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto">
            {tr.heroSub}
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{tr.ourMenu}</h2>
            <p className="text-sm text-slate-500 mt-1">{tr.menu} / {tr.allCategories}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="search"
              placeholder={tr.searchPlaceholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100 sm:w-80"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${activeCategory === category
                  ? 'bg-orange-500 text-white shadow-lg shadow-orange-200'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={addToCart} />
          ))}
        </div>
      </section>
    </div>
  );
}
