import type { TideEvent } from '../../hooks/useTideData';

interface TideCurveSvgProps {
  events: TideEvent[];
  domain: { lo: number; hi: number };
  height?: number;
}

const PAD_TOP = 6;
const PAD_BOTTOM = 4;
const VIEW_W = 120;

const DOT_FILL: Record<TideEvent['flag'], string> = {
  baixa_boa: '#609E3D',
  baixa_ruim: '#DC8D0C',
  alta: '#D9534F',
};

export function TideCurveSvg({ events, domain, height = 46 }: TideCurveSvgProps) {
  if (events.length < 2) return null;

  const yMin = PAD_TOP;
  const yMax = height - PAD_BOTTOM;
  const span = Math.max(1, yMax - yMin);
  const clampY = (y: number) => Math.max(yMin, Math.min(yMax, y));

  const pts = events.map((ev) => {
    const x = (ev.minutes / 1440) * VIEW_W;
    const norm = (ev.height - domain.lo) / Math.max(0.2, domain.hi - domain.lo);
    const y = yMax - norm * span;
    return [x, clampY(y)] as const;
  });

  const first = pts[0];
  const second = pts[1];
  const last = pts[pts.length - 1];
  const prev = pts[pts.length - 2];

  const y0 = first[1] + (first[1] - second[1]) * (first[0] / Math.max(1, second[0] - first[0]));
  const yF = last[1] + (last[1] - prev[1]) * ((VIEW_W - last[0]) / Math.max(1, last[0] - prev[0]));

  const all: Array<readonly [number, number]> = [[0, clampY(y0)], ...pts, [VIEW_W, clampY(yF)]];

  let pathD = `M ${all[0][0].toFixed(1)} ${all[0][1].toFixed(1)}`;
  for (let i = 1; i < all.length; i++) {
    const p = all[i];
    const q = all[i - 1];
    const cx = (q[0] + p[0]) / 2;
    pathD += ` C ${cx.toFixed(1)} ${q[1].toFixed(1)}, ${cx.toFixed(1)} ${p[1].toFixed(1)}, ${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
  }

  return (
    <svg
      viewBox={`0 0 ${VIEW_W} ${height}`}
      preserveAspectRatio="none"
      className="h-full w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="tideAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#018695" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#018695" stopOpacity="0.02" />
        </linearGradient>
      </defs>

      {events.map((ev, idx) => {
        if (ev.flag !== 'baixa_boa') return null;
        const x = (ev.minutes / 1440) * VIEW_W;
        return (
          <rect
            key={`${ev.time}-${idx}`}
            x={Math.max(0, x - 9).toFixed(1)}
            y="0"
            width="18"
            height={height}
            rx="2"
            fill="rgba(96, 158, 61, 0.16)"
          />
        );
      })}

      <path d={`${pathD} L ${VIEW_W} ${height} L 0 ${height} Z`} fill="url(#tideAreaGrad)" />
      <path d={pathD} fill="none" stroke="#018695" strokeWidth="1.9" strokeLinecap="round" />

      {pts.map(([x, y], idx) => (
        <circle
          key={`${events[idx].time}-${idx}`}
          cx={x.toFixed(1)}
          cy={y.toFixed(1)}
          r="2.6"
          fill={DOT_FILL[events[idx].flag]}
          stroke="#FFFFFF"
          strokeWidth="0.9"
        />
      ))}
    </svg>
  );
}
