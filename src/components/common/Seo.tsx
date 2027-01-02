import { useEffect } from 'react';
import type { LocaleCode } from '../../i18n/I18nContext';

const SITE_URL = 'https://www.todeferiasturismomaragogi.com.br';
const DEFAULT_IMAGE = `${SITE_URL}/images/logo-todeferias.jpg`;

interface SeoProps {
  title: string;
  description: string;
  path: string;
  locale: LocaleCode;
  image?: string;
  jsonLd?: Record<string, unknown>;
}

function setMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`${selector}[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function Seo({ title, description, path, locale, image = DEFAULT_IMAGE, jsonLd }: SeoProps) {
  useEffect(() => {
    const url = `${SITE_URL}${path}`;

    document.title = title;

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    setMeta('meta', 'name', 'description', description);
    setMeta('meta', 'property', 'og:type', 'website');
    setMeta('meta', 'property', 'og:locale', locale === 'pt' ? 'pt_BR' : locale === 'en' ? 'en_US' : 'es_ES');
    setMeta('meta', 'property', 'og:site_name', 'Tô de Férias Turismo Maragogi');
    setMeta('meta', 'property', 'og:url', url);
    setMeta('meta', 'property', 'og:title', title);
    setMeta('meta', 'property', 'og:description', description);
    setMeta('meta', 'property', 'og:image', image);
    setMeta('meta', 'property', 'og:image:width', '1024');
    setMeta('meta', 'property', 'og:image:height', '1024');
    setMeta('meta', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta', 'name', 'twitter:title', title);
    setMeta('meta', 'name', 'twitter:description', description);
    setMeta('meta', 'name', 'twitter:image', image);

    let script = document.head.querySelector<HTMLScriptElement>('script[data-page-jsonld]');
    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-page-jsonld', '');
      document.head.appendChild(script);
    }

    if (jsonLd) {
      script.textContent = JSON.stringify(jsonLd);
    } else {
      script.remove();
    }
  }, [description, image, jsonLd, locale, path, title]);

  return null;
}
