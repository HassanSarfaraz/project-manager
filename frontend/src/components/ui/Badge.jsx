const variants = {
  neutral: 'bg-slate-100 text-slate-700',
  blue: 'bg-blue-100 text-blue-800',
  green: 'bg-green-100 text-green-800',
  amber: 'bg-amber-100 text-amber-800',
  rose: 'bg-rose-100 text-rose-800',
  purple: 'bg-purple-100 text-purple-800',
};

export default function Badge({ children, className = '', variant = 'neutral' }) {
  return (
    <span className={`inline-flex max-w-full shrink-0 items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium sm:py-1 ${variants[variant] || variants.neutral} ${className}`}>
      <span className="truncate">{children}</span>
    </span>
  );
}
