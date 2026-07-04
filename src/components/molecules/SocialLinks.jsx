import { FaGithub, FaLinkedin, FaXTwitter, FaYoutube } from 'react-icons/fa6';

const links = [
  { label: 'GitHub', href: 'https://github.com', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: FaLinkedin },
  { label: 'X', href: 'https://x.com', icon: FaXTwitter },
  { label: 'YouTube', href: 'https://youtube.com', icon: FaYoutube },
];

export default function SocialLinks() {
  return (
    <div className="flex gap-3">
      {links.map(({ label, href, icon: Icon }) => (
        <a key={label} href={href} aria-label={label} className="rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20">
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
