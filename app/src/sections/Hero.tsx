import { useState, type ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Github, Linkedin, ShieldCheck, Zap } from 'lucide-react';
import { smoothScrollTo } from '@/utils/smoothScroll';
import { AvatarStack } from '@/components/AvatarStack';

const container: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

interface ShowcaseProject {
  id: string;
  name: string;
  status: string;
  summary: string;
  stack: string[];
  preview: ReactNode;
  demo?: string;
  github?: string;
}

const swahiliRows = [
  ['TF-IDF + Linear SVM', '0.486', 'Best balanced'],
  ['XLM-RoBERTa', '~0.39', 'Overfit'],
  ['Zero-shot LLM', '~0.34', 'Small sample'],
  ['Naive Bayes', '~0.31', 'Weak recall'],
];

const showcase: ShowcaseProject[] = [
  {
    id: 'arbitra',
    name: 'Arbitra',
    status: 'Live',
    summary: 'Describe a product in plain English and get ranked picks with verdicts. Claude reasons, Rainforest supplies live Amazon data.',
    stack: ['Next.js 16', 'Fastify', 'Prisma', 'Claude'],
    demo: 'https://arbitraweb-production.up.railway.app/',
    preview: <img src="/arbitra/results.png" alt="Arbitra ranking 8 Amazon products" className="h-full w-full object-cover object-left-top" />,
  },
  {
    id: 'cryptnote',
    name: 'CryptNote',
    status: 'Live',
    summary: 'End-to-end encrypted messaging with per-user RSA keys, row-level security, and moderation for flagged content.',
    stack: ['React', 'TypeScript', 'Supabase', 'Postgres'],
    demo: 'https://crypt-note-rust.vercel.app/',
    github: 'https://github.com/ChikwandaChisha/CryptNote',
    preview: (
      <img
        src="/cryptnote/Screenshot 2026-08-05 154438.png"
        alt="CryptNote encrypted conversation view"
        className="h-full w-full object-cover object-left-top"
      />
    ),
  },
  {
    id: 'search-engine',
    name: 'Search Engine',
    status: 'Systems',
    summary: 'A crawler, indexer, and ranked Boolean querier written from scratch in C, on hand-built data structures.',
    stack: ['C', 'Make', 'Bash'],
    github: 'https://github.com/ChikwandaChisha/Search-Engine',
    preview: (
      <div className="h-full bg-[#0f1013] p-5 font-mono text-[12px] leading-relaxed text-zinc-200">
        <p><span className="text-zinc-500">$</span> make</p>
        <p><span className="text-zinc-500">$</span> ./run.sh <span className="text-zinc-500"># crawl the bundled 9-page "bigsite" at depth 2</span></p>
        <p className="mt-3 text-zinc-500"># or run each stage by hand</p>
        <p>./crawler/crawler &lt;seedURL&gt; &lt;pageDirectory&gt; &lt;maxDepth&gt;</p>
        <p>./indexer/indexer &lt;pageDirectory&gt; &lt;indexFile&gt;</p>
        <p>./querier/querier &lt;pageDirectory&gt; &lt;indexFile&gt;</p>
        <span className="mt-2 inline-block h-3.5 w-2 animate-caret-blink bg-zinc-300" />
      </div>
    ),
  },
  {
    id: 'swahili-toxicity-detection',
    name: 'Swahili NLP',
    status: 'Research',
    summary: 'Three-class toxicity detection on 48,000+ Swahili tweets, comparing classical ML, XLM-RoBERTa, and a zero-shot LLM.',
    stack: ['Python', 'scikit-learn', 'PyTorch', 'Hugging Face'],
    preview: (
      <div className="h-full bg-background p-5">
        <div className="overflow-hidden rounded-xl bg-card ring-1 ring-border">
          <div className="grid grid-cols-[1fr_70px_100px] border-b border-border px-4 py-2.5 text-[11px] text-soft">
            <span>Model</span>
            <span>Macro-F1</span>
            <span />
          </div>
          {swahiliRows.map(([m, f, n], i) => (
            <div key={m} className="grid grid-cols-[1fr_70px_100px] items-center border-b border-border px-4 py-2.5 text-[12px] last:border-b-0">
              <span className="font-medium text-foreground">{m}</span>
              <span className="font-mono text-muted-foreground">{f}</span>
              <span className={`justify-self-end rounded-full px-2 py-0.5 text-[11px] ${i === 0 ? 'bg-success/15 text-success' : 'text-muted-foreground ring-1 ring-border'}`}>
                {n}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'soundswipe',
    name: 'SoundSwipe',
    status: 'Mobile',
    summary: 'Swipe through Apple Music previews to skip or save, while a recommender adapts during the session.',
    stack: ['React Native', 'Expo', 'MusicKit', 'Firebase'],
    preview: (
      <div className="flex h-full items-end justify-center gap-3 bg-background pt-5">
        <img src="/soundswipe/personalize.png" alt="" className="h-[82%] w-auto -rotate-3 translate-y-3" />
        <img src="/soundswipe/swipe.png" alt="SoundSwipe swipe card design" className="relative z-10 h-[96%] w-auto drop-shadow-xl translate-y-1" />
        <img src="/soundswipe/playlist.png" alt="" className="h-[82%] w-auto rotate-3 translate-y-3" />
      </div>
    ),
  },
];

/** An app-style window that lets visitors flip through projects without leaving the hero. */
function ProjectBrowser() {
  const [activeId, setActiveId] = useState(showcase[0].id);
  const active = showcase.find((p) => p.id === activeId)!;

  return (
    <div className="flex w-full overflow-hidden rounded-2xl border border-border bg-card shadow-[0_24px_64px_-24px_rgb(14_18_27/0.18)] lg:h-[560px] lg:w-[800px] lg:rounded-r-none lg:border-r-0">
      <aside className="hidden w-[196px] shrink-0 flex-col border-r border-border bg-background/60 p-2.5 lg:flex">
        <div className="flex items-center gap-2 px-1.5 py-1.5">
          <img src="/profile-new.jpg" alt="" className="h-6 w-6 rounded-full object-cover" />
          <span className="truncate text-[13px] font-medium text-foreground">Chikwanda's work</span>
        </div>
        <p className="mt-4 px-2 text-[11px] text-soft">Projects</p>
        <div className="mt-1.5 space-y-0.5" role="tablist" aria-label="Projects" aria-orientation="vertical">
          {showcase.map((p) => {
            const selected = p.id === activeId;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(p.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-[7px] text-left text-[12.5px] transition-colors ${
                  selected ? 'bg-card text-foreground ring-1 ring-border' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <span className={`h-3.5 w-3.5 rounded-[4px] transition-colors ${selected ? 'bg-primary' : 'bg-border'}`} />
                <span className="flex-1 truncate">{p.name}</span>
                <span className="text-[11px] text-soft">{p.status}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto rounded-xl bg-card p-3 ring-1 ring-border">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-foreground">Dartmouth CS</span>
            <span className="text-soft">2022–2026</span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="h-1 rounded-full bg-primary" />
            ))}
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Tabs replace the sidebar on small screens */}
        <div className="flex gap-1 overflow-x-auto border-b border-border p-2 lg:hidden" role="tablist" aria-label="Projects">
          {showcase.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={p.id === activeId}
              onClick={() => setActiveId(p.id)}
              className={`shrink-0 rounded-full px-3 py-1 text-[12px] ${
                p.id === activeId ? 'bg-secondary font-medium text-foreground ring-1 ring-border' : 'text-muted-foreground'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 px-5 pt-5 lg:pr-[76px]">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate text-[15px] font-medium text-foreground">{active.name}</span>
            <span className="tag !text-[11px]">{active.status}</span>
          </div>
          <div className="flex shrink-0 gap-1.5">
            {active.github && (
              <a href={active.github} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-neutral !h-8 !text-[12px]">
                <Github size={13} aria-hidden="true" /> Code
              </a>
            )}
            {active.demo && (
              <a href={active.demo} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-neutral !h-8 !text-[12px]">
                Live <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <motion.a
          key={active.id}
          href={`#/project/${active.id}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="group mx-5 mt-4 block h-[230px] overflow-hidden rounded-xl ring-1 ring-border lg:mr-[76px] lg:h-[270px]"
          aria-label={`${active.name} case study`}
        >
          <div className="h-full transition-transform duration-500 group-hover:scale-[1.015]">{active.preview}</div>
        </motion.a>

        <div className="px-5 pb-5 pt-4 lg:pr-[76px]">
          <p className="text-[13px] leading-relaxed text-muted-foreground">{active.summary}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <span className="text-[12px] text-soft">{active.stack.join(' · ')}</span>
            <a href={`#/project/${active.id}`} className="group inline-flex items-center gap-1 text-[13px] font-medium text-accent">
              Read the case study
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const socials = [
  { href: 'https://github.com/ChikwandaChisha', icon: Github, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/chikwanda-chisha', icon: Linkedin, label: 'LinkedIn' },
];

export function Hero() {
  return (
    <section className="band relative overflow-hidden pt-16">
      {/* Faint dot field behind the project window */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-[62%] opacity-70"
        style={{
          backgroundImage: 'radial-gradient(hsl(var(--foreground) / 0.09) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 60% 40%, #000 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 60% 40%, #000 30%, transparent 80%)',
        }}
        aria-hidden="true"
      />

      <div className="wrap relative grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,520px)_1fr] lg:min-h-[752px] items-center">
        <motion.div variants={container} initial="hidden" animate="visible" className="py-16 md:py-24 lg:py-28">
          <motion.span variants={item} className="tag font-pixel !pl-1">
            <img src="/profile-new.jpg" alt="" className="h-5 w-5 rounded-full object-cover" />
            Software Engineer · Dartmouth CS
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-6 text-[2.75rem] leading-[1.08] md:text-[3.75rem] md:leading-[1.07] font-medium tracking-[-0.02em] text-foreground"
          >
            Chikwanda Chisha.
            <br />
            <span className="text-soft">Software for AI, security &amp; systems.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-[480px] text-lg md:text-xl leading-[1.45] text-muted-foreground">
            I've built an AI product search engine, an end-to-end encrypted messaging app, and a search
            engine in C, and I was a Security Emerging Leader at Microsoft.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
            <button onClick={() => smoothScrollTo('#projects', 800, 72)} className="btn btn-md btn-primary !h-[42px] !px-3.5 sm:!px-4">
              View projects
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a href="mailto:chikwanda.chisha@dartmouth.edu" className="btn btn-md btn-neutral !h-[42px] !px-3.5 sm:!px-4">
              Email me
            </a>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="btn btn-md btn-neutral btn-icon-only !h-[42px] !w-10 sm:!w-[42px]"
              >
                <s.icon size={17} aria-hidden="true" />
              </a>
            ))}
          </motion.div>

          <motion.div variants={item} className="mt-10 flex flex-col gap-3 text-[15px] text-muted-foreground">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <span className="flex items-center gap-2 whitespace-nowrap">
                <Zap size={15} className="text-soft" aria-hidden="true" />
                Open to full-time roles
              </span>
              <span className="flex items-center gap-2.5 whitespace-nowrap">
                <AvatarStack size="sm" />
                6 roles in research &amp; industry
              </span>
            </div>
            <span className="flex items-center gap-2">
              <ShieldCheck size={15} className="text-soft" aria-hidden="true" />
              Published in IEEE Robotics and Automation Letters
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-16 lg:absolute lg:left-[calc(50%-36px)] lg:top-[192px] lg:mb-0"
        >
          <ProjectBrowser />
        </motion.div>
      </div>
    </section>
  );
}
