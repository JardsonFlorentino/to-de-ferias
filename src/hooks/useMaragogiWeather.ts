import { useEffect, useState } from 'react';
import { BRAND } from '../data/brand';

export type WeatherConditionKey =
  | 'clear'
  | 'partly_cloudy'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'storm';

export interface MaragogiWeather {
  temperatureC: number | null;
  windKmh: number | null;
  conditionKey: WeatherConditionKey;
}

let cachedWeather: MaragogiWeather | null = null;
let weatherPromise: Promise<MaragogiWeather | null> | null = null;

function mapOpenMeteoWeatherCode(code: unknown): WeatherConditionKey {
  const c = Number(code);
  if (Number.isNaN(c)) return 'cloudy';
  if (c === 0) return 'clear';
  if (c === 1 || c === 2) return 'partly_cloudy';
  if (c === 3) return 'cloudy';
  if (c === 45 || c === 48) return 'fog';
  if ([51, 53, 55, 56, 57].includes(c)) return 'drizzle';
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(c)) return 'rain';
  if ([71, 73, 75, 77, 85, 86].includes(c)) return 'snow';
  if ([95, 96, 99].includes(c)) return 'storm';
  return 'cloudy';
}

async function fetchWeather(): Promise<MaragogiWeather | null> {
  if (cachedWeather) return cachedWeather;
  if (weatherPromise) return weatherPromise;

  weatherPromise = (async () => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 6500);
    try {
      const url = new URL('https://api.open-meteo.com/v1/forecast');
      url.searchParams.set('latitude', String(BRAND.coordinates.lat));
      url.searchParams.set('longitude', String(BRAND.coordinates.lng));
      url.searchParams.set('current', 'temperature_2m,weather_code,wind_speed_10m');
      url.searchParams.set('timezone', BRAND.timezone);

      const res = await fetch(url.toString(), {
        signal: controller.signal,
        headers: { accept: 'application/json' },
      });
      if (!res.ok) return null;
      const json = await res.json();
      const current = json?.current ?? {};
      const temp = Number(current.temperature_2m);
      const wind = Number(current.wind_speed_10m);
      const result: MaragogiWeather = {
        temperatureC: Number.isFinite(temp) ? temp : null,
        windKmh: Number.isFinite(wind) ? wind : null,
        conditionKey: mapOpenMeteoWeatherCode(current.weather_code),
      };
      cachedWeather = result;
      return result;
    } catch {
      return null;
    } finally {
      window.clearTimeout(timeout);
      weatherPromise = null;
    }
  })();

  return weatherPromise;
}

export function useMaragogiWeather() {
  const [weather, setWeather] = useState<MaragogiWeather | null>(cachedWeather);

  useEffect(() => {
    let active = true;
    if (cachedWeather) return;
    fetchWeather().then((res) => {
      if (active && res) setWeather(res);
    });
    return () => {
      active = false;
    };
  }, []);

  return weather;
}
