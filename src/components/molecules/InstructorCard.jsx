import Avatar from '../atoms/Avatar';
import RatingStars from '../atoms/RatingStars';

export default function InstructorCard({ instructor }) {
  return (
    <article className="rounded-3xl p-6 text-center glass-card transition hover:-translate-y-1">
      <Avatar src={instructor.image} alt={instructor.name} size="mx-auto h-24 w-24" />
      <h3 className="mt-5 text-xl font-bold text-slate-950 dark:text-white">{instructor.name}</h3>
      <p className="text-sm font-medium text-ocean">{instructor.role}</p>
      <div className="mt-4 flex justify-center"><RatingStars rating={instructor.rating} /></div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-2xl bg-slate-100 p-3 dark:bg-white/5"><strong className="block text-slate-950 dark:text-white">{instructor.courses}</strong>Courses</div>
        <div className="rounded-2xl bg-slate-100 p-3 dark:bg-white/5"><strong className="block text-slate-950 dark:text-white">{instructor.students}</strong>Students</div>
      </div>
    </article>
  );
}
