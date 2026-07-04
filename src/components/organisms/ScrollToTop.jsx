import { ArrowUpIcon } from '@heroicons/react/24/outline';
import { useScrollTop } from '../../hooks/useScrollTop';

export default function ScrollToTop() {
  const visible = useScrollTop();

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 rounded-full bg-coral p-4 text-white shadow-soft transition hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2"
      aria-label="Scroll to top"
    >
      <ArrowUpIcon className="h-5 w-5" />
    </button>
  );
}
