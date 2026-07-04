import { Link, useParams } from 'react-router-dom';
import { ClockIcon, PlayCircleIcon, UserIcon } from '@heroicons/react/24/outline';
import Button from '../components/atoms/Button';
import Heading from '../components/atoms/Heading';
import Paragraph from '../components/atoms/Paragraph';
import RatingStars from '../components/atoms/RatingStars';
import Badge from '../components/atoms/Badge';
import { courses } from '../data/courses';
import { formatCurrency } from '../utils/formatCurrency';

export default function CourseDetails() {
  const { id } = useParams();
  const course = courses.find((item) => item.id === id);

  if (!course) {
    return (
      <section className="section-padding text-center">
        <Heading as="h1">Course Not Found</Heading>
        <Paragraph className="mt-4">The course you opened is no longer available.</Paragraph>
        <Link to="/courses"><Button className="mt-6">Back to Courses</Button></Link>
      </section>
    );
  }

  return (
    <section className="section-padding">
      <div className="container-wide grid gap-10 lg:grid-cols-[1fr_420px]">
        <div>
          <Badge>{course.category}</Badge>
          <Heading as="h1" className="mt-5">{course.title}</Heading>
          <Paragraph className="mt-5 text-lg">{course.description}</Paragraph>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-2"><UserIcon className="h-5 w-5" />{course.instructor}</span>
            <span className="flex items-center gap-2"><ClockIcon className="h-5 w-5" />{course.duration}</span>
            <span>{course.level}</span>
            <RatingStars rating={course.rating} />
            <span>{course.rating} ({course.reviews} reviews)</span>
          </div>
          <div className="mt-10 rounded-3xl p-6 glass-card">
            <h2 className="text-2xl font-bold">What You Will Learn</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {course.outcomes.map((outcome) => (
                <li key={outcome} className="rounded-2xl bg-slate-100 p-4 text-sm font-semibold dark:bg-white/5">{outcome}</li>
              ))}
            </ul>
          </div>
        </div>
        <aside className="h-fit overflow-hidden rounded-3xl glass-card">
          <img src={course.image} alt={course.title} className="aspect-video w-full object-cover" />
          <div className="p-6">
            <p className="text-4xl font-extrabold">{formatCurrency(course.price)}</p>
            <Button className="mt-5 w-full"><PlayCircleIcon className="h-5 w-5" /> Enroll Now</Button>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl bg-slate-100 p-4 dark:bg-white/5"><strong className="block">{course.lessons}</strong>Lessons</div>
              <div className="rounded-2xl bg-slate-100 p-4 dark:bg-white/5"><strong className="block">Lifetime</strong>Access</div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
