import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { LiveTopBar } from './LiveTopBar';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppFloat } from './WhatsAppFloat';
import { CookieConsentBanner } from '../common/CookieConsentBanner';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F4] text-[#0D2B33]">
      <LiveTopBar />
      <Navbar />
      <main className="flex-1 pb-10 sm:pb-0">{children}</main>
      <Footer />
      <WhatsAppFloat key={pathname} />
      <CookieConsentBanner />
    </div>
  );
}
