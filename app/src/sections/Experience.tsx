import { ArrowRight, Loader } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { OrgAvatar } from '@/components/AvatarStack';
import { orgs } from '@/components/orgs';
import { goToSection } from '@/utils/smoothScroll';

const experiences = [
  {
    company: 'Microsoft',
    role: 'Security Emerging Leader',
    period: 'Jul – Aug 2025',
    kind: 'Program',
    description:
      'Built cloud-security and threat-intelligence expertise through a Microsoft leadership program focused on secure software development.',
  },
  {
    company: 'The Takeoff Institute',
    role: 'Software Engineering Fellow',
    period: 'Jun – Aug 2025',
    kind: 'Fellowship',
    description:
      'Designed a scalable repository-platform architecture with secure authentication and role-based access control.',
  },
  {
    company: 'Evergreen AI',
    role: 'AI Project Assistant',
    period: 'May – Aug 2025',
    kind: 'Industry',
    description:
      'Strengthened data safety and model robustness for an AI mental-health chatbot serving 4,000+ students.',
  },
  {
    company: 'Headstarter',
    role: 'Software Engineering Resident',
    period: 'Nov 2024 – Mar 2025',
    kind: 'Residency',
    description:
      'Built and shipped full-stack AI applications in weekly sprints alongside a cohort of engineers, with code reviews and mentorship from industry engineers.',
  },
  {
    company: 'EE Just Research Program',
    role: 'Undergraduate Research Intern',
    period: 'May – Aug 2023',
    kind: 'Research',
    description:
      'Developed the StarBlocks soft-robotics system; published in IEEE Robotics and Automation Letters.',
  },
  {
    company: 'Dartmouth College',
    role: 'Computer Science TA & Tutor',
    period: 'Jan – Jun 2023',
    kind: 'Teaching',
    description:
      'Tutored students in Calculus and Data Structures & Algorithms in Java, raising grades by an average of one full letter grade while debugging and optimizing 400+ lines of student code.',
  },
];

export function Experience() {
  return (
    <section id="experience" className="band">
      <div className="wrap grid items-start gap-12 py-20 md:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-16">
        <ScrollReveal className="lg:sticky lg:top-32">
          <h2 className="text-[2rem] leading-[2.5rem] md:text-5xl md:leading-[3.5rem] font-medium text-foreground">
            Experience.
            <br />
            <span className="text-soft">Research, industry, and teaching.</span>
          </h2>
          <p className="mt-8 max-w-md text-[17px] leading-relaxed text-muted-foreground">
            Six roles since 2023, from soft-robotics research published in IEEE Robotics and Automation
            Letters to Microsoft's Security Emerging Leader program.
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              goToSection('#contact');
            }}
            className="btn btn-md btn-primary mt-6 !h-[42px] !px-4"
          >
            Get in touch
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </ScrollReveal>

        <ScrollReveal>
          <div className="rounded-[1.25rem] bg-gradient-to-br from-success/10 via-success/[0.04] to-transparent p-4 ring-1 ring-border sm:p-10 lg:p-14">
            <div className="ui p-5">
              <p className="flex items-center gap-2 text-[13px] font-medium text-foreground">
                <Loader size={14} className="text-soft" aria-hidden="true" />
                Activity log
              </p>
              <ol className="mt-4">
                {experiences.map((exp) => {
                  const org = orgs.find((o) => o.name === exp.company)!;
                  return (
                    <li key={exp.company} className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-x-3 py-2.5">
                      <OrgAvatar initials={org.initials} tone={org.tone} size="sm" />
                      <div className="min-w-0">
                        <p className="text-[13px] text-foreground">
                          {exp.role}, <span className="text-muted-foreground">{exp.company}</span>
                        </p>
                        <p className="mt-0.5 font-pixel text-[11px] text-soft">{exp.period}</p>
                        <p className="mt-1.5 hidden text-[12px] leading-relaxed text-muted-foreground sm:block">
                          {exp.description}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                          exp.kind === 'Research' ? 'bg-success/15 text-success' : 'text-muted-foreground ring-1 ring-border'
                        }`}
                      >
                        {exp.kind}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
