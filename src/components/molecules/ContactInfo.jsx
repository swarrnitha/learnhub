import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';

const items = [
  { icon: EnvelopeIcon, label: 'Email', value: 'hello@learnhub.com' },
  { icon: PhoneIcon, label: 'Phone', value: '+1 (555) 018-2048' },
  { icon: MapPinIcon, label: 'Studio', value: '425 Market Street, San Francisco' },
];

export default function ContactInfo() {
  return (
    <div className="space-y-4">
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900">
          <Icon className="h-6 w-6 text-ocean" />
          <div>
            <p className="text-sm font-bold text-slate-950 dark:text-white">{label}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
