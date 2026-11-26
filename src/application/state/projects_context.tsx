import { useMemo, useState, type ReactNode } from 'react';
import type { Project, Taxonomy } from '../../domain/entities';
import { localizeProjects, selectRandomProjects } from '../use_cases';
import { ProjectsContext, type ProjectsContextValue } from './projects_scope';
import { useSettings } from './settings_scope';

interface ProjectsProviderProps {
  readonly projects: readonly Project[];
  readonly taxonomy: Taxonomy;
  readonly children: ReactNode;
}

export function ProjectsProvider({ projects, taxonomy, children }: ProjectsProviderProps) {
  const { settings } = useSettings();
  const [carouselProjects] = useState(() => selectRandomProjects(projects));
  const localizedProjects = useMemo(
    () => localizeProjects(projects, settings.language, taxonomy),
    [projects, settings.language, taxonomy],
  );
  const localizedCarouselProjects = useMemo(
    () => localizeProjects(carouselProjects, settings.language, taxonomy),
    [carouselProjects, settings.language, taxonomy],
  );
  const value = useMemo<ProjectsContextValue>(
    () => ({ projects: localizedProjects, carouselProjects: localizedCarouselProjects }),
    [localizedCarouselProjects, localizedProjects],
  );

  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>;
}
