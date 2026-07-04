import { classNames } from '../../utils/classNames';

const sizes = {
  h1: 'text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl',
  h2: 'text-3xl font-extrabold sm:text-4xl',
  h3: 'text-xl font-bold',
};

export default function Heading({ as: Tag = 'h2', children, className = '' }) {
  return <Tag className={classNames(sizes[Tag] || sizes.h2, 'text-slate-950 dark:text-white', className)}>{children}</Tag>;
}
