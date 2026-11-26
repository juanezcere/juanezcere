import { AnimatePresence, motion } from 'framer-motion';
import { lazy, Suspense, useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigation, useProjectModal, useProjects, useSettings } from '../../application/state';
import { CategoryBadge } from '../components/common/CategoryBadge';
import { PrivateBadge } from '../components/common/PrivateBadge';
import { TechnologyTag } from '../components/common/TechnologyTag';
import { DynamicBackdrop } from '../components/dashboard/DynamicBackdrop';

const AvatarViewer = lazy(async () => {
  const module = await import('../components/dashboard/AvatarViewer');
  return { default: module.AvatarViewer };
});
import { ProjectCarousel } from '../components/dashboard/ProjectCarousel';
import { QuickAccessRow } from '../components/dashboard/QuickAccessRow';

export function HomeView() {
  const { t } = useTranslation();
  const { navigateTo } = useNavigation();
  const { carouselProjects } = useProjects();
  const { settings, setActiveProject } = useSettings();
  const { selectedProjectId, openProject } = useProjectModal();

  const activeIndex = Math.max(
    0,
    carouselProjects.findIndex((project) => project.id === settings.activeProjectId),
  );
  const activeProject = carouselProjects[activeIndex] ?? null;

  useEffect(() => {
    if (activeProject && activeProject.id !== settings.activeProjectId) {
      setActiveProject(activeProject.id);
    }
  }, [activeProject, settings.activeProjectId, setActiveProject]);

  const selectProject = useCallback(
    (index: number) => {
      if (carouselProjects.length === 0) {
        return;
      }

      const project =
        carouselProjects[(index + carouselProjects.length) % carouselProjects.length];

      if (project) {
        setActiveProject(project.id);
      }
    },
    [carouselProjects, setActiveProject],
  );

  const openProjectAtIndex = useCallback(
    (index: number) => {
      if (carouselProjects.length === 0) {
        return;
      }

      const project =
        carouselProjects[(index + carouselProjects.length) % carouselProjects.length];

      if (project) {
        openProject(project.id);
      }
    },
    [carouselProjects, openProject],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || selectedProjectId) {
        return;
      }

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
      ) {
        return;
      }

      if (
        event.key === 'Enter' &&
        activeProject &&
        !(target instanceof HTMLElement && target.closest('button, a, [role="button"]'))
      ) {
        event.preventDefault();
        openProject(activeProject.id);
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        selectProject(activeIndex + 1);
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        selectProject(activeIndex - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, activeProject, openProject, selectProject, selectedProjectId]);

  return (
    <div className="relative z-10 flex flex-1 flex-col justify-end gap-5">
      <DynamicBackdrop project={activeProject} />

      <div className="relative z-10 flex flex-col gap-5">
        {activeProject ? (
          <>
            <AnimatePresence mode="wait">
              <motion.section
                key={activeProject.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="glass-panel max-w-[560px] rounded-[22px] px-6 py-5"
              >
                <div className="mb-2.5 flex flex-wrap gap-1.5">
                  {activeProject.categories.map((category) => (
                    <CategoryBadge key={category.id} category={category} />
                  ))}
                  {activeProject.private ? <PrivateBadge compact /> : null}
                </div>
                <h1 className="text-2xl leading-tight font-extrabold sm:text-3xl">
                  {activeProject.title}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  {activeProject.shortDescription}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {activeProject.technologies.map((technology) => (
                    <TechnologyTag key={technology.id} technology={technology} />
                  ))}
                </div>
              </motion.section>
            </AnimatePresence>

              <ProjectCarousel
                projects={carouselProjects}
                activeIndex={activeIndex}
                onSelect={selectProject}
                onOpen={openProjectAtIndex}
              />

            <QuickAccessRow
              activeProject={activeProject}
              onExplore={() => navigateTo('projects')}
              onAbout={() => navigateTo('about')}
              onFeatured={() => activeProject && openProject(activeProject.id)}
              onSettings={() => navigateTo('settings')}
            />
          </>
        ) : (
          <section className="glass-panel max-w-[560px] rounded-[22px] px-6 py-5">
            <h1 className="text-xl font-extrabold">{t('projects.empty')}</h1>
            <p className="mt-2 text-sm text-text-secondary">{t('projects.emptyDescription')}</p>
          </section>
        )}
      </div>

      <div className="relative z-10 h-[280px] w-full sm:h-[340px] lg:pointer-events-none lg:absolute lg:bottom-28 lg:right-0 lg:h-[480px] lg:w-[32%]">
        <div className="pointer-events-auto h-full w-full">
          <Suspense fallback={<div className="h-full w-full" aria-hidden="true" />}>
            <AvatarViewer />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
