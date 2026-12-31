import { useEffect } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ toast, onClose }) => {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onClose, 5500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const styles =
    toast.type === 'success'
      ? 'border-emerald-200 bg-white text-emerald-900 dark:border-emerald-500/30 dark:bg-slate-900 dark:text-emerald-200'
      : toast.type === 'error'
      ? 'border-rose-200 bg-white text-rose-900 dark:border-rose-500/30 dark:bg-slate-900 dark:text-rose-200'
      : 'border-blue-200 bg-white text-blue-900 dark:border-blue-500/30 dark:bg-slate-900 dark:text-blue-200';

  const Icon =
    toast.type === 'success'
      ? CheckCircle2
      : toast.type === 'error'
      ? AlertCircle
      : Info;

  const iconColor =
    toast.type === 'success'
      ? 'text-emerald-500'
      : toast.type === 'error'
      ? 'text-rose-500'
      : 'text-blue-500';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-[90] flex max-w-sm items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-xl backdrop-blur-md ${styles}`}
    >
      <Icon className={`h-5 w-5 flex-shrink-0 mt-0.5 ${iconColor}`} />
      <p className="text-sm font-medium leading-snug">{toast.message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="ml-1 rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};

export default Toast;
