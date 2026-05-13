import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';
import { useCartStore } from '../store/cartStore';
import { useOrderStore } from '../store/orderStore';

export default function CheckoutPage() {
  const { lang } = useLanguage();
  const tr = t[lang];
  const navigate = useNavigate();
  const { user } = useAuth();
  const { cart, totalPrice, clearCart } = useCartStore();
  const { placeOrder } = useOrderStore();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'OnlinePayment' | 'CashOnDelivery'>('OnlinePayment');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = useMemo(() => totalPrice(), [cart, totalPrice]);
  const deliveryFee = subtotal >= 30 ? 0 : 2.99;
  const total = subtotal + deliveryFee;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    if (!address.trim() || !phone.trim()) {
      setError('Please enter a delivery address and phone number.');
      return;
    }

    if (paymentMethod === 'OnlinePayment') {
      if (!cardName.trim() || !cardNumber.trim() || !expiry.trim() || !cvc.trim()) {
        setError('Please complete the payment details.');
        return;
      }
    }

    if (!user) {
      setError('Sign in to place an order.');
      return;
    }

    setIsSubmitting(true);
    try {
      const order = await placeOrder(paymentMethod, address, phone);
      clearCart();
      navigate(`/confirmation?id=${encodeURIComponent(order.id)}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl items-center justify-center px-4 py-12">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-xl">
          <h2 className="text-2xl font-black text-slate-900">{tr.cartEmpty}</h2>
          <p className="mt-3 text-slate-500">{tr.cartEmptySub}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_0.85fr]">
        <form onSubmit={handleSubmit} className="space-y-8 rounded-[2rem] bg-white p-8 shadow-xl">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{tr.checkoutTitle}</h2>
            <p className="mt-2 text-sm text-slate-500">{tr.deliveryInfo}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              {tr.addressLabel}
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder={tr.addressPlaceholder}
              />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              {tr.phone}
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                placeholder="0100 123 4567"
              />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              {tr.paymentMethod}
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as 'OnlinePayment' | 'CashOnDelivery')}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              >
                <option value="OnlinePayment">{tr.onlinePayment}</option>
                <option value="CashOnDelivery">{tr.cashOnDelivery}</option>
              </select>
            </label>
          </div>

          {paymentMethod === 'OnlinePayment' && (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                {tr.cardName}
                <input
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                {tr.cardNumber}
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                {tr.cardExpiry}
                <input
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                {tr.cardCvc}
                <input
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                />
              </label>
            </div>
          )}

          {error && <p className="text-sm text-rose-600">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-3xl bg-orange-500 px-6 py-3 text-base font-black text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {tr.placeOrder}
          </button>
        </form>

        <aside className="space-y-6 rounded-[2rem] bg-white p-8 shadow-xl">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">{tr.orderSummary}</h3>
            <p className="mt-2 text-sm text-slate-500">{tr.orderSummary}</p>
          </div>
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <p className="font-semibold text-slate-900">{lang === 'ar' ? item.nameAr : item.nameEn}</p>
                  <p className="text-sm text-slate-500">{item.qty} × ${item.price.toFixed(2)}</p>
                </div>
                <p className="font-black text-slate-900">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="rounded-[1.75rem] bg-orange-50 p-5 text-sm text-slate-900">
            <div className="flex items-center justify-between font-semibold">
              <span>{tr.subtotal}</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-slate-600">
              <span>{tr.delivery}</span>
              <span>{deliveryFee === 0 ? tr.free : `$${deliveryFee.toFixed(2)}`}</span>
            </div>
            <div className="mt-4 flex items-center justify-between text-lg font-black">
              <span>{tr.total}</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
