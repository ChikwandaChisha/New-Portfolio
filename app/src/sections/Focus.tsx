import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { StaggerContainer, StaggerItem } from '@/components/StaggerContainer';
import { OrgAvatar } from '@/components/AvatarStack';
import { orgs } from '@/components/orgs';

const byName = (name: string) => orgs.find((o) => o.name === name)!;

const areas = [
  {
    tag: 'AI',
    people: ['Evergreen AI', 'Headstarter'],
    title: 'Products that reason, and research that measures.',
    body: 'Arbitra uses Claude to rank live Amazon listings. My Swahili toxicity study compared classical ML, XLM-RoBERTa, and an LLM. At Evergreen AI I worked on safety for a chatbot serving 4,000+ students.',
    link: { label: 'See Arbitra', href: '#/project/arbitra' },
  },
  {
    tag: 'Security',
    people: ['Microsoft', 'The Takeoff Institute'],
    title: 'Privacy enforced in the data layer.',
    body: 'CryptNote encrypts every message with per-user RSA keys and enforces roles with Postgres row-level security. I was a Security Emerging Leader at Microsoft and designed RBAC-based auth at Takeoff.',
    link: { label: 'See CryptNote', href: '#/project/cryptnote' },
  },
  {
    tag: 'Systems',
    people: ['Dartmouth College', 'EE Just Research Program'],
    title: 'Low-level code, written from scratch.',
    body: 'A three-stage search engine in C on hand-built hashtables and sets, with manual memory management throughout. I also TA’d Data Structures & Algorithms in Java at Dartmouth.',
    link: { label: 'See the search engine', href: '#/project/search-engine' },
  },
];

export function Focus() {
  return (
    <section id="focus">
      <SectionHeading title="What I work on." subtitle="AI, security, and systems." />
      <div className="band">
        <div className="wrap py-14">
          <StaggerContainer className="grid gap-[18px] lg:grid-cols-3">
            {areas.map((a) => (
              <StaggerItem key={a.tag} className="h-full">
                <article className="card-lg flex h-full flex-col p-7 md:p-8">
                  <div className="flex items-center justify-between">
                    <span className="tag">{a.tag}</span>
                    <span className="flex -space-x-1.5">
                      {a.people.map((p) => {
                        const o = byName(p);
                        return <OrgAvatar key={p} initials={o.initials} tone={o.tone} size="lg" />;
                      })}
                    </span>
                  </div>
                  <h3 className="mt-7 text-[1.375rem] leading-[1.35] font-medium text-foreground">{a.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{a.body}</p>
                  <a href={a.link.href} className="group mt-auto inline-flex items-center gap-2 pt-8 text-[15px] font-medium text-foreground">
                    <span className="link">{a.link.label}</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
