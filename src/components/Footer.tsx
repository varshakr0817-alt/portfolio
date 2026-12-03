import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#04060E] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-white hover:text-violet-300 transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            {PROFILE.name}
          </a>
          <p className="mt-1 text-xs text-slate-400">
            © 2026 {PROFILE.name}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-slate-400 transition-colors hover:text-white whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-xs font-medium text-slate-400 transition-colors hover:text-white whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
