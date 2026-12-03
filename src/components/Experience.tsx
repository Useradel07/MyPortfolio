import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll } from 'framer-motion';
import Section from './Section';

const entries = [
  {
    period: '2023 – present',
    title: 'Web developer',
    place: 'Freelance and open source',
    text: 'Building web applications with Spring Boot, Angular and React, with a focus on clean architecture and performance.',
  },
  {
    period: '2022 – present',
    title: 'Bachelor’s degree in computer science',
    place: 'ISIMG, Gabès',
    text: 'Software engineering, algorithms and distributed systems, with a focus on practical problem-solving.',
  },
];

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.55'] });

  return (
    <Section
      id="experience"
      title="Experience and education"
      intro="Hands-on web engineering paired with computer science studies."
      tone="surface"
    >
      <ol ref={ref} className="relative space-y-12 pl-8">
        {/* Static track */}
        <span aria-hidden="true" className="absolute bottom-1 left-1 top-2 w-px bg-ink/15" />
        {/* Scroll-drawn secondary blue rule */}
        <motion.span
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : scrollYProgress }}
          className="absolute bottom-1 left-1 top-2 w-px origin-top bg-secondary"
        />

        {entries.map((e, idx) => (
          <motion.li
            key={e.title}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[1.95rem] top-1.5 size-2.5 rounded-full bg-secondary ring-4 ring-surface"
            />
            <p className="font-mono text-xs font-medium tabular-nums text-secondary">{e.period}</p>
            <h3 className="mt-1.5 font-display text-2xl font-bold text-ink sm:text-3xl">{e.title}</h3>
            <p className="mt-1 text-sm font-semibold text-ink">{e.place}</p>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-muted">{e.text}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}
