import { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUp, Cloud, CloudRain, CloudSun, Sun, Umbrella, Waves, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatHeight, getMaragogiTodayParts, useTideDay } from '../../hooks/useTideData';
import { useMaragogiWeather, type WeatherConditionKey } from '../../hooks/useMaragogiWeather';
import { useT } from '../../i18n/I18nContext';

function WeatherMiniIcon({ condition }: { condition: WeatherConditionKey }) {
  if (condition === 'clear') return <Sun className="h-3.5 w-3.5 text-[#F6C86E]" />;
  if (condition === 'partly_cloudy') return <CloudSun className="h-3.5 w-3.5 text-[#F6C86E]" />;
  if (condition === 'rain' || condition === 'drizzle' || condition === 'storm') {
    return <CloudRain className="h-3.5 w-3.5 text-[#88DCE6]" />;
  }
  return <Cloud className="h-3.5 w-3.5 text-white/85" />;
}

export function LiveTopBar() {
  const { t, locale } = useT();
  const today = getMaragogiTodayParts();
  const { summary, loading } = useTideDay(today.dateISO);
  const weather = useMaragogiWeather();
  const weatherLabel = weather ? t.weather[weather.conditionKey] : '';

  // Referências para o letreiro contínuo interativo no mobile
  const tickerRef = useRef<HTMLDivElement>(null);
  const isInteractingRef = useRef(false);
  const resumeTimeoutRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftStartRef = useRef(0);

  // Efeito de rolagem contínua suave (marquee infinito) no mobile
  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;

    let animId: number;
    let currentPos = el.scrollLeft;
    const speed = 0.35; // Velocidade calma, suave e confortável (~21px/s)

    const step = () => {
      if (!isInteractingRef.current && el) {
        currentPos += speed;
        // Ao ultrapassar a metade (ciclo duplicado), reposiciona sem quebra visual
        const half = el.scrollWidth / 2;
        if (half > 0 && currentPos >= half) {
          currentPos -= half;
        } else if (currentPos <= 0 && half > 0) {
          currentPos += half;
        }
        el.scrollLeft = currentPos;
      } else if (el) {
        // Sincroniza a posição quando o usuário arrasta manualmente
        currentPos = el.scrollLeft;
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animId);
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, [summary.events.length]);

  const pauseTicker = () => {
    isInteractingRef.current = true;
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
  };

  const resumeTickerWithDelay = (delayMs = 2500) => {
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
    }
    resumeTimeoutRef.current = window.setTimeout(() => {
      isInteractingRef.current = false;
      isDraggingRef.current = false;
    }, delayMs);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    pauseTicker();
    isDraggingRef.current = true;
    startXRef.current = e.pageX - (tickerRef.current?.offsetLeft || 0);
    scrollLeftStartRef.current = tickerRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !tickerRef.current) return;
    const x = e.pageX - (tickerRef.current.offsetLeft || 0);
    const walk = (x - startXRef.current) * 1.4;
    tickerRef.current.scrollLeft = scrollLeftStartRef.current - walk;
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
    resumeTickerWithDelay(2200);
  };

  // Renderizador de um ciclo do conteúdo do letreiro
  const renderTickerCycle = (keyPrefix: string) => (
    <div key={keyPrefix} className="inline-flex shrink-0 items-center gap-3 pr-8 text-[11px] tabular-nums-data select-none">
      <span className="font-bold text-[#8CE6EF]">{t.topbar.tideToday}</span>

      {loading ? (
        <span className="text-white/70">{t.topbar.loadingTides}</span>
      ) : summary.events.length > 0 ? (
        summary.events.slice(0, 4).map((ev, idx) => {
          const isBest = ev.flag === 'baixa_boa';
          return (
            <span key={`${keyPrefix}-ev-${idx}`} className="inline-flex items-center gap-1">
              {ev.type === 'alta' ? (
                <ArrowUp className="h-3 w-3 shrink-0 text-[#FF9B96]" />
              ) : (
                <ArrowDown
                  className={`h-3 w-3 shrink-0 ${isBest ? 'text-[#9AE374]' : 'text-[#F6C86E]'}`}
                />
              )}
              <strong className={`font-semibold ${isBest ? 'text-[#9AE374]' : 'text-white'}`}>
                {ev.type === 'alta' ? t.topbar.tideHigh : t.topbar.tideLow}
              </strong>
              <span className="text-white font-medium">{ev.time}</span>
              <span className="text-white/75 text-[10px]">({formatHeight(ev.height, locale)})</span>
              {isBest && (
                <span className="rounded bg-[#9AE374]/20 border border-[#9AE374]/40 px-1 py-0.2 text-[8.5px] font-bold text-[#9AE374]">
                  ★ {t.topbar.poolsShort}
                </span>
              )}
              <span className="text-white/30 ml-1.5">•</span>
            </span>
          );
        })
      ) : (
        <span className="text-white/80">{t.topbar.location}</span>
      )}

      {weather && (
        <span className="inline-flex items-center gap-1 text-white/90">
          <WeatherMiniIcon condition={weather.conditionKey} />
          {weather.temperatureC != null && (
            <span className="font-semibold">{Math.round(weather.temperatureC)}°C</span>
          )}
          {weatherLabel && <span className="text-white/70">· {weatherLabel}</span>}
          <span className="text-white/30 ml-1.5">•</span>
        </span>
      )}
    </div>
  );

  return (
    <div className="border-b border-white/10 bg-[#073840] text-[12px] text-white/95">
      {/* Mobile: Letreiro Contínuo Estilo Ticker com Touch Drag & Pause (sem setas) */}
      <div className="relative mx-auto flex max-w-7xl items-center overflow-hidden px-2 py-1.5 sm:hidden">
        {/* Ícone fixo à esquerda com leve fade */}
        <div className="relative z-10 flex shrink-0 items-center pr-2 bg-gradient-to-r from-[#073840] via-[#073840] to-transparent">
          <Waves className="h-3.5 w-3.5 text-[#8CE6EF]" />
        </div>

        {/* Letreiro que corre continuamente e permite segurar e arrastar com o dedo ou mouse */}
        <div
          ref={tickerRef}
          onTouchStart={pauseTicker}
          onTouchEnd={() => resumeTickerWithDelay(2500)}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className="flex min-w-0 flex-1 items-center overflow-x-auto no-scrollbar whitespace-nowrap touch-pan-x cursor-grab active:cursor-grabbing select-none"
        >
          {/* Duplicado 2x para transição suave de loop infinito contínuo */}
          {renderTickerCycle('cycle-1')}
          {renderTickerCycle('cycle-2')}
        </div>

        {/* Botão Tábua fixo à direita com fade suave */}
        <div className="relative z-10 flex shrink-0 items-center pl-2 bg-gradient-to-l from-[#073840] via-[#073840] to-transparent">
          <Link
            to="/tabua-de-mares"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10.5px] font-bold text-[#F6C86E] transition hover:bg-white/25 active:scale-95 shadow-sm"
            title={t.topbar.seeTable}
          >
            <Umbrella className="h-2.5 w-2.5" />
            <span>{t.topbar.seeTableShort}</span>
          </Link>
        </div>
      </div>

      {/* Tablet / Desktop: barra completa tradicional */}
      <div className="mx-auto hidden max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1.5 px-6 py-2 sm:flex">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#8CE6EF]">
            <Waves className="h-3.5 w-3.5" />
            <span>{t.topbar.tideToday}</span>
          </span>

          {loading ? (
            <span className="text-white/75">{t.topbar.loading}</span>
          ) : summary.events.length > 0 ? (
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 tabular-nums-data">
              {summary.events.slice(0, 4).map((ev, idx) => (
                <span key={`${ev.time}-${idx}`} className="inline-flex items-center gap-1">
                  {ev.type === 'alta' ? (
                    <ArrowUp className="h-3 w-3 text-[#FF9B96]" />
                  ) : (
                    <ArrowDown
                      className={`h-3 w-3 ${
                        ev.flag === 'baixa_boa' ? 'text-[#9AE374]' : 'text-[#F6C86E]'
                      }`}
                    />
                  )}
                  <strong className="font-semibold text-white">
                    {ev.type === 'alta' ? t.topbar.tideHigh : t.topbar.tideLow}
                  </strong>
                  <span>{ev.time}</span>
                  <span className="text-white/75">({formatHeight(ev.height, locale)})</span>
                  {idx < Math.min(summary.events.length, 4) - 1 && (
                    <span className="ml-1 text-white/30">•</span>
                  )}
                </span>
              ))}
            </div>
          ) : (
            <span className="text-white/80">{t.topbar.fallbackTide}</span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          {weather && (
            <div className="inline-flex items-center gap-2 text-white/90 tabular-nums-data">
              <WeatherMiniIcon condition={weather.conditionKey} />
              {weather.temperatureC != null && (
                <span className="font-semibold">{Math.round(weather.temperatureC)}°C</span>
              )}
              {weatherLabel && <span className="hidden md:inline text-white/75">· {weatherLabel}</span>}
              {weather.windKmh != null && (
                <span className="inline-flex items-center gap-1 text-white/75">
                  <Wind className="h-3 w-3" />
                  {Math.round(weather.windKmh)} km/h
                </span>
              )}
            </div>
          )}

          <Link
            to="/tabua-de-mares"
            className="inline-flex items-center gap-1 rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-[#F6C86E] transition hover:bg-white/20"
          >
            <Umbrella className="h-3 w-3" />
            {t.topbar.seeTable}
          </Link>
        </div>
      </div>
    </div>
  );
}
