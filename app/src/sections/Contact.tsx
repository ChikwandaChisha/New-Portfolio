import { ArrowRight } from 'lucide-react';
import { ScrollReveal } from '@/components/ScrollReveal';
import { AvatarStack } from '@/components/AvatarStack';

const EMAIL = 'chikwanda.chisha@dartmouth.edu';

export function Contact() {
  return (
    <section id="contact">
      <div className="wrap py-28 md:py-36">
        <ScrollReveal className="flex flex-col items-center text-center">
          <AvatarStack size="lg" />
          <h2 className="mt-8 text-[2rem] leading-[2.5rem] md:text-5xl md:leading-[3.5rem] font-medium text-foreground">
            Have something worth building?
            <br />
            <span className="text-soft">Let's talk.</span>
          </h2>
          <p className="mt-6 max-w-[430px] text-[17px] leading-relaxed text-muted-foreground">
            Open to full-time roles, research, and collaboration. Email is the fastest way to reach me.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${EMAIL}`} className="btn btn-md btn-primary !h-[42px] !px-4">
              Email me
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/chikwanda-chisha"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-md btn-neutral !h-[42px] !px-4"
            >
              LinkedIn
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
