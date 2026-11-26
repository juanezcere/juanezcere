import { LockKeyhole } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface PrivateBadgeProps {
  readonly compact?: boolean;
  readonly showLabel?: boolean;
  readonly className?: string;
}

export function PrivateBadge({
  compact = false,
  showLabel = true,
  className = '',
}: PrivateBadgeProps) {
  const { t } = useTranslation();
  const label = t('projects.private');
  const sizeClass = !showLabel
    ? 'p-1.5'
    : compact
      ? 'px-2 py-0.5 text-[0.62rem]'
      : 'px-2.5 py-1 text-[0.72rem]';

  return (
    <span
      title={label}
      className={`inline-flex items-center gap-1 rounded-full border border-glass-border bg-glass-hover font-bold tracking-[0.8px] text-text-secondary uppercase ${sizeClass} ${className}`}
    >
      <LockKeyhole size={13} aria-hidden="true" className="text-accent" />
      <span className={showLabel ? '' : 'sr-only'}>{label}</span>
    </span>
  );
}
