import Heading from '../atoms/Heading';
import Paragraph from '../atoms/Paragraph';
import PricingCard from '../molecules/PricingCard';
import { pricingPlans } from '../../data/pricing';

export default function Pricing() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <Heading>Pricing Plans</Heading>
          <Paragraph className="mt-4">Pick a plan that matches your learning pace, from a single career sprint to a team learning program.</Paragraph>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
        </div>
      </div>
    </section>
  );
}
