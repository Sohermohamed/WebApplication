import { useEffect, useMemo } from 'react';
import { useOrderStore } from '../store/orderStore';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';
import OrderStepper from '../components/OrderStepper';

export default function TrackingPage() {
  const { lang } = useLanguage();
  const tr = t[lang];
  const auth = useAuth();
  const { orders, loadOrders } = useOrderStore();

  useEffect(() => {
    loadOrders(auth.isAdmin);
  }, [auth.isAdmin, loadOrders]);

  const visibleOrders = useMemo(() => orders, [orders]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <div className="space-y-6">
        <div className="rounded-[2rem] bg-white p-8 shadow-xl">
          <h1 className="text-3xl font-black text-slate-900">{tr.trackingTitle}</h1>
          <p className="mt-3 text-sm text-slate-500">{tr.orderStatus}</p>
        </div>

        {visibleOrders.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-12 text-center text-slate-600">
            <p className="text-lg font-semibold">{tr.cartEmpty}</p>
            <p className="mt-2 text-sm">{tr.cartEmptySub}</p>
          </div>
        ) : (
          <div className="space-y-5">
            {visibleOrders.map((order) => (
              <OrderStepper key={order.id} order={order} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
