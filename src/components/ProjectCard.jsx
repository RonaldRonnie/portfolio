import React, { memo } from "react";
import { motion, Variants } from "framer-motion";
import clsx from "clsx";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  Sparkles,
} from "lucide-react";

type Pillar = "bio" | "social" | "systems";

interface ProjectLinks {
  github?: string;
  demo?: string;
}

interface ProjectCardProps {
  title: string;
  org: string;
  summary: string;
  body: string;
  tags?: string[];
  links?: ProjectLinks;
  pillar?: Pillar;
  delay?: number;
}

interface PillarStyle {
  ring: string;
  accent: string;
  hoverShadow: string;
  bar: string;
}

const PILLAR_STYLES: Record<Pillar, PillarStyle> = {
  bio: {
    ring: "ring-sky-400/30",
    accent: "text-sky-300",
    hoverShadow: "hover:shadow-glow",
    bar: "from-sky-400 to-cyan-400",
  },

  social: {
    ring: "ring-emerald-glow/30",
    accent: "text-emerald-glow",
    hoverShadow: "hover:shadow-glow-emerald",
    bar: "from-emerald-400 to-teal-400",
  },

  systems: {
    ring: "ring-indigo-400/30",
    accent: "text-indigo-300",
    hoverShadow:
      "hover:shadow-[0_0_40px_-10px_rgba(129,140,248,0.35)]",
    bar: "from-indigo-400 to-violet-400",
  },
};

const CARD_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },

  visible: {
    opacity: 1,
    y: 0,
  },
};

interface IconButtonProps {
  href: string;
  label: string;
  hoverClasses: string;
  icon: React.ElementType;
}

const IconButton = memo(
  ({ href, label, hoverClasses, icon: Icon }: IconButtonProps) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={clsx(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg",
        "border border-white/10 bg-white/5",
        "text-slate-300 transition-all duration-300",
        "focus-visible:outline-none",
        "focus-visible:ring-2",
        "focus-visible:ring-offset-2",
        "focus-visible:ring-offset-slate-900",
        hoverClasses
      )}
    >
      <Icon
        className="h-4 w-4"
        aria-hidden="true"
      />
    </a>
  )
);

IconButton.displayName = "IconButton";

const ProjectCard = ({
  title,
  org,
  summary,
  body,
  tags = [],
  links = {},
  pillar = "bio",
  delay = 0,
}: ProjectCardProps) => {
  const style = PILLAR_STYLES[pillar];

  const { github, demo } = links;

  return (
    <motion.article
      variants={CARD_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{
        once: true,
        margin: "-60px",
      }}
      transition={{
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      className={clsx(
        "group relative flex h-full flex-col overflow-hidden",
        "rounded-2xl glass p-5 sm:p-6",
        "ring-1 transition-shadow duration-500",
        style.ring,
        style.hoverShadow
      )}
    >
      <div
        aria-hidden="true"
        className={clsx(
          "pointer-events-none absolute inset-x-0 top-0 h-px",
          "bg-gradient-to-r opacity-70",
          style.bar
        )}
      />

      <header className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-slate-400">
            <Sparkles
              className="h-3.5 w-3.5 text-slate-500"
              aria-hidden="true"
            />

            {org}
          </div>

          <h3 className="font-display text-lg font-semibold tracking-tight text-white sm:text-xl">
            {title}
          </h3>
        </div>

        <div className="flex shrink-0 gap-2">
          {github && (
            <IconButton
              href={github}
              icon={Github}
              label={`${title} on GitHub`}
              hoverClasses="hover:border-sky-400/40 hover:bg-sky-500/10 hover:text-sky-200 focus-visible:ring-sky-400"
            />
          )}

          {demo && (
            <IconButton
              href={demo}
              icon={ExternalLink}
              label={`${title} Live Demo`}
              hoverClasses="hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-200 focus-visible:ring-emerald-400"
            />
          )}
        </div>
      </header>

      <p className={clsx("text-sm font-medium", style.accent)}>
        {summary}
      </p>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
        {body}
      </p>

      {tags.length > 0 && (
        <ul
          aria-label="Technologies"
          className="mt-4 flex flex-wrap gap-2"
        >
          {tags.map((tag, index) => (
            <li
              key={`${tag}-${index}`}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300 transition-colors group-hover:border-white/20"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <footer className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-slate-500">
        <span className="flex items-center gap-1 transition-colors duration-300 group-hover:text-slate-300">
          Explore implementation

          <ArrowUpRight
            aria-hidden="true"
            className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
          />
        </span>
      </footer>
    </motion.article>
  );
};

ProjectCard.displayName = "ProjectCard";

export default memo(ProjectCard);