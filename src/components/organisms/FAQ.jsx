import Heading from '../atoms/Heading';
import FAQItem from '../molecules/FAQItem';
import { faqs } from '../../data/faqs';

export default function FAQ() {
  return (
    <section className="bg-white section-padding dark:bg-slate-900">
      <div className="container-wide max-w-4xl">
        <Heading className="text-center">Frequently Asked Questions</Heading>
        <div className="mt-10 space-y-4">
          {faqs.map((item) => <FAQItem key={item.question} item={item} />)}
        </div>
      </div>
    </section>
  );
}
