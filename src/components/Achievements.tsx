import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Section from './Section';

interface Cert {
  title: string;
  issuer: string;
  date: string;
  link?: string;
}

const certs: Cert[] = [
  {
    title: 'Spring Boot',
    issuer: 'Advancia Training',
    date: 'Jan 2026',
    link: 'https://www.linkedin.com/in/adel-rjili-342191227/overlay/Certifications/694070804/treasury/?profileId=ACoAADjNHaIBaV8jSQJk4dAJwYBR17dC2NbdZes',
  },
  {
    title: 'Angular 21',
    issuer: 'Advancia Training',
    date: 'Jan 2026',
    link: 'https://www.linkedin.com/in/adel-rjili-342191227/overlay/Certifications/693825382/treasury/?profileId=ACoAADjNHaIBaV8jSQJk4dAJwYBR17dC2NbdZes',
  },
  {
    title: 'Git and GitHub',
    issuer: 'Clevory Training',
    date: 'Jan 2026',
    link: 'https://www.linkedin.com/in/adel-rjili-342191227/overlay/Certifications/693989556/treasury/?profileId=ACoAADjNHaIBaV8jSQJk4dAJwYBR17dC2NbdZes',
  },
  {
    title: 'Get started with Jira',
    issuer: 'Coursera',
    date: 'Nov 2025',
    link: 'https://www.coursera.org/account/accomplishments/verify/Y1WAJLCTSS0V',
  },
  {
    title: 'AWS S3 basics',
    issuer: 'Coursera',
    date: 'Oct 2025',
    link: 'https://www.coursera.org/account/accomplishments/verify/X6969ANBTT3U',
  },
  {
    title: 'Create a Virtual Private Cloud (VPC) using AWS',
    issuer: 'Coursera',
    date: 'Sep 2025',
    link: 'https://www.coursera.org/account/accomplishments/verify/VS4MCPMBXFZ8',
  },
  {
    title: 'React.js for e-commerce',
    issuer: 'Udemy',
    date: 'Aug 2025',
  },
  {
    title: 'EF SET English certificate: 65/100 (C1 advanced)',
    issuer: 'EF SET',
    date: 'Aug 2025',
    link: 'https://cert.efset.org/fr/tdodY3',
  },
  {
    title: 'Scrum Fundamentals Certified (SFC)',
    issuer: 'Scrum.org',
    date: '2025',
  },
];

const VISIBLE = 4;

export default function Achievements() {
  const [showAll, setShowAll] = useState(false);
  const reduce = useReducedMotion();
  const rest = certs.length - VISIBLE;
  const shown = showAll ? certs : certs.slice(0, VISIBLE);

  return (
    <Section
      id="certifications"
      title="Certifications"
      intro="Courses and credentials, newest first. Links open the issuer’s verification page."
      tone="canvas"
    >
      <ul id="cert-list" className="border-t border-ink/15">
        <AnimatePresence initial={false}>
          {shown.map((c, i) => (
            <motion.li
              key={c.title}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, delay: i >= VISIBLE ? (i - VISIBLE) * 0.03 : 0 }}
              className="group relative border-b border-ink/15 py-5 transition-colors duration-150 hover:bg-secondary/[0.04] sm:px-3"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-[2px] bg-secondary opacity-0 transition-opacity duration-150 group-hover:opacity-100"
              />
              <div className="flex flex-col gap-2 sm:grid sm:grid-cols-[minmax(0,1fr)_6.5rem_5.5rem] sm:items-center sm:gap-6">
                <div className="min-w-0">
                  <h3 className="text-base font-bold leading-snug text-ink sm:text-lg">{c.title}</h3>
                  <p className="mt-0.5 text-sm text-muted">{c.issuer}</p>
                </div>

                <div className="flex items-center justify-between sm:contents">
                  <p className="font-mono text-xs tabular-nums text-muted">{c.date}</p>
                  <div className="sm:text-right">
                    {c.link && (
                      <a
                        href={c.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-[36px] items-center gap-1 text-sm font-semibold text-secondary underline decoration-secondary/40 underline-offset-4 transition-colors hover:decoration-secondary"
                      >
                        Verify
                        <ArrowUpRight size={14} aria-hidden="true" />
                        <span className="sr-only">{c.title} (opens in new tab)</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <button
        type="button"
        onClick={() => setShowAll(!showAll)}
        aria-expanded={showAll}
        aria-controls="cert-list"
        className="btn btn-ghost mt-6 w-full sm:w-auto"
      >
        {showAll ? 'Show fewer certifications' : `Show ${rest} other certifications`}
      </button>
    </Section>
  );
}
