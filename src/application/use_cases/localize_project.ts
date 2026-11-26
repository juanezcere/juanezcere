import type { LanguageCode, LocalizedProject, Project, Taxonomy } from '../../domain/entities';
import { DEFAULT_LANGUAGE_CODE } from '../../domain/constants';
import { localizeCategories, localizeTechnologies } from './localize_taxonomy';

export function localizeProject(
  project: Project,
  language: LanguageCode,
  taxonomy: Taxonomy,
): LocalizedProject {
  const translation =
    project.translations[language] ?? project.translations[DEFAULT_LANGUAGE_CODE];

  return {
    id: project.id,
    title: translation.title,
    shortDescription: translation.shortDescription,
    longDescription: translation.longDescription,
    categories: localizeCategories(project.categoryIds, taxonomy, language),
    technologies: localizeTechnologies(project.technologyIds, taxonomy, language),
    imageUrl: project.imageUrl,
    featured: project.featured,
    private: project.private,
    year: project.year,
    repositoryUrl: project.repositoryUrl,
    demoUrl: project.demoUrl,
  };
}

export function localizeProjects(
  projects: readonly Project[],
  language: LanguageCode,
  taxonomy: Taxonomy,
): readonly LocalizedProject[] {
  return projects.map((project) => localizeProject(project, language, taxonomy));
}
