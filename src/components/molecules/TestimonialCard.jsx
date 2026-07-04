import Avatar from '../atoms/Avatar';
import RatingStars from '../atoms/RatingStars';

export default function TestimonialCard({ testimonial }) {
  return (
    <article className="rounded-3xl p-6 glass-card">
      <RatingStars rating={testimonial.rating} />
      <p className="mt-5 text-slate-700 dark:text-slate-200">"{testimonial.text}"</p>
      <div className="mt-6 flex items-center gap-4">
        <Avatar src={testimonial.image} alt={testimonial.name} />
        <div>
          <h3 className="font-bold text-slate-950 dark:text-white">{testimonial.name}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
}
