import type { LanguageCode } from './language';
import type { LocalizedCategory, LocalizedTechnology } from './taxonomy';

export interface ProjectTranslation {
  readonly title: string;
  readonly shortDescription: string;
  readonly longDescription: string;
}

export interface Project {
  readonly id: string;
  readonly translations: Readonly<Record<LanguageCode, ProjectTranslation>>;
  readonly categoryIds: readonly string[];
  readonly technologyIds: readonly string[];
  readonly imageUrl: string;
  readonly featured: boolean;
  readonly private?: boolean;
  readonly year?: number;
  readonly repositoryUrl?: string;
  readonly demoUrl?: string;
}

export interface LocalizedProject extends Omit<Project, 'translations' | 'categoryIds' | 'technologyIds'> {
  readonly title: string;
  readonly shortDescription: string;
  readonly longDescription: string;
  readonly categories: readonly LocalizedCategory[];
  readonly technologies: readonly LocalizedTechnology[];
}
