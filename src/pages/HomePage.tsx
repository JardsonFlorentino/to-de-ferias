import {
  Anchor,
  ArrowRight,
  Beef,
  Beer,
  Calendar,
  CarFront,
  CheckCircle2,
  Compass,
  Flame,
  Palmtree,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Users,
  Waves,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { MediaSlot } from '../components/common/MediaSlot';
import { NauticalHeroTransition } from '../components/common/NauticalHeroTransition';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import { PhotoGalleryCarousel } from '../components/home/PhotoGalleryCarousel';
import { TestimonialsCarousel } from '../components/home/TestimonialsCarousel';
import { TodayTideWidget } from '../components/tide/TodayTideWidget';
import { buildWhatsAppUrl } from '../data/brand';
import { MEDIA_SLOTS, STOP_CARDS } from '../data/media';
import { formatHeightPt, useUpcomingTides } from '../hooks/useTideData';
import { useT } from '../i18n/I18nContext';

const WEEKDAYS_PT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function HomePage() {
  const { t } = useT();
  const { days: upcomingDays, loading: upcomingLoading } = useUpcomingTides(7);

  return (
    <div className="bg-[#FAF8F4]">
      {/* 1. HERO COM ONDA OCEÂNICA EM CAMADAS — IDENTIDADE VIVA TÔ DE FÉRIAS */}
      <section data-site-hero className="relative overflow-hidden bg-gradient-to-b from-[#06333B] via-[#016874] to-[#018695] text-white">
        {/* Imagem de Fundo com Iluminação Solar Natural */}
        <div className="absolute inset-0">
          <MediaSlot
            media={MEDIA_SLOTS.heroMain}
            showPlaceholderBadge={false}
            priority
            className="h-full w-full object-cover opacity-60 mix-blend-overlay"
          />
          {/* Gradiente Solar Transparente que deixa a água brilhar */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06333B]/92 via-[#06333B]/65 to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_80%_25%,rgba(246,200,110,0.22),transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#018695]/40 via-transparent to-black/10" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-28 pt-12 sm:px-6 sm:pb-32 sm:pt-16 lg:pb-36 lg:pt-20 2xl:pb-40 2xl:pt-24">
          <div className="max-w-3xl lg:max-w-4xl">
            {/* Tag Tropical */}
            <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-semibold text-[#F6C86E] backdrop-blur-md shadow-sm">
              <Sun className="h-3.5 w-3.5 text-[#F6C86E] animate-spin-slow" />
              <span>Maragogi · Alagoas · Costa dos Corais</span>
            </div>

            <p className="mt-4 font-script text-2xl text-[#F6C86E] sm:text-3xl drop-shadow-sm">
              Seu dia perfeito no mar começa aqui
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-5xl xl:text-[54px]">
              Viva Dias Inesquecíveis com a{' '}
              <span className="whitespace-nowrap text-[#F6C86E]">Tô de Férias</span>{' '}
              <span className="whitespace-nowrap text-[#8CE6EF]">Turismo Maragogi</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Lanchas privativas exclusivas, o famoso churrasco a bordo nas piscinas naturais, passeios
              de buggy pelas praias mais paradisíacas e o melhor horário guiado pela tábua de marés.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#nossos-passeios"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#B97306]"
              >
                <Compass className="h-4 w-4" />
                <span>{t.nav.chooseTour}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá! Vim pelo site da Tô de Férias Turismo Maragogi e gostaria de informações para agendar meu passeio.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{t.nav.whatsappBtn}</span>
              </a>
            </div>

            {/* Pílulas de Confiança e Prova Social */}
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-6 text-xs text-white/90">
              <div className="flex items-center gap-2">
                <div className="flex text-[#F6C86E]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#F6C86E]" />
                  ))}
                </div>
                <span className="font-semibold text-white">5.0</span>
                <span className="text-white/60">· Google </span>
              </div>

              <div className="hidden h-3.5 w-px bg-white/20 sm:block" />

              <div className="flex items-center gap-1.5 text-white/80">
                <ShieldCheck className="h-4 w-4 text-[#9AE374]" />
                <span>Marinheiros Nativos</span>
              </div>

              <div className="hidden h-3.5 w-px bg-white/20 sm:block" />

              <div className="flex items-center gap-1.5 text-white/80">
                <Anchor className="h-4 w-4 text-[#8CE6EF]" />
                <span>Lanchas 100% Inspecionadas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Corte Náutico Dinâmico Padronizado */}
        <NauticalHeroTransition />
      </section>

      {/* 2. BARRA FLUTUANTE DE EXPERIÊNCIAS EXCLUSIVAS */}
      <section className="-mt-8 sm:-mt-10 lg:-mt-12 relative z-20 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3.5 rounded-2xl border border-[#0D2B33]/8 bg-white p-4 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#DC8D0C]/40">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
              <Flame className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0D2B33]">Churrasco no Mar</h3>
              <p className="text-xs text-[#4A656D]">Picanha na brasa e Heineken a bordo</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-[#0D2B33]/8 bg-white p-4 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#018695]/40">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#018695]/15 text-[#018695]">
              <Anchor className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0D2B33]">Lanchas Exclusivas</h3>
              <p className="text-xs text-[#4A656D]">Roteiros privativos e compartilhados</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-[#0D2B33]/8 bg-white p-4 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#609E3D]/40">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#609E3D]/15 text-[#609E3D]">
              <CarFront className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0D2B33]">Buggy pelo Litoral</h3>
              <p className="text-xs text-[#4A656D]">Praias desertas, mirantes e falésias</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-[#0D2B33]/8 bg-white p-4 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#018695]/40">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#018695]/15 text-[#018695]">
              <Waves className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[#0D2B33]">Tábua de Marés 100%</h3>
              <p className="text-xs text-[#4A656D]">Navegue na melhor hora do dia</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. EXPERIÊNCIA EXCLUSIVA: O FAMOSO CHURRASCO NA LANCHA VIP (Assinatura que ninguém tem!) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#073840] via-[#0A4B56] to-[#018695] p-6 text-white shadow-2xl sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-[#DC8D0C]/20 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC8D0C] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                <Flame className="h-3.5 w-3.5" />
                Experiência Gastronômica Exclusiva
              </span>

              <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl lg:text-[42px] leading-tight text-white">
                O Famoso Churrasco a Bordo no Mar de Maragogi
              </h2>

              <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
                Imagine estar ancorado em um banco de areia no meio de piscinas naturais de águas mornas,
                enquanto nosso marinheiro prepara uma suculenta <strong>picanha na brasa</strong> e você
                brinda com <strong>cerveja gelada</strong> ao som da sua playlist favorita via Bluetooth.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm">
                  <Beef className="h-5 w-5 text-[#F6C86E]" />
                  <p className="mt-2 text-xs font-bold text-white">Picanha Premium</p>
                  <p className="text-[11px] text-white/70">Linguiça toscana e queijo coalho</p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm">
                  <Beer className="h-5 w-5 text-[#9AE374]" />
                  <p className="mt-2 text-xs font-bold text-white">Bebidas Inclusas</p>
                  <p className="text-[11px] text-white/70">12 Heineken, refri e água com gelo</p>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-sm col-span-2 sm:col-span-1">
                  <Users className="h-5 w-5 text-[#8CE6EF]" />
                  <p className="mt-2 text-xs font-bold text-white">Até 8 Pessoas</p>
                  <p className="text-[11px] text-white/70">5 horas de passeio 100% privativo</p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/passeios-de-lancha#lancha-vip-churrasco"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-4 text-sm font-bold text-white shadow-xl transition hover:bg-[#B97306]"
                >
                  <Flame className="h-4 w-4" />
                  <span>Conhecer Passeio com Churrasco</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={buildWhatsAppUrl(
                    'Olá! Gostaria de consultar a disponibilidade do Passeio de Lancha com Churrasco a Bordo em Maragogi.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                  <span>Reservar Data no WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border-4 border-white/20 shadow-2xl">
                <img
                  src="/images/tours/experiencia-churrasco/capa.webp"
                  alt="Churrasco a bordo de lancha em Maragogi - Tô de Férias Turismo"
                  className="h-80 w-full object-cover sm:h-96"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#06333B]/85 p-3.5 text-xs text-white backdrop-blur-md">
                  ⭐ <strong>Dica Tô de Férias:</strong> Reserve com antecedência para garantir a melhor maré baixa do mês!
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NOSSOS PASSEIOS — VITRINE EDITORIAL POR CATEGORIAS */}
      <section id="nossos-passeios" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
              <Compass className="h-3.5 w-3.5" />
              Escolha Sua Aventura
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              Nossos Roteiros em Maragogi
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4A656D] sm:text-base">
              Roteiros pensados para você aproveitar cada minuto no mar ou na terra, sempre com quem é de casa e conhece cada canto.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-7 lg:grid-cols-2">
          {/* Categoria 1: Passeios de Lancha */}
          <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#018695]/40 hover:shadow-xl">
            <div className="relative h-64 overflow-hidden sm:h-72">
              <MediaSlot
                media={MEDIA_SLOTS.categoryLanchas}
                showPlaceholderBadge={false}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073840]/75 via-transparent to-transparent" />
              <div className="absolute left-5 top-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695] px-3.5 py-1.5 text-xs font-bold text-white shadow-md">
                  <Anchor className="h-3.5 w-3.5" />
                  Experiências no Mar
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-2 text-xs font-semibold text-white">
                <span className="rounded-lg bg-black/35 px-2.5 py-1 backdrop-blur-sm">Privativo</span>
                <span className="rounded-lg bg-black/35 px-2.5 py-1 backdrop-blur-sm">Compartilhado</span>
                <span className="rounded-lg bg-black/35 px-2.5 py-1 backdrop-blur-sm">Litoral Norte</span>
                <span className="rounded-lg bg-[#DC8D0C] px-2.5 py-1">Opção com Churrasco</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-[#0D2B33]">
                  Passeios de Lancha
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A656D] sm:text-base">
                  Conheça o Caminho de Moisés, a Praia de Antunes, as Piscinas Naturais e o Litoral
                  Norte até Peroba. Temos opções privativas de 2h a 5h (incluindo experiência com
                  churrasco a bordo) e opção compartilhada por pessoa.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#0D2B33]/8 pt-5">
                <Link
                  to="/passeios-de-lancha"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#018695] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#016874] sm:w-auto"
                >
                  <span>Ver Todos os Passeios de Lancha</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {/* Categoria 2: Passeio de Buggy */}
          <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#DC8D0C]/45 hover:shadow-xl">
            <div className="relative h-64 overflow-hidden sm:h-72">
              <MediaSlot
                media={MEDIA_SLOTS.categoryBuggy}
                showPlaceholderBadge={false}
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073840]/75 via-transparent to-transparent" />
              <div className="absolute left-5 top-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC8D0C] px-3.5 py-1.5 text-xs font-bold text-white shadow-md">
                  <CarFront className="h-3.5 w-3.5" />
                  Aventura nas Praias
                </span>
              </div>
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap gap-2 text-xs font-semibold text-white">
                <span className="rounded-lg bg-black/35 px-2.5 py-1 backdrop-blur-sm">Litoral Norte</span>
                <span className="rounded-lg bg-black/35 px-2.5 py-1 backdrop-blur-sm">Expedição Milagres</span>
                <span className="rounded-lg bg-black/35 px-2.5 py-1 backdrop-blur-sm">Trilha de Quadriciclo</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-[#0D2B33]">
                  Passeios de Buggy &amp; Quadriciclo
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A656D] sm:text-base">
                  Percorra as praias mais paradisíacas da Costa dos Corais, passe pelos mirantes de
                  coqueirais, túneis verdes e o famoso banco de areia de Barra Grande — com embarque
                  direto na sua pousada.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#0D2B33]/8 pt-5">
                <Link
                  to="/passeios-de-buggy"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-[#B97306] sm:w-auto"
                >
                  <span>Ver Roteiros de Buggy</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 5. PREVIEW PRÓXIMOS 7 DIAS DA MARÉ */}
      <section className="border-y border-[#0D2B33]/8 bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center mb-10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#609E3D]/12 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2E541A]">
                <Waves className="h-3.5 w-3.5" />
                Planeje Pela Tábua de Marés
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D2B33] sm:text-3xl">
                Maré em Tempo Real &amp; Previsão de 7 Dias
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A656D]">
                Em Maragogi, a maré dita o ritmo dos melhores passeios. Consulte a maré exata de hoje
                para piscinas naturais e o Caminho de Moisés ou veja os melhores horários dos próximos dias.
              </p>
              <div className="mt-4">
                <Link
                  to="/tabua-de-mares"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#018695] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#016874] shadow-sm"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Abrir Tábua de Marés Completa</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <TodayTideWidget />
            </div>
          </div>

          <div className="border-t border-[#0D2B33]/8 pt-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4A656D] mb-4">
              Próximos 7 dias em Maragogi:
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {upcomingLoading
              ? Array.from({ length: 7 }).map((_, idx) => (
                  <div key={idx} className="h-32 animate-pulse rounded-2xl bg-[#FAF8F4]" />
                ))
              : upcomingDays.map((dayItem, idx) => {
                  const dateObj = new Date(dayItem.year, dayItem.month - 1, dayItem.day);
                  const weekday = WEEKDAYS_PT[dateObj.getDay()];
                  const monthShort = t.tide.months[dayItem.month - 1].slice(0, 3);
                  const hasGood = Boolean(dayItem.goodWindow);
                  const mainTide = dayItem.goodWindow ?? dayItem.lowestTide ?? dayItem.events[0];

                  return (
                    <Link
                      key={dayItem.dateISO}
                      to="/tabua-de-mares"
                      className={`flex flex-col justify-between rounded-2xl border p-4 transition hover:-translate-y-0.5 ${
                        hasGood
                          ? 'border-[#609E3D]/40 bg-[#609E3D]/8 hover:border-[#609E3D]'
                          : 'border-[#0D2B33]/10 bg-[#FAF8F4] hover:border-[#018695]/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase text-[#4A656D]">
                          {idx === 0 ? 'Hoje' : weekday}
                        </span>
                        {hasGood && <CheckCircle2 className="h-4 w-4 text-[#609E3D]" />}
                      </div>

                      <div className="my-2">
                        <p className="font-display text-2xl font-extrabold text-[#0D2B33] tabular-nums-data">
                          {String(dayItem.day).padStart(2, '0')}
                        </p>
                        <p className="text-xs font-medium text-[#4A656D]">{monthShort}</p>
                      </div>

                      {mainTide ? (
                        <div className="text-xs">
                          <span
                            className={`inline-block rounded-lg px-2 py-0.5 font-bold tabular-nums-data ${
                              hasGood
                                ? 'bg-[#609E3D] text-white'
                                : 'bg-[#DC8D0C]/15 text-[#7C4D02]'
                            }`}
                          >
                            {mainTide.time} · {formatHeightPt(mainTide.height)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#4A656D]">Consultar</span>
                      )}
                    </Link>
                  );
                })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. PARADAS ICÔNICAS */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DC8D0C]/12 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#9A6004]">
            <Sparkles className="h-3.5 w-3.5" />
            Cenários de Cinema
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
            As paradas mais desejadas do nosso litoral
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#4A656D] sm:text-base">
            Dos bancos de areia em mar aberto até a Praia de Peroba na divisa com Pernambuco.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STOP_CARDS.map((stop) => (
            <div
              key={stop.id}
              className="group overflow-hidden rounded-3xl border border-[#0D2B33]/10 bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="relative h-52 overflow-hidden">
                <MediaSlot
                  media={stop.media}
                  showPlaceholderBadge={false}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3.5 top-3.5 rounded-full bg-[#073840]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  {stop.includedIn}
                </span>
              </div>
              <div className="p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#018695]">
                  {stop.region}
                </p>
                <h3 className="mt-1 font-display text-lg font-extrabold text-[#0D2B33]">
                  {stop.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A656D]">
                  {stop.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. GALERIA DE FOTOS */}
      <PhotoGalleryCarousel />

      {/* 8. POR QUE A TÔ DE FÉRIAS TURISMO? */}
      <section className="bg-gradient-to-b from-[#EDF5F6] to-[#FAF8F4] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695] shadow-xs">
                <ShieldCheck className="h-3.5 w-3.5 text-[#609E3D]" />
                Atendimento Tô de Férias
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
                Leveza no atendimento, seriedade no mar
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A656D] sm:text-base">
                Da escolha do melhor horário pela maré até o retorno à praia, você conta com uma
                equipe que explica tudo de forma clara — sem letras miúdas nem surpresas.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#0D2B33]/5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#609E3D] text-white">
                    <Palmtree className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#0D2B33]">
                    Praias &amp; Recifes
                  </h3>
                  <p className="mt-1 text-xs text-[#4A656D]">
                    Visitação consciente nos melhores pontos da Costa dos Corais.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#0D2B33]/5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#018695] text-white">
                    <Anchor className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#0D2B33]">
                    Roteiros Claros
                  </h3>
                  <p className="mt-1 text-xs text-[#4A656D]">
                    Duração, capacidade e paradas definidas com transparência.
                  </p>
                </div>

                <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#0D2B33]/5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DC8D0C] text-white">
                    <CarFront className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-bold text-[#0D2B33]">
                    Mar &amp; Terra
                  </h3>
                  <p className="mt-1 text-xs text-[#4A656D]">
                    Opções de lancha e buggy para montar seu roteiro completo.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/sobre"
                  className="rounded-2xl bg-[#018695] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#016874]"
                >
                  Conhecer Nossa História
                </Link>
                <Link
                  to="/contato"
                  className="rounded-2xl border border-[#0D2B33]/15 bg-white px-5 py-3 text-sm font-bold text-[#0D2B33] transition hover:border-[#018695] hover:text-[#018695]"
                >
                  Falar com a Equipe
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-xl">
                <MediaSlot
                  media={MEDIA_SLOTS.aboutBoat}
                  showPlaceholderBadge={false}
                  className="aspect-[16/10] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. DEPOIMENTOS DE QUEM JÁ VIAJOU COM A GENTE */}
      <TestimonialsCarousel />

      {/* 10. PRÉ-FOOTER CTA EXCLUSIVO TÔ DE FÉRIAS */}
      <PreFooterCta
        scriptText="Sua viagem dos sonhos começa agora"
        title="Viva o Verdadeiro Mar de Maragogi com a Tô de Férias Turismo"
        description="Fale agora mesmo com nossa equipe pelo WhatsApp para consultar as vagas, conferir a maré e garantir o melhor dia da sua viagem."
        primaryButtonText="Falar com nossa equipe no WhatsApp"
        secondaryButtonText="Ver Passeios de Lancha"
        secondaryButtonUrl="/passeios-de-lancha"
      />
    </div>
  );
}
