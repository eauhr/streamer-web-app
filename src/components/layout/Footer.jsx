import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '@/components/brand/Logo';

const LINKS = [
  { label: 'Help & Docs', to: '/docs' },
  { label: 'Continue Watching', to: '/continue' },
  { label: 'My List', to: '/list' },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-black py-12">
      <div className="container-teev flex flex-col items-center gap-6 text-center">
        <Logo size="sm" />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {LINKS.map(({ label, to }) => (
            <Link key={to} to={to} className="text-sm text-[#A1A1AA] underline decoration-white/20 underline-offset-4 transition hover:text-white hover:decoration-white/60">
              {label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-[#666]">© {new Date().getFullYear()} TeeV. All rights reserved.</p>
      </div>
    </footer>
  );
}
