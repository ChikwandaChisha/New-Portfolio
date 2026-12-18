import { orgs } from '@/components/orgs';

export function OrgAvatar({ initials, tone, size = 'md' }: { initials: string; tone: string; size?: 'sm' | 'md' | 'lg' }) {
  const dims = size === 'sm' ? 'h-6 w-6 text-[9px]' : size === 'lg' ? 'h-9 w-9 text-xs' : 'h-7 w-7 text-[10px]';
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold ring-2 ring-background ${dims} ${tone}`}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function AvatarStack({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span className="flex -space-x-1.5" title={orgs.map((o) => o.name).join(', ')}>
      {orgs.map((o) => (
        <OrgAvatar key={o.name} initials={o.initials} tone={o.tone} size={size} />
      ))}
    </span>
  );
}
