import { useState } from 'react';
import Button from '../atoms/Button';
import Heading from '../atoms/Heading';
import Input from '../atoms/Input';
import Paragraph from '../atoms/Paragraph';
import ContactInfo from '../molecules/ContactInfo';

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <section className="section-padding">
      <div className="container-wide grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Heading>Contact Our Learning Team</Heading>
          <Paragraph className="mt-4">Ask about courses, certificates, team plans, partnerships, or support. We reply within one business day.</Paragraph>
          <div className="mt-8"><ContactInfo /></div>
        </div>
        <form onSubmit={handleSubmit} className="rounded-3xl p-6 glass-card">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input name="name" placeholder="Full name" required />
            <Input name="email" type="email" placeholder="Email address" required />
          </div>
          <Input name="subject" placeholder="Subject" required className="mt-4" />
          <textarea name="message" placeholder="How can we help?" required rows="6" className="mt-4 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-ocean focus:ring-4 focus:ring-sky-100 dark:border-white/10 dark:bg-slate-900 dark:text-white" />
          <Button type="submit" className="mt-4">Send Message</Button>
          {sent && <p className="mt-4 text-sm font-semibold text-mint">Message sent successfully.</p>}
        </form>
      </div>
    </section>
  );
}
