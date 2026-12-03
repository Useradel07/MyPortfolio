import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Section from './Section';

const rows = [
  { label: 'Server', items: ['Spring Boot', 'Java', 'PostgreSQL', 'JWT', 'WebSockets'], dir: -1, outline: false },
  { label: 'Browser', items: ['React', 'Angular', 'TypeScript', 'Tailwind CSS'], dir: 1, outline: true },
  { label: 'Cloud & delivery', items: ['AWS S3 & VPC', 'Vercel', 'Git', 'GitHub Actions'], dir: -1, outline: false },
];

function Row({
  row,
  progress,
  reduce,
}: {
  row: (typeof rows)[number];
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  reduce: boolean;
}) {
  const x = useTransform(progress, [0, 1], row.dir < 0 ? ['0%', '-30%'] : ['-30%', '0%']);
  const textClass = `font-display text-4xl sm:text-6xl md:text-7xl lg:text-[6.25rem] font-bold leading-none whitespace-nowrap transition-colors duration-200 ${
    row.outline
      ? 'text-transparent [-webkit-text-stroke:1.5px_rgb(var(--secondary))] hover:text-secondary'
      : 'text-ink hover:text-secondary'
  }`;
  const loop = [...row.items, ...row.items, ...row.items];

  return (
    <div className="border-t border-ink/10 py-7 first:border-t-0 md:py-10">
      <div className="mx-auto mb-3 max-w-7xl px-5 sm:px-8 lg:px-12">
        <p className="font-mono text-xs uppercase tracking-wider text-secondary">{row.label}</p>
      </div>

      {reduce ? (
        <ul className="mx-auto flex max-w-7xl flex-wrap gap-x-6 gap-y-2 px-5 font-display text-2xl font-bold text-ink sm:px-8 md:text-4xl lg:px-12">
          {row.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      ) : (
        <div className="overflow-hidden" aria-hidden="true">
          <motion.div style={{ x }} className="flex w-max items-center gap-8 pl-5 md:gap-14 md:pl-8">
            {loop.map((item, i) => (
              <span key={i} className="inline-flex items-center gap-8 md:gap-14">
                <span className={textClass}>{item}</span>
                <span className="size-1.5 rounded-full bg-secondary/70" />
              </span>
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <Section
      id="skills"
      title="Skills"
      intro="The tools I use most, grouped by where they run."
      tone="surface"
      bleed
    >
      <div ref={ref} className="border-y border-ink/10">
        {!reduce && (
          <ul className="sr-only">
            {rows.flatMap((r) => r.items).map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        )}
        {rows.map((r) => (
          <Row key={r.label} row={r} progress={scrollYProgress} reduce={reduce} />
        ))}
      </div>
    </Section>
  );
}
