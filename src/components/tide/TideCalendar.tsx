import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, Filter, Sparkles, X } from 'lucide-react';
import {
  AVAILABLE_TIDE_YEARS,
  buildDaySummary,
  computeMonthDomain,
  formatHeight,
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
    labelKey: 'tide.lowFlag',
  },
  baixa_ruim: {
    pill: 'bg-[#DC8D0C]/14 text-[#7C4D02] border-[#DC8D0C]/35',
    labelKey: 'tide.lowOutsideWindow',
  },
  alta: {
    pill: 'bg-[#D9534F]/12 text-[#8D2824] border-[#D9534F]/30',
    labelKey: 'tide.highFlag',
  },
} as const;

export function TideCalendar() {
  const { t, locale } = useT();
  const today = getMaragogiTodayParts();
  const initialYear = AVAILABLE_TIDE_YEARS.includes(today.year as 2026 | 2027) ? today.year : 2026;

  const [selectedYear, setSelectedYear] = useState<number>(initialYear);
  const [selectedMonth, setSelectedMonth] = useState<number>(today.month);
  const [onlyGoodDays, setOnlyGoodDays] = useState<boolean>(false);
  const [selectedDay, setSelectedDay] = useState<TideDaySummary | null>(null);

  const { data, loading, error } = useTideMonth(selectedYear, selectedMonth);

  const { daySummaries, domain, leadingPrevDays, trailingNextDays, stats } = useMemo(() => {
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
      trailingNextDays: (7 - ((offset + daysInMonth) % 7)) % 7,
      stats: { highest, lowest, goodDaysCount },
    };
  }, [data, selectedYear, selectedMonth]);

  const monthLabel = t.tide.months[selectedMonth - 1];
  const numberOfGoodDays = t.site['tide.goodDaysCount']
    .replace('{count}', String(stats.goodDaysCount))
    .replace('{month}', monthLabel);
  const activeDay =
    selectedDay && selectedDay.year === selectedYear && selectedDay.month === selectedMonth
      ? selectedDay
      : daySummaries.find((d) => d.dateISO === today.dateISO) ?? daySummaries[0] ?? null;

  useEffect(() => {
    if (!selectedDay) return;

    const previousOverflow = document.body.style.overflow;
    const mobileQuery = window.matchMedia('(max-width: 1023px)');
    const updateScrollLock = () => {
      document.body.style.overflow = mobileQuery.matches ? 'hidden' : previousOverflow;
    };
    updateScrollLock();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setSelectedDay(null);
    }

    window.addEventListener('keydown', handleKeyDown);
    mobileQuery.addEventListener('change', updateScrollLock);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      mobileQuery.removeEventListener('change', updateScrollLock);
    };
  }, [selectedDay]);

  function handleDayClick(dayItem: TideDaySummary) {
    setSelectedDay(dayItem);
  }

  function getSelectedDayGreeting(dayItem: TideDaySummary) {
    const date = `${String(dayItem.day).padStart(2, '0')}/${String(selectedMonth).padStart(2, '0')}/${selectedYear}`;
    const tide = dayItem.goodWindow
      ? t.site['tide.selectedDayLow'].replace('{time}', dayItem.goodWindow.time)
      : '';
    return t.site['tide.selectedDayGreeting'].replace('{date}', date).replace('{tide}', tide);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-4 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0D2B33]/8 pb-4">
          <div className="flex items-center gap-2" role="group" aria-label={t.site['tide.yearSelector']}>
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
            {onlyGoodDays ? t.site['tide.showOnlyGoodDays'] : t.site['tide.highlightGoodDays']}
          </button>
        </div>

        <div
          className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12"
          role="tablist"
          aria-label={t.site['tide.monthSelector']}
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
            <p className="text-xs font-medium text-[#2E541A]">{t.tide.goodDaysSummary}</p>
            <p className="mt-0.5 font-display text-xl font-bold text-[#2E541A] tabular-nums-data">
              {numberOfGoodDays}
            </p>
          </div>
          <div className="rounded-2xl bg-[#EDF5F6] px-4 py-3">
            <p className="text-xs font-medium text-[#016874]">{t.tide.lowestLow}</p>
            <p className="mt-0.5 font-display text-xl font-bold text-[#016874] tabular-nums-data">
              {stats.lowest ? `${formatHeight(stats.lowest.height, locale)} (${t.site['tide.dayShort']} ${String(stats.lowest.day).padStart(2, '0')})` : '--'}
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF8F4] px-4 py-3">
            <p className="text-xs font-medium text-[#4A656D]">{t.tide.highestHigh}</p>
            <p className="mt-0.5 font-display text-xl font-bold text-[#0D2B33] tabular-nums-data">
              {stats.highest ? `${formatHeight(stats.highest.height, locale)} (${t.site['tide.dayShort']} ${String(stats.highest.day).padStart(2, '0')})` : '--'}
            </p>
          </div>
        </div>
      </div>

      {/* Painel do dia selecionado / Maré de hoje */}
      {activeDay && activeDay.events.length > 0 && (
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#018695]/25 bg-gradient-to-r from-[#073840] to-[#018695] p-3.5 text-white shadow-lg sm:flex-row sm:items-center sm:gap-4 sm:p-4 lg:sticky lg:top-[70px] lg:z-20 lg:rounded-3xl lg:p-5">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#F6C86E]" />
              {activeDay.dateISO === today.dateISO ? t.tide.todayTide : t.tide.selectedDay} {String(activeDay.day).padStart(2, '0')} {monthLabel} {selectedYear}
            </div>
            <div className="mt-2 grid grid-cols-4 gap-1.5 sm:mt-2.5 sm:flex sm:flex-wrap sm:gap-2">
              {activeDay.events.map((ev) => (
                <span
                  key={`${ev.time}-${ev.type}`}
                  className="inline-flex flex-col items-center justify-center gap-0.5 rounded-lg bg-white/12 px-1 py-1.5 text-center text-[11px] leading-tight font-semibold backdrop-blur-sm tabular-nums-data sm:flex-row sm:gap-1.5 sm:rounded-xl sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  {ev.type === 'alta' ? (
                    <ArrowUp className="h-3 w-3 shrink-0 text-[#FF9B96] sm:h-3.5 sm:w-3.5" />
                  ) : (
                    <ArrowDown className="h-3 w-3 shrink-0 text-[#9AE374] sm:h-3.5 sm:w-3.5" />
                  )}
                  <span className="whitespace-nowrap">
                    {ev.time} · {formatHeight(ev.height, locale)}
                  </span>
                </span>
              ))}
            </div>
          </div>

          <a
            href={buildWhatsAppUrl(getSelectedDayGreeting(activeDay))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#DC8D0C] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:bg-[#B97306] sm:w-auto sm:rounded-2xl sm:px-5 sm:py-3 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            {t.site['tide.bookSelectedDay']}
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
          {t.site['tide.errorLoading'].replace('{month}', monthLabel).replace('{year}', String(selectedYear))}
        </div>
      ) : (
        <div className="rounded-3xl border border-[#0D2B33]/10 bg-white p-4 shadow-sm sm:p-6">
          <div className="mb-2 grid grid-cols-7 gap-1.5 sm:mb-3 sm:gap-2.5">
            {t.tide.weekdaysShort.map((wd) => (
              <div key={wd} className="text-center text-xs font-bold uppercase tracking-wider text-[#4A656D]">
                {wd}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
            {/* Dias finais do mês anterior em tom suave no desktop */}
            {leadingPrevDays.map((prevDay) => (
              <div
                key={`prev-${prevDay}`}
                aria-hidden="true"
                className="flex aspect-square flex-col items-center justify-center rounded-xl border border-[#0D2B33]/6 bg-[#FAF8F4]/70 p-1 opacity-35 sm:aspect-auto sm:rounded-2xl sm:p-3 lg:items-stretch lg:justify-between"
              >
                <span className="font-display text-sm font-bold text-[#4A656D] tabular-nums-data sm:text-base">
                  {String(prevDay).padStart(2, '0')}
                </span>
                <span className="hidden text-[10px] font-medium text-[#4A656D] lg:block">{t.tide.previousMonth}</span>
              </div>
            ))}

            {daySummaries.map((dayItem) => {
              const isToday = dayItem.dateISO === today.dateISO;
              const isSelected = activeDay?.dateISO === dayItem.dateISO;
              const isExpanded = selectedDay?.dateISO === dayItem.dateISO;
              const hasGood = Boolean(dayItem.goodWindow);
              const dimmed = onlyGoodDays && !hasGood;

              return (
                <button
                  key={dayItem.dateISO}
                  type="button"
                  onClick={() => handleDayClick(dayItem)}
                  aria-expanded={isExpanded}
                  aria-controls={isExpanded ? 'mobile-tide-day-modal' : undefined}
                  aria-label={`${String(dayItem.day).padStart(2, '0')} ${monthLabel} ${selectedYear}${hasGood ? `, ${t.tide.goodPoolsShort}` : ''}`}
                  className={`group flex aspect-square flex-col items-center justify-center gap-1 rounded-xl border p-1 text-center transition sm:aspect-auto sm:items-stretch sm:justify-between sm:rounded-2xl sm:p-3 sm:text-left ${
                    isSelected
                      ? 'border-[#018695] bg-[#EDF5F6] ring-2 ring-[#018695]/25'
                      : hasGood
                        ? 'border-[#609E3D]/35 bg-[#FAF8F4] hover:border-[#609E3D]'
                        : 'border-[#0D2B33]/10 bg-white hover:border-[#018695]/40'
                  } ${dimmed ? 'opacity-35' : ''}`}
                >
                  <div>
                    <div className="flex flex-col items-center justify-between gap-1 sm:flex-row">
                      <span className="font-display text-sm font-bold text-[#0D2B33] tabular-nums-data sm:text-base">
                        {String(dayItem.day).padStart(2, '0')}
                      </span>
                      <div className="hidden items-center gap-1 sm:flex">
                        {isToday && (
                          <span className="rounded-full bg-[#DC8D0C] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                            {t.tide.today}
                          </span>
                        )}
                        {dayItem.goodWindow && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#609E3D] px-2 py-0.5 text-[10px] font-bold text-white tabular-nums-data">
                            <CheckCircle2 className="h-2.5 w-2.5" />
                            {dayItem.goodWindow.time}
                          </span>
                        )}
                      </div>
                      {(isToday || hasGood) && (
                        <span
                          aria-hidden="true"
                          className={`h-1 w-1 rounded-full sm:hidden ${
                            hasGood ? 'bg-[#609E3D]' : 'bg-[#DC8D0C]'
                          }`}
                        />
                      )}
                    </div>

                    <div className="mt-2 hidden h-11 w-full lg:block">
                      <TideCurveSvg events={dayItem.events} domain={domain} height={44} />
                    </div>
                  </div>

                  <ul className="mt-2 hidden space-y-1 lg:block">
                    {dayItem.events.map((ev) => (
                      <li
                        key={`${dayItem.day}-${ev.time}`}
                        title={t.site[FLAG_STYLES[ev.flag].labelKey]}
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
                        <span className="font-bold">{formatHeight(ev.height, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}

            {trailingNextDays > 0 &&
              Array.from({ length: trailingNextDays }, (_, index) => (
                <div
                  key={`next-${index}`}
                  aria-hidden="true"
                  className="aspect-square rounded-xl sm:rounded-2xl"
                />
              ))}

          </div>
        </div>
      )}

      {selectedDay && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm lg:hidden"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedDay(null);
          }}
        >
          <div
            id="mobile-tide-day-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-tide-day-title"
            className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-3xl bg-gradient-to-br from-[#073840] to-[#018695] p-5 text-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-white/75">{t.tide.dayTableTitle}</p>
                <h2 id="mobile-tide-day-title" className="mt-0.5 font-display text-lg font-bold">
                  {new Intl.DateTimeFormat(locale === 'pt' ? 'pt-BR' : locale, {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  }).format(new Date(selectedYear, selectedMonth - 1, selectedDay.day))}
                </h2>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedDay(null)}
                aria-label={t.tide.closeTable}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {selectedDay.events.length > 0 ? (
              <>
                <div className="mt-4 space-y-2">
                  {selectedDay.events.map((ev) => (
                    <div
                      key={`${ev.time}-${ev.type}`}
                      className="flex items-center justify-between rounded-xl bg-white/12 px-4 py-3 text-sm font-semibold tabular-nums-data"
                    >
                      <span className="inline-flex items-center gap-2">
                        {ev.type === 'alta' ? (
                          <ArrowUp className="h-4 w-4 text-[#FF9B96]" />
                        ) : (
                          <ArrowDown className="h-4 w-4 text-[#9AE374]" />
                        )}
                        {`${locale === 'en' ? 'Tide' : locale === 'es' ? 'Marea' : 'Maré'} ${t.site[`tide.${ev.type === 'alta' ? 'high' : 'low'}`]}`}
                      </span>
                      <span>{ev.time} · {formatHeight(ev.height, locale)}</span>
                    </div>
                  ))}
                </div>

                <a
                  href={buildWhatsAppUrl(getSelectedDayGreeting(selectedDay))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#DC8D0C] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#B97306]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  {t.site['tide.bookSelectedDay']}
                </a>
              </>
            ) : (
              <p className="mt-4 rounded-xl bg-white/12 px-4 py-3 text-sm text-white/85">
                {t.site['tide.noEvents']}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
