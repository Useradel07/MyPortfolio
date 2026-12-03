import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import Section from './Section';

const TEXT =
  'I’m a computer science student at ISIMG in Gabès and a freelance web developer. I like owning the whole path: designing the database, writing the API and building the screen people use. My main stack is Spring Boot, PostgreSQL, React and Angular, with AWS and Scrum on top.';

const accentedWords = new Set(['Spring', 'Boot,', 'PostgreSQL,', 'React', 'Angular,', 'AWS', 'Scrum']);

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  const isAccent = accentedWords.has(word);
  return (
    <motion.span
      style={{ opacity }}
      className={`mr-[0.25em] inline-block ${isAccent ? 'text-secondary' : 'text-ink'}`}
    >
      {word}
    </motion.span>
  );
}

/** Each word illuminates cleanly as you scroll past it. */
function RevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = text.split(' ');
  const cls = 'font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl lg:text-[2.5rem] lg:leading-[1.2]';

  if (reduce) return <p className={cls}>{text}</p>;
  return (
    <>
      <p className="sr-only">{text}</p>
      <p ref={ref} aria-hidden="true" className={cls}>
        {words.map((w, i) => (
          <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </p>
    </>
  );
}

const facts = [
  { label: 'Location', value: 'Tunis & Gabès, Tunisia' },
  { label: 'Focus', value: 'Full-stack web architecture' },
  { label: 'Languages', value: 'English (C1), French, Arabic' },
];

export default function About() {
  return (
    <Section id="about" title="About" tone="canvas">
      <RevealText text={TEXT} />

      <dl className="mt-12 grid grid-cols-1 gap-6 border-t border-ink/10 pt-8 sm:grid-cols-3">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="font-mono text-xs uppercase tracking-wider text-secondary">{f.label}</dt>
            <dd className="mt-1.5 text-sm font-medium text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
