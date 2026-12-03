import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile, sections } from '@/data/profile';

interface NavigationProps {
  dark: boolean;
  onSetTheme: (dark: boolean) => void;
}

const links = [...sections, { id: 'contact', label: 'Contact' }];

export default function Navigation({ dark, onSetTheme }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = ['hero', ...links.map((l) => l.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: `-72px 0px -${Math.max(window.innerHeight - 160, 1)}px 0px` },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-colors duration-300 ${
          scrolled
            ? 'border-b border-ink/10 bg-canvas/90 backdrop-blur-md'
            : 'border-b border-transparent bg-canvas/70 backdrop-blur-sm'
        }`}
      >
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#hero" className="font-display text-lg font-bold tracking-tight text-ink">
            {profile.name}
            <span className="text-secondary">.</span>
          </a>

          <ul className="hidden items-center gap-7 md:flex">
            {links.map((s) => {
              const isActive = active === s.id;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative inline-flex min-h-[44px] items-center text-sm font-medium transition-colors ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {s.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-x-0 bottom-2 h-[2px] bg-secondary"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2.5">
            {/* Unambiguous Light / Dark segmented switch */}
            <div
              role="group"
              aria-label="Color theme"
              className="inline-flex items-center rounded-full border border-ink/15 bg-surface p-0.5"
            >
              <button
                type="button"
                onClick={() => onSetTheme(false)}
                aria-pressed={!dark}
                aria-label="Light mode"
                title="Light mode"
                className={`grid size-8 place-items-center rounded-full transition-colors ${
                  !dark ? 'bg-canvas text-secondary shadow-sm' : 'text-muted hover:text-ink'
                }`}
              >
                <Sun size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onSetTheme(true)}
                aria-pressed={dark}
                aria-label="Dark mode"
                title="Dark mode"
                className={`grid size-8 place-items-center rounded-full transition-colors ${
                  dark ? 'bg-canvas text-secondary shadow-sm' : 'text-muted hover:text-ink'
                }`}
              >
                <Moon size={15} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-lg border border-ink/15 text-ink transition-colors hover:border-secondary hover:text-secondary md:hidden"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-0 z-40 flex h-dvh flex-col justify-between bg-canvas px-6 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-24 text-ink md:hidden"
          >
            <ul className="border-t border-ink/10">
              {links.map((l, idx) => {
                const isActive = active === l.id;
                return (
                  <motion.li
                    key={l.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.035 }}
                  >
                    <a
                      href={`#${l.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[58px] items-center justify-between border-b border-ink/10 font-display text-3xl font-bold transition-colors ${
                        isActive ? 'text-secondary' : 'text-ink'
                      }`}
                    >
                      <span>{l.label}</span>
                      {isActive && <span className="size-2 rounded-full bg-secondary" />}
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="pt-6 text-sm text-muted">
              <a href={`mailto:${profile.email}`} className="font-semibold text-ink underline decoration-secondary underline-offset-4">
                {profile.email}
              </a>
              <p className="mt-1">{profile.location}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
