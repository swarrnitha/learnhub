import Hero from '../components/organisms/Hero';
import FeaturedCourses from '../components/organisms/FeaturedCourses';
import Categories from '../components/organisms/Categories';
import WhyChooseUs from '../components/organisms/WhyChooseUs';
import Statistics from '../components/organisms/Statistics';
import InstructorSection from '../components/organisms/InstructorSection';
import Testimonials from '../components/organisms/Testimonials';
import Pricing from '../components/organisms/Pricing';
import FAQ from '../components/organisms/FAQ';
import Newsletter from '../components/organisms/Newsletter';
import ContactSection from '../components/organisms/ContactSection';

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCourses limit={3} />
      <Categories />
      <WhyChooseUs />
      <Statistics />
      <InstructorSection />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Newsletter />
      <ContactSection />
    </>
  );
}
