import { ShieldCheckIcon, SparklesIcon, TrophyIcon } from '@heroicons/react/24/outline';
import Heading from '../atoms/Heading';
import Paragraph from '../atoms/Paragraph';

const reasons = [
  { icon: TrophyIcon, title: 'Outcome-driven paths', text: 'Structured tracks combine lessons, assessments, and projects that match real job skills.' },
  { icon: SparklesIcon, title: 'Expert-led projects', text: 'Every course is designed by practitioners who teach current workflows and durable fundamentals.' },
  { icon: ShieldCheckIcon, title: 'Accessible by default', text: 'Clear navigation, readable layouts, captions, and keyboard-friendly controls support every learner.' },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Heading>Why Choose LearnHub?</Heading>
          <Paragraph className="mt-5">A platform for learners who want substance: practical projects, strong instructors, clear milestones, and flexible plans.</Paragraph>
        </div>
        <div className="grid gap-5">
          {reasons.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-3xl p-6 glass-card">
              <Icon className="h-9 w-9 text-coral" />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
