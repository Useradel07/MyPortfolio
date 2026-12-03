import { lazy, Suspense, useRef, useState, type ImgHTMLAttributes } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profile';

const SparklesCore = lazy(() => import('@/components/ui/sparkles').then((m) => ({ default: m.SparklesCore })));

const ease = [0.16, 1, 0.3, 1] as const;

// Lowercase attribute avoids React 18's unrecognized `fetchPriority` DOM warning while keeping the browser hint.
const highFetchPriority = { fetchpriority: 'high' } as ImgHTMLAttributes<HTMLImageElement>;

interface HeroProps {
  dark: boolean;
}

export default function Hero({ dark }: HeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref);
  const [wide] = useState(() => (typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true));

  // Subtle scroll-linked parallax
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const yPhoto = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const scalePhoto = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.92]);
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0]);

  return (
    <section
      ref={ref}
      id="hero"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-canvas text-ink transition-colors duration-300"
    >
      {/* Signature blue sparkles — crisp cobalt on light paper, luminous blue on dark obsidian */}
      {inView && !reduce && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300 ${
            dark ? 'opacity-90' : 'opacity-65'
          }`}
        >
          <Suspense fallback={null}>
            <SparklesCore
              key={dark ? 'dark-sparkles' : 'light-sparkles'}
              id="hero-snow"
              background="transparent"
              minSize={0.6}
              maxSize={1.5}
              particleDensity={wide ? 90 : 60}
              className="size-full"
              particleColor={dark ? '#3b82f6' : '#2563eb'}
              speed={0.9}
            />
          </Suspense>
        </div>
      )}

      <motion.div
        style={{ opacity: fade }}
        className="mx-auto flex min-h-dvh max-w-7xl flex-col justify-end gap-10 px-5 pb-12 pt-24 sm:px-8 sm:pb-16 md:pt-28 lg:grid lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-end lg:gap-16 lg:px-12 lg:pb-20 xl:grid-cols-[minmax(0,1fr)_22rem]"
      >
        {/* Clean, unbadged portrait */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          style={{ y: yPhoto, scale: scalePhoto }}
          className="w-32 origin-bottom-left sm:w-40 lg:order-last lg:w-full"
        >
          <div className="overflow-hidden rounded-xl border border-ink/10 bg-surface">
            <img
              src="/adel.webp"
              width={640}
              height={800}
              alt="Portrait of Adel Rjili"
              {...highFetchPriority}
              className="aspect-[4/5] w-full object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Minimalist typographic thesis */}
        <motion.div style={{ y: yTitle }} className="min-w-0">
          <h1
            id="hero-title"
            className="font-display text-[clamp(3.25rem,14vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.035em] text-ink"
          >
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, ease }}
              >
                Adel{' '}
              </motion.span>
              <motion.span
                className="inline-block"
                initial={reduce ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.08, ease }}
              >
                Rjili<span className="text-secondary">.</span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22, ease }}
            className="mt-6 max-w-xl font-display text-xl font-bold leading-snug text-ink sm:text-2xl md:text-3xl"
          >
            Builds web apps from the database to the browser.
          </motion.p>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease }}
            className="mt-3 max-w-md text-base leading-relaxed text-muted"
          >
            Spring Boot and PostgreSQL on the server, React and Angular on the screen. Computer science student and
            freelance developer in Tunisia.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#projects" className="btn btn-primary w-full sm:w-auto">
              <ArrowDown size={16} aria-hidden="true" />
              See my projects
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost w-full sm:w-auto">
              Email me
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
