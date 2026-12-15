export interface TestimonialScreenshot {
  id: string;
  src: string;
  alt: string;
}

const importedScreenshots = import.meta.glob('../assets/depoimentos/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

/**
 * Carrega automaticamente qualquer print real salvo em `src/assets/depoimentos/`.
 * Basta salvar as imagens lá (ex.: print-01.png, whats-02.webp) para aparecerem no carrossel.
 */
export const TESTIMONIAL_SCREENSHOTS: TestimonialScreenshot[] = Object.entries(importedScreenshots)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([path, url], idx) => ({
    id: `depoimento-${idx + 1}`,
    src: url,
    alt: `Print de depoimento de cliente Tô de Férias Turismo #${idx + 1} (${path.split('/').pop() ?? ''})`,
  }));
