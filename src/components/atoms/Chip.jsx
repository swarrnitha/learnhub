import { classNames } from '../../utils/classNames';

export default function Chip({ active = false, children, ...props }) {
  return (
    <button
      className={classNames(
        'rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-ocean',
        active ? 'bg-slate-950 text-white dark:bg-white dark:text-slate-950' : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-200 dark:ring-white/10',
      )}
      {...props}
    >
      {children}
    </button>
  );
}
