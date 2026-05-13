import { Link, useSearchParams } from 'react-router-dom';
import { useOrderStore } from '../store/orderStore';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';

export default function ConfirmationPage() {
  const { lang } = useLanguage();
  const tr = t[lang];
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('id') || '';
  const { getOrderById } = useOrderStore();
  const order = orderId ? getOrderById(orderId) : undefined;

  if (!order) {
    return (
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-12">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-12 text-center shadow-xl">
          <h2 className="text-2xl font-bold text-slate-900">{tr.orderConfirmed}</h2>
          <p className="mt-3 text-slate-500">{tr.orderPlaced}</p>
          <Link to="/" className="mt-6 inline-flex rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600">
            {tr.backHome}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-14">
      <div className="rounded-[2rem] bg-white p-10 shadow-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-black text-slate-900">{tr.orderPlaced}</h1>
            <p className="mt-2 text-sm text-slate-500">{tr.orderConfirmed}</p>
          </div>
          <div className="rounded-3xl bg-orange-500 px-5 py-3 text-sm font-bold text-white">{tr.orderNumber}: {order.id}</div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm text-slate-500">{tr.estimatedTime}</p>
            <p className="mt-3 text-3xl font-black text-slate-900">{tr.estimatedTimeSub}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm text-slate-500">{tr.paymentMethod}</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">{order.paymentMethod === 'CashOnDelivery' ? tr.cashOnDelivery : tr.onlinePayment}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-6">
            <p className="text-sm text-slate-500">{tr.orderSummary}</p>
            <p className="mt-3 text-lg font-semibold text-slate-900">${order.total.toFixed(2)}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6">
          {order.items.map((item) => (
            <div key={`${item.id}-${item.qty}`} className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-slate-900">{lang === 'ar' ? item.nameAr : item.nameEn}</h3>
                <p className="text-sm text-slate-500">{item.qty} × ${item.price.toFixed(2)}</p>
              </div>
              <span className="font-semibold text-slate-900">${(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to="/" className="rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800">
            {tr.backHome}
          </Link>
          <Link to="/tracking" className="rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600">
            {tr.trackOrder}
          </Link>
        </div>
      </div>
    </div>
  );
}
