export default function Icon({ icon: IconComponent, className = 'h-5 w-5' }) {
  return <IconComponent className={className} aria-hidden="true" />;
}
