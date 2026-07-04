import { useState } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';

export default function FAQItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900">
      <button type="button" onClick={() => setOpen((value) => !value)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-slate-950 dark:text-white" aria-expanded={open}>
        {item.question}
        <ChevronDownIcon className={`h-5 w-5 shrink-0 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="px-5 pb-5 text-sm leading-6 text-slate-600 dark:text-slate-300">{item.answer}</p>}
    </div>
  );
}
