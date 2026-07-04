import { AcademicCapIcon, BriefcaseIcon, ChartBarIcon, CloudIcon, CodeBracketIcon, PaintBrushIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import Heading from '../atoms/Heading';

const items = [
  { name: 'Web Development', icon: CodeBracketIcon, count: '42 courses' },
  { name: 'Data Science', icon: ChartBarIcon, count: '31 courses' },
  { name: 'Design', icon: PaintBrushIcon, count: '26 courses' },
  { name: 'Business', icon: BriefcaseIcon, count: '34 courses' },
  { name: 'Marketing', icon: AcademicCapIcon, count: '22 courses' },
  { name: 'Cloud', icon: CloudIcon, count: '19 courses' },
];

export default function Categories() {
  return (
    <section className="bg-white section-padding dark:bg-slate-900">
      <div className="container-wide">
        <Heading className="text-center">Explore Categories</Heading>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ name, icon: Icon, count }) => (
            <Link key={name} to={`/courses?category=${encodeURIComponent(name)}`} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-soft focus:outline-none focus:ring-2 focus:ring-ocean dark:border-white/10 dark:bg-slate-950">
              <Icon className="h-10 w-10 text-ocean" />
              <h3 className="mt-5 text-xl font-bold">{name}</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{count}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
