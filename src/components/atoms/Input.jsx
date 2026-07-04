import { classNames } from '../../utils/classNames';

export default function Input({ className = '', ...props }) {
  return (
    <input
      className={classNames(
        'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-ocean focus:ring-4 focus:ring-sky-100 dark:border-white/10 dark:bg-slate-900 dark:text-white dark:focus:ring-sky-500/20',
        className,
      )}
      {...props}
    />
  );
}
