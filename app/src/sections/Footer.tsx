import { Github, Linkedin, Mail } from 'lucide-react';
import { goToSection } from '@/utils/smoothScroll';

const columns = [
  {
    title: 'Work',
    links: [
      { name: 'Arbitra', href: '#/project/arbitra' },
      { name: 'CryptNote', href: '#/project/cryptnote' },
      { name: 'Search Engine', href: '#/project/search-engine' },
      { name: 'Swahili NLP', href: '#/project/swahili-toxicity-detection' },
      { name: 'SoundSwipe', href: '#/project/soundswipe' },
    ],
  },
  {
    title: 'Sections',
    links: [
      { name: 'Projects', href: '#projects', section: true },
      { name: 'Experience', href: '#experience', section: true },
      { name: 'About', href: '#about', section: true },
      { name: 'Skills', href: '#skills', section: true },
      { name: 'Contact', href: '#contact', section: true },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { name: 'GitHub', href: 'https://github.com/ChikwandaChisha' },
      { name: 'LinkedIn', href: 'https://www.linkedin.com/in/chikwanda-chisha' },
      { name: 'Email', href: 'mailto:chikwanda.chisha@dartmouth.edu' },
    ],
  },
];

const socials = [
  { label: 'GitHub', href: 'https://github.com/ChikwandaChisha', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/chikwanda-chisha', icon: Linkedin },
  { label: 'Email', href: 'mailto:chikwanda.chisha@dartmouth.edu', icon: Mail },
];

export function Footer() {
  return (
    <footer className="frame !border-0 px-3 pb-3 md:px-0 md:pb-5">
      <div className="mt-2 rounded-[1.5rem] bg-[#09090b] text-white">
        <div className="wrap pt-20 pb-14">
          <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
            <div className="flex items-center gap-2.5 self-start">
              <span className="flex h-8 w-8 items-center justify-center rounded-[9px] bg-white font-pixel text-[13px] text-black">
                CC
              </span>
              <span className="text-lg font-medium">Chikwanda Chisha</span>
            </div>
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[14px] text-white/50">{col.title}</h3>
                <ul className="mt-5 space-y-3">
                  {col.links.map((l) => {
                    const external = l.href.startsWith('http');
                    return (
                      <li key={l.name}>
                        <a
                          href={l.href}
                          target={external ? '_blank' : undefined}
                          rel={external ? 'noopener noreferrer' : undefined}
                          onClick={
                            'section' in l
                              ? (e) => {
                                  e.preventDefault();
                                  goToSection(l.href);
                                }
                              : undefined
                          }
                          className="text-[16px] font-medium text-white/90 transition-colors hover:text-white"
                        >
                          {l.name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-20 max-w-[760px] text-[14px] leading-relaxed text-white/50">
            Chikwanda Chisha is a software engineer working across AI, security, and systems, who studied
            Computer Science at Dartmouth College (2022–2026).
          </p>

          <div className="mt-8 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14px] text-white/50">© {new Date().getFullYear()} Chikwanda Chisha. All rights reserved.</p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.06] text-white/80 ring-1 ring-white/10 transition-colors hover:text-white"
                >
                  <s.icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
