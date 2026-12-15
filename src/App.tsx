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

const SEO_BY_PATH: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Tô de Férias Turismo Maragogi | Passeios de Lancha e Buggy',
    description: 'Passeios de lancha, buggy e quadriciclo em Maragogi. Conheça piscinas naturais, praias e roteiros pelo litoral alagoano.',
  },
  '/passeios-de-lancha': {
    title: 'Passeios de Lancha em Maragogi | Tô de Férias Turismo',
    description: 'Reserve passeios de lancha em Maragogi. Consulte os roteiros, os horários e a melhor maré para visitar as piscinas naturais.',
  },
  '/passeios-de-buggy': {
    title: 'Passeios de Buggy em Maragogi | Tô de Férias Turismo',
    description: 'Conheça roteiros de buggy e quadriciclo em Maragogi: praias, dunas, mirantes e atrações do litoral norte e sul.',
  },
  '/tabua-de-mares': {
    title: 'Tábua de Marés de Maragogi | Tô de Férias Turismo',
    description: 'Consulte a tábua de marés de Maragogi e planeje passeios às piscinas naturais no período mais adequado.',
  },
  '/sobre': {
    title: 'Sobre a Tô de Férias Turismo em Maragogi',
    description: 'Conheça a Tô de Férias Turismo e seus passeios de lancha e buggy em Maragogi, Alagoas.',
  },
  '/contato': {
    title: 'Contato e Reservas | Tô de Férias Turismo Maragogi',
    description: 'Entre em contato com a Tô de Férias Turismo e consulte disponibilidade para passeios em Maragogi.',
  },
  '/politica-de-privacidade': {
    title: 'Política de Privacidade | Tô de Férias Turismo',
    description: 'Conheça como a Tô de Férias Turismo coleta, usa e protege informações neste site.',
  },
};

function RouteSeo() {
  const location = useLocation();
  const seo = SEO_BY_PATH[location.pathname] ?? SEO_BY_PATH['/'];
  return <Seo {...seo} path={location.pathname} />;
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
