import { useEffect, useMemo, useState } from 'react';
import {
  Link,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowLeft,
  BookOpen,
  Brain,
  ChevronRight,
  Code2,
  Cpu,
  Dna,
  Github,
  Globe2,
  HeartPulse,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Shield,
  Sparkles,
  Terminal,
  Users,
  Zap,
} from 'lucide-react';
import ProjectCard from './components/ProjectCard.jsx';
import portrait from './assets/me.jpeg';

const stats = [
  {
    label: 'Commits (last 30 days)',
    value: '1,557+',
    hint: 'Sustained shipping cadence across research, infra, and product repos.',
    icon: Activity,
    span: 'sm:col-span-2 lg:col-span-2',
  },
  {
    label: 'Merged pull requests',
    value: '300+',
    hint: 'Reviewed, tested contributions that landed in production branches.',
    icon: Layers,
    span: 'sm:col-span-1',
  },
  {
    label: 'Open source core contributions',
    value: '10+',
    hint: 'WaldronLab, BOSS Community,OpenMRS, and adjacent scientific tooling ecosystems.',
    icon: Github,
    span: 'sm:col-span-1',
  },
  {
    label: 'Personal repositories',
    value: '17+',
    hint: 'Sandboxes, libraries, and reference architectures that feed real systems.',
    icon: Terminal,
    span: 'sm:col-span-2 lg:col-span-1',
  },
];

const projects = [
  {
    pillar: 'bio',
    title: 'BioAnalyzer',
    org: 'WaldronLab · CUNY',
    summary:
      'Scientific workflows with LLM-assisted interpretation and reproducible pipelines.',
    body: `BioAnalyzer sits at the intersection of high-throughput biology and pragmatic software design. Ronald contributes to systems that make complex omics-style analyses approachable for researchers who should spend time on hypotheses—not fighting brittle scripts. The work emphasizes composable services, clear data contracts, and guardrails so that model-assisted steps remain auditable and scientifically defensible.`,
    tags: ['Python', 'R', 'LLM integration', 'Reproducibility', 'Research UX'],
    links: {
      github: 'https://github.com/WaldronLab',
    },
  },
  {
    pillar: 'bio',
    title: 'Curator-Desk',
    org: 'WaldronLab · CUNY',
    summary:
      'Human-in-the-loop curation for scientific corpora with structured provenance.',
    body: `Curator-Desk reflects a philosophy that curation is a first-class engineering problem: versioning, lineage, and reviewer ergonomics matter as much as the algorithms underneath. Ronald focuses on interfaces that help domain experts move faster without sacrificing accuracy—pairing deterministic validation with AI suggestions, and ensuring exports remain interoperable with institutional archives and public datasets.`,
    tags: ['Data curation', 'Provenance', 'API design', 'Scientific metadata'],
    links: {
      github: 'https://github.com/WaldronLab',
    },
  },
  {
    pillar: 'social',
    title: 'Care4Animals V2',
    org: 'Social impact',
    summary:
      'Field-ready operations software with SMS touchpoints and resilient deployments.',
    body: `Care4Animals V2 is built for real-world constraints: intermittent connectivity, multilingual messaging, and teams that need clarity—not dashboards for dashboards’ sake. Ronald architects flows that keep volunteers, clinics, and coordinators aligned, with Dockerized services for predictable rollouts and pragmatic observability so incidents become learning loops rather than panic cycles.`,
    tags: ['SMS', 'Docker', 'Multi-tenant patterns', 'Offline-first UX'],
    links: {
      github: 'https://github.com',
    },
  },
  {
    pillar: 'social',
    title: 'OpenCare',
    org: 'Healthcare access',
    summary:
      'Secure multi-user authentication and role-aware care coordination primitives.',
    body: `OpenCare emphasizes least-privilege access, session hygiene, and audit-friendly actions in environments where trust is non-negotiable. Ronald implements authentication and authorization as explicit domain models—so “who can see what” is encoded in types, tests, and operational runbooks, not tribal knowledge. The goal is software that feels fast for clinicians and remains defensible under scrutiny.`,
    tags: ['AuthN/Z', 'RBAC', 'API security', 'Healthcare workflows'],
    links: {
      github: 'https://github.com',
    },
  },
  {
    pillar: 'systems',
    title: 'VPN Tunnel App',
    org: 'Systems · Networking',
    summary:
      'V2Ray/Xray-core tunneling with a focus on clarity, defaults, and safe operations.',
    body: `This work treats networking software as systems engineering: explicit configuration surfaces, measurable performance characteristics, and operational paths that reduce foot-guns. Ronald bridges low-level protocol realities with user-facing flows—documenting failure modes, tightening defaults, and ensuring upgrades remain boring in the best possible way.`,
    tags: ['V2Ray', 'Xray-core', 'Linux', 'Network engineering'],
    links: {
      github: 'https://github.com',
    },
  },
  {
    pillar: 'systems',
    title: 'JTrace',
    org: 'Java platform hygiene',
    summary:
      'Architecture enforcement and traceability for large Java codebases.',
    body: `JTrace is about turning architectural intent into enforceable structure—so teams can evolve modules without accidental coupling explosions. Ronald contributes patterns that make violations visible early: dependency rules, layering contracts, and actionable diagnostics that help engineers refactor with confidence rather than fear.`,
    tags: ['Java', 'Architecture', 'Static analysis', 'Team scalability'],
    links: {
      github: 'https://github.com',
    },
  },
];

const techGroups = [
  {
    id: 'languages',
    label: 'Languages',
    icon: Code2,
    items: ['Java', 'Python', 'R', 'TypeScript'],
    blurb:
      'Polyglot fluency with emphasis on correctness, readability, and tooling-native workflows.',
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: Cpu,
    items: ['Node.js', 'Spring Boot', 'FastAPI'],
    blurb:
      'Services that scale horizontally, fail gracefully, and expose crisp contracts to clients and researchers alike.',
  },
  {
    id: 'devops',
    label: 'DevOps',
    icon: Network,
    items: ['Docker', 'GitHub Actions'],
    blurb:
      'Repeatable builds, staged releases, and automation that reduces human variance in the path to production.',
  },
  {
    id: 'tools',
    label: 'Tools',
    icon: Sparkles,
    items: ['NCBI API', 'Gemini AI'],
    blurb:
      'Integrations that respect rate limits, cache intelligently, and keep model usage observable and cost-aware.',
  },
];

const principles = [
  {
    title: 'Scalability over hacks',
    body: 'Building systems that survive the 100th user and the 10,000th—favoring clear boundaries, measurable SLOs, and incremental migrations over one-off cleverness that collapses under load.',
    icon: Layers,
  },
  {
    title: 'Community-first dev',
    body: "Open source isn't just code; it's people and documentation—onboarding paths, respectful review culture, and sustainable governance. Ronald invests in the human layer that keeps ecosystems alive.",
    icon: Users,
  },
  {
    title: 'AI-augmented velocity',
    body: 'Leveraging AI to bridge the gap between ideation and production-ready software—high-velocity iteration where prototypes become PRs faster, boilerplate shrinks, and engineers stay focused on the hardest judgment calls.',
    icon: Brain,
  },
];

function ScrollToTop() {
  const { pathname, state } = useLocation();
  useEffect(() => {
    if (state?.scrollToId) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname, state?.scrollToId]);
  return null;
}

function Nav() {
  const navigate = useNavigate();

  const goSection = (id) => {
    navigate('/', { state: { scrollToId: id } });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-cyber-void/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/10 text-sky-200">
            <Zap className="h-4 w-4" aria-hidden />
          </span>
          <div className="leading-tight">
            <div className="text-sm font-semibold text-white">Ouma Ronald</div>
            <div className="text-[11px] uppercase tracking-widest text-slate-500">
              Developer, from Uganda to the World
            </div>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
          <button
            type="button"
            onClick={() => goSection('proof')}
            className="transition hover:text-white"
          >
            Proof of my work
          </button>
          <button
            type="button"
            onClick={() => goSection('pillars')}
            className="transition hover:text-white"
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => goSection('stack')}
            className="transition hover:text-white"
          >
            Tech stack
          </button>
          <Link to="/philosophy" className="transition hover:text-white">
            Philosophy
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="mailto:ronald2ouma2@gmail.com"
            className="hidden rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/40 hover:bg-sky-500/10 sm:inline-flex"
          >
            Contact
          </a>
          <a
            href="https://github.com/ronaldronnie"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition hover:border-white/20 hover:text-white"
            aria-label="GitHub profile"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-fade bg-grid bg-[length:64px_64px] opacity-90"
        aria-hidden
      />
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-40 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-emerald-glow" />
            Kampala, Uganda
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Ouma Ronald:{' '}
            <span className="text-gradient">Engineering Systems,</span>{' '}
            Leading Innovation.
          </h1>
          <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-slate-300 sm:text-lg">
            Backend-heavy Full Stack Engineer specializing in AI-driven research, 
            secure networking, and social impact software.
          </p>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            I am a Tech Lead and Software Engineer focused on shipping research-grade software 
            without losing sight of the humans on the other side of the screen. 
            My practice spans AI-assisted scientific tooling, secure networking, 
            and social-impact platforms.

            I don't just build for the present; 
            I build with an eye toward long-term maintainability, intentional mentorship, 
            and creating software communities that outlast any single repository. 
            Whether I am architecting a complex backend or leading a team of innovators, 
            my goal is to ensure that technical excellence serves a real-world purpose.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                document.getElementById('pillars')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:brightness-110"
            >
              View my work
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link
              to="/philosophy"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-sky-400/40 hover:bg-sky-500/10"
            >
              Technical philosophy
              <BookOpen className="h-4 w-4 text-sky-300" />
            </Link>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-2 gap-4 text-sm text-slate-400">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <dt className="text-xs uppercase tracking-wider text-slate-500">
                Focus
              </dt>
              <dd className="mt-1 font-medium text-slate-200">
                AI-driven research systems
              </dd>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <dt className="text-xs uppercase tracking-wider text-slate-500">
                Leadership
              </dt>
              <dd className="mt-1 font-medium text-slate-200">
                Tech lead · mentor · OSS
              </dd>
            </div>
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 glass-strong shadow-glow">
            <div className="absolute inset-0 bg-gradient-to-t from-cyber-void via-transparent to-transparent" />
            <img
              src={portrait}
              alt="Ouma Ronald, Software Engineer and Tech Lead"
              className="h-full w-full object-cover object-center"
              loading="eager"
              decoding="async"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
                <p className="text-sm text-slate-200">
                  I build platforms where scientific rigor meets operational
                  realism—mentoring builders across Uganda while contributing to
                  global open-source communities.
                </p>
                <p className="mt-3 text-xs uppercase tracking-widest text-emerald-glow/90">
                  Ouma Ronald
                </p>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-transparent to-emerald-500/20 blur-2xl" />
        </motion.div>
      </div>
    </section>
  );
}

function BentoStats() {
  return (
    <section id="proof" className="scroll-mt-28 border-t border-white/5 bg-cyber-slate/30 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Proof of work
          </h2>
          <p className="mt-3 text-slate-400">
            A snapshot of shipping discipline: 
            commits, merges, and durable contributions across personal work and core open-source ecosystems.
            These numbers are presented as evidence of cadence and review culture—not vanity metrics.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className={`rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5 sm:p-6 ${s.span}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                      {s.label}
                    </p>
                    <p className="mt-3 font-display text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
                      {s.value}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-400">
                      {s.hint}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-500/10 text-sky-200">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  const pillars = useMemo(
    () => [
      {
        id: 'bio',
        title: 'Bioinformatics & AI/ML',
        icon: Dna,
        accent: 'from-sky-400/30 to-cyan-400/10',
        text: `My research-adjacent engineering centers on building tools that accelerate discovery without hiding uncertainty. 
               In my work with WaldronLab and the Bioconductor ecosystem, I develop systems where AI and Machine Learning assist—rather than replace—domain experts.
               I specialize in integrating LLMs with structured ML workflows, focusing on building robust evaluation harnesses and human-in-the-loop review cycles that keep scientific narratives trustworthy. 
               My approach ensures that AI isn't a 'black box'; instead, I prioritize data curation, reproducible pipelines, and ML interfaces that respect the high standards of scientific rigor. 
               By anchoring generative models in traditional machine learning principles, I create tools that are both innovative and technically grounded.`,
      },
      {
        id: 'social',
        title: 'Social impact & healthcare',
        icon: HeartPulse,
        accent: 'from-emerald-400/25 to-teal-500/10',
        text: `Impact software has to work in messy environments: patchy connectivity, multilingual users, and teams with uneven technical depth. 
               Ronald architects Care4Animals and OpenCare-style systems with pragmatic security—SMS integrations for reach, 
               Docker for predictable deployments, and authentication models that remain understandable when auditors ask questions. 
               The goal is dignity through reliability: fewer outages, clearer permissions, faster help delivered where it matters.`,
      },
      {
        id: 'systems',
        title: 'Systems & security',
        icon: Shield,
        accent: 'from-indigo-400/25 to-violet-500/10',
        text: `From VPN tunnel stacks built on V2Ray/Xray-core to Java architecture enforcement with JTrace, 
               I gravitate towardd software with sharp edges—protocol details, trust boundaries, and long-term maintainability. 
               I write for the engineer who inherits the system at 2a.m.: operational clarity, safe defaults, 
               and architecture rules that prevent “death by a thousand imports.”`,
      },
    ],
    []
  );

  return (
    <section id="pillars" className="scroll-mt-28 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 max-w-3xl"
        >
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Three pillars of  my practice
          </h2>
          <p className="mt-3 text-slate-400">
            My portfolio is not a random collection of repositories—it is a study of three reinforcing disciplines. 
            In every project, I pair deep technical craft with product judgment: knowing what to automate, 
            what to validate manually, and what to document so the next contributor wins.

            I don't just ship code; 
            I build systems designed for hand-offs and longevity. 
            Whether I’m hardening a backend or prototyping an AI tool, 
            my goal is to leave the codebase better than I found it, 
            ensuring that the engineers who come after me are set up for success.
          </p>
        </motion.div>

        <div className="mb-12 grid gap-6 lg:grid-cols-3">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 glass p-6"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${p.accent} opacity-70`}
                />
                <div className="relative">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sky-200">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">{p.text}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.title}
              {...p}
              delay={0.04 * (i % 6)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="border-y border-white/5 bg-gradient-to-b from-cyber-slate/40 to-cyber-void py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
              Beyond the code
            </h2>
            <p className="mt-4 text-slate-400">
              My leadership story is rooted in Uganda’s growing builder
              ecosystem. As a tech lead, I invest in my fellow aspirants through
              structured mentorship: code review as teaching, architecture sessions
              as shared reasoning, and career guidance that acknowledges both talent
              and context. I champion sustainable open-source communities—where
              maintainers are supported, newcomers have ladders, and documentation is
              treated as product.
            </p>
            <p className="mt-4 text-slate-400">
              As a software engineer, my practice is built on Core Coding. 
              I prioritize architectural integrity, type safety, and deep system comprehension. 
              I believe that sustainable software is born from rigorous logic and clean abstractions. 
              For me, engineering isn't just about writing syntax; it’s about designing robust 
              primitives and scalable backends that remain maintainable and performant long after the initial commit.

              Vibe Coding: The Accelerator
              To complement this foundation, 
              I embrace Vibe Coding to maximize delivery velocity. 
              By leveraging AI-augmented workflows, I compress the distance between a complex idea 
              and a functional prototype. However, this speed is never at the expense of quality. 
              My process remains strictly grounded in comprehensive testing, peer-level security reviews, 
              and operational empathy—ensuring that rapid innovation always results in production-ready software
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 text-emerald-glow">
              <Users className="h-5 w-5" />
              <span className="text-sm font-semibold uppercase tracking-widest">
                Field notes
              </span>
            </div>
            <ul className="mt-6 space-y-4 text-sm text-slate-300">
              <li className="flex gap-3">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-glow/80" />
                I build a bridge between local talent and global OSS standards—review
                hygiene, RFCs, and inclusive communication.
              </li>
              <li className="flex gap-3">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-glow/80" />
                Treats AI assistants as team multipliers: prototyping, refactors,
                and documentation—always supervised by human judgment.
              </li>
              <li className="flex gap-3">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-emerald-glow/80" />
                Advocates for security as a habit, not a gate: threat modeling early,
                least privilege by default, and operational runbooks people actually
                read.
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  const [active, setActive] = useState(techGroups[0].id);
  const group = techGroups.find((g) => g.id === active) ?? techGroups[0];
  const Icon = group.icon;

  return (
    <section id="stack" className="scroll-mt-28 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 max-w-2xl"
        >
          <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
            Interactive tech stack
          </h2>
          <p className="mt-3 text-slate-400">
            Here's how I think about delivery: languages as expression,
            backends as contracts, DevOps as confidence, and tools as careful
            integrations into real domains.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="flex flex-col gap-2 rounded-2xl border border-white/10 glass p-2">
            {techGroups.map((g) => {
              const GIcon = g.icon;
              const isOn = g.id === active;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setActive(g.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                    isOn
                      ? 'bg-sky-500/15 text-white ring-1 ring-sky-400/30'
                      : 'text-slate-400 hover:bg-white/[0.04] hover:text-slate-200'
                  }`}
                >
                  <GIcon className="h-4 w-4 shrink-0 text-sky-300" />
                  <span className="font-medium">{g.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[240px] overflow-hidden rounded-2xl border border-white/10 glass-strong p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={group.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-200">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {group.label}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">{group.blurb}</p>
                  </div>
                </div>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-100"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function PhilosophyCard() {
  return (
    <section id="philosophy" className="scroll-mt-28 pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-cyber-void to-slate-900/60 p-6 sm:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-sky-300/90">
                Technical philosophy
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                Principles that outlive my sprint board
              </h2>
              <p className="mt-3 text-sm text-slate-400">
                A compact articulation of how I make tradeoffs when stakes are
                high—scale, community health, and AI leverage.
              </p>
            </div>
            <Link
              to="/philosophy"
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition hover:border-sky-400/40 hover:bg-sky-500/10 lg:self-center"
            >
              Read my full philosophy
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {principles.map((pr, i) => {
              const PIcon = pr.icon;
              return (
                <motion.div
                  key={pr.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <PIcon className="h-5 w-5 text-emerald-glow" />
                  <h3 className="mt-4 font-display text-base font-semibold text-white">
                    {pr.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {pr.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            Ouma Ronald
          </p>
          <p className="mt-1 text-xs text-slate-500">
            © {new Date().getFullYear()} · Built with React, Vite, Tailwind, Framer
            Motion · Cyber-minimalist portfolio
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="mailto:ronald2ouma2@gmail.com"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-400/40"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/40"
          >
            <Linkedin className="h-3.5 w-3.5" />
            LinkedIn
          </a>
          <a
            href="https://github.com/ronaldronnie"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-white/25"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const id = location.state?.scrollToId;
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      requestAnimationFrame(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    navigate('.', { replace: true, state: {} });
  }, [location.state, navigate]);

  return (
    <>
      <Hero />
      <BentoStats />
      <Pillars />
      <Leadership />
      <TechStack />
      <PhilosophyCard />
      <Footer />
    </>
  );
}

function PhilosophyPage() {
  return (
    <div className="min-h-screen bg-cyber-void pb-16 pt-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-8"
        >
          <h1 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Technical philosophy
          </h1>
          <p className="mt-4 text-slate-400">
            My engineering ethics are intentionally simple: 
            I optimize for systems that remain understandable, communities that remain welcoming, 
            and delivery pipelines that remain honest about risk.

           These principles are not slogans—they are the decision filters I use when choosing frameworks, 
           shaping APIs, and mentoring the next generation of builders. 
           Whether I am deep in core coding to build a secure backend or leveraging vibe coding to ship a 
           feature at high velocity, these values ensure that speed never comes at the cost of technical 
           integrity or human impact
          </p>
        </motion.div>

        <div className="mt-12 space-y-8">
          {principles.map((pr, i) => {
            const PIcon = pr.icon;
            return (
              <motion.article
                key={pr.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * i }}
                className="rounded-2xl border border-white/10 glass p-6 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/10 text-sky-200">
                    <PIcon className="h-5 w-5" />
                  </span>
                  <h2 className="font-display text-xl font-semibold text-white">
                    {pr.title}
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                  {pr.body}
                </p>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.06] p-6">
          <h3 className="font-display text-lg font-semibold text-emerald-glow">
            Let's Connect
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            If you are building a team that values research integrity, 
            operational sobriety, and mentorship that compounds—I would love to talk. 
            I am looking for opportunities where I can apply my experience in backend architecture 
            and technical leadership to solve meaningful problems.

            If you are an International student or early-career engineer in Uganda seeking structured guidance, 
            reach out with a repository, a write-up, or even a rough idea. 
            I believe the best mentorship starts with real work on the table, 
            and I’m always open to supporting those who are ready to build.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/philosophy" element={<PhilosophyPage />} />
        </Routes>
      </main>
    </>
  );
}
