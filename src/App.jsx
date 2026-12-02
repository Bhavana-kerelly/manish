import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SmoothScroll } from '@components/animations/SmoothScroll';
import { AppShell } from '@components/common/AppShell';
import { Cursor } from '@components/Cursor/Cursor';
import { Navbar } from '@components/Navigation/Navbar';
import { ScrollManager } from '@components/Navigation/ScrollManager';
import { ROUTES } from '@utils/routes';

const HomePage = lazy(() => import('@pages/HomePage'));
const AboutPage = lazy(() => import('@pages/AboutPage'));
const SelectedWorksPage = lazy(() => import('@pages/SelectedWorksPage'));
const LilMomentsPage = lazy(() => import('@pages/LilMomentsPage'));
const ArtsyStudioPage = lazy(() => import('@pages/ArtsyStudioPage'));
const ContactPage = lazy(() => import('@pages/ContactPage'));

/**
 * Root application router, smooth-scroll, cursor, and navigation shell.
 */
export default function App() {
  return (
    <BrowserRouter>
      <SmoothScroll>
        <ScrollManager />
        <Cursor />
        <Navbar />
        <AppShell>
          <Suspense fallback={<div className="min-h-dvh bg-canvas" />}>
            <Routes>
              <Route path={ROUTES.HOME} element={<HomePage />} />
              <Route path={ROUTES.ABOUT} element={<AboutPage />} />
              <Route path={ROUTES.WORK} element={<SelectedWorksPage />} />
              <Route path={ROUTES.LIL_MOMENTS} element={<LilMomentsPage />} />
              <Route path={`${ROUTES.LIL_MOMENTS}/:category`} element={<LilMomentsPage />} />
              <Route path={ROUTES.ARTSY_STUDIO} element={<ArtsyStudioPage />} />
              <Route path={`${ROUTES.ARTSY_STUDIO}/:category`} element={<ArtsyStudioPage />} />
              <Route path={ROUTES.CONTACT} element={<ContactPage />} />
              {/* Planned routes:
               * <Route path={ROUTES.MANISH_LINGA} element={<ManishLingaPage />} />
               */}
              <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
            </Routes>
          </Suspense>
        </AppShell>
      </SmoothScroll>
    </BrowserRouter>
  );
}
