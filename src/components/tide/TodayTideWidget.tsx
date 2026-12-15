import { ArrowDown, ArrowUp, Calendar, Cloud, CloudRain, CloudSun, Sun, Waves, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatHeightPt, getMaragogiTodayParts, useTideDay } from '../../hooks/useTideData';
import { useMaragogiWeather, type WeatherConditionKey } from '../../hooks/useMaragogiWeather';
import { useT } from '../../i18n/I18nContext';
import { buildWhatsAppUrl } from '../../data/brand';

function WeatherBadgeIcon({ condition }: { condition: WeatherConditionKey }) {
  if (condition === 'clear') return <Sun className="h-4 w-4 text-[#DC8D0C]" />;
  if (condition === 'partly_cloudy') return <CloudSun className="h-4 w-4 text-[#DC8D0C]" />;
  if (condition === 'rain' || condition === 'drizzle' || condition === 'storm') {
    return <CloudRain className="h-4 w-4 text-[#018695]" />;
  }
  return <Cloud className="h-4 w-4 text-[#4A656D]" />;
}

export function TodayTideWidget() {
  const { t } = useT();
  const today = getMaragogiTodayParts();
  const { summary, loading } = useTideDay(today.dateISO);
  const weather = useMaragogiWeather();

  const formattedDate = `${String(today.day).padStart(2, '0')}/${String(today.month).padStart(2, '0')}/${today.year}`;

  return (
    <div className="rounded-3xl border border-white/25 bg-white/95 p-5 text-[#0D2B33] shadow-2xl shadow-[#073840]/25 backdrop-blur-md sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#0D2B33]/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#018695]/10 px-2.5 py-1 text-xs font-semibold text-[#018695]">
            <Waves className="h-3.5 w-3.5" />
            Maré &amp; Clima Hoje
          </span>
          <h2 className="mt-1.5 font-display text-lg font-bold text-[#0D2B33]">
            Maragogi · {formattedDate}
          </h2>
        </div>

        {weather && (
          <div className="flex items-center gap-2 rounded-2xl bg-[#FAF8F4] px-3 py-2 text-xs font-medium text-[#0D2B33]">
            <WeatherBadgeIcon condition={weather.conditionKey} />
            <span className="tabular-nums-data font-bold">
              {weather.temperatureC != null ? `${Math.round(weather.temperatureC)}°C` : '--'}
            </span>
            {weather.windKmh != null && (
              <span className="inline-flex items-center gap-1 text-[#4A656D]">
                <Wind className="h-3 w-3" />
                {Math.round(weather.windKmh)} km/h
              </span>
            )}
          </div>
        )}
      </div>

      <div className="mt-4">
        {loading ? (
          <div className="h-24 animate-pulse rounded-2xl bg-[#EDF5F6]" />
        ) : (
          <>
            <div
              className={`rounded-2xl border px-3.5 py-2.5 text-xs font-medium ${
                summary.goodWindow
                  ? 'border-[#609E3D]/30 bg-[#609E3D]/10 text-[#2E541A]'
                  : 'border-[#DC8D0C]/30 bg-[#DC8D0C]/10 text-[#7C4D02]'
              }`}
            >
              {summary.goodWindow ? (
                <span>
                  <strong>Ótima janela para piscinas naturais hoje:</strong> maré baixa às{' '}
                  <strong className="tabular-nums-data">{summary.goodWindow.time}</strong> (
                  <span className="tabular-nums-data">{formatHeightPt(summary.goodWindow.height)}</span>).
                </span>
              ) : (
                <span>
                  Hoje os horários são ideais para <strong>passeio panorâmico pela orla</strong> e bancos de areia.
                </span>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {summary.events.slice(0, 4).map((ev) => {
                const isGood = ev.flag === 'baixa_boa';
                const isHigh = ev.type === 'alta';
                return (
                  <div
                    key={`${ev.time}-${ev.type}`}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-xs ${
                      isGood
                        ? 'border-[#609E3D]/35 bg-[#609E3D]/8 text-[#2E541A]'
                        : isHigh
                          ? 'border-[#D9534F]/25 bg-[#D9534F]/8 text-[#8D2824]'
                          : 'border-[#DC8D0C]/30 bg-[#DC8D0C]/8 text-[#7C4D02]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      {isHigh ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />}
                      {isHigh ? t.topbar.tideHigh : t.topbar.tideLow}
                    </span>
                    <span className="tabular-nums-data font-bold">
                      {ev.time} <span className="font-normal opacity-80">({formatHeightPt(ev.height)})</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
        <Link
          to="/tabua-de-mares"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#018695] hover:text-[#016874]"
        >
          <Calendar className="h-3.5 w-3.5" />
          Ver tábua completa
        </Link>
        <a
          href={buildWhatsAppUrl(
            `Olá! Vi a tábua de marés de hoje (${formattedDate}) no site da Tô de Férias Turismo e quero consultar um passeio de lancha.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-[#609E3D] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#4B7E2E]"
        >
          Consultar vaga hoje
        </a>
      </div>
    </div>
  );
}
