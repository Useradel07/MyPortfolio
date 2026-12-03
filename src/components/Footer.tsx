import { ArrowUp } from 'lucide-react';
import { profile, sections } from '@/data/profile';

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-canvas text-ink transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-10 pb-[calc(2.5rem+env(safe-area-inset-bottom))] sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React and Tailwind CSS.
        </p>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          {[...sections, { id: 'contact', label: 'Contact' }].map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex min-h-[40px] items-center text-muted transition-colors hover:text-ink"
            >
              {s.label}
            </a>
          ))}
          <a href="#hero" className="text-link">
            <ArrowUp size={14} aria-hidden="true" />
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
}
