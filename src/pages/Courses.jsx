import FeaturedCourses from '../components/organisms/FeaturedCourses';
import Heading from '../components/atoms/Heading';
import Paragraph from '../components/atoms/Paragraph';

export default function Courses() {
  return (
    <>
      <section className="bg-gradient-to-br from-sky-50 to-emerald-50 px-4 py-16 text-center dark:from-slate-950 dark:to-slate-900 sm:px-6 lg:px-8">
        <div className="container-wide">
          <Heading as="h1">Course Catalog</Heading>
          <Paragraph className="mx-auto mt-4 max-w-2xl">Browse every LearnHub course, filter by category, save favorites, and open detailed course pages.</Paragraph>
        </div>
      </section>
      <FeaturedCourses />
    </>
  );
}
