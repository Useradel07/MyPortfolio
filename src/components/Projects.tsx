import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import Section from './Section';

interface Project {
  title: string;
  description: string;
  stack: string;
  live?: string;
  source: string;
}

const projects: Project[] = [
  {
    title: 'ToneMaster AI',
    description: 'Rewrites emails, essays and messages in the tone you choose, using Groq’s Llama 3 70B.',
    stack: 'React 18 · TypeScript · Tailwind CSS · Groq SDK · Vercel',
    live: 'https://tonemaster-ai.vercel.app/',
    source: 'https://github.com/Useradel07/tonemasterai',
  },
  {
    title: 'Le Charme Floral Bizerte',
    description:
      'A fast, responsive portfolio site for a floral studio. Images are optimized as WebP, and every push runs through a CI pipeline.',
    stack: 'React 18 · Tailwind CSS · GitHub Actions · Gitleaks · Dependabot',
    live: 'https://manel-fleurs.vercel.app/',
    source: 'https://github.com/Useradel07/le_charme_floral',
  },
  {
    title: 'Real-time chat application',
    description:
      'Secure messaging with live delivery over WebSockets and JWT sign-in. Spring Boot serves the API, Angular is the client.',
    stack: 'Java 21 · Spring Boot 3.1 · Angular 17 · STOMP / SockJS · PostgreSQL · JWT',
    source: 'https://github.com/Useradel07/chat',
  },
];

function Card({ p, i, progress, reduce }: { p: Project; i: number; progress: MotionValue<number>; reduce: boolean }) {
  const n = projects.length;
  const scale = useTransform(progress, [i / n, 1], [1, reduce ? 1 : 1 - (n - 1 - i) * 0.03]);

  return (
    <li className="md:sticky" style={{ top: `calc(5.25rem + ${i * 14}px)` }}>
      <motion.article
        style={{ scale }}
        className="group relative origin-top rounded-xl border border-ink/15 bg-raised p-6 text-ink shadow-sm transition-colors duration-200 hover:border-secondary/60 sm:p-8"
      >
        <div
          aria-hidden="true"
          className="mb-5 h-[2px] w-10 bg-secondary transition-all duration-300 group-hover:w-20"
        />

        <h3 className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl">{p.title}</h3>
        <p className="mt-3.5 max-w-prose text-base leading-relaxed text-muted">{p.description}</p>
        <p className="mt-4 font-mono text-xs leading-relaxed text-muted">{p.stack}</p>

        <div className="mt-7 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center">
          {p.live && (
            <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary w-full sm:w-auto">
              Visit live site
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">{p.title} live site (opens in new tab)</span>
            </a>
          )}
          <a href={p.source} target="_blank" rel="noreferrer" className="btn btn-ghost w-full sm:w-auto">
            <Github size={16} aria-hidden="true" />
            View source
            <span className="sr-only">{p.title} source code (opens in new tab)</span>
          </a>
        </div>
      </motion.article>
    </li>
  );
}

export default function Projects() {
  const ref = useRef<HTMLUListElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  return (
    <Section
      id="projects"
      title="Projects"
      intro="Three things I’ve built and shipped. Each links directly to its code."
      tone="canvas"
    >
      <ul ref={ref} className="flex flex-col gap-6 pb-4">
        {projects.map((p, i) => (
          <Card key={p.title} p={p} i={i} progress={scrollYProgress} reduce={reduce} />
        ))}
      </ul>
    </Section>
  );
}
