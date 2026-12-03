import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

interface SectionProps {
  id: string;
  title: string;
  intro?: string;
  tone?: 'canvas' | 'surface';
  bleed?: boolean; // children render full-width under the header (for marquees)
  children: ReactNode;
}

/**
 * Mobile-first: stacked.
 * From lg, the sticky title column sits cleanly to the left inside a wide max-w-7xl grid
 * so long headings ("Certifications", "Experience and education") have generous breathing room and never overlap.
 */
export default function Section({ id, title, intro, tone = 'canvas', bleed = false, children }: SectionProps) {
  const headerRef = useRef<HTMLElement>(null);
  const inView = useInView(headerRef, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();

  const header = (
    <motion.header
      ref={headerRef}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={bleed ? '' : 'lg:sticky lg:top-28 lg:self-start lg:pr-6'}
    >
      <div aria-hidden="true" className="mb-4 h-[2px] w-8 bg-secondary" />
      <h2
        id={`${id}-title`}
        className="break-words text-3xl font-bold leading-[1.08] tracking-tight text-ink sm:text-4xl lg:text-[2.5rem]"
      >
        {title}
      </h2>
      {intro && <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-muted sm:text-base">{intro}</p>}
    </motion.header>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`relative border-t border-ink/10 transition-colors duration-300 ${
        tone === 'surface' ? 'bg-surface text-ink' : 'bg-canvas text-ink'
      }`}
    >
      {bleed ? (
        <div className="py-16 sm:py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">{header}</div>
          <div className="mt-10 md:mt-14">{children}</div>
        </div>
      ) : (
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 md:py-28 lg:grid-cols-[18.5rem_minmax(0,1fr)] lg:gap-16 lg:px-12 xl:grid-cols-[20.5rem_minmax(0,1fr)] xl:gap-24">
          {header}
          <div className="min-w-0">{children}</div>
        </div>
      )}
    </section>
  );
}
