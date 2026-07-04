import { StarIcon } from '@heroicons/react/20/solid';

export default function RatingStars({ rating = 5 }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <StarIcon key={index} className={`h-4 w-4 ${index < Math.round(rating) ? 'text-amber-400' : 'text-slate-300 dark:text-slate-700'}`} />
      ))}
    </div>
  );
}
