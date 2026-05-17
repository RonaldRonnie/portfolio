import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Sparkles,
} from 'lucide-react';

const pillarStyles = {
  bio: {
    ring: 'ring-sky-400/30',
    accent: 'text-sky-300',
    hoverShadow: 'hover:shadow-glow',
    bar: 'from-sky-400 to-cyan-400',
  },
  social: {
    ring: 'ring-emerald-glow/30',
    accent: 'text-emerald-glow',
    hoverShadow: 'hover:shadow-glow-emerald',
    bar: 'from-emerald-400 to-teal-400',
  },
  systems: {
    ring: 'ring-indigo-400/30',
    accent: 'text-indigo-300',
    hoverShadow:
      'hover:shadow-[0_0_40px_-10px_rgba(129,140,248,0.35)]',
    bar: 'from-indigo-400 to-violet-400',
  },
};

export default function ProjectCard({
  title,
  org,
  summary,
  body,
  tags = [],
  links = {},
  pillar = 'bio',
  delay = 0,
}) {
  const s = pillarStyles[pillar] ?? pillarStyles.bio;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl glass p-5 sm:p-6 ${s.ring} ring-1 transition-shadow duration-500 ${s.hoverShadow}`}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r ${s.bar} opacity-70`}
        aria-hidden
      />
      <header className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-slate-500" aria-hidden />
            {org}
          </div>
          <h3 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
            {title}
          </h3>
        </div>
        <div className="flex shrink-0 gap-2">
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-sky-200"
              aria-label={`${title} on GitHub`}
            >
              <Github className="h-4 w-4" />
            </a>
          )}
          {links.demo && (
            <a
              href={links.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-200"
              aria-label={`${title} live demo`}
            >
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </header>
      <p className={`text-sm font-medium ${s.accent}`}>{summary}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{body}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-slate-500">
        <span className="flex items-center gap-1 transition group-hover:text-slate-300">
          Explore implementation
          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
        </span>
      </div>
    </motion.article>
  );
}
