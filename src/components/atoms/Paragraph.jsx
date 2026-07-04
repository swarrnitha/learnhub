import { classNames } from '../../utils/classNames';

export default function Paragraph({ children, className = '' }) {
  return <p className={classNames('text-base leading-7 text-slate-600 dark:text-slate-300', className)}>{children}</p>;
}
