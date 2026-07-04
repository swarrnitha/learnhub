import { HeartIcon, ClockIcon, UserIcon } from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';
import { Link, useNavigate } from 'react-router-dom';
import Badge from '../atoms/Badge';
import Button from '../atoms/Button';
import RatingStars from '../atoms/RatingStars';
import Image from '../atoms/Image';
import { formatCurrency } from '../../utils/formatCurrency';

export default function CourseCard({ course, isFavorite, onFavorite }) {
  const navigate = useNavigate();

  return (
    <article className="group overflow-hidden rounded-3xl glass-card transition duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image src={course.image} alt={course.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <button
          type="button"
          onClick={() => onFavorite(course.id)}
          className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-coral shadow-lg transition hover:scale-105 focus:outline-none focus:ring-2 focus:ring-coral"
          aria-label={isFavorite ? `Remove ${course.title} from favorites` : `Add ${course.title} to favorites`}
        >
          {isFavorite ? <HeartSolidIcon className="h-5 w-5" /> : <HeartIcon className="h-5 w-5" />}
        </button>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <Badge>{course.category}</Badge>
          <span className="text-lg font-extrabold text-slate-950 dark:text-white">{formatCurrency(course.price)}</span>
        </div>
        <div>
          <Link to={`/courses/${course.id}`} className="text-lg font-bold text-slate-950 transition hover:text-ocean dark:text-white">
            {course.title}
          </Link>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{course.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <RatingStars rating={course.rating} />
          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{course.rating}</span>
          <span className="text-sm text-slate-500">({course.reviews})</span>
        </div>
        <div className="flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1"><UserIcon className="h-4 w-4" />{course.instructor}</span>
          <span className="inline-flex items-center gap-1"><ClockIcon className="h-4 w-4" />{course.duration}</span>
        </div>
        <Button className="w-full" onClick={() => navigate(`/courses/${course.id}`)}>View Course</Button>
      </div>
    </article>
  );
}
