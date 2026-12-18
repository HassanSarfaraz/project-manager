import { useEffect } from 'react';
import { X } from 'lucide-react';

export default function Drawer({ open, children, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex justify-end bg-slate-900/40 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose?.();
      }}
    >
      <aside role="dialog" aria-modal="true" className="drawer-enter h-[100dvh] w-full max-w-md overflow-y-auto bg-white p-5 shadow-2xl sm:rounded-l-2xl sm:p-6">
        <button type="button" onClick={onClose} aria-label="Close drawer" className="mb-4 grid h-9 w-9 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500">
          <X size={18} aria-hidden="true" />
        </button>
        {children}
      </aside>
    </div>
  );
}
