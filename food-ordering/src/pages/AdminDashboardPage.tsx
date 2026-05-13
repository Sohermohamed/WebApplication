import { useEffect, useMemo, useState } from 'react';
import { useMenuStore } from '../store/menuStore';
import { useOrderStore } from '../store/orderStore';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';
import type { MenuItem, Order } from '../types';
import { api } from '../services/api';

const statusOptions: Order['status'][] = ['Pending', 'Preparing', 'Delivered', 'Cancelled'];

const statusMap = {
  Pending: 'statusPending',
  Preparing: 'statusPreparing',
  Delivered: 'statusDelivered',
  Cancelled: 'statusCancelled',
} as const;

const initialForm = {
  nameEn: '',
  nameAr: '',
  descEn: '',
  descAr: '',
  price: 0,
  categoryId: 0,
  imageUrl: '',
};

export default function AdminDashboardPage() {
  const { lang } = useLanguage();
  const tr = t[lang];
  const { items, categories, loadMenuItems, loadCategories, addItem, updateItem, deleteItem } = useMenuStore();
  const { orders, loadOrders, updateOrderStatus } = useOrderStore();
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState(initialForm);
  const [categoryNameEn, setCategoryNameEn] = useState('');
  const [categoryNameAr, setCategoryNameAr] = useState('');
  const [error, setError] = useState('');
  const [categoryError, setCategoryError] = useState('');

  const totalOrders = orders.length;
  const revenue = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);
  const activeOrders = orders.filter((order) => order.status !== 'Delivered').length;
  const avgOrderValue = totalOrders ? revenue / totalOrders : 0;

  useEffect(() => {
    loadMenuItems();
    loadCategories();
    loadOrders(true);
  }, [loadMenuItems, loadCategories, loadOrders]);

  const handleReset = () => {
    setEditingItem(null);
    setForm(initialForm);
    setError('');
  };

  const handleEdit = (item: MenuItem) => {
    setEditingItem(item);
    setForm({
      nameEn: item.nameEn,
      nameAr: item.nameAr,
      descEn: item.descEn,
      descAr: item.descAr,
      price: item.price,
      categoryId: item.categoryId ?? 0,
      imageUrl: '',
    });
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!form.nameEn || !form.nameAr || !form.price || !form.categoryId) {
      setError('Please fill in all required product fields.');
      return;
    }

    try {
      if (editingItem) {
        await updateItem(editingItem.id, { ...form });
      } else {
        await addItem({ ...form });
      }
      handleReset();
      await loadMenuItems();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleCreateCategory = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!categoryNameEn.trim() || !categoryNameAr.trim()) {
      setCategoryError('Please provide both English and Arabic category names.');
      return;
    }

    try {
      setCategoryError('');
      await api.createCategory(categoryNameEn.trim(), categoryNameAr.trim());
      setCategoryNameEn('');
      setCategoryNameAr('');
      await loadCategories();
    } catch (err) {
      setCategoryError((err as Error).message);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.9fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] bg-white p-8 shadow-xl">
            <h1 className="text-3xl font-black text-slate-900">{tr.adminDashboard}</h1>
            <p className="mt-2 text-sm text-slate-500">{tr.analytics}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: tr.totalOrders, value: totalOrders },
                { label: tr.revenue, value: `$${revenue.toFixed(2)}` },
                { label: tr.activeOrders, value: activeOrders },
                { label: tr.avgOrderValue, value: `$${avgOrderValue.toFixed(2)}` },
              ].map((card) => (
                <div key={card.label} className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">{card.label}</p>
                  <p className="mt-3 text-2xl font-black text-slate-900">{card.value}</p>
                </div>
              ))}
            </div>
          </div>

          <section className="rounded-[2rem] bg-white p-8 shadow-xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{tr.manageProducts}</h2>
                <p className="text-sm text-slate-500">{tr.addProduct}</p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
              >
                {tr.addNew}
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 rounded-3xl bg-slate-50 p-5">
                <h3 className="text-lg font-semibold text-slate-900">{tr.category}</h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <input
                    value={categoryNameEn}
                    onChange={(e) => setCategoryNameEn(e.target.value)}
                    placeholder="Category Name (EN)"
                    className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  />
                  <input
                    value={categoryNameAr}
                    onChange={(e) => setCategoryNameAr(e.target.value)}
                    placeholder="Category Name (AR)"
                    className="w-full rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-4 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800"
                >
                  {tr.addCategory}
                </button>
                {categoryError && <p className="mt-3 text-sm text-rose-600">{categoryError}</p>}
              </div>
            </form>

            <form onSubmit={handleSave} className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { label: tr.productNameEn, name: 'nameEn', value: form.nameEn },
                { label: tr.productNameAr, name: 'nameAr', value: form.nameAr },
                { label: tr.descriptionEn, name: 'descEn', value: form.descEn },
                { label: tr.descriptionAr, name: 'descAr', value: form.descAr },
                { label: tr.price, name: 'price', value: form.price.toString() },
                { label: 'Image URL', name: 'imageUrl', value: form.imageUrl },
              ].map((field) => (
                <label key={field.name} className="space-y-2 text-sm font-semibold text-slate-700">
                  {field.label}
                  <input
                    value={field.value}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        [field.name]: field.name === 'price' ? Number(e.target.value) : e.target.value,
                      }))
                    }
                    className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  />
                </label>
              ))}
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                {tr.category}
                <select
                  value={form.categoryId}
                  onChange={(e) => setForm((current) => ({ ...current, categoryId: Number(e.target.value) }))}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                >
                  <option value={0}>Select category</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {lang === 'ar' ? category.nameAr : category.nameEn}
                    </option>
                  ))}
                </select>
              </label>
              <div className="sm:col-span-2 flex items-center gap-3">
                <button type="submit" className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600">
                  {editingItem ? tr.save : tr.addProduct}
                </button>
                {editingItem && (
                  <button type="button" onClick={handleReset} className="rounded-full bg-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-300">
                    {tr.cancel}
                  </button>
                )}
              </div>
              {error && <p className="sm:col-span-2 text-sm text-rose-600">{error}</p>}
            </form>
          </section>

          <section className="rounded-[2rem] bg-white p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-slate-900">{tr.manageOrders}</h2>
            <div className="mt-6 space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="rounded-3xl border border-slate-200 p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{tr.orderId}</p>
                      <p className="font-semibold text-slate-900">{order.id}</p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
                        {tr.customer}: {order.userId}
                      </div>
                      <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
                        {tr.amount}: ${order.total.toFixed(2)}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <select
                      value={order.status}
                      onChange={async (e) => await updateOrderStatus(Number(order.id), e.target.value as Order['status'])}
                      className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                    >
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {tr[statusMap[status]] || status}
                        </option>
                      ))}
                    </select>
                    <div className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700">
                      {tr.date}: {order.createdAt}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="rounded-[2rem] bg-white p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-slate-900">{tr.manageProducts}</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  {['ID', tr.productName, tr.category, tr.price, tr.actions].map((heading) => (
                    <th key={heading} className="px-4 py-3 text-left font-semibold uppercase tracking-wide">
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                {items.map((product) => (
                  <tr key={product.id}>
                    <td className="px-4 py-3">{product.id}</td>
                    <td className="px-4 py-3">{lang === 'ar' ? product.nameAr : product.nameEn}</td>
                    <td className="px-4 py-3">{product.category}</td>
                    <td className="px-4 py-3">${product.price.toFixed(2)}</td>
                    <td className="px-4 py-3 space-x-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(product)}
                        className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-200"
                      >
                        {tr.edit}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteItem(product.id);
                        }}
                        className="rounded-full bg-rose-100 px-4 py-2 text-sm font-semibold text-rose-700 hover:bg-rose-200"
                      >
                        {tr.delete}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
