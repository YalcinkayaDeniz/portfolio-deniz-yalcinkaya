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
import { PersoProjectsPage } from './pages/PersoProjectsPage';
import { ProjectDetailView } from './pages/ProjectDetailView';
import { ProjectsPage } from './pages/ProjectsPage';
import type { NavRoute, ProjectImage } from './types/portfolio';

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
    goPersoProjects,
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
        case 'projets-perso':
          goPersoProjects();
          break;
        case 'contact':
          goContact();
          break;
      }
    },
    [goHome, goProjects, goCompetences, goPersoProjects, goContact]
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
        onSelectAc={goAcDetail}
        onGoPersoProjects={goPersoProjects}
        onOpenLightbox={openLightbox}
      />
    );
  } else if (routeState.route === 'competences' && routeState.acCode) {
    viewKey = `ac-${routeState.acCode}`;
    activeView = (
      <AcDetailView
        acCode={routeState.acCode}
        onBackToCompetences={() => goCompetences()}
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
            onSelectAc={goAcDetail}
            onGoPersoProjects={goPersoProjects}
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
            onSelectAc={goAcDetail}
            onGoCompetences={() => goCompetences()}
            onGoPersoProjects={goPersoProjects}
          />
        );
        break;

      case 'competences':
        activeView = (
          <CompetencesPage
            competenceFilter={routeState.competenceFilter}
            levelFilter={routeState.levelFilter}
            onChangeFilters={goCompetences}
            onSelectAc={goAcDetail}
            onSelectProject={goProjectDetail}
          />
        );
        break;

      case 'projets-perso':
        activeView = (
          <PersoProjectsPage
            onSelectProject={goProjectDetail}
            onSelectAc={goAcDetail}
            onOpenLightbox={openLightbox}
          />
        );
        break;

      case 'contact':
        activeView = <ContactPage />;
        break;
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col bg-[#070504] text-white">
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
