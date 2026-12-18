import { ArrowRight, Check, Minus, Zap } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { ScrollReveal } from '@/components/ScrollReveal';
import { goToSection } from '@/utils/smoothScroll';

type Level = 'Advanced' | 'Intermediate';

const skills: { name: string; area: string; level: Level; usedIn?: string }[] = [
  { name: 'Python', area: 'Backend & ML', level: 'Advanced', usedIn: 'Swahili toxicity study' },
  { name: 'HTML / CSS', area: 'Frontend', level: 'Advanced', usedIn: 'Every web project' },
  { name: 'Git / GitHub', area: 'Tooling', level: 'Advanced', usedIn: 'Every repo' },
  { name: 'React.js', area: 'Frontend', level: 'Intermediate', usedIn: 'CryptNote' },
  { name: 'TypeScript', area: 'Frontend', level: 'Intermediate', usedIn: 'CryptNote' },
  { name: 'React Native', area: 'Mobile', level: 'Intermediate', usedIn: 'SoundSwipe' },
  { name: 'Tailwind CSS', area: 'Frontend', level: 'Intermediate', usedIn: 'This site' },
  { name: 'JavaScript', area: 'Frontend', level: 'Intermediate' },
  { name: 'Node.js', area: 'Backend', level: 'Intermediate', usedIn: 'SoundSwipe’s Express API' },
  { name: 'SQL / Supabase', area: 'Data', level: 'Intermediate', usedIn: 'CryptNote, with row-level security' },
  { name: 'C / C++', area: 'Systems', level: 'Intermediate', usedIn: 'Search engine in C' },
  { name: 'Java', area: 'Backend', level: 'Intermediate', usedIn: 'Data structures TA at Dartmouth' },
  { name: 'Docker', area: 'Infra', level: 'Intermediate' },
  { name: 'AWS', area: 'Infra', level: 'Intermediate' },
];

export function Toolkit() {
  return (
    <section id="skills">
      <SectionHeading
        title="Skills."
        subtitle="Frontend to backend."
        description="Self-assessed levels, and where each one shows up in my work."
      />
      <div className="band">
        <div className="wrap py-14">
          <ScrollReveal>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-separate border-spacing-0 text-[15px]">
                <thead>
                  <tr>
                    <th className="rounded-tl-[1.25rem] border-y border-l border-border bg-card px-5 py-4 text-left font-normal text-soft">
                      Skill
                    </th>
                    <th className="border-y border-border bg-accent-lighter px-5 py-4 text-left font-medium text-foreground">
                      Level
                    </th>
                    <th className="border-y border-l border-border bg-card px-5 py-4 text-left font-medium text-foreground">
                      Where it shows up
                    </th>
                    <th className="rounded-tr-[1.25rem] border-y border-x border-border bg-card px-5 py-4 text-left font-medium text-foreground">
                      Area
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {skills.map((s, i) => {
                    const last = i === skills.length - 1;
                    return (
                      <tr key={s.name}>
                        <td className={`border-b border-l border-border bg-card px-5 py-3.5 ${last ? 'rounded-bl-[1.25rem]' : ''}`}>
                          <span className="flex items-center gap-3 font-medium text-foreground">
                            <span className="h-1 w-1 rounded-full bg-soft" aria-hidden="true" />
                            {s.name}
                          </span>
                        </td>
                        <td className="border-b border-border bg-accent-lighter px-5 py-3.5">
                          <span className="flex items-center gap-2.5 text-foreground">
                            {s.level === 'Advanced' ? (
                              <Zap size={15} className="fill-accent text-accent" aria-hidden="true" />
                            ) : (
                              <Check size={15} className="text-accent" aria-hidden="true" />
                            )}
                            {s.level}
                          </span>
                        </td>
                        <td className="border-b border-l border-border bg-card px-5 py-3.5 text-muted-foreground">
                          <span className="flex items-center gap-2.5">
                            {s.usedIn ?? (
                              <>
                                <Minus size={14} className="text-soft" aria-hidden="true" />
                                <span className="sr-only">Not covered in a case study yet</span>
                              </>
                            )}
                          </span>
                        </td>
                        <td className={`border-b border-x border-border bg-card px-5 py-3.5 text-muted-foreground ${last ? 'rounded-br-[1.25rem]' : ''}`}>
                          {s.area}
                        </td>
                      </tr>
                    );
                  })}
                  <tr>
                    <td />
                    <td className="rounded-b-[1.25rem] bg-accent-lighter px-5 pb-5 pt-5">
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          goToSection('#contact');
                        }}
                        className="btn btn-md btn-primary w-full !h-[42px]"
                      >
                        Get in touch
                        <ArrowRight size={16} aria-hidden="true" />
                      </a>
                    </td>
                    <td colSpan={2} />
                  </tr>
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
