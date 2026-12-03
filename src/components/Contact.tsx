import { useState } from 'react';
import { Check, Copy, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data/profile';
import Section from './Section';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      /* clipboard blocked: the address is still visible and linked */
    }
  };

  return (
    <Section
      id="contact"
      title="Contact"
      intro="Have a project, internship or role in mind? Tell me what you’re building."
      tone="surface"
    >
      <a
        href={`mailto:${profile.email}`}
        className="block break-words font-display text-3xl font-bold text-ink underline decoration-secondary decoration-2 underline-offset-8 transition-colors hover:text-secondary sm:text-5xl lg:text-6xl"
      >
        {profile.email}
      </a>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="button" onClick={copyEmail} className="btn btn-primary w-full sm:w-auto">
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy email address'}
        </button>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost w-full sm:w-auto">
          <Linkedin size={16} aria-hidden="true" />
          LinkedIn
          <span className="sr-only">(opens in new tab)</span>
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost w-full sm:w-auto">
          <Github size={16} aria-hidden="true" />
          GitHub
          <span className="sr-only">(opens in new tab)</span>
        </a>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </p>
      <p className="mt-8 text-sm text-muted">Based in {profile.location}.</p>
    </Section>
  );
}
