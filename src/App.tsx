import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { I18nProvider, useT } from './i18n/I18nContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { Seo } from './components/common/Seo';

const BoatToursPage = lazy(() => import('./pages/BoatToursPage').then((m) => ({ default: m.BoatToursPage })));
const BuggyToursPage = lazy(() => import('./pages/BuggyToursPage').then((m) => ({ default: m.BuggyToursPage })));
const TideTablePage = lazy(() => import('./pages/TideTablePage').then((m) => ({ default: m.TideTablePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));

const SEO_KEYS_BY_PATH: Record<string, { title: string; description: string }> = {
  '/': { title: 'seo.home.title', description: 'seo.home.description' },
  '/passeios-de-lancha': { title: 'seo.boat.title', description: 'seo.boat.description' },
  '/passeios-de-buggy': { title: 'seo.buggy.title', description: 'seo.buggy.description' },
  '/tabua-de-mares': { title: 'seo.tide.title', description: 'seo.tide.description' },
  '/sobre': { title: 'seo.about.title', description: 'seo.about.description' },
  '/contato': { title: 'seo.contact.title', description: 'seo.contact.description' },
  '/politica-de-privacidade': { title: 'seo.privacy.title', description: 'seo.privacy.description' },
};

function RouteSeo() {
  const location = useLocation();
  const { t, locale } = useT();
  const keys = SEO_KEYS_BY_PATH[location.pathname] ?? SEO_KEYS_BY_PATH['/'];
  return (
    <Seo
      title={t.site[keys.title]}
      description={t.site[keys.description]}
      path={location.pathname}
      locale={locale}
    />
  );
}

export function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Layout>
          <RouteSeo />
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/passeios-de-lancha" element={<BoatToursPage />} />
              <Route path="/passeios-de-buggy" element={<BuggyToursPage />} />
              <Route path="/passeio-de-buggy" element={<Navigate to="/passeios-de-buggy" replace />} />
              <Route path="/tabua-de-mares" element={<TideTablePage />} />
              <Route path="/sobre" element={<AboutPage />} />
              <Route path="/contato" element={<ContactPage />} />
              <Route path="/politica-de-privacidade" element={<PrivacyPolicyPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </Layout>
      </BrowserRouter>
    </I18nProvider>
  );
}

export default App;
