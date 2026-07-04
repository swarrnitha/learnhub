export default function Avatar({ src, alt, size = 'h-14 w-14' }) {
  return <img src={src} alt={alt} className={`${size} rounded-full object-cover ring-4 ring-white dark:ring-slate-800`} loading="lazy" />;
}
