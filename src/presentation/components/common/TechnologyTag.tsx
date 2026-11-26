import type { CSSProperties } from 'react';
import type { LocalizedTechnology } from '../../../domain/entities';
import { TAXONOMY_ICONS } from './taxonomy_icons';

interface TechnologyTagProps {
  readonly technology: LocalizedTechnology;
  readonly compact?: boolean;
}

export function TechnologyTag({ technology, compact = false }: TechnologyTagProps) {
  const Icon = Object.hasOwn(TAXONOMY_ICONS, technology.icon)
    ? TAXONOMY_ICONS[technology.icon]
    : TAXONOMY_ICONS.Code2;
  const style: CSSProperties = {
    backgroundColor: `color-mix(in srgb, ${technology.color} 18%, transparent)`,
    borderColor: `color-mix(in srgb, ${technology.color} 45%, transparent)`,
  };

  return (
    <span
      style={style}
      className={`inline-flex items-center gap-1.5 rounded-lg border ${
        compact ? 'px-2 py-0.5 text-[0.72rem]' : 'px-2.5 py-1 text-[0.78rem]'
      }`}
    >
      <Icon
        size={compact ? 12 : 13}
        aria-hidden="true"
        style={{ color: technology.color }}
      />
      {technology.label}
    </span>
  );
}
