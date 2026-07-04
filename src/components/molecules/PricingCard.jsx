import { CheckIcon } from '@heroicons/react/24/outline';
import Button from '../atoms/Button';
import { classNames } from '../../utils/classNames';

export default function PricingCard({ plan }) {
  return (
    <article className={classNames('rounded-3xl p-6 transition hover:-translate-y-1', plan.highlighted ? 'bg-slate-950 text-white shadow-soft dark:bg-white dark:text-slate-950' : 'glass-card')}>
      <p className="text-sm font-bold uppercase tracking-wide text-coral">{plan.name}</p>
      <div className="mt-4 flex items-end gap-1">
        <span className="text-4xl font-extrabold">{plan.price}</span>
        <span className={plan.highlighted ? 'text-slate-300 dark:text-slate-600' : 'text-slate-500'}>{plan.period}</span>
      </div>
      <p className={classNames('mt-4 min-h-14 text-sm leading-6', plan.highlighted ? 'text-slate-300 dark:text-slate-600' : 'text-slate-600 dark:text-slate-300')}>{plan.description}</p>
      <ul className="mt-6 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-center gap-3 text-sm">
            <CheckIcon className="h-5 w-5 text-mint" />
            {feature}
          </li>
        ))}
      </ul>
      <Button variant={plan.highlighted ? 'secondary' : 'primary'} className="mt-8 w-full">Choose Plan</Button>
    </article>
  );
}
