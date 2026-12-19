import { Lock } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  XAUUSD_CANDLES,
  XAUUSD_STRUCTURES,
  XAUUSD_TRADE_PLAN,
  XAUUSD_ZONES,
} from '../data/tradingChartData';

interface TradingSpotlightPreviewProps {
  mode?: 'combined' | 'journal' | 'chart';
  liveUrl: string;
}

const COMPACT_CANDLES = XAUUSD_CANDLES.slice(8);
const FIRST_IDX = COMPACT_CANDLES[0]?.index ?? 8;
const LAST_IDX = COMPACT_CANDLES[COMPACT_CANDLES.length - 1]?.index ?? 43;
const MIN_P = 2629;
const MAX_P = 2665;

function getPreviewPalette(isDark: boolean) {
  return {
    bg: isDark ? '#0A0A0A' : '#F7F7F7',
    fgPrimary: isDark ? '#FFFFFF' : '#000000',
    fgMid: isDark ? '#D4D4D4' : '#404040',
    fgMuted: isDark ? '#A3A3A3' : '#525252',
    fgSubtle: isDark ? '#737373' : '#737373',
    grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)',
    axisText: isDark ? 'rgba(163,163,163,0.72)' : 'rgba(82,82,82,0.85)',
    obFill: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
    obStroke: isDark ? 'rgba(255,255,255,0.36)' : 'rgba(0,0,0,0.34)',
    fvgFill: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.03)',
    fvgStroke: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
    tpLine: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.8)',
    enLine: isDark ? 'rgba(212,212,212,0.7)' : 'rgba(64,64,64,0.7)',
    slLine: isDark ? 'rgba(115,115,115,0.8)' : 'rgba(115,115,115,0.8)',
    riskFill: isDark ? 'rgba(115,115,115,0.12)' : 'rgba(115,115,115,0.10)',
    riskStroke: isDark ? 'rgba(163,163,163,0.32)' : 'rgba(82,82,82,0.32)',
    bearFill: isDark ? '#262626' : '#D4D4D4',
    bearStroke: isDark ? '#737373' : '#525252',
    thumbBear: isDark ? '#404040' : '#A3A3A3',
  };
}

export function TradingSpotlightThumb() {
  const { theme } = useTheme();
  const p = getPreviewPalette(theme === 'dark');
  const w = 80;
  const h = 64;
  const subset = XAUUSD_CANDLES.slice(8, 36);
  const step = (w - 12) / subset.length;
  const toY = (price: number) => h - 8 - ((price - MIN_P) / (MAX_P - MIN_P)) * (h - 16);

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
      className="h-full w-full bg-[var(--bg-secondary)]"
    >
      <rect x="0" y="0" width={w} height={h} fill={p.bg} />
      <rect
        x="4"
        y={toY(2636.2)}
        width={w - 8}
        height={Math.max(4, toY(2631.4) - toY(2636.2))}
        fill={p.obFill}
      />
      {subset.map((c, i) => {
        const cx = 6 + i * step + step / 2;
        const bull = c.close >= c.open;
        const top = Math.min(toY(c.open), toY(c.close));
        const bodyH = Math.max(1.5, Math.abs(toY(c.close) - toY(c.open)));
        return (
          <g key={c.index}>
            <line
              x1={cx}
              y1={toY(c.high)}
              x2={cx}
              y2={toY(c.low)}
              stroke={bull ? p.fgPrimary : p.bearStroke}
              strokeWidth={0.9}
            />
            <rect
              x={cx - 0.9}
              y={top}
              width={1.8}
              height={bodyH}
              fill={bull ? p.fgPrimary : p.thumbBear}
            />
          </g>
        );
      })}
    </svg>
  );
}

export function TradingSpotlightPreview({
  mode = 'combined',
  liveUrl,
}: TradingSpotlightPreviewProps) {
  const { theme } = useTheme();
  const p = getPreviewPalette(theme === 'dark');
  const svgW = 500;
  const svgH = mode === 'chart' ? 280 : 210;
  const pad = { top: 18, right: 56, bottom: 20, left: 10 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;
  const stepX = plotW / COMPACT_CANDLES.length;
  const bodyW = Math.max(4.5, stepX * 0.56);

  const toX = (globalIdx: number) =>
    pad.left + (globalIdx - FIRST_IDX) * stepX + stepX / 2;
  const toY = (price: number) =>
    pad.top + plotH - ((price - MIN_P) / (MAX_P - MIN_P)) * plotH;

  return (
    <div className="relative z-10 flex h-full w-full flex-col justify-center gap-3.5 px-4 pb-12 pt-14 sm:px-6">
      {/* Compact Illustrative XAUUSD Candlestick Chart */}
      {(mode === 'combined' || mode === 'chart') && (
        <div className="overflow-hidden rounded-md bg-[var(--bg-secondary)] p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-xs font-bold text-[var(--fg-primary)]">
                XAUUSD · H1
              </span>
              <span className="font-mono text-[11px] text-[var(--fg-secondary)]">
                CHoCH · BOS · OB · FVG
              </span>
            </div>
            <span className="text-[11px] text-[var(--fg-muted)]">
              Illustrative Market Analysis
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            role="img"
            aria-label="Illustrative XAUUSD candlestick chart showing CHoCH, BOS, Order Block, FVG, Entry, Stop Loss and Take Profit"
            className="block h-auto w-full"
          >
            {[2634, 2644, 2654, 2662].map((tick) => {
              const y = toY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    y1={y}
                    x2={svgW - pad.right}
                    y2={y}
                    stroke={p.grid}
                    strokeWidth={1}
                  />
                  <text
                    x={svgW - pad.right + 6}
                    y={y + 3.5}
                    fill={p.axisText}
                    fontSize={10}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {XAUUSD_ZONES.map((zone) => {
              const sx = toX(Math.max(FIRST_IDX, zone.startIndex)) - stepX * 0.4;
              const ex = toX(Math.min(LAST_IDX, zone.endIndex)) + stepX * 0.4;
              const ty = toY(zone.topPrice);
              const by = toY(zone.bottomPrice);
              const isOb = zone.kind === 'OB';
              return (
                <g key={zone.id}>
                  <rect
                    x={sx}
                    y={ty}
                    width={Math.max(10, ex - sx)}
                    height={Math.max(4, by - ty)}
                    fill={isOb ? p.obFill : p.fvgFill}
                    stroke={isOb ? p.obStroke : p.fvgStroke}
                    strokeWidth={1}
                    strokeDasharray={isOb ? undefined : '3 3'}
                    rx={2}
                  />
                  <text
                    x={ex - 6}
                    y={ty + 11}
                    textAnchor="end"
                    fill={isOb ? p.fgPrimary : p.fgMuted}
                    fontSize={9.5}
                    fontWeight={600}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {zone.kind}
                  </text>
                </g>
              );
            })}

            {/* Entry / SL / TP Schematic */}
            {(() => {
              const sx = toX(XAUUSD_TRADE_PLAN.startIndex);
              const ex = toX(XAUUSD_TRADE_PLAN.endIndex) + stepX * 0.4;
              const ey = toY(XAUUSD_TRADE_PLAN.entryPrice);
              const sy = toY(XAUUSD_TRADE_PLAN.stopLossPrice);
              const ty = toY(XAUUSD_TRADE_PLAN.takeProfitPrice);
              return (
                <g>
                  <rect
                    x={sx}
                    y={ty}
                    width={Math.max(10, ex - sx)}
                    height={Math.max(4, ey - ty)}
                    fill={p.obFill}
                    stroke={p.obStroke}
                  />
                  <rect
                    x={sx}
                    y={ey}
                    width={Math.max(10, ex - sx)}
                    height={Math.max(4, sy - ey)}
                    fill={p.riskFill}
                    stroke={p.riskStroke}
                  />
                  <line x1={sx} y1={ty} x2={svgW - pad.right} y2={ty} stroke={p.tpLine} strokeDasharray="3 3" />
                  <line x1={sx} y1={ey} x2={svgW - pad.right} y2={ey} stroke={p.enLine} />
                  <line x1={sx} y1={sy} x2={svgW - pad.right} y2={sy} stroke={p.slLine} strokeDasharray="3 3" />
                  <text x={svgW - pad.right + 6} y={ty + 3} fill={p.fgPrimary} fontSize={9.5} fontWeight={600} fontFamily="JetBrains Mono, monospace">TP</text>
                  <text x={svgW - pad.right + 6} y={ey + 3} fill={p.fgMid} fontSize={9.5} fontWeight={600} fontFamily="JetBrains Mono, monospace">EN</text>
                  <text x={svgW - pad.right + 6} y={sy + 3} fill={p.fgSubtle} fontSize={9.5} fontWeight={600} fontFamily="JetBrains Mono, monospace">SL</text>
                </g>
              );
            })()}

            {COMPACT_CANDLES.map((c) => {
              const cx = toX(c.index);
              const bull = c.close >= c.open;
              const top = Math.min(toY(c.open), toY(c.close));
              const h = Math.max(1.8, Math.abs(toY(c.close) - toY(c.open)));
              return (
                <g key={c.index}>
                  <line
                    x1={cx}
                    y1={toY(c.high)}
                    x2={cx}
                    y2={toY(c.low)}
                    stroke={bull ? p.fgPrimary : p.bearStroke}
                    strokeWidth={1.1}
                  />
                  <rect
                    x={cx - bodyW / 2}
                    y={top}
                    width={bodyW}
                    height={h}
                    fill={bull ? p.fgPrimary : p.bearFill}
                    stroke={bull ? p.fgPrimary : p.bearStroke}
                    strokeWidth={0.7}
                    rx={0.8}
                  />
                </g>
              );
            })}

            {XAUUSD_STRUCTURES.map((s) => {
              if (s.endIndex < FIRST_IDX) return null;
              const sx = toX(Math.max(FIRST_IDX, s.startIndex));
              const ex = toX(Math.min(LAST_IDX, s.endIndex));
              const y = toY(s.price);
              const col = s.kind === 'CHoCH' ? p.fgPrimary : p.fgMuted;
              return (
                <g key={s.id}>
                  <line x1={sx} y1={y} x2={ex} y2={y} stroke={col} strokeWidth={1.3} strokeDasharray="4 3" />
                  <text
                    x={(sx + ex) / 2}
                    y={y - 5}
                    textAnchor="middle"
                    fill={col}
                    fontSize={10}
                    fontWeight={700}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {s.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Clickable Michael's Trading Journal (PIP MINIMALIST) Interface Preview */}
      {(mode === 'combined' || mode === 'journal') && (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Michael's Trading Journal (PIP MINIMALIST) in a new tab"
          className="group block overflow-hidden rounded-md bg-[var(--bg-secondary)] p-3.5 transition-colors duration-200 hover:bg-[var(--bg-elevated)] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
            <span className="font-mono text-[11px] text-[var(--fg-muted)] truncate">
              trading-journal-kappa-six.vercel.app
            </span>
            <span className="text-[11px] text-[var(--fg-secondary)] whitespace-nowrap">
              Illustrative Interface Preview
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--fg-primary)] font-display text-sm font-extrabold text-[var(--bg-primary)]">
                PM
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--fg-secondary)] uppercase">
                  MT5 TRADING PORTFOLIO
                </p>
                <p className="font-display text-sm font-bold text-[var(--fg-primary)] truncate">
                  PIP MINIMALIST · Michael&apos;s Trading Journal
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-medium text-[var(--fg-primary)]">
              <Lock className="h-3.5 w-3.5 text-[var(--fg-secondary)]" aria-hidden="true" />
              <span className="transition-opacity group-hover:opacity-75">
                Explore
              </span>
            </div>
          </div>

          {mode === 'journal' && (
            <p className="mt-3 border-t border-[var(--border-subtle)] pt-2.5 text-xs leading-relaxed text-[var(--fg-secondary)]">
              Your trades. Your data. Your journal. Private authenticated MT5 portal for structured trade logging, risk planning and post-trade review.
            </p>
          )}
        </a>
      )}
    </div>
  );
}

export function TradingMinimalPreview() {
  const { theme } = useTheme();
  const p = getPreviewPalette(theme === 'dark');
  const svgW = 520;
  const svgH = 218;
  const pad = { top: 14, right: 52, bottom: 14, left: 12 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;
  const stepX = plotW / COMPACT_CANDLES.length;
  const bodyW = Math.max(4.5, stepX * 0.56);

  const toX = (globalIdx: number) =>
    pad.left + (globalIdx - FIRST_IDX) * stepX + stepX / 2;
  const toY = (price: number) =>
    pad.top + plotH - ((price - MIN_P) / (MAX_P - MIN_P)) * plotH;

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[var(--bg-secondary)]">
      {/* Upper: Clean Illustrative XAUUSD Candlestick Chart */}
      <div className="relative flex-1 px-3 pt-3 sm:px-4 sm:pt-3.5">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px]">
          <span className="font-mono tracking-[0.14em] text-[var(--fg-primary)] uppercase">
            XAUUSD · H1
          </span>
          <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--fg-muted)] uppercase">
            CHoCH · BOS · OB · FVG
          </span>
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          role="img"
          aria-label="Illustrative XAUUSD candlestick chart showing market structure, Order Block, FVG and risk levels"
          className="block h-auto w-full"
        >
          {[2634, 2644, 2654, 2662].map((tick) => {
            const y = toY(tick);
            return (
              <g key={tick}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={svgW - pad.right}
                  y2={y}
                  stroke={p.grid}
                  strokeWidth={1}
                />
                <text
                  x={svgW - pad.right + 8}
                  y={y + 3.5}
                  fill={p.axisText}
                  fontSize={10}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {XAUUSD_ZONES.map((zone) => {
            const sx = toX(Math.max(FIRST_IDX, zone.startIndex)) - stepX * 0.4;
            const ex = toX(Math.min(LAST_IDX, zone.endIndex)) + stepX * 0.4;
            const ty = toY(zone.topPrice);
            const by = toY(zone.bottomPrice);
            const isOb = zone.kind === 'OB';
            return (
              <g key={zone.id}>
                <rect
                  x={sx}
                  y={ty}
                  width={Math.max(10, ex - sx)}
                  height={Math.max(4, by - ty)}
                  fill={isOb ? p.obFill : p.fvgFill}
                  stroke={isOb ? p.obStroke : p.fvgStroke}
                  strokeWidth={0.9}
                  strokeDasharray={isOb ? undefined : '3 3'}
                />
                <text
                  x={ex - 5}
                  y={ty + 10}
                  textAnchor="end"
                  fill={isOb ? p.fgPrimary : p.fgMuted}
                  fontSize={9}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {zone.kind}
                </text>
              </g>
            );
          })}

          {(() => {
            const sx = toX(XAUUSD_TRADE_PLAN.startIndex);
            const ey = toY(XAUUSD_TRADE_PLAN.entryPrice);
            const sy = toY(XAUUSD_TRADE_PLAN.stopLossPrice);
            const ty = toY(XAUUSD_TRADE_PLAN.takeProfitPrice);
            return (
              <g>
                <line x1={sx} y1={ty} x2={svgW - pad.right} y2={ty} stroke={p.tpLine} strokeDasharray="3 3" />
                <line x1={sx} y1={ey} x2={svgW - pad.right} y2={ey} stroke={p.enLine} />
                <line x1={sx} y1={sy} x2={svgW - pad.right} y2={sy} stroke={p.slLine} strokeDasharray="3 3" />
              </g>
            );
          })()}

          {COMPACT_CANDLES.map((c) => {
            const cx = toX(c.index);
            const bull = c.close >= c.open;
            const top = Math.min(toY(c.open), toY(c.close));
            const h = Math.max(1.8, Math.abs(toY(c.close) - toY(c.open)));
            return (
              <g key={c.index}>
                <line
                  x1={cx}
                  y1={toY(c.high)}
                  x2={cx}
                  y2={toY(c.low)}
                  stroke={bull ? p.fgPrimary : p.bearStroke}
                  strokeWidth={1.05}
                />
                <rect
                  x={cx - bodyW / 2}
                  y={top}
                  width={bodyW}
                  height={h}
                  fill={bull ? p.fgPrimary : p.bearFill}
                  stroke={bull ? p.fgPrimary : p.bearStroke}
                  strokeWidth={0.7}
                />
              </g>
            );
          })}

          {XAUUSD_STRUCTURES.map((s) => {
            if (s.endIndex < FIRST_IDX) return null;
            const sx = toX(Math.max(FIRST_IDX, s.startIndex));
            const ex = toX(Math.min(LAST_IDX, s.endIndex));
            const y = toY(s.price);
            const col = s.kind === 'CHoCH' ? p.fgPrimary : p.fgMuted;
            return (
              <g key={s.id}>
                <line
                  x1={sx}
                  y1={y}
                  x2={ex}
                  y2={y}
                  stroke={col}
                  strokeWidth={1.1}
                  strokeDasharray="4 3"
                  opacity={0.82}
                />
                <text
                  x={(sx + ex) / 2}
                  y={y - 4.5}
                  textAnchor="middle"
                  fill={col}
                  fontSize={9.5}
                  fontWeight={600}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {s.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Strip: Monochrome Michael's Trading Journal Preview */}
      <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-2.5 sm:px-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[var(--fg-primary)] font-display text-[10px] font-bold tracking-wide text-[var(--bg-primary)]">
            PM
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-medium text-[var(--fg-primary)]">
              Michael&apos;s Trading Journal
            </p>
            <p className="truncate font-mono text-[10px] text-[var(--fg-muted)]">
              PIP MINIMALIST · MT5 Trade Log
            </p>
          </div>
        </div>
        <span className="hidden shrink-0 font-mono text-[10px] text-[var(--fg-muted)] sm:inline">
          trading-journal-kappa-six.vercel.app
        </span>
      </div>
    </div>
  );
}
