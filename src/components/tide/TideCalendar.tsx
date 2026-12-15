import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Filter, Sparkles } from 'lucide-react';
import {
  AVAILABLE_TIDE_YEARS,
  buildDaySummary,
  computeMonthDomain,
  formatHeightPt,
  getMaragogiTodayParts,
  useTideMonth,
  type TideDaySummary,
} from '../../hooks/useTideData';
import { useT } from '../../i18n/I18nContext';
import { TideCurveSvg } from './TideCurveSvg';
import { buildWhatsAppUrl } from '../../data/brand';
import { WhatsAppIcon } from '../common/SocialIcons';

const FLAG_STYLES = {
  baixa_boa: {
    pill: 'bg-[#609E3D]/14 text-[#2E541A] border-[#609E3D]/35',
    label: 'Piscinas naturais',
  },
  baixa_ruim: {
    pill: 'bg-[#DC8D0C]/14 text-[#7C4D02] border-[#DC8D0C]/35',
    label: 'Maré baixa fora da janela',
  },
  alta: {
    pill: 'bg-[#D9534F]/12 text-[#8D2824] border-[#D9534F]/30',
    label: 'Maré alta',
  },
} as const;

export function TideCalendar() {
  const { t } = useT();
  const today = getMaragogiTodayParts();
  const initialYear = AVAILABLE_TIDE_YEARS.includes(today.year as 2026 | 2027) ? today.year : 2026;

  const [selectedYear, setSelectedYear] = useState<number>(initialYear);
  const [selectedMonth, setSelectedMonth] = useState<number>(today.month);
  const [onlyGoodDays, setOnlyGoodDays] = useState<boolean>(false);
  const [selectedDay, setSelectedDay] = useState<TideDaySummary | null>(null);

  const { data, loading, error } = useTideMonth(selectedYear, selectedMonth);

  const { daySummaries, domain, leadingPrevDays, stats } = useMemo(() => {
    const daysInMonth = new Date(selectedYear, selectedMonth, 0).getDate();
    const firstWeekday = new Date(selectedYear, selectedMonth - 1, 1).getDay();
    const offset = (firstWeekday + 6) % 7;

    // Dias finais do mês anterior para manter o grid semanal alinhado sem lacunas
    const prevMonthTotalDays = new Date(selectedYear, selectedMonth - 1, 0).getDate();
    const prevDays = Array.from({ length: offset }, (_, idx) => prevMonthTotalDays - offset + 1 + idx);

    const diasObj = data?.dias ?? {};
    const dom = computeMonthDomain(diasObj);

    const summaries: TideDaySummary[] = [];
    let highest: { time: string; height: number; day: number } | null = null;
    let lowest: { time: string; height: number; day: number } | null = null;
    let goodDaysCount = 0;

    for (let d = 1; d <= daysInMonth; d++) {
      const summary = buildDaySummary(selectedYear, selectedMonth, d, data);
      summaries.push(summary);
      if (summary.goodWindow) goodDaysCount++;
      for (const ev of summary.events) {
        if (ev.type === 'alta' && (!highest || ev.height > highest.height)) {
          highest = { time: ev.time, height: ev.height, day: d };
        }
        if (ev.type === 'baixa' && (!lowest || ev.height < lowest.height)) {
          lowest = { time: ev.time, height: ev.height, day: d };
        }
      }
    }

    return {
      daySummaries: summaries,
      domain: dom,
      leadingPrevDays: prevDays,
      stats: { highest, lowest, goodDaysCount },
    };
  }, [data, selectedYear, selectedMonth]);

  const monthLabel = t.tide.months[selectedMonth - 1];
  const activeDay =
    selectedDay && selectedDay.year === selectedYear && selectedDay.month === selectedMonth
      ? selectedDay
      : daySummaries.find((d) => d.dateISO === today.dateISO) ?? daySummaries[0] ?? null;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0D2B33]/8 pb-4">
          <div className="flex items-center gap-2" role="group" aria-label="Selecionar ano">
            {AVAILABLE_TIDE_YEARS.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => {
                  setSelectedYear(yr);
                  setSelectedDay(null);
                }}
                className={`rounded-xl px-4 py-2 font-display text-sm font-bold transition ${
                  selectedYear === yr
                    ? 'bg-[#018695] text-white shadow-sm'
                    : 'bg-[#FAF8F4] text-[#4A656D] hover:bg-[#EDF5F6] hover:text-[#0D2B33]'
                }`}
              >
                {yr}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setOnlyGoodDays((prev) => !prev)}
            aria-pressed={onlyGoodDays}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
              onlyGoodDays
                ? 'border-[#609E3D] bg-[#609E3D] text-white shadow-sm'
                : 'border-[#609E3D]/35 bg-[#609E3D]/10 text-[#2E541A] hover:bg-[#609E3D]/20'
            }`}
          >
            <Filter className="h-3.5 w-3.5" />
            {onlyGoodDays ? 'Mostrando apenas dias ideais' : 'Destacar dias bons para piscinas'}
          </button>
        </div>

        <div
          className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12"
          role="tablist"
          aria-label="Meses do ano"
        >
          {t.tide.months.map((name, idx) => {
            const monthNum = idx + 1;
            const active = selectedMonth === monthNum;
            return (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedMonth(monthNum);
                  setSelectedDay(null);
                }}
                className={`rounded-xl px-2.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#DC8D0C] text-white shadow-sm'
                    : 'bg-[#FAF8F4] text-[#4A656D] hover:bg-[#EDF5F6] hover:text-[#0D2B33]'
                }`}
              >
                {name.slice(0, 3)}
                <span className="hidden xl:inline">{name.slice(3)}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-[#609E3D]/10 px-4 py-3">
            <p className="text-xs font-medium text-[#2E541A]">Dias ideais para piscinas naturais</p>
            <p className="mt-0.5 font-display text-xl font-bold text-[#2E541A] tabular-nums-data">
              {stats.goodDaysCount} dias em {monthLabel}
            </p>
          </div>
          <div className="rounded-2xl bg-[#EDF5F6] px-4 py-3">
            <p className="text-xs font-medium text-[#016874]">Menor maré baixa do mês</p>
            <p className="mt-0.5 font-display text-xl font-bold text-[#016874] tabular-nums-data">
              {stats.lowest ? `${formatHeightPt(stats.lowest.height)} (dia ${String(stats.lowest.day).padStart(2, '0')})` : '--'}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF8F4] px-4 py-3">
            <p className="text-xs font-medium text-[#4A656D]">Maior maré alta do mês</p>
            <p className="mt-0.5 font-display text-xl font-bold text-[#0D2B33] tabular-nums-data">
              {stats.highest ? `${formatHeightPt(stats.highest.height)} (dia ${String(stats.highest.day).padStart(2, '0')})` : '--'}
            </p>
          </div>
        </div>
      </div>

      {/* Painel do dia selecionado — fixo abaixo do navbar no desktop */}
      {activeDay && activeDay.events.length > 0 && (
        <div className="md:sticky md:top-[70px] md:z-20 flex flex-col justify-between gap-4 rounded-3xl border border-[#018695]/25 bg-gradient-to-r from-[#073840] to-[#018695] p-5 text-white shadow-lg sm:flex-row sm:items-center sm:p-5">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Sparkles className="h-3.5 w-3.5 text-[#F6C86E]" />
              Dia selecionado: {String(activeDay.day).padStart(2, '0')} de {monthLabel} de {selectedYear}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {activeDay.events.map((ev) => (
                <span
                  key={`${ev.time}-${ev.type}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white/12 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm tabular-nums-data"
                >
                  {ev.type === 'alta' ? (
                    <ArrowUp className="h-3.5 w-3.5 text-[#FF9B96]" />
                  ) : (
                    <ArrowDown className="h-3.5 w-3.5 text-[#9AE374]" />
                  )}
                  {ev.time} · {formatHeightPt(ev.height)}
                </span>
              ))}
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(
              `Olá! Consultei a tábua de marés da Tô de Férias Turismo para o dia ${String(activeDay.day).padStart(2, '0')}/${String(selectedMonth).padStart(2, '0')}/${selectedYear}${
                activeDay.goodWindow ? ` (maré baixa às ${activeDay.goodWindow.time})` : ''
              } e gostaria de agendar um passeio de lancha.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#DC8D0C] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#B97306]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar para este dia
          </a>
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {Array.from({ length: 14 }).map((_, i) => (
            <div key={i} className="h-40 animate-pulse rounded-2xl bg-white/80" />
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-[#D9534F]/30 bg-white p-6 text-center text-sm text-[#8D2824]">
          Não foi possível carregar os dados da tábua de marés para {monthLabel}/{selectedYear}.
        </div>
      ) : (
        <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-3 hidden grid-cols-7 gap-2.5 lg:grid">
            {t.tide.weekdaysShort.map((wd) => (
              <div key={wd} className="text-center text-xs font-bold uppercase tracking-wider text-[#4A656D]">
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7">
            {/* Dias finais do mês anterior em tom suave no desktop */}
            {leadingPrevDays.map((prevDay) => (
              <div
                key={`prev-${prevDay}`}
                aria-hidden="true"
                className="hidden flex-col justify-between rounded-2xl border border-[#0D2B33]/6 bg-[#FAF8F4]/70 p-3 opacity-35 lg:flex"
              >
                <span className="font-display text-base font-bold text-[#4A656D] tabular-nums-data">
                  {String(prevDay).padStart(2, '0')}
                </span>
                <span className="text-[10px] font-medium text-[#4A656D]">Mês anterior</span>
              </div>
            ))}

            {daySummaries.map((dayItem) => {
              const isToday = dayItem.dateISO === today.dateISO;
              const isSelected = activeDay?.dateISO === dayItem.dateISO;
              const hasGood = Boolean(dayItem.goodWindow);
              const dimmed = onlyGoodDays && !hasGood;

              return (
                <button
                  key={dayItem.dateISO}
                  type="button"
                  onClick={() => setSelectedDay(dayItem)}
                  className={`group flex flex-col justify-between rounded-2xl border p-3 text-left transition ${
                    isSelected
                      ? 'border-[#018695] bg-[#EDF5F6] ring-2 ring-[#018695]/25'
                      : hasGood
                        ? 'border-[#609E3D]/35 bg-[#FAF8F4] hover:border-[#609E3D]'
                        : 'border-[#0D2B33]/10 bg-white hover:border-[#018695]/40'
                  } ${dimmed ? 'opacity-35' : ''}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-display text-base font-bold text-[#0D2B33] tabular-nums-data">
                        {String(dayItem.day).padStart(2, '0')}
                      </span>
                      <div className="flex items-center gap-1">
                        {isToday && (
                          <span className="rounded-full bg-[#DC8D0C] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                            Hoje
                          </span>
                        )}
                        {dayItem.goodWindow && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#609E3D] px-2 py-0.5 text-[10px] font-bold text-white tabular-nums-data">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                            {dayItem.goodWindow.time}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-2 h-11 w-full">
                      <TideCurveSvg events={dayItem.events} domain={domain} height={44} />
                    </div>
                  </div>

                  <ul className="mt-2 space-y-1">
                    {dayItem.events.map((ev) => (
                      <li
                        key={`${dayItem.day}-${ev.time}`}
                        title={FLAG_STYLES[ev.flag].label}
                        className={`flex items-center justify-between rounded-lg border px-2 py-0.5 text-[11px] font-medium tabular-nums-data ${FLAG_STYLES[ev.flag].pill}`}
                      >
                        <span className="inline-flex items-center gap-1">
                          {ev.type === 'alta' ? (
                            <ArrowUp className="h-3 w-3" />
                          ) : (
                            <ArrowDown className="h-3 w-3" />
                          )}
                          {ev.time}
                        </span>
                        <span className="font-bold">{formatHeightPt(ev.height)}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
