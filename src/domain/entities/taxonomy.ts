import type { Category } from './category';
import type { LanguageCode } from './language';
import type { Technology } from './technology';

export interface Taxonomy {
  readonly categories: readonly Category[];
  readonly technologies: readonly Technology[];
}

export interface LocalizedCategory extends Omit<Category, 'translations'> {
  readonly label: string;
}

export interface LocalizedTechnology extends Omit<Technology, 'translations'> {
  readonly label: string;
}

export interface LocalizedTaxonomy {
  readonly categories: readonly LocalizedCategory[];
  readonly technologies: readonly LocalizedTechnology[];
}

export type LocalizedText = Readonly<Record<LanguageCode, string>>;
