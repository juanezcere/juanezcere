import type { CSSProperties } from 'react';
import type { LocalizedCategory } from '../../../domain/entities';
import { TAXONOMY_ICONS } from './taxonomy_icons';

interface CategoryBadgeProps {
  readonly category: LocalizedCategory;
  readonly compact?: boolean;
}

export function CategoryBadge({ category, compact = false }: CategoryBadgeProps) {
  const Icon = Object.hasOwn(TAXONOMY_ICONS, category.icon)
    ? TAXONOMY_ICONS[category.icon]
    : TAXONOMY_ICONS.Code2;
  const style: CSSProperties = {
    backgroundColor: `color-mix(in srgb, ${category.color} 18%, transparent)`,
    borderColor: `color-mix(in srgb, ${category.color} 45%, transparent)`,
  };

  return (
    <span
      style={style}
      className={`inline-flex items-center gap-1.5 rounded-full border font-bold tracking-[0.8px] uppercase ${
        compact ? 'px-2 py-0.5 text-[0.62rem]' : 'px-2.5 py-1 text-[0.72rem]'
      }`}
    >
      <Icon size={compact ? 11 : 13} aria-hidden="true" style={{ color: category.color }} />
      {category.label}
    </span>
  );
}
