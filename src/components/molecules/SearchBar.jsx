import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Input from '../atoms/Input';

export default function SearchBar({ value, onChange }) {
  return (
    <label className="relative block">
      <span className="sr-only">Search courses</span>
      <MagnifyingGlassIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      <Input value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search courses, skills, or instructors" className="pl-12" />
    </label>
  );
}
