import type { Order } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n';

const statusLabels = ['Pending', 'Preparing', 'Delivered', 'Cancelled'] as const;

const statusMap = {
  Pending: 'statusPending',
  Preparing: 'statusPreparing',
  Delivered: 'statusDelivered',
  Cancelled: 'statusCancelled',
} as const;

export default function OrderStepper({ order }: { order: Order }) {
  const { lang } = useLanguage();
  const tr = t[lang];
  const activeIndex = statusLabels.indexOf(order.status);

  return (
    <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{tr.orderId}</h3>
          <p className="text-sm text-slate-500">{order.id}</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase text-slate-600">
          {tr[statusMap[order.status]]}
        </span>
      </div>

      <div className="space-y-4">
        {statusLabels.map((status, index) => (
          <div key={status} className="flex items-start gap-4">
            <div className="h-4 w-4 rounded-full border border-slate-300 flex items-center justify-center">
              <div className={`h-2.5 w-2.5 rounded-full ${index <= activeIndex ? 'bg-orange-500' : 'bg-slate-200'}`} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">{tr[statusMap[status]]}</p>
              <p className="text-sm text-slate-500">{tr[`${statusMap[status]}Sub` as keyof typeof tr]}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
