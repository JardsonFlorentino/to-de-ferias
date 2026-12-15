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

export function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <Layout>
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
