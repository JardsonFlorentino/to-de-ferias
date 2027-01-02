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
  const primaryTide = summary.goodWindow ?? summary.lowestTide ?? summary.events[0] ?? null;
  const isGoodTide = primaryTide?.flag === 'baixa_boa';

  return (
    <div className="border-b border-white/10 bg-[#073840] text-[12px] text-white/95">
      {/* Mobile: resumo limpo em 1 linha sem texto cortado */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 sm:hidden">
        <div className="flex min-w-0 items-center gap-1.5 truncate text-[11px] tabular-nums-data">
          <Waves className="h-3.5 w-3.5 shrink-0 text-[#8CE6EF]" />

          {loading ? (
            <span className="text-white/75">{t.topbar.loadingTides}</span>
          ) : primaryTide ? (
            <span className="inline-flex min-w-0 items-center gap-1 truncate">
              {primaryTide.type === 'alta' ? (
                <ArrowUp className="h-3 w-3 shrink-0 text-[#FF9B96]" />
              ) : (
                <ArrowDown
                  className={`h-3 w-3 shrink-0 ${isGoodTide ? 'text-[#9AE374]' : 'text-[#F6C86E]'}`}
                />
              )}
              <strong className={`font-semibold ${isGoodTide ? 'text-[#9AE374]' : 'text-white'}`}>
                {primaryTide.type === 'alta' ? t.topbar.tideHigh : t.topbar.tideLow}
              </strong>
              <span className="font-medium text-white">{primaryTide.time}</span>
              <span className="text-white/75">({formatHeight(primaryTide.height, locale)})</span>
            </span>
          ) : (
            <span className="truncate text-white/80">{t.topbar.location}</span>
          )}

          {weather?.temperatureC != null && (
            <span className="inline-flex shrink-0 items-center gap-1 text-white/90">
              <span className="text-white/35">·</span>
              <WeatherMiniIcon condition={weather.conditionKey} />
              <span className="font-semibold">{Math.round(weather.temperatureC)}°C</span>
            </span>
          )}
        </div>

        <Link
          to="/tabua-de-mares"
          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10.5px] font-bold text-[#F6C86E] shadow-sm transition hover:bg-white/25 active:scale-95"
          title={t.topbar.seeTable}
        >
          <Umbrella className="h-2.5 w-2.5" />
          <span>{t.topbar.seeTableShort}</span>
        </Link>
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
