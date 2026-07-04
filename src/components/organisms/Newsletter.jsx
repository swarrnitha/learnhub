import { useState } from 'react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import Heading from '../atoms/Heading';
import Paragraph from '../atoms/Paragraph';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setEmail('');
  };

  return (
    <section className="section-padding">
      <div className="container-wide rounded-[2rem] bg-gradient-to-r from-slate-950 via-sky-900 to-emerald-800 p-8 text-white shadow-soft sm:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <Heading className="text-white">Get learning ideas every Friday.</Heading>
            <Paragraph className="mt-4 text-slate-200">Join 34,000 learners receiving course drops, career guides, and practical project prompts.</Paragraph>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
            <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" required className="bg-white text-slate-950" />
            <Button type="submit" className="shrink-0">Subscribe</Button>
          </form>
        </div>
        {submitted && <p className="mt-4 text-sm text-emerald-200">Thanks for subscribing. Your first issue is on its way.</p>}
      </div>
    </section>
  );
}
