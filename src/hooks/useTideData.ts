import { useEffect, useState } from 'react';
import { BRAND } from '../data/brand';

export type TideFlag = 'baixa_boa' | 'baixa_ruim' | 'alta';
export type TideType = 'alta' | 'baixa';

export interface RawTideEvent {
  h: string;
  a: number;
  t: TideType;
  c: TideFlag;
}

export interface TideEvent {
  time: string;
  height: number;
  type: TideType;
  flag: TideFlag;
  minutes: number;
}

export interface TideMonthData {
  local: string;
  ano: number;
  mes: number;
  dias: Record<string, RawTideEvent[]>;
}

export interface TideDaySummary {
  dateISO: string;
  year: number;
  month: number; // 1..12
  day: number;
  events: TideEvent[];
  goodWindow: TideEvent | null;
  lowestTide: TideEvent | null;
}

export const AVAILABLE_TIDE_YEARS = [2026, 2027] as const;

const monthCache = new Map<string, TideMonthData>();
const inflightRequests = new Map<string, Promise<TideMonthData | null>>();

export function timeToMinutes(hhmm: string): number {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || '').trim());
  if (!m) return NaN;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (!Number.isInteger(h) || !Number.isInteger(min) || h < 0 || h > 23 || min < 0 || min > 59) {
    return NaN;
  }
  return h * 60 + min;
}

export function formatHeight(meters: number, locale: 'pt' | 'en' | 'es' = 'pt'): string {
  const numberLocale = locale === 'pt' ? 'pt-BR' : locale;
  return `${new Intl.NumberFormat(numberLocale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(meters)}m`;
}

export function getMaragogiTodayParts(): { year: number; month: number; day: number; dateISO: string } {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: BRAND.timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
    const y = Number(get('year'));
    const m = Number(get('month'));
    const d = Number(get('day'));
    if (Number.isInteger(y) && Number.isInteger(m) && Number.isInteger(d)) {
      const mm = String(m).padStart(2, '0');
      const dd = String(d).padStart(2, '0');
      return { year: y, month: m, day: d, dateISO: `${y}-${mm}-${dd}` };
    }
  } catch {
    // Fallback para relógio local
  }
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  return {
    year: y,
    month: m,
    day: d,
    dateISO: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
  };
}

export function normalizeDayEvents(raw: RawTideEvent[] | undefined): TideEvent[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item) => item && Number.isFinite(Number(item.a)) && Number.isFinite(timeToMinutes(item.h)))
    .map((item) => ({
      time: item.h,
      height: Number(item.a),
      type: (item.t === 'alta' ? 'alta' : 'baixa') as TideType,
      flag: (['baixa_boa', 'baixa_ruim', 'alta'].includes(item.c) ? item.c : 'baixa_ruim') as TideFlag,
      minutes: timeToMinutes(item.h),
    }))
    .sort((a, b) => a.minutes - b.minutes);
}

export function computeMonthDomain(dias: Record<string, RawTideEvent[]>): { lo: number; hi: number } {
  let lo = Infinity;
  let hi = -Infinity;
  Object.values(dias || {}).forEach((list) => {
    list.forEach((ev) => {
      const val = Number(ev.a);
      if (Number.isFinite(val)) {
        if (val < lo) lo = val;
        if (val > hi) hi = val;
      }
    });
  });
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) {
    return { lo: 0, hi: 2.5 };
  }
  const pad = Math.max(0.12, (hi - lo) * 0.12);
  return { lo: lo - pad, hi: hi + pad };
}

export async function loadTideMonth(year: number, month: number): Promise<TideMonthData | null> {
  const key = `${year}-${String(month).padStart(2, '0')}`;
  const cached = monthCache.get(key);
  if (cached) return cached;

  const existing = inflightRequests.get(key);
  if (existing) return existing;

  const req = (async () => {
    try {
      const res = await fetch(`/data/mares/${key}.json`);
      if (!res.ok) return null;
      const json = (await res.json()) as TideMonthData;
      if (json && json.dias) {
        monthCache.set(key, json);
        return json;
      }
      return null;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(key);
    }
  })();

  inflightRequests.set(key, req);
  return req;
}

export function useTideMonth(year: number, month: number) {
  const [data, setData] = useState<TideMonthData | null>(() => {
    const key = `${year}-${String(month).padStart(2, '0')}`;
    return monthCache.get(key) ?? null;
  });
  const [loading, setLoading] = useState<boolean>(!data);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    const key = `${year}-${String(month).padStart(2, '0')}`;
    const cached = monthCache.get(key);
    if (cached) {
      setData(cached);
      setLoading(false);
      setError(false);
      return;
    }
    setLoading(true);
    setError(false);
    loadTideMonth(year, month).then((res) => {
      if (!active) return;
      if (res) {
        setData(res);
        setError(false);
      } else {
        setData(null);
        setError(true);
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [year, month]);

  return { data, loading, error };
}

export function buildDaySummary(year: number, month: number, day: number, monthData: TideMonthData | null): TideDaySummary {
  const events = normalizeDayEvents(monthData?.dias?.[String(day)]);
  const goodWindow = events.find((e) => e.flag === 'baixa_boa') ?? null;
  const lows = events.filter((e) => e.type === 'baixa');
  const lowestTide = lows.reduce<TideEvent | null>((best, cur) => (!best || cur.height < best.height ? cur : best), null);
  return {
    dateISO: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    year,
    month,
    day,
    events,
    goodWindow,
    lowestTide,
  };
}

export function useTideDay(dateISO?: string) {
  const today = getMaragogiTodayParts();
  const targetISO = dateISO || today.dateISO;
  const parsed = /^(\d{4})-(\d{2})-(\d{2})$/.exec(targetISO);
  const year = parsed ? Number(parsed[1]) : today.year;
  const month = parsed ? Number(parsed[2]) : today.month;
  const day = parsed ? Number(parsed[3]) : today.day;

  const { data, loading, error } = useTideMonth(year, month);
  const summary = buildDaySummary(year, month, day, data);

  return { summary, loading, error };
}

export function useUpcomingTides(daysCount = 7) {
  const [days, setDays] = useState<TideDaySummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const today = getMaragogiTodayParts();
    const baseDate = new Date(Date.UTC(today.year, today.month - 1, today.day, 12, 0, 0));

    const targets: Array<{ year: number; month: number; day: number }> = [];
    const uniqueMonths = new Map<string, { year: number; month: number }>();

    for (let i = 0; i < daysCount; i++) {
      const d = new Date(baseDate.getTime() + i * 86400000);
      const y = d.getUTCFullYear();
      const m = d.getUTCMonth() + 1;
      const dayNum = d.getUTCDate();
      targets.push({ year: y, month: m, day: dayNum });
      uniqueMonths.set(`${y}-${m}`, { year: y, month: m });
    }

    Promise.all(
      Array.from(uniqueMonths.values()).map(async ({ year, month }) => ({
        key: `${year}-${month}`,
        data: await loadTideMonth(year, month),
      }))
    ).then((results) => {
      if (!active) return;
      const byKey = new Map(results.map((r) => [r.key, r.data]));
      const summaries = targets.map(({ year, month, day }) =>
        buildDaySummary(year, month, day, byKey.get(`${year}-${month}`) ?? null)
      );
      setDays(summaries);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [daysCount]);

  return { days, loading };
}
