import Heading from '../atoms/Heading';
import Paragraph from '../atoms/Paragraph';
import InstructorCard from '../molecules/InstructorCard';
import { instructors } from '../../data/instructors';

export default function InstructorSection() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <Heading>Popular Instructors</Heading>
          <Paragraph className="mt-4">Learn from practitioners who have shipped products, led teams, and mentored thousands of students.</Paragraph>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((instructor) => <InstructorCard key={instructor.name} instructor={instructor} />)}
        </div>
      </div>
    </section>
  );
}
