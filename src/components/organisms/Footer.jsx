import { NavLink } from 'react-router-dom';
import SocialLinks from '../molecules/SocialLinks';
import { navLinks } from '../../constants/navigation';

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="container-wide grid gap-8 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-3 text-xl font-extrabold"><span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-ocean to-mint">LH</span>LearnHub</div>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300">LearnHub helps ambitious learners build practical skills through polished courses, expert instruction, and project-based learning.</p>
        </div>
        <div className="space-y-5">
          <div className="flex flex-wrap gap-4">
            {navLinks.map((link) => <NavLink key={link.path} to={link.path} className="text-sm text-slate-300 hover:text-white">{link.label}</NavLink>)}
          </div>
          <SocialLinks />
        </div>
      </div>
      <div className="container-wide mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">© 2026 LearnHub. All rights reserved.</div>
    </footer>
  );
}
