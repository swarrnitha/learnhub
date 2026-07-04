import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Bars3Icon, MoonIcon, SunIcon, XMarkIcon } from '@heroicons/react/24/outline';
import Button from '../atoms/Button';
import { navLinks } from '../../constants/navigation';
import { useDarkMode } from '../../hooks/useDarkMode';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isDark, toggleDarkMode } = useDarkMode();
  const navigate = useNavigate();
  const linkClass = ({ isActive }) => `rounded-full px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-ocean text-white' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'}`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/85">
      <nav className="container-wide flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8" aria-label="Primary navigation">
        <NavLink to="/" className="flex items-center gap-3 font-extrabold text-slate-950 dark:text-white">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-ocean to-mint text-white">LH</span>
          <span className="text-xl">LearnHub</span>
        </NavLink>
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => <NavLink key={link.path} to={link.path} className={linkClass}>{link.label}</NavLink>)}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleDarkMode} className="rounded-full p-3 text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10" aria-label="Toggle dark mode">
            {isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
          </button>
          <Button className="hidden sm:inline-flex" onClick={() => navigate('/courses')}>Start Learning</Button>
          <button type="button" onClick={() => setOpen((value) => !value)} className="rounded-full p-3 md:hidden" aria-label="Open menu">
            {open ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 dark:border-white/10 dark:bg-slate-950 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => <NavLink key={link.path} to={link.path} onClick={() => setOpen(false)} className={linkClass}>{link.label}</NavLink>)}
          </div>
        </div>
      )}
    </header>
  );
}
