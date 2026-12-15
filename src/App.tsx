import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { I18nProvider } from './i18n/I18nContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { BoatToursPage } from './pages/BoatToursPage';
import { BuggyToursPage } from './pages/BuggyToursPage';
import { TideTablePage } from './pages/TideTablePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { Seo } from './components/common/Seo';
import { useLocation } from 'react-router-dom';
import { useT } from './i18n/I18nContext';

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
        </Layout>
      </BrowserRouter>
    </I18nProvider>
  );
}

export default App;
