import { classNames } from '../../utils/classNames';

const variants = {
  primary: 'bg-gradient-to-r from-ocean to-mint text-white shadow-lg shadow-sky-500/20 hover:-translate-y-0.5 hover:shadow-xl',
  secondary: 'bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-white dark:ring-white/10 dark:hover:bg-slate-800',
  ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10',
};

export default function Button({ children, variant = 'primary', className = '', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={classNames(
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-ocean focus:ring-offset-2 dark:focus:ring-offset-slate-950',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
