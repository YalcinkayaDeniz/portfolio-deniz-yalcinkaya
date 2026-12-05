import React, { useCallback, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Preloader } from './components/hero/Preloader';
import { AmbientBackdrop } from './components/layout/AmbientBackdrop';
import { BackToTop } from './components/layout/BackToTop';
import { CustomCursor } from './components/layout/CustomCursor';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { Lightbox } from './components/ui/Lightbox';
import { usePortfolioRoute } from './hooks/usePortfolioRoute';
import { AcDetailView } from './pages/AcDetailView';
import { CompetencesPage } from './pages/CompetencesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailView } from './pages/ProjectDetailView';
import { ProjectsPage } from './pages/ProjectsPage';
import type {
  CompetenceBlock,
  NavRoute,
  ProjectImage,
} from './types/portfolio';

interface LightboxState {
  images: ProjectImage[];
  initialIndex: number;
}

export default function App() {
  const {
    routeState,
    goHome,
    goProjects,
    goProjectDetail,
    goCompetences,
    goAcDetail,
    goContact,
    goBack,
  } = usePortfolioRoute();

  const prefersReducedMotion = useReducedMotion();
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openLightbox = useCallback(
    (images: ProjectImage[], initialIndex = 0) => {
      if (!images || images.length === 0) return;
      setLightbox({ images, initialIndex });
    },
    []
  );

  const closeLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const handleSelectCompetenceBlock = useCallback(
    (block: CompetenceBlock) => {
      goCompetences({
        competence: block.competence,
        level: block.butLevel,
        blockId: block.id,
        section: 'blocks',
      });
    },
    [goCompetences]
  );

  const handleNavbarNavigate = useCallback(
    (route: NavRoute) => {
      switch (route) {
        case 'accueil':
          goHome();
          break;
        case 'projets':
          goProjects();
          break;
        case 'competences':
          goCompetences();
          break;
        case 'contact':
          goContact();
          break;
      }
    },
    [goHome, goProjects, goCompetences, goContact]
  );

  let viewKey: string = routeState.route;
  let activeView: React.ReactNode = null;

  if (routeState.route === 'projets' && routeState.projectId) {
    viewKey = `project-${routeState.projectId}`;
    activeView = (
      <ProjectDetailView
        projectId={routeState.projectId}
        onBack={() => goBack('projets')}
        onSelectProject={goProjectDetail}
        onSelectCompetence={handleSelectCompetenceBlock}
        onGoPersoProjects={() => goProjects({ category: 'perso' })}
        onOpenLightbox={openLightbox}
      />
    );
  } else if (routeState.route === 'competences' && routeState.acCode) {
    viewKey = `ac-${routeState.acCode}`;
    activeView = (
      <AcDetailView
        acCode={routeState.acCode}
        onBackToCompetences={() => goCompetences()}
        onBackToCompetenceBlock={(ac) =>
          goCompetences({
            competence: ac.competenceName,
            level: ac.butLevel,
            blockId: ac.blockId,
            section: 'blocks',
          })
        }
        onSelectAc={goAcDetail}
        onSelectProject={goProjectDetail}
        onOpenLightbox={openLightbox}
      />
    );
  } else {
    switch (routeState.route) {
      case 'accueil':
        activeView = (
          <HomePage
            onGoProjects={goProjects}
            onSelectProject={goProjectDetail}
            onGoCompetences={goCompetences}
            onSelectCompetence={handleSelectCompetenceBlock}
            onGoContact={goContact}
          />
        );
        break;

      case 'projets':
        activeView = (
          <ProjectsPage
            activeCategory={routeState.projectCategory}
            activeToolId={routeState.toolId}
            onChangeCategory={(category) =>
              goProjects({
                category,
                toolId: routeState.toolId ?? undefined,
              })
            }
            onClearToolFilter={() =>
              goProjects({ category: routeState.projectCategory })
            }
            onSelectProject={goProjectDetail}
            onSelectCompetence={handleSelectCompetenceBlock}
            onGoCompetences={() => goCompetences()}
            onOpenLightbox={openLightbox}
          />
        );
        break;

      case 'competences':
        activeView = (
          <CompetencesPage
            competenceFilter={routeState.competenceFilter}
            levelFilter={routeState.levelFilter}
            activeBlockId={routeState.blockId}
            activeSection={routeState.section}
            onChangeFilters={goCompetences}
            onSelectAc={goAcDetail}
            onSelectProject={goProjectDetail}
            onGoProjects={goProjects}
          />
        );
        break;

      case 'contact':
        activeView = <ContactPage />;
        break;
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
      <AmbientBackdrop />
      <CustomCursor />
      <Preloader />

      <Navbar
        activeRoute={routeState.route}
        onNavigate={handleNavbarNavigate}
      />

      <main id="main-content" className="relative z-10 flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={viewKey}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeView}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer
        onNavigateHome={goHome}
        onNavigateProjects={() => goProjects()}
        onNavigateCompetences={() => goCompetences()}
      />

      <BackToTop />

      <AnimatePresence>
        {lightbox && (
          <Lightbox
            images={lightbox.images}
            initialIndex={lightbox.initialIndex}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
