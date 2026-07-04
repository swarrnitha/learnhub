import Heading from '../atoms/Heading';
import TestimonialCard from '../molecules/TestimonialCard';
import { testimonials } from '../../data/testimonials';

export default function Testimonials() {
  return (
    <section className="bg-gradient-to-br from-emerald-50 to-sky-50 section-padding dark:from-slate-900 dark:to-slate-950">
      <div className="container-wide">
        <Heading className="text-center">Student Testimonials</Heading>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => <TestimonialCard key={testimonial.name} testimonial={testimonial} />)}
        </div>
      </div>
    </section>
  );
}
