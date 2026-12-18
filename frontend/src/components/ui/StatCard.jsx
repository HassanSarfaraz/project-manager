import Card from './Card';

export default function StatCard({ label, value, icon: Icon, trend, className = '' }) {
  return (
    <Card className={`p-3.5 sm:p-5 ${className}`}>
      <div className="flex items-start justify-between gap-2.5 sm:gap-3">
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-medium text-slate-500 sm:text-sm">{label}</p>
          <p className="mt-1.5 text-xl font-semibold tracking-tight text-slate-900 sm:mt-2 sm:text-2xl">{value}</p>
          {trend && <p className="mt-1 truncate text-[11px] text-slate-500 sm:text-xs">{trend}</p>}
        </div>
        {Icon && (
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600 sm:h-10 sm:w-10">
            <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
          </span>
        )}
      </div>
    </Card>
  );
}
