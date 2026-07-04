import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import heroImage from '../../assets/hero-illustration.svg';
import Button from '../atoms/Button';
import Heading from '../atoms/Heading';
import Paragraph from '../atoms/Paragraph';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="overflow-hidden bg-gradient-to-br from-sky-50 via-white to-emerald-50 section-padding dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container-wide grid items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
          <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold text-ocean shadow-sm dark:bg-white/10">Career-ready learning, built by experts</span>
          <Heading as="h1" className="mt-6">Learn skills that move your career forward.</Heading>
          <Paragraph className="mt-6 text-lg">Explore polished courses in development, data, design, business, marketing, and cloud. Learn through guided projects, practical lessons, and certificates that prove your progress.</Paragraph>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => navigate('/courses')}>Browse Courses <ArrowRightIcon className="h-5 w-5" /></Button>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.6 }} className="relative">
          <img src={heroImage} alt="Online learning dashboard illustration" className="w-full rounded-[2rem] shadow-soft" />
          <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -bottom-6 left-6 rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
            <p className="text-sm font-bold text-slate-950 dark:text-white">62,000+ learners enrolled</p>
            <p className="text-sm text-slate-500 dark:text-slate-400">New cohorts every week</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
