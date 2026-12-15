import { useState, type FormEvent } from 'react';
import {
  Calendar,
  ChevronDown,
  Clock,
  Compass,
  Mail,
  MapPin,
  Send,
  Sparkles,
  Waves,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { InstagramIcon, WhatsAppIcon } from '../components/common/SocialIcons';
import { NauticalHeroTransition } from '../components/common/NauticalHeroTransition';
import { BOAT_TOURS, formatBRL } from '../data/tours';
import { BUGGY_TOURS } from '../data/buggy';
import { formatHeightPt, getMaragogiTodayParts, useTideDay } from '../hooks/useTideData';
import { MediaSlot } from '../components/common/MediaSlot';
import { PreFooterCta } from '../components/common/PreFooterCta';
import { MEDIA_SLOTS } from '../data/media';

interface SelectableTourOption {
  id: string;
  name: string;
  category: string;
  priceNote: string;
  isBoat: boolean;
}

const ALL_TOURS: SelectableTourOption[] = [
  ...BOAT_TOURS.map((t) => ({
    id: t.id,
    name: `🛥️ ${t.name}`,
    category: 'Passeio de Lancha',
    priceNote: `${formatBRL(t.priceBRL)} (${t.priceUnitLabel})`,
    isBoat: true,
  })),
  ...BUGGY_TOURS.map((b) => ({
    id: b.id,
    name: b.id.includes('quadri') ? `🏍️ ${b.name}` : `🏎️ ${b.name}`,
    category: b.id.includes('quadri') ? 'Quadriciclo' : 'Passeio de Buggy',
    priceNote: b.priceLabel,
    isBoat: false,
  })),
];

const CONTACT_FAQS = [
  {
    question: 'Com quanta antecedência devo reservar meu passeio?',
    answer:
      'Recomendamos reservar com o máximo de antecedência possível, especialmente em feriados, alta temporada e nos dias de maré mais baixa (abaixo de 0.3m), quando as vagas de lanchas e buggys esgotam rapidamente.',
  },
  {
    question: 'Como funciona o pagamento?',
    answer:
      'Trabalhamos com opções facilitadas no Pix e cartões de crédito. A confirmação e os detalhes de pagamento são combinados de forma transparente diretamente com nossa equipe no WhatsApp.',
  },
  {
    question: 'E se chover ou as condições do mar não estiverem boas?',
    answer:
      'A segurança vem sempre em primeiro lugar. Caso a Capitania dos Portos ou as condições climáticas impeçam a navegação, remarcamos para o dia seguinte ou encontramos a melhor solução para sua viagem sem complicações.',
  },
  {
    question: 'Vocês realizam embarque na pousada?',
    answer:
      'Para os passeios de buggy, buscamos você diretamente na sua pousada, hotel ou casa de temporada em Maragogi. Para os passeios de lancha, orientamos o ponto de encontro de embarque mais próximo e acessível na orla.',
  },
];

export function ContactPage() {
  const today = getMaragogiTodayParts();
  const [name, setName] = useState('');
  const [selectedTourId, setSelectedTourId] = useState(ALL_TOURS[0].id);
  const [dateISO, setDateISO] = useState(today.dateISO);
  const [people, setPeople] = useState(2);
  const [notes, setNotes] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const { summary: selectedDateTide } = useTideDay(dateISO);
  const selectedTour = ALL_TOURS.find((t) => t.id === selectedTourId) ?? ALL_TOURS[0];

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const formattedDate = dateISO.split('-').reverse().join('/');
    const msg = [
      `Olá! Me chamo ${name.trim() || 'Visitante'} e vim pelo site da Tô de Férias Turismo.`,
      `• Roteiro de interesse: ${selectedTour.name}`,
      `• Categoria: ${selectedTour.category}`,
      `• Data pretendida: ${formattedDate}`,
      `• Quantidade de passageiros: ${people} ${people === 1 ? 'pessoa' : 'pessoas'}`,
      `• Referência de valor: ${selectedTour.priceNote}`,
      notes.trim() ? `• Observações: ${notes.trim()}` : '',
      `Gostaria de verificar a disponibilidade de vagas e horários.`,
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  }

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
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
              <span>Atendimento Direto &amp; Personalizado · {BRAND.city}</span>
            </div>

            <p className="mt-4 font-script text-2xl text-[#F6C86E] sm:text-3xl">
              Estamos aqui para planejar seu dia perfeito
            </p>

            <h1 className="mt-2 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[52px]">
              Fale com a <span className="text-[#F6C86E]">Tô de Férias</span>{' '}
              <span className="text-[#8CE6EF]">Turismo</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
              Tire dúvidas, consulte a tábua de marés para a sua viagem e reserve seu passeio de lancha
              ou buggy diretamente com nossa equipe pelo WhatsApp.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href={buildWhatsAppUrl('Olá! Gostaria de falar com a equipe da Tô de Férias Turismo.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#609E3D] px-6 py-4 text-sm font-bold text-white shadow-xl shadow-black/25 transition hover:-translate-y-0.5 hover:bg-[#4B7E2E]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Conversar no WhatsApp</span>
              </a>

              <a
                href="#formulario-reserva"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/12 px-6 py-4 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                <Sparkles className="h-4 w-4 text-[#F6C86E]" />
                <span>Simular e Reservar Abaixo</span>
              </a>
            </div>
          </div>
        </div>

        {/* Corte Náutico Dinâmico Padronizado */}
        <NauticalHeroTransition />
      </section>

      {/* 2. CANAIS RÁPIDOS FLUTUANTES — CONEXÃO SUAVE COM A TRANSIÇÃO */}
      <section className="-mt-8 sm:-mt-10 lg:-mt-12 relative z-20 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-3 sm:grid-cols-3">
          <a
            href={buildWhatsAppUrl('Olá! Gostaria de conversar com a equipe da Tô de Férias Turismo.')}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3.5 rounded-2xl border border-[#0D2B33]/8 bg-white p-4 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#25D366]/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366]/15 text-[#25D366]">
              <WhatsAppIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A656D]">Atendimento Rápido</p>
              <h3 className="font-display text-sm font-bold text-[#0D2B33]">WhatsApp VIP</h3>
            </div>
          </a>

          <a
            href={`mailto:${BRAND.email}`}
            className="flex items-center gap-3.5 rounded-2xl border border-[#0D2B33]/8 bg-white p-4 shadow-lg shadow-[#0D2B33]/5 transition duration-300 hover:-translate-y-1 hover:border-[#018695]/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#018695]/12 text-[#018695]">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A656D]">E-mail Oficial</p>
              <h3 className="font-display text-sm font-bold text-[#0D2B33]">{BRAND.email}</h3>
            </div>
          </a>

          <div className="flex items-center gap-3.5 rounded-2xl border border-[#0D2B33]/8 bg-white p-4 shadow-lg shadow-[#0D2B33]/5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#DC8D0C]/15 text-[#DC8D0C]">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#4A656D]">Base Operacional</p>
              <h3 className="font-display text-sm font-bold text-[#0D2B33]">{BRAND.city} · Costa dos Corais</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CANAIS DE ATENDIMENTO & FORMULÁRIO INTELIGENTE */}
      <section id="formulario-reserva" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Canais */}
          <div className="space-y-4 lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
                <Compass className="h-3.5 w-3.5" />
                Canais Diretos
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D2B33] sm:text-3xl">
                Como Prefere Falar Conosco?
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#4A656D]">
                Atendimento humanizado e rápido para você planejar seu passeio sem complicação.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {/* WhatsApp Card */}
              <a
                href={buildWhatsAppUrl('Olá! Vim pela página de contato da Tô de Férias Turismo.')}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-3xl border border-[#609E3D]/35 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#609E3D] hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#609E3D]/15 text-[#4B7E2E] transition group-hover:bg-[#609E3D] group-hover:text-white">
                  <WhatsAppIcon className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-display text-base font-bold text-[#0D2B33]">WhatsApp Oficial</p>
                    <span className="rounded-full bg-[#609E3D]/15 px-2 py-0.5 text-[10px] font-bold text-[#2E541A]">
                      Online
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-[#018695]">{BRAND.whatsappDisplay}</p>
                  <p className="mt-1 text-xs text-[#4A656D]">Resposta rápida todos os dias das 07h às 21h</p>
                </div>
              </a>

              {/* Instagram Card */}
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-3xl border border-[#0D2B33]/10 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#DC8D0C] hover:shadow-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DC8D0C]/15 text-[#B97306] transition group-hover:bg-[#DC8D0C] group-hover:text-white">
                  <InstagramIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[#0D2B33]">Instagram Oficial</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#018695]">{BRAND.instagramHandle}</p>
                  <p className="mt-1 text-xs text-[#4A656D]">Fotos diárias, vídeos e stories direto de Maragogi</p>
                </div>
              </a>

              {/* E-mail Card */}
              <div className="flex items-start gap-4 rounded-3xl border border-[#0D2B33]/10 bg-white p-5 shadow-sm">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#018695]/12 text-[#018695]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-bold text-[#0D2B33]">E-mail de Contato</p>
                  <p className="mt-0.5 text-sm font-medium text-[#4A656D] break-all">{BRAND.email}</p>
                  <p className="mt-1 text-xs text-[#4A656D]">Para parcerias, agências e solicitações formais</p>
                </div>
              </div>

              {/* Horários e Local */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#0D2B33]/8 bg-white p-4 text-xs">
                  <div className="flex items-center gap-2 font-bold text-[#0D2B33]">
                    <Clock className="h-4 w-4 text-[#018695]" />
                    <span>Saídas Náuticas</span>
                  </div>
                  <p className="mt-1.5 text-[#4A656D]">{BRAND.serviceHours}</p>
                </div>

                <div className="rounded-2xl border border-[#0D2B33]/8 bg-white p-4 text-xs">
                  <div className="flex items-center gap-2 font-bold text-[#0D2B33]">
                    <MapPin className="h-4 w-4 text-[#018695]" />
                    <span>Base de Atendimento</span>
                  </div>
                  <p className="mt-1.5 text-[#4A656D]">{BRAND.city} · Alagoas</p>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Formulário Inteligente WhatsApp */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#0D2B33]/10 bg-white p-6 shadow-xl sm:p-8"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#609E3D]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2E541A]">
                <Send className="h-3 w-3" />
                Agendamento Rápido
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D2B33] sm:text-3xl">
                Simule e Reserve seu Passeio
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#4A656D]">
                Preencha os dados abaixo e enviaremos tudo formatado direto para o nosso WhatsApp.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="contact-name" className="block text-xs font-bold uppercase tracking-wider text-[#4A656D]">
                    Seu Nome Completo
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Ex.: Lucas e Família"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#0D2B33]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#0D2B33] outline-none transition focus:border-[#018695] focus:bg-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-tour" className="block text-xs font-bold uppercase tracking-wider text-[#4A656D]">
                    Passeio de Interesse (Lancha ou Buggy)
                  </label>
                  <select
                    id="contact-tour"
                    value={selectedTourId}
                    onChange={(e) => setSelectedTourId(e.target.value)}
                    className="mt-1.5 w-full rounded-2xl border border-[#0D2B33]/15 bg-[#FAF8F4] px-4 py-3 text-sm font-medium text-[#0D2B33] outline-none transition focus:border-[#018695] focus:bg-white"
                  >
                    {ALL_TOURS.map((tour) => (
                      <option key={tour.id} value={tour.id}>
                        {tour.name} — {tour.priceNote}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-date" className="block text-xs font-bold uppercase tracking-wider text-[#4A656D]">
                    Data Pretendida
                  </label>
                  <div className="relative mt-1.5">
                    <Calendar className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[#018695]" />
                    <input
                      id="contact-date"
                      type="date"
                      value={dateISO}
                      onChange={(e) => setDateISO(e.target.value)}
                      className="w-full rounded-2xl border border-[#0D2B33]/15 bg-[#FAF8F4] py-3 pl-10 pr-4 text-sm text-[#0D2B33] outline-none transition focus:border-[#018695] focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-people" className="block text-xs font-bold uppercase tracking-wider text-[#4A656D]">
                    Número de Passageiros
                  </label>
                  <input
                    id="contact-people"
                    type="number"
                    min={1}
                    max={12}
                    value={people}
                    onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))}
                    className="mt-1.5 w-full rounded-2xl border border-[#0D2B33]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#0D2B33] outline-none transition focus:border-[#018695] focus:bg-white tabular-nums-data"
                  />
                </div>
              </div>

              {/* Previsão automática da maré */}
              {selectedDateTide.events.length > 0 && (
                <div className="mt-4 rounded-2xl border border-[#018695]/20 bg-[#EDF5F6] p-3.5 text-xs">
                  <div className="flex items-center gap-2 font-bold text-[#016874]">
                    <Waves className="h-4 w-4 text-[#018695]" />
                    <span>Previsão oficial da maré para esta data:</span>
                  </div>
                  <p className="mt-1 text-[#0D2B33]">
                    {selectedDateTide.goodWindow ? (
                      <>
                        Dia excelente para piscinas naturais! Maré mais baixa prevista às{' '}
                        <strong className="tabular-nums-data">{selectedDateTide.goodWindow.time}</strong> (
                        {formatHeightPt(selectedDateTide.goodWindow.height)}).
                      </>
                    ) : (
                      <>Dia ótimo para passeios pela orla, bancos de areia e passeios de buggy.</>
                    )}
                  </p>
                </div>
              )}

              <div className="mt-4">
                <label htmlFor="contact-notes" className="block text-xs font-bold uppercase tracking-wider text-[#4A656D]">
                  Observações ou Dúvidas (Opcional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  placeholder="Ex.: Pousada onde estamos hospedados, horário de chegada, crianças no grupo..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="mt-1.5 w-full rounded-2xl border border-[#0D2B33]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#0D2B33] outline-none transition focus:border-[#018695] focus:bg-white"
                />
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#0D2B33]/10 pt-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#4A656D]">
                    Roteiro Selecionado
                  </span>
                  <p className="font-display text-lg font-bold text-[#0D2B33]">
                    {selectedTour.name}
                  </p>
                  <p className="text-xs text-[#018695] font-semibold">{selectedTour.priceNote}</p>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#609E3D] px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#4B7E2E]"
                >
                  <Send className="h-4 w-4" />
                  <span>Enviar Solicitação no WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 3. PERGUNTAS FREQUENTES SOBRE O ATENDIMENTO */}
      <section className="bg-white py-16 sm:py-20 border-t border-[#0D2B33]/8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#018695]">
              <Sparkles className="h-3.5 w-3.5" />
              Tire Suas Dúvidas
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0D2B33] sm:text-3xl">
              Dúvidas Frequentes sobre Reservas
            </h2>
            <p className="mt-1.5 text-sm text-[#4A656D]">
              Tudo o que você precisa saber antes de fechar o seu passeio.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            {CONTACT_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#0D2B33]/10 bg-[#FAF8F4] shadow-2xs"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-bold text-[#0D2B33] transition hover:bg-white"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#018695] transition ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#0D2B33]/8 bg-white px-5 py-4 text-sm leading-relaxed text-[#4A656D]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. BANNER PRÉ-FOOTER */}
      <PreFooterCta
        scriptText="Partiu águas cristalinas?"
        title="Fale Agora com a Tô de Férias Turismo Maragogi"
        description="Nossa equipe está online no WhatsApp para tirar dúvidas, consultar a tábua de marés da sua viagem e garantir os melhores passeios."
        primaryButtonText="Falar no WhatsApp Agora"
        primaryButtonUrl={buildWhatsAppUrl('Olá! Gostaria de falar com a equipe de atendimento da Tô de Férias Turismo.')}
        secondaryButtonText="Ver Passeios de Lancha"
        secondaryButtonUrl="/passeios-de-lancha"
      />
    </div>
  );
}
