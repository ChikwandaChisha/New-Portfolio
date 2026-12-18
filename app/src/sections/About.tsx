import { Check, GraduationCap } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';

const stats = [
  { value: '3+', label: 'Years building' },
  { value: '5', label: 'Projects' },
  { value: '1', label: 'IEEE paper' },
];

const points = [
  'BA in Computer Science at Dartmouth College, 2022–2026.',
  'Dartmouth Honor List, EE Just STEM Fellow and Research Fund, First Quantum Mine Scholarship.',
  'Coursework in machine learning, NLP, software design, game theory, privacy and security, and algorithms.',
];

export function About() {
  return (
    <section id="about" className="band">
      <div className="wrap grid items-center gap-12 py-20 md:py-24 lg:grid-cols-2 lg:gap-16">
        <ScrollReveal className="order-2 lg:order-1">
          <figure className="mx-auto w-full max-w-[440px] overflow-hidden rounded-[1.25rem] bg-card p-2 shadow-[0_0_0_1px_hsl(var(--border)),var(--shadow-ui)]">
            <img
              src="/profile-new.jpg"
              alt="Chikwanda Chisha"
              loading="lazy"
              className="aspect-[4/4.2] w-full rounded-[0.875rem] object-cover"
            />
            <figcaption className="px-3 pb-2 pt-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-[15px] font-medium text-foreground">Chikwanda Chisha</p>
                  <p className="text-[13px] text-muted-foreground">Software Engineer · Dartmouth CS</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-success/15 px-2 py-1 text-[12px] font-medium text-success">
                  <Check size={13} aria-hidden="true" /> Open to work
                </span>
              </div>
              <dl className="mt-4 grid grid-cols-3 rounded-xl p-3.5 ring-1 ring-border">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-[15px] font-medium text-foreground">{s.value}</dd>
                    <dd className="text-[11px] text-soft">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </ScrollReveal>

        <ScrollReveal className="order-1 lg:order-2">
          <span className="inline-flex items-center gap-2 border-b border-border pb-2 font-pixel text-[13px] text-foreground">
            <GraduationCap size={15} aria-hidden="true" />
            About me
          </span>
          <h2 className="mt-8 text-[2rem] leading-[2.5rem] md:text-5xl md:leading-[3.5rem] font-medium text-foreground">
            Precise, reliable software.
            <br />
            <span className="text-soft">At the edge of AI and security.</span>
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
            I'm a computer science student at Dartmouth working at the intersection of AI and security.
            I care about software that's precise, reliable, and genuinely useful. Outside the terminal,
            you'll usually find me playing chess, sudoku, or working out.
          </p>
          <ol className="mt-10 space-y-4">
            {points.map((p, i) => (
              <li key={p} className="flex items-start gap-4 text-[16px] leading-relaxed text-foreground">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-pixel text-[11px] text-accent ring-1 ring-border">
                  {i + 1}
                </span>
                {p}
              </li>
            ))}
          </ol>
        </ScrollReveal>
      </div>
    </section>
  );
}
