import { useState } from 'react';
import {
  Anchor,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Compass,
  Flame,
  MapPin,
  Music,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BOAT_TOURS, type TourCategory } from '../data/tours';
import { MEDIA_SLOTS } from '../data/media';
import { buildWhatsAppUrl } from '../data/brand';
import { MediaSlot } from '../components/common/MediaSlot';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { TourCard } from '../components/tours/TourCard';
import { TourComparisonCards } from '../components/tours/TourComparisonCards';
import { BoatMediaShowcase } from '../components/tours/BoatMediaShowcase';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import { NauticalHeroTransition } from '../components/common/NauticalHeroTransition';

type FilterValue = 'todos' | TourCategory;

const BOAT_FAQS = [
  {
    question: 'Qual a diferença entre passeio privativo e compartilhado?',
    answer:
      'Nos passeios privativos (Essencial, Litoral Norte Completo e Experiência Completa com Churrasco), a lancha fica exclusiva para o seu grupo de até 8 pessoas. Já no Passeio Compartilhado Maragogi, você paga o valor individual de R$ 120,00 por pessoa e divide a embarcação com outros passageiros, conforme disponibilidade de vagas.',
  },
  {
    question: 'Na Experiência Maragogi Completa com Churrasco há parada para banho nas piscinas panorâmicas?',
    answer:
      'Não. O passeio inclui 7 pontos no roteiro principal com parada para banho (Piscinas naturais, Caminho de Moisés, Praia de Antunes, Praia de Xaréu, Caminho de Beleza, Praia de Peroba e Praia de Maragogi) e também realiza um tour panorâmico passando próximo às Piscinas de Galés, Taocas, Barra Grande, Barretinha, Croa de São Bento e Piscinas de Japaratinga apenas para conhecer e contemplar, sem parada para banho nesses locais específicos.',
  },
  {
    question: 'Como funciona o Passeio Compartilhado Maragogi?',
    answer:
      'No passeio compartilhado você paga o valor individual de R$ 120,00 por pessoa e divide a embarcação com outros passageiros com total conforto e segurança. É a opção ideal para quem viaja sozinho ou em casal e quer conhecer as piscinas naturais, o Caminho de Moisés e a Praia de Antunes sem precisar fretar uma lancha inteira exclusiva.',
  },
  {
    question: 'Qual o melhor horário para fazer os passeios de lancha?',
    answer:
      'Os horários de saída acompanham rigorosamente a tábua de marés de Maragogi para que você aproveite as piscinas naturais rasas e os bancos de areia no momento perfeito (maré baixa). Nossa equipe orienta o horário ideal para cada dia.',
  },
];

export function BoatToursPage() {
  const [filter, setFilter] = useState<FilterValue>('todos');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const visibleTours =
    filter === 'todos' ? BOAT_TOURS : BOAT_TOURS.filter((tour) => tour.category === filter);

  return (
    <div>
      {/* 1. HERO COM DESIGN SOLAR E CONTEMPORÂNEO */}
      <section data-site-hero className="relative overflow-hidden bg-gradient-to-b from-[#06333B] via-[#016874] to-[#018695] text-white">
        <div className="absolute inset-0">
          <MediaSlot
            media={MEDIA_SLOTS.categoryLanchas}
            showPlaceholderBadge={false}
            priority
            className="h-full w-full opacity-60 mix-blend-overlay"
            imgClassName="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06333B]/92 via-[#06333B]/65 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_25%,rgba(246,200,110,0.22),transparent_70%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6 sm:pb-32 sm:pt-16 lg:pb-36 lg:pt-20">
          <div className="max-w-3xl lg:max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-[#8CE6EF] backdrop-blur-sm">
              <MapPin className="h-3.5 w-3.5 text-[#F6C86E]" />
              <span>Maragogi · Litoral Norte · Piscinas Naturais</span>
            </div>

            <p className="mt-4 font-script text-2xl text-[#F6C86E] sm:text-3xl">
              Experiências náuticas de alto padrão
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              Passeios de Lancha em{' '}
              <span className="text-[#F6C86E]">Maragogi</span>{' '}
              <span className="text-[#8CE6EF]">Exclusivos</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Compare nossos 4 roteiros sob medida — do clássico privativo de 2 horas à experiência
              completa de 5 horas com churrasco e bebidas a bordo — guiados pela tábua de marés.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#nossos-roteiros"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#B97306]"
              >
                <Compass className="h-4 w-4" />
                <span>Explorar os 4 Roteiros</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá! Gostaria de consultar a disponibilidade para o passeio de lancha em Maragogi.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>Consultar Vagas no WhatsApp</span>
              </a>
            </div>

            {/* Pílulas de Confiança e Frota (Showcase Limpo) */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-6 text-xs text-white/90">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <ShieldCheck className="h-3.5 w-3.5 text-[#9AE374]" />
                <span>Marinheiros Credenciados</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <Anchor className="h-3.5 w-3.5 text-[#8CE6EF]" />
                <span>Lanchas 100% Inspecionadas</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <Users className="h-3.5 w-3.5 text-[#F6C86E]" />
                <span>Até 8 Pessoas no Privativo</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
                <Music className="h-3.5 w-3.5 text-[#8CE6EF]" />
                <span>Som Bluetooth &amp; Ducha</span>
              </div>
            </div>
          </div>
        </div>

        {/* Corte Náutico Dinâmico Padronizado */}
        <NauticalHeroTransition />
      </section>

      {/* 2. BARRA FLUTUANTE DE ROTEIROS — CONEXÃO SUAVE COM A TRANSIÇÃO NÁUTICA */}
      <section className="-mt-8 sm:-mt-10 lg:-mt-12 relative z-20 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a
            href="#passeio-privativo-essencial"
            className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#018695]/40"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/12 text-[#018695]">
              <Anchor className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">Privativo Essencial</h3>
              <p className="text-[11px] text-[#4A656D]">2h · Até 8 pessoas</p>
            </div>
          </a>

          <a
            href="#passeio-privativo-litoral-norte"
            className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#018695]/40"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/12 text-[#018695]">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">Litoral Norte Completo</h3>
              <p className="text-[11px] text-[#4A656D]">3h · 6 paradas paradisíacas</p>
            </div>
          </a>

          <a
            href="#experiencia-maragogi-completa-churrasco"
            className="flex items-center gap-3 rounded-2xl border border-[#DC8D0C]/25 bg-gradient-to-br from-white to-[#DC8D0C]/5 p-3.5 shadow-lg shadow-[#DC8D0C]/10 transition duration-300 hover:-translate-y-1 hover:border-[#DC8D0C]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC8D0C]/20 text-[#DC8D0C]">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <span className="rounded bg-[#DC8D0C] px-1 py-0.2 text-[9px] font-bold text-white uppercase">Exclusivo</span>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">Churrasco no Mar VIP</h3>
              <p className="text-[11px] text-[#4A656D]">5h · Carnes nobres a bordo</p>
            </div>
          </a>

          <a
            href="#passeio-compartilhado-maragogi"
            className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#609E3D]/40"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#609E3D]/15 text-[#2E541A]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">Compartilhado</h3>
              <p className="text-[11px] text-[#4A656D]">R$ 120/pessoa · Individual</p>
            </div>
          </a>
        </div>
      </section>

      {/* 2. ROTEIROS DE LANCHA — GRADE 2x2 NO MESMO DNA DA HOME */}
      <section id="nossos-roteiros" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
              <Compass className="h-3.5 w-3.5" />
              Nossas Opções
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              Escolha seu Passeio de Lancha
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#4A656D] sm:text-base">
              Roteiros estruturados para garantir a melhor experiência náutica de Maragogi, com fotos
              reais, paradas e valores transparentes.
            </p>
          </div>

          {/* Filtros */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar passeios">
            {(
              [
                { value: 'todos', label: 'Todos os passeios (4)' },
                { value: 'privativo', label: 'Privativos (3)' },
                { value: 'compartilhado', label: 'Compartilhado (1)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilter(opt.value)}
                className={`rounded-2xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  filter === opt.value
                    ? 'bg-[#018695] text-white shadow-sm'
                    : 'border border-[#0D2B33]/12 bg-white text-[#4A656D] hover:text-[#0D2B33]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grade 2x2 Harmoniosa e Equilibrada */}
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {visibleTours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      {/* 3. COMPARATIVO RÁPIDO DOS ROTEIROS */}
      <TourComparisonCards />

      {/* 4. GALERIA MULTIMÍDIA UNIFICADA (FOTOS & VÍDEOS COM ABAS) */}
      <BoatMediaShowcase />

      {/* 5. FAQ LANCHAS */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Tire suas Dúvidas
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D2B33] sm:text-3xl">
            Perguntas Frequentes sobre os Passeios
          </h2>
          <p className="mt-1.5 text-sm text-[#4A656D]">
            Tudo explicado com transparência antes do seu embarque no mar.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {BOAT_FAQS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#0D2B33]/10 bg-white shadow-2xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#0D2B33] transition hover:bg-[#FAF8F4]"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#018695] transition ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#0D2B33]/8 px-5 py-4 text-sm leading-relaxed text-[#4A656D]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={buildWhatsAppUrl(
              'Olá! Vi os passeios de lancha no site da Tô de Férias Turismo e gostaria de tirar uma dúvida para reservar.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-[#609E3D] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#4B7E2E]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Falar com nossa equipe no WhatsApp</span>
          </a>
        </div>
      </section>

      {/* 6. BANNER PRÉ-FOOTER */}
      <PreFooterCta
        scriptText="Partiu navegar no paraíso?"
        title="Reserve seu Passeio de Lancha com a Tô de Férias Turismo"
        description="Lanchas privativas exclusivas e vagas compartilhadas com saída orientada pela tábua de marés. Fale com nossa equipe e garanta sua data."
        primaryButtonText="Reservar pelo WhatsApp"
        primaryButtonUrl={buildWhatsAppUrl('Olá! Gostaria de agendar um passeio de lancha em Maragogi.')}
        secondaryButtonText="Ver Tábua de Marés"
        secondaryButtonUrl="/tabua-de-mares"
      />
    </div>
  );
}
