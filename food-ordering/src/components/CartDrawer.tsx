import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useMemo } from 'react';
import { useCartStore } from '../store/cartStore';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { lang } = useLanguage();
  const tr = t[lang];
  const { cart, updateQty, removeFromCart, clearCart, totalPrice } = useCartStore();

  const subtotal = useMemo(() => totalPrice(), [cart, totalPrice]);
  const deliveryFee = subtotal >= 30 ? 0 : 2.99;
  const total = subtotal + deliveryFee;

  return (
    <div className={`fixed inset-0 z-50 transition-all duration-300 ${open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`}>
      <div className="absolute inset-0 bg-slate-950/40" onClick={onClose} />
      <div className={`absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl border-l border-slate-200 p-5 overflow-y-auto transition-transform duration-300 ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{tr.yourCart}</h2>
            <p className="mt-1 text-sm text-slate-500">{cart.length} items</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-slate-600 hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="py-10 text-center text-slate-500">
            <p className="text-lg font-semibold">{tr.cartEmpty}</p>
            <p className="mt-2 text-sm">{tr.cartEmptySub}</p>
          </div>
        ) : (
          <div className="space-y-5">
            {cart.map((item) => (
              <div key={item.id} className="rounded-3xl border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white text-3xl shadow-sm">{item.emoji}</div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-slate-900">{lang === 'ar' ? item.nameAr : item.nameEn}</h3>
                    <p className="mt-1 text-sm text-slate-500">${item.price.toFixed(2)}</p>
                  </div>
                  <button onClick={async () => await removeFromCart(item.id)} className="p-2 rounded-full text-rose-500 hover:bg-rose-50">
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1">
                    <button
                      type="button"
                      onClick={async () => await updateQty(item.id, item.qty - 1)}
                      className="p-1 rounded-full text-slate-600 hover:bg-slate-100"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="px-3 text-sm font-semibold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={async () => await updateQty(item.id, item.qty + 1)}
                      className="p-1 rounded-full text-slate-600 hover:bg-slate-100"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">${(item.price * item.qty).toFixed(2)}</span>
                </div>
              </div>
            ))}

            <div className="rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>{tr.subtotal}</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-500 mt-2">
                <span>{tr.delivery}</span>
                <span>{deliveryFee === 0 ? tr.free : `$${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="mt-4 flex items-center justify-between text-base font-semibold text-slate-900">
                <span>{tr.total}</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Link to="/checkout" onClick={onClose} className="mt-5 block w-full rounded-3xl bg-orange-500 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-orange-200 hover:bg-orange-600">
                {tr.checkout}
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await clearCart();
                  onClose();
                }}
                className="mt-4 w-full rounded-3xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Clear cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
