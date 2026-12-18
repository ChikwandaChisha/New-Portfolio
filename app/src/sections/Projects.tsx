import type { ReactNode } from 'react';
import { ArrowRight, ArrowUp, ArrowUpRight, Bot, Database, Github, Lock, Network, Plus, Search, Snowflake } from 'lucide-react';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { SectionHeading } from '@/components/SectionHeading';

interface Feature {
  title: string;
  description: string;
  href: string;
  /** Label for the card's main link. */
  cta: string;
  stack: string;
  demo?: string;
  github?: string;
  mock: ReactNode;
  dark?: boolean;
  /** Where the mock sits inside the card's upper area. */
  align?: 'center' | 'top' | 'bottom';
}

/** Results table from the Swahili case study. */
const toxicityRows = [
  { model: 'TF-IDF + Linear SVM', f1: '0.486', note: 'Best balanced', tone: 'bg-success/15 text-success' },
  { model: 'XLM-RoBERTa', f1: '~0.39', note: 'Overfit', tone: 'ring-1 ring-border text-muted-foreground' },
  { model: 'Zero-shot LLM', f1: '~0.34', note: 'Small sample', tone: 'ring-1 ring-border text-muted-foreground' },
  { model: 'Naive Bayes', f1: '~0.31', note: 'Weak recall', tone: 'ring-1 ring-border text-muted-foreground' },
];

const pipeline = [
  { icon: Network, text: 'Walks out breadth-first from a seed URL, up to depth 10, on one domain.', label: 'Crawler', meta: 'Stage 1' },
  { icon: Database, text: 'Builds an inverted index: every word, which pages, how often.', label: 'Indexer', meta: 'Stage 2' },
  { icon: Search, text: 'Answers “and” / “or” queries and prints matches ranked by score.', label: 'Querier', meta: 'Stage 3' },
];

const features: Feature[] = [
  {
    title: 'Arbitra',
    description: 'Product search in plain English, ranked by Claude.',
    href: '#/project/arbitra',
    cta: 'Case study',
    stack: 'Next.js 16 · Fastify · Prisma · Claude',
    demo: 'https://arbitraweb-production.up.railway.app/',
    mock: (
      <div className="relative w-full max-w-[340px]">
        <div className="ui p-4">
          <p className="text-[13px] leading-relaxed text-foreground">
            Ranked 8 Amazon products for “Yamaha studio monitors under $5000”. The HS8 pair at $798 is
            the best overall match.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="tag !text-[12px]">
              Best overall <span className="text-success">8.2</span>
            </span>
            <span className="tag !text-[12px]">Premium pick · 7.5</span>
          </div>
          <div className="mt-3 flex justify-end gap-1.5">
            <span className="rounded-md bg-success/15 px-2 py-0.5 text-[12px] font-medium text-success">Compare</span>
            <span className="rounded-md px-2 py-0.5 text-[12px] text-muted-foreground ring-1 ring-border">Watch price</span>
          </div>
        </div>
        <span className="absolute -bottom-3 left-10 inline-flex items-center gap-1.5 rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background shadow-md">
          <Bot size={12} aria-hidden="true" /> Claude
        </span>
      </div>
    ),
  },
  {
    title: 'CryptNote',
    description: 'End-to-end encrypted messaging, with moderation.',
    href: '#/project/cryptnote',
    cta: 'Case study',
    stack: 'React · TypeScript · Supabase',
    demo: 'https://crypt-note-rust.vercel.app/',
    github: 'https://github.com/ChikwandaChisha/CryptNote',
    align: 'top',
    mock: (
      <div className="ui w-full max-w-[340px] p-4">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-medium text-foreground">Flagged message</span>
          <span className="tag !text-[11px]">Moderator</span>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-secondary px-3 py-2.5 text-[12px] text-muted-foreground">
          <Lock size={13} className="shrink-0 text-success" aria-hidden="true" />
          Contents stay encrypted with the recipient's key
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-[11px] text-soft">RSA-2048 · RLS enforced</span>
          <span className="flex gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-md bg-primary px-2 py-0.5 text-[12px] font-medium text-primary-foreground">
              <Snowflake size={11} aria-hidden="true" /> Freeze
            </span>
            <span className="rounded-md px-2 py-0.5 text-[12px] text-muted-foreground ring-1 ring-border">Review</span>
          </span>
        </div>
      </div>
    ),
  },
  {
    title: 'Search engine in C',
    description: 'Three programs, one shared library, no dependencies.',
    href: '#/project/search-engine',
    cta: 'Case study',
    stack: 'C · Make · Bash',
    github: 'https://github.com/ChikwandaChisha/Search-Engine',
    dark: true,
    align: 'top',
    mock: (
      <div className="w-full space-y-2.5">
        {pipeline.map((p) => (
          <div key={p.label} className="flex gap-3 rounded-xl bg-white/[0.04] p-3.5 ring-1 ring-white/10">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-white">
              <p.icon size={17} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] leading-snug text-white/90">{p.text}</p>
              <p className="mt-2 flex justify-between text-[11px] text-white/45">
                <span>{p.label}</span>
                <span>{p.meta}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: 'Robotics research',
    description: 'StarBlocks soft robotics, published in IEEE RA-L.',
    href: '#experience',
    cta: 'See the role',
    stack: 'Python · Robotics · Deep learning',
    mock: (
      <div className="ui w-full max-w-[340px] p-4">
        <p className="text-[13px] leading-[1.9] text-foreground">
          Developed the <span className="rounded-md px-1.5 py-0.5 ring-1 ring-border">StarBlocks</span> soft-robotics
          system with the <span className="rounded-md px-1.5 py-0.5 ring-1 ring-border">EE Just</span> research
          program, published in <span className="rounded-md px-1.5 py-0.5 ring-1 ring-border">IEEE RA-L</span>
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="flex h-6 w-6 items-center justify-center rounded-md text-soft ring-1 ring-border">
            <Plus size={12} aria-hidden="true" />
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <ArrowUp size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    ),
  },
  {
    title: 'SoundSwipe',
    description: 'Swipe through previews while a recommender learns.',
    href: '#/project/soundswipe',
    cta: 'Case study',
    stack: 'React Native · Expo · MusicKit',
    align: 'bottom',
    mock: (
      <div className="flex h-[250px] items-end justify-center gap-2">
        <img src="/soundswipe/personalize.png" alt="" loading="lazy" className="h-[80%] w-auto -rotate-3 translate-y-2" />
        <img src="/soundswipe/swipe.png" alt="SoundSwipe swipe card design" loading="lazy" className="relative z-10 h-full w-auto drop-shadow-xl" />
        <img src="/soundswipe/playlist.png" alt="" loading="lazy" className="h-[80%] w-auto rotate-3 translate-y-2" />
      </div>
    ),
  },
  {
    title: 'Swahili toxicity detection',
    description: 'Four model families on 48,000+ tweets.',
    href: '#/project/swahili-toxicity-detection',
    cta: 'Case study',
    stack: 'Python · scikit-learn · PyTorch',
    align: 'top',
    mock: (
      <div className="w-full overflow-hidden rounded-xl bg-card ring-1 ring-border">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <span className="text-[12px] font-medium text-foreground">Macro-F1</span>
          <span className="flex gap-1 text-[11px]">
            <span className="rounded-md px-1.5 py-0.5 text-foreground ring-1 ring-border">All</span>
            <span className="px-1.5 py-0.5 text-muted-foreground">Classical</span>
            <span className="px-1.5 py-0.5 text-muted-foreground">Neural</span>
          </span>
        </div>
        {toxicityRows.map((r) => (
          <div key={r.model} className="flex items-center gap-3 border-b border-border px-4 py-3 last:border-b-0">
            <span className="h-6 w-6 shrink-0 rounded-full bg-secondary" aria-hidden="true" />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12.5px] font-medium text-foreground">{r.model}</span>
              <span className="block font-mono text-[11px] text-soft">{r.f1}</span>
            </span>
            <span className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${r.tone}`}>{r.note}</span>
          </div>
        ))}
      </div>
    ),
  },
];

function FeatureCard({ feature }: { feature: Feature }) {
  const { dark, align = 'center' } = feature;
  const mockPlacement =
    align === 'top' ? 'items-start pt-8' : align === 'bottom' ? 'items-end pt-8' : 'items-center py-8';

  return (
    <article
      className={`group relative flex h-full min-h-[420px] md:min-h-[480px] flex-col overflow-hidden rounded-[1.25rem] transition-shadow duration-200 ${
        dark ? 'bg-[#0a0a0b] ring-1 ring-white/10' : 'card-lg hover:shadow-[0_0_0_1px_hsl(var(--accent)/0.45)]'
      }`}
    >
      <div className={`flex flex-1 justify-center px-6 md:px-8 ${mockPlacement}`}>{feature.mock}</div>
      <div className="px-6 pb-7 pt-6 md:px-8 md:pb-8">
        <h3 className={`text-lg font-medium ${dark ? 'text-white' : 'text-foreground'}`}>
          <a href={feature.href} className="after:absolute after:inset-0 after:z-10">
            {feature.title}
          </a>
        </h3>
        <p className={`mt-1 text-[15px] ${dark ? 'text-white/55' : 'text-muted-foreground'}`}>{feature.description}</p>
        <p className={`mt-3 text-[13px] ${dark ? 'text-white/40' : 'text-soft'}`}>{feature.stack}</p>
        <div className="relative z-20 mt-5 flex flex-wrap items-center gap-2">
          <a href={feature.href} className={`btn btn-sm ${dark ? 'bg-white text-black hover:bg-white/90' : 'btn-primary'}`}>
            {feature.cta}
            <ArrowRight size={14} aria-hidden="true" />
          </a>
          {feature.demo && (
            <a
              href={feature.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${feature.title} live site`}
              className={`btn btn-sm ${dark ? 'text-white/80 ring-1 ring-white/15 hover:text-white' : 'btn-neutral'}`}
            >
              Live
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
          {feature.github && (
            <a
              href={feature.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${feature.title} source on GitHub`}
              className={`btn btn-sm ${dark ? 'text-white/80 ring-1 ring-white/15 hover:text-white' : 'btn-neutral'}`}
            >
              <Github size={14} aria-hidden="true" />
              Code
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects">
      <SectionHeading
        title="Selected projects."
        subtitle="Five builds and a paper."
        description="Every project links to a full case study on what it does and how it's built."
      />
      <div className="band">
      <div className="wrap py-6 md:py-[26px]">
        <StaggerContainer className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <StaggerItem key={f.title} className="h-full">
              <FeatureCard feature={f} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
      </div>
    </section>
  );
}
