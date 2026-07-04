import Heading from '../components/atoms/Heading';
import Paragraph from '../components/atoms/Paragraph';
import Statistics from '../components/organisms/Statistics';
import WhyChooseUs from '../components/organisms/WhyChooseUs';
import InstructorSection from '../components/organisms/InstructorSection';

export default function About() {
  return (
    <>
      <section className="section-padding">
        <div className="container-wide grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Heading as="h1">Learning built for modern careers.</Heading>
            <Paragraph className="mt-5 text-lg">LearnHub is an online learning platform focused on useful skills, thoughtful course design, and measurable progress. Our catalog is built around practical outcomes, not passive video watching.</Paragraph>
          </div>
          <div className="rounded-[2rem] bg-gradient-to-br from-ocean via-mint to-coral p-1 shadow-soft">
            <div className="rounded-[1.8rem] bg-white p-8 dark:bg-slate-950">
              <p className="text-5xl font-extrabold">92k+</p>
              <p className="mt-3 text-slate-600 dark:text-slate-300">Learners have used LearnHub to build stronger portfolios, improve at work, and prepare for career moves.</p>
            </div>
          </div>
        </div>
      </section>
      <Statistics />
      <WhyChooseUs />
      <InstructorSection />
    </>
  );
}
