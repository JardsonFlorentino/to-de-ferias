import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Calendar,
  Compass,
  ExternalLink,
  MapPin,
  Sparkles,
  Sun,
  Waves,
} from 'lucide-react';
import { TideCalendar } from '../components/tide/TideCalendar';
import { MediaSlot } from '../components/common/MediaSlot';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { MEDIA_SLOTS } from '../data/media';
import { buildWhatsAppUrl } from '../data/brand';
import { WhatsAppIcon } from '../components/common/SocialIcons';
import { NauticalHeroTransition } from '../components/common/NauticalHeroTransition';

export function TideTablePage() {
  return (
    <div>
      {/* 1. HERO COM DESIGN SOLAR E CONTEMPORÂNEO */}
      <section data-site-hero className="relative overflow-hidden bg-gradient-to-b from-[#06333B] via-[#016874] to-[#018695] text-white">
        <div className="absolute inset-0">
          <MediaSlot
            media={MEDIA_SLOTS.heroMain}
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
              <span>Maragogi-AL · Tábua Oficial da Marinha do Brasil</span>
            </div>

            <p className="mt-4 font-script text-2xl text-[#F6C86E] sm:text-3xl">
              Planeje seu dia no mar perfeito
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              Tábua de Marés de <span className="text-[#F6C86E]">Maragogi</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Consulte os horários oficiais de maré baixa e maré alta mês a mês, visualize o gráfico da
              curva diária e descubra os dias perfeitos para conhecer as piscinas naturais e o Caminho
              de Moisés.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#calendario-mares"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#DC8D0C] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#B97306]"
              >
                <Calendar className="h-4 w-4" />
                <span>Consultar Calendário Mês a Mês</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Olá! Estou consultando a tábua de marés da Tô de Férias e gostaria de tirar uma dúvida sobre a melhor data para meu passeio.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>Tirar Dúvida no WhatsApp</span>
              </a>
            </div>

            <div className="mt-6">
              <a
                href="https://www.marinha.mil.br/chm/dados-do-segnav/tabelas-de-mares"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 transition hover:text-[#F6C86E] hover:underline"
              >
                <span>Fonte oficial: Centro de Hidrografia da Marinha do Brasil (CHM)</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Corte Náutico Dinâmico Padronizado */}
        <NauticalHeroTransition />
      </section>

      {/* 2. BARRA FLUTUANTE DE DESTAQUES DA MARÉ — CONEXÃO SUAVE COM A TRANSIÇÃO */}
      <section className="-mt-8 sm:-mt-10 lg:-mt-12 relative z-20 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#609E3D]/15 text-[#2E541A]">
              <Waves className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">Piscinas Naturais</h3>
              <p className="text-[11px] text-[#4A656D]">Maré 0.0 a 0.5m ideal</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">Caminho de Moisés</h3>
              <p className="text-[11px] text-[#4A656D]">Banco de areia em Barra Grande</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/12 text-[#018695]">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">Previsão Completa</h3>
              <p className="text-[11px] text-[#4A656D]">Calendário oficial atualizado</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#0D2B33]/8 bg-white p-3.5 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#018695]/12 text-[#018695]">
              <ExternalLink className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xs font-bold text-[#0D2B33]">Marinha do Brasil</h3>
              <p className="text-[11px] text-[#4A656D]">Dados oficiais CHM</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GUIA DIDÁTICO VISUAL: COMO INTERPRETAR A MARÉ EM 1 MINUTO */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
            <Sparkles className="h-3.5 w-3.5" />
            Guia Rápido do Turista
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
            Como Interpretar os Níveis da Maré
          </h2>
          <p className="mt-2 mx-auto max-w-2xl text-sm text-[#4A656D] sm:text-base">
            O nível da água muda completamente o cenário de Maragogi. Veja o que esperar em cada
            faixa de maré:
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {/* Faixa Verde */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#609E3D]/40 bg-gradient-to-b from-[#F3F9EF] to-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#609E3D] text-white shadow-xs">
                  <ArrowDown className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#609E3D] px-3 py-1 text-xs font-bold text-white shadow-2xs">
                  <Sun className="h-3.5 w-3.5" /> 0.0m a 0.3m
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0D2B33]">
                Maré Perfeita (Espelho d'Água)
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A656D]">
                Piscinas naturais rasas como um aquário transparente, visibilidade máxima de peixinhos
                e o <strong>Caminho de Moisés 100% aberto</strong> para caminhar no meio do mar.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#609E3D]/30 bg-white p-3.5 text-xs">
              <span className="font-bold text-[#2E541A] uppercase tracking-wider block text-[10px]">
                Passeio Mais Indicado:
              </span>
              <p className="mt-1 font-semibold text-[#0D2B33]">
                Litoral Norte Completo ou Experiência VIP + Churrasco
              </p>
            </div>
          </div>

          {/* Faixa Amarela */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#DC8D0C]/40 bg-gradient-to-b from-[#FFF9EE] to-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#DC8D0C] text-white shadow-xs">
                  <ArrowDown className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#DC8D0C] px-3 py-1 text-xs font-bold text-white shadow-2xs">
                  0.4m a 0.6m
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0D2B33]">
                Maré Boa (Banho &amp; Mergulho)
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A656D]">
                Água na altura da cintura, bancos de areia navegáveis e temperatura morna. Excelente
                para nadar, relaxar no mar e aproveitar os roteiros de lancha com tranquilidade.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#DC8D0C]/30 bg-white p-3.5 text-xs">
              <span className="font-bold text-[#8F5A03] uppercase tracking-wider block text-[10px]">
                Passeio Mais Indicado:
              </span>
              <p className="mt-1 font-semibold text-[#0D2B33]">
                Passeio Privativo Essencial ou Compartilhado Maragogi
              </p>
            </div>
          </div>

          {/* Faixa Vermelha */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#D9534F]/35 bg-gradient-to-b from-[#FFF3F2] to-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#D9534F] text-white shadow-xs">
                  <ArrowUp className="h-6 w-6" />
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#D9534F] px-3 py-1 text-xs font-bold text-white shadow-2xs">
                  Acima de 0.7m
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0D2B33]">
                Maré Cheia (Piscinas Submersas)
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4A656D]">
                Os recifes ficam totalmente cobertos. Não há piscinas rasas para descer no mar, mas o
                visual panorâmico da costa e as praias de terra continuam deslumbrantes.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-[#D9534F]/25 bg-white p-3.5 text-xs">
              <span className="font-bold text-[#8D2824] uppercase tracking-wider block text-[10px]">
                Passeio Mais Indicado:
              </span>
              <p className="mt-1 font-semibold text-[#0D2B33]">
                Passeio de Buggy pelo Litoral ou Tour Panorâmico de Lancha
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CALENDÁRIO COMPLETO COM CURVAS SVG (PLANILHA INTELIGENTE) */}
      <section id="calendario-mares" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <TideCalendar />
      </section>

      {/* 4. PASSO A PASSO PARA PLANEJAR SEU DIA NO MAR */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#0D2B33]/8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
              <Compass className="h-3.5 w-3.5" />
              Como Funciona
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-[#0D2B33] sm:text-4xl">
              Planeje sua Viagem em 3 Passos Fáceis
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="rounded-3xl border border-[#0D2B33]/8 bg-[#FAF8F4] p-6 text-center">
              <span className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-[#018695] text-lg font-extrabold text-white shadow-xs">
                1
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0D2B33]">
                Escolha o Dia na Tábua
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A656D]">
                Procure dias com o selo verde de maré baixa durante o dia (entre 0.0m e 0.6m).
              </p>
            </div>

            <div className="rounded-3xl border border-[#0D2B33]/8 bg-[#FAF8F4] p-6 text-center">
              <span className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-[#DC8D0C] text-lg font-extrabold text-white shadow-xs">
                2
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0D2B33]">
                Defina o Tipo de Roteiro
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A656D]">
                Escolha lancha privativa para o seu grupo, vaga compartilhada econômica ou buggy pelas praias.
              </p>
            </div>

            <div className="rounded-3xl border border-[#0D2B33]/8 bg-[#FAF8F4] p-6 text-center">
              <span className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-[#609E3D] text-lg font-extrabold text-white shadow-xs">
                3
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0D2B33]">
                Garanta Vaga no WhatsApp
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A656D]">
                Nossa equipe confirma o melhor horário de embarque e garante sua reserva com segurança.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BANNER PRÉ-FOOTER ("Partiu águas cristalinas?") */}
      <PreFooterCta
        scriptText="Partiu águas cristalinas?"
        title="Planeje seu Passeio em Maragogi na Maré Perfeita"
        description="Já consultou a data na tábua? Fale agora com nossa equipe no WhatsApp para garantir sua lancha no melhor horário da maré baixa."
        primaryButtonText="Agendar pelo WhatsApp"
        primaryButtonUrl={buildWhatsAppUrl('Olá! Consultei a tábua de marés da Tô de Férias e gostaria de agendar meu passeio em Maragogi.')}
        secondaryButtonText="Ver Passeios de Lancha"
        secondaryButtonUrl="/passeios-de-lancha"
      />
    </div>
  );
}
