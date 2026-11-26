import type {
  LanguageCode,
  LocalizedCategory,
  LocalizedTaxonomy,
  LocalizedTechnology,
  Taxonomy,
} from '../../domain/entities';
import { localizeLabel } from './localize_label';

export function localizeCategory(
  category: Taxonomy['categories'][number],
  language: LanguageCode,
): LocalizedCategory {
  return {
    id: category.id,
    icon: category.icon,
    color: category.color,
    label: localizeLabel(category.translations, language),
  };
}

export function localizeTechnology(
  technology: Taxonomy['technologies'][number],
  language: LanguageCode,
): LocalizedTechnology {
  return {
    id: technology.id,
    icon: technology.icon,
    color: technology.color,
    label: localizeLabel(technology.translations, language),
  };
}

export function localizeCategories(
  ids: readonly string[],
  taxonomy: Taxonomy,
  language: LanguageCode,
): readonly LocalizedCategory[] {
  const categories = new Map(taxonomy.categories.map((category) => [category.id, category] as const));

  return ids.flatMap((id) => {
    const category = categories.get(id);
    return category ? [localizeCategory(category, language)] : [];
  });
}

export function localizeTechnologies(
  ids: readonly string[],
  taxonomy: Taxonomy,
  language: LanguageCode,
): readonly LocalizedTechnology[] {
  const technologies = new Map(
    taxonomy.technologies.map((technology) => [technology.id, technology] as const),
  );

  return ids.flatMap((id) => {
    const technology = technologies.get(id);
    return technology ? [localizeTechnology(technology, language)] : [];
  });
}

export function localizeTaxonomy(taxonomy: Taxonomy, language: LanguageCode): LocalizedTaxonomy {
  return {
    categories: taxonomy.categories.map((category) => localizeCategory(category, language)),
    technologies: taxonomy.technologies.map((technology) => localizeTechnology(technology, language)),
  };
}
