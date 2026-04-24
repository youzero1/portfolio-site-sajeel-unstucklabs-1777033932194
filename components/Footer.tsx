'use client';

import { Github, Linkedin, Twitter, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-slate-500 text-sm">
          <span>Made with</span>
          <Heart size={13} className="text-rose-500 fill-rose-500" />
          <span>by</span>
          <span className="gradient-text font-semibold">Alex Morgan</span>
        </div>

        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: 'https://github.com', label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-slate-600 hover:text-white transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        <p className="text-slate-600 text-sm">© {new Date().getFullYear()} Alex Morgan. All rights reserved.</p>
      </div>
    </footer>
  );
}
