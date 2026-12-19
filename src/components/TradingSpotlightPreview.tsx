import { Lock } from 'lucide-react';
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

export function TradingSpotlightThumb() {
  const w = 80;
  const h = 64;
  const subset = XAUUSD_CANDLES.slice(8, 36);
  const step = (w - 12) / subset.length;
  const toY = (p: number) => h - 8 - ((p - MIN_P) / (MAX_P - MIN_P)) * (h - 16);

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      aria-hidden="true"
      className="h-full w-full bg-[#0A0A0A]"
    >
      <rect x="0" y="0" width={w} height={h} fill="#0A0A0A" />
      <rect
        x="4"
        y={toY(2636.2)}
        width={w - 8}
        height={Math.max(4, toY(2631.4) - toY(2636.2))}
        fill="rgba(255, 255, 255, 0.08)"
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
              stroke={bull ? '#FFFFFF' : '#737373'}
              strokeWidth={0.9}
            />
            <rect
              x={cx - 0.9}
              y={top}
              width={1.8}
              height={bodyH}
              fill={bull ? '#FFFFFF' : '#404040'}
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
        <div className="overflow-hidden rounded-md bg-[#0A0A0A] p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-xs font-bold text-[#FFFFFF]">
                XAUUSD · H1
              </span>
              <span className="font-mono text-[11px] text-[#A3A3A3]">
                CHoCH · BOS · OB · FVG
              </span>
            </div>
            <span className="text-[11px] text-[#737373]">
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
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth={1}
                  />
                  <text
                    x={svgW - pad.right + 6}
                    y={y + 3.5}
                    fill="rgba(163,163,163,0.72)"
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
                    fill={isOb ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)'}
                    stroke={isOb ? 'rgba(255,255,255,0.36)' : 'rgba(255,255,255,0.2)'}
                    strokeWidth={1}
                    strokeDasharray={isOb ? undefined : '3 3'}
                    rx={2}
                  />
                  <text
                    x={ex - 6}
                    y={ty + 11}
                    textAnchor="end"
                    fill={isOb ? '#FFFFFF' : '#A3A3A3'}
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
                    fill="rgba(255,255,255,0.08)"
                    stroke="rgba(255,255,255,0.32)"
                  />
                  <rect
                    x={sx}
                    y={ey}
                    width={Math.max(10, ex - sx)}
                    height={Math.max(4, sy - ey)}
                    fill="rgba(115,115,115,0.12)"
                    stroke="rgba(163,163,163,0.32)"
                  />
                  <line x1={sx} y1={ty} x2={svgW - pad.right} y2={ty} stroke="rgba(255,255,255,0.8)" strokeDasharray="3 3" />
                  <line x1={sx} y1={ey} x2={svgW - pad.right} y2={ey} stroke="rgba(212,212,212,0.7)" />
                  <line x1={sx} y1={sy} x2={svgW - pad.right} y2={sy} stroke="rgba(115,115,115,0.8)" strokeDasharray="3 3" />
                  <text x={svgW - pad.right + 6} y={ty + 3} fill="#FFFFFF" fontSize={9.5} fontWeight={600} fontFamily="JetBrains Mono, monospace">TP</text>
                  <text x={svgW - pad.right + 6} y={ey + 3} fill="#D4D4D4" fontSize={9.5} fontWeight={600} fontFamily="JetBrains Mono, monospace">EN</text>
                  <text x={svgW - pad.right + 6} y={sy + 3} fill="#737373" fontSize={9.5} fontWeight={600} fontFamily="JetBrains Mono, monospace">SL</text>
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
                    stroke={bull ? '#FFFFFF' : '#737373'}
                    strokeWidth={1.1}
                  />
                  <rect
                    x={cx - bodyW / 2}
                    y={top}
                    width={bodyW}
                    height={h}
                    fill={bull ? '#FFFFFF' : '#262626'}
                    stroke={bull ? '#FFFFFF' : '#737373'}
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
              const col = s.kind === 'CHoCH' ? '#FFFFFF' : '#A3A3A3';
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
          className="group block overflow-hidden rounded-md bg-[#0A0A0A] p-3.5 transition-colors duration-200 hover:bg-[#111111] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FFFFFF]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
            <span className="font-mono text-[11px] text-[#737373] truncate">
              trading-journal-kappa-six.vercel.app
            </span>
            <span className="text-[11px] text-[#A3A3A3] whitespace-nowrap">
              Illustrative Interface Preview
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#FFFFFF] font-display text-sm font-extrabold text-[#000000]">
                PM
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#A3A3A3] uppercase">
                  MT5 TRADING PORTFOLIO
                </p>
                <p className="font-display text-sm font-bold text-[#FFFFFF] truncate">
                  PIP MINIMALIST · Michael&apos;s Trading Journal
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs font-medium text-[#FFFFFF]">
              <Lock className="h-3.5 w-3.5 text-[#A3A3A3]" aria-hidden="true" />
              <span className="transition-opacity group-hover:opacity-75">
                Explore
              </span>
            </div>
          </div>

          {mode === 'journal' && (
            <p className="mt-3 border-t border-white/[0.08] pt-2.5 text-xs leading-relaxed text-[#A3A3A3]">
              Your trades. Your data. Your journal. Private authenticated MT5 portal for structured trade logging, risk planning and post-trade review.
            </p>
          )}
        </a>
      )}
    </div>
  );
}

export function TradingMinimalPreview() {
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
    <div className="flex h-full w-full flex-col justify-between bg-[#0A0A0A]">
      {/* Upper: Clean Illustrative XAUUSD Candlestick Chart */}
      <div className="relative flex-1 px-3 pt-3 sm:px-4 sm:pt-3.5">
        <div className="mb-1.5 flex items-center justify-between gap-2 text-[11px]">
          <span className="font-mono tracking-[0.14em] text-[#FFFFFF] uppercase">
            XAUUSD · H1
          </span>
          <span className="font-mono text-[10px] tracking-[0.1em] text-[#737373] uppercase">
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
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={1}
                />
                <text
                  x={svgW - pad.right + 8}
                  y={y + 3.5}
                  fill="rgba(163,163,163,0.7)"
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
                  fill={isOb ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)'}
                  stroke={isOb ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.2)'}
                  strokeWidth={0.9}
                  strokeDasharray={isOb ? undefined : '3 3'}
                />
                <text
                  x={ex - 5}
                  y={ty + 10}
                  textAnchor="end"
                  fill={isOb ? '#FFFFFF' : '#A3A3A3'}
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
                <line x1={sx} y1={ty} x2={svgW - pad.right} y2={ty} stroke="rgba(255,255,255,0.7)" strokeDasharray="3 3" />
                <line x1={sx} y1={ey} x2={svgW - pad.right} y2={ey} stroke="rgba(212,212,212,0.55)" />
                <line x1={sx} y1={sy} x2={svgW - pad.right} y2={sy} stroke="rgba(115,115,115,0.7)" strokeDasharray="3 3" />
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
                  stroke={bull ? '#FFFFFF' : '#737373'}
                  strokeWidth={1.05}
                />
                <rect
                  x={cx - bodyW / 2}
                  y={top}
                  width={bodyW}
                  height={h}
                  fill={bull ? '#FFFFFF' : '#262626'}
                  stroke={bull ? '#FFFFFF' : '#737373'}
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
            const col = s.kind === 'CHoCH' ? '#FFFFFF' : '#A3A3A3';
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
                  opacity={0.78}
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
      <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#000000] px-3.5 py-2.5 sm:px-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[#FFFFFF] font-display text-[10px] font-bold tracking-wide text-[#000000]">
            PM
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-xs font-medium text-[#FFFFFF]">
              Michael&apos;s Trading Journal
            </p>
            <p className="truncate font-mono text-[10px] text-[#737373]">
              PIP MINIMALIST · MT5 Trade Log
            </p>
          </div>
        </div>
        <span className="hidden shrink-0 font-mono text-[10px] text-[#737373] sm:inline">
          trading-journal-kappa-six.vercel.app
        </span>
      </div>
    </div>
  );
}
