import type { ReactNode } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

interface SectionHeadingProps {
  title: string;
  /** Muted second line of the two-part headline. */
  subtitle?: string;
  description?: ReactNode;
  align?: 'left' | 'center';
  /** Render as its own band (with a rule underneath) rather than inline. */
  band?: boolean;
}

export function SectionHeading({ title, subtitle, description, align = 'left', band = true }: SectionHeadingProps) {
  const centered = align === 'center';
  const heading = (
    <ScrollReveal className={centered ? 'text-center' : ''}>
      <h2 className="text-[2rem] leading-[2.5rem] md:text-5xl md:leading-[3.5rem] font-medium text-foreground">
        {title}
        {subtitle && (
          <>
            <br />
            <span className="text-soft">{subtitle}</span>
          </>
        )}
      </h2>
      {description && (
        <p className={`mt-6 text-lg leading-relaxed text-muted-foreground max-w-2xl ${centered ? 'mx-auto' : ''}`}>
          {description}
        </p>
      )}
    </ScrollReveal>
  );

  if (!band) return heading;
  return (
    <div className="band">
      <div className="wrap py-20 md:py-24">{heading}</div>
    </div>
  );
}
