import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Video } from 'lucide-react';

interface YouTubeVideo {
  id: string;
  youtubeId: string;
  title: string;
  subtitle: string;
}

const LANCHA_VIDEOS: YouTubeVideo[] = [
  {
    id: 'vid-1',
    youtubeId: 'rVrGwkbu-WE',
    title: 'Águas Cristalinas & Piscinas Naturais',
    subtitle: 'Navegação e mergulho nos recifes de Maragogi',
  },
  {
    id: 'vid-2',
    youtubeId: 'pQhcEaOEd78',
    title: 'Caminho de Moisés na Maré Baixa',
    subtitle: 'O banco de areia clássico no meio do mar',
  },
  {
    id: 'vid-3',
    youtubeId: 'rnQsNZI-tE4',
    title: 'Experiência VIP a Bordo da Lancha',
    subtitle: 'Conforto, velocidade e exclusividade',
  },
  {
    id: 'vid-4',
    youtubeId: 'D439lFgjULE',
    title: 'Litoral Norte & Praia de Antunes',
    subtitle: 'Cenários paradisíacos e águas mornas',
  },
  {
    id: 'vid-5',
    youtubeId: 'hINmkYQG8qk',
    title: 'Momentos Especiais em Família',
    subtitle: 'Alegria e segurança para todas as idades',
  },
  {
    id: 'vid-6',
    youtubeId: 'hZLbmXndumc',
    title: 'Tour Panorâmico & Mirantes',
    subtitle: 'Contemplação das belezas da Costa dos Corais',
  },
  {
    id: 'vid-7',
    youtubeId: '0sOShLyaPOA',
    title: 'O Melhor Dia das Suas Férias',
    subtitle: 'Atendimento exclusivo Tô de Férias',
  },
];

export function VideoGalleryCarousel() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  function scrollByDirection(dir: 'left' | 'right') {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  }

  return (
    <section className="bg-[#FAF8F4] py-16 sm:py-20 border-t border-[#0D2B33]/8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
              <Video className="h-3.5 w-3.5" />
              Sinta a Energia
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              Nossos Vídeos no Mar
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#4A656D] sm:text-base">
              Assista aos registros reais a bordo das nossas lanchas e sinta o que espera por você em
              Maragogi.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByDirection('left')}
              aria-label="Vídeos anteriores"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-white text-[#0D2B33] shadow-sm transition hover:border-[#018695] hover:text-[#018695]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('right')}
              aria-label="Próximos vídeos"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0D2B33]/15 bg-white text-[#0D2B33] shadow-sm transition hover:border-[#018695] hover:text-[#018695]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pt-1"
        >
          {LANCHA_VIDEOS.map((vid) => (
            <article
              key={vid.id}
              className="group relative w-[82vw] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-white shadow-md transition duration-300 hover:shadow-xl sm:w-[360px] lg:w-[380px]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}?enablejsapi=1&rel=0`}
                  title={vid.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#018695]">
                  <Play className="h-3 w-3 fill-[#018695]" />
                  <span>Vídeo Oficial</span>
                </div>
                <h3 className="mt-1 font-display text-base font-bold text-[#0D2B33] sm:text-lg leading-snug">
                  {vid.title}
                </h3>
                <p className="mt-1 text-xs text-[#4A656D] leading-relaxed">
                  {vid.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
