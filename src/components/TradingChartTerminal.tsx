import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CandlePoint,
  XAUUSD_CANDLES,
  XAUUSD_LEVELS,
  XAUUSD_STRUCTURES,
  XAUUSD_TRADE_PLAN,
  XAUUSD_ZONES,
} from '../data/tradingChartData';
import { useTheme } from '../context/ThemeContext';
import { TradingSectionContent } from '../data/portfolio';

interface TradingChartTerminalProps {
  chartCopy: TradingSectionContent['chart'];
}

interface LayerVisibility {
  bos: boolean;
  choch: boolean;
  ob: boolean;
  fvg: boolean;
  liquidity: boolean;
  setup: boolean;
}

const MIN_PRICE = 2628.0;
const MAX_PRICE = 2666.0;
const PRICE_TICKS = [2630, 2636, 2642, 2648, 2654, 2660, 2664];

function isSelectedStroke(isSelected: boolean, isBull: boolean, isDark: boolean): string {
  if (isSelected) return isDark ? '#FFFFFF' : '#000000';
  if (isBull) return isDark ? '#FFFFFF' : '#000000';
  return isDark ? '#737373' : '#525252';
}

export function TradingChartTerminal({ chartCopy }: TradingChartTerminalProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const gridHStroke = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.07)';
  const gridVStroke = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)';
  const axisText = isDark ? 'rgba(163, 163, 163, 0.72)' : 'rgba(82, 82, 82, 0.85)';
  const fgPrimary = isDark ? '#FFFFFF' : '#000000';
  const fgMuted = isDark ? '#A3A3A3' : '#525252';
  const bgPrimary = isDark ? '#000000' : '#FFFFFF';
  const obFill = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  const obStroke = isDark ? 'rgba(255, 255, 255, 0.36)' : 'rgba(0, 0, 0, 0.34)';
  const fvgFill = isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)';
  const fvgStroke = isDark ? 'rgba(255, 255, 255, 0.22)' : 'rgba(0, 0, 0, 0.2)';
  const rewardFill = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)';
  const rewardStroke = isDark ? 'rgba(255, 255, 255, 0.32)' : 'rgba(0, 0, 0, 0.3)';
  const riskFill = isDark ? 'rgba(115, 115, 115, 0.12)' : 'rgba(115, 115, 115, 0.10)';
  const riskStroke = isDark ? 'rgba(163, 163, 163, 0.32)' : 'rgba(82, 82, 82, 0.32)';
  const tpLine = isDark ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0, 0, 0, 0.85)';
  const enLine = isDark ? 'rgba(212, 212, 212, 0.72)' : 'rgba(64, 64, 64, 0.72)';
  const slLine = isDark ? 'rgba(115, 115, 115, 0.85)' : 'rgba(115, 115, 115, 0.85)';
  const enBadgeFill = isDark ? '#1A1A1A' : '#EFEFEF';
  const enBadgeStroke = isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.4)';
  const slBadgeFill = isDark ? '#111111' : '#F7F7F7';
  const slBadgeStroke = isDark ? 'rgba(163, 163, 163, 0.55)' : 'rgba(82, 82, 82, 0.45)';
  const liqStroke = isDark ? 'rgba(255, 255, 255, 0.65)' : 'rgba(0, 0, 0, 0.58)';
  const srStroke = isDark ? 'rgba(163, 163, 163, 0.45)' : 'rgba(82, 82, 82, 0.45)';
  const bearFill = isDark ? '#262626' : '#D4D4D4';
  const bearWick = isDark ? '#737373' : '#525252';
  const selectedColFill = isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)';
  const crosshairStroke = isDark ? 'rgba(255, 255, 255, 0.25)' : 'rgba(0, 0, 0, 0.25)';

  const [isCompact, setIsCompact] = useState(false);
  const [layers, setLayers] = useState<LayerVisibility>({
    bos: true,
    choch: true,
    ob: true,
    fvg: true,
    liquidity: true,
    setup: true,
  });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(35);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const visibleCandles = useMemo(() => {
    return isCompact ? XAUUSD_CANDLES.slice(5) : XAUUSD_CANDLES;
  }, [isCompact]);

  const firstVisibleIndex = visibleCandles[0]?.index ?? 0;
  const lastVisibleIndex = visibleCandles[visibleCandles.length - 1]?.index ?? 43;

  const svgWidth = isCompact ? 540 : 980;
  const svgHeight = isCompact ? 350 : 450;
  const pad = isCompact
    ? { top: 24, right: 76, bottom: 32, left: 10 }
    : { top: 26, right: 86, bottom: 34, left: 16 };

  const plotWidth = svgWidth - pad.left - pad.right;
  const plotHeight = svgHeight - pad.top - pad.bottom;
  const stepX = plotWidth / visibleCandles.length;
  const candleBodyWidth = Math.max(5.5, stepX * 0.56);

  const indexToX = (globalIndex: number) => {
    const localIdx = globalIndex - firstVisibleIndex;
    return pad.left + localIdx * stepX + stepX / 2;
  };

  const priceToY = (price: number) => {
    const clamped = Math.max(MIN_PRICE, Math.min(MAX_PRICE, price));
    const ratio = (clamped - MIN_PRICE) / (MAX_PRICE - MIN_PRICE);
    return pad.top + plotHeight - ratio * plotHeight;
  };

  const toggleLayer = (key: keyof LayerVisibility) => {
    setLayers((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const resolveCandleFromClientX = (clientX: number): number | null => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return null;
    const svgX = ((clientX - rect.left) / rect.width) * svgWidth;
    const rawLocalIdx = Math.floor((svgX - pad.left) / stepX);
    if (rawLocalIdx < 0 || rawLocalIdx >= visibleCandles.length) return null;
    return visibleCandles[rawLocalIdx].index;
  };

  const activeCandle: CandlePoint =
    XAUUSD_CANDLES.find((c) => c.index === (hoveredIndex ?? pinnedIndex)) ??
    XAUUSD_CANDLES[35];

  const activeBullish = activeCandle.close >= activeCandle.open;

  const handlePointerMove = (event: React.PointerEvent<SVGSVGElement>) => {
    const idx = resolveCandleFromClientX(event.clientX);
    if (idx !== null) {
      setHoveredIndex(idx);
    }
  };

  const handlePointerDown = (event: React.PointerEvent<SVGSVGElement>) => {
    const idx = resolveCandleFromClientX(event.clientX);
    if (idx !== null) {
      setPinnedIndex(idx);
      setHoveredIndex(idx);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<SVGSVGElement>) => {
    const current = hoveredIndex ?? pinnedIndex ?? 35;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = Math.min(lastVisibleIndex, current + 1);
      setPinnedIndex(next);
      setHoveredIndex(next);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = Math.max(firstVisibleIndex, current - 1);
      setPinnedIndex(prev);
      setHoveredIndex(prev);
    }
  };

  const toggleItems: { key: keyof LayerVisibility; label: string }[] = [
    { key: 'bos', label: chartCopy.toggles.bos },
    { key: 'choch', label: chartCopy.toggles.choch },
    { key: 'ob', label: chartCopy.toggles.ob },
    { key: 'fvg', label: chartCopy.toggles.fvg },
    { key: 'liquidity', label: chartCopy.toggles.liquidity },
    { key: 'setup', label: chartCopy.toggles.setup },
  ];

  const timelineCandles = visibleCandles.filter((_, i) =>
    isCompact ? i % 8 === 0 : i % 6 === 0,
  );

  return (
    <div className="relative overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      {/* Top Terminal Header Bar */}
      <div className="relative z-10 flex flex-col gap-3 border-b border-[var(--border-subtle)] px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-lg font-bold tracking-tight text-[var(--fg-primary)] sm:text-xl">
            {chartCopy.symbol}
          </span>
          <span className="font-mono text-xs text-[var(--fg-secondary)]">{chartCopy.timeframe}</span>
          <span className="text-xs text-[var(--fg-muted)]">{chartCopy.illustrativeTag}</span>
        </div>

        {/* Minimalist Unboxed Layer Toggles */}
        <div
          role="group"
          aria-label="Chart annotation layers"
          className="flex flex-wrap items-center gap-x-5 gap-y-1"
        >
          {toggleItems.map((item) => {
            const active = layers[item.key];
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleLayer(item.key)}
                className="action-link action-subtle text-xs font-medium whitespace-nowrap"
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live OHLC + Session Readout Strip */}
      <div className="relative z-10 flex flex-col gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tabular-nums">
          <span className="text-[var(--fg-secondary)]">{activeCandle.time}</span>
          <span className="text-[var(--fg-primary)]">{activeCandle.session}</span>
          <span>
            <span className="text-[var(--fg-muted)]">{chartCopy.openLabel} </span>
            <span className="text-[var(--fg-primary)]">{activeCandle.open.toFixed(2)}</span>
          </span>
          <span>
            <span className="text-[var(--fg-muted)]">{chartCopy.highLabel} </span>
            <span className="text-[var(--fg-primary)]">{activeCandle.high.toFixed(2)}</span>
          </span>
          <span>
            <span className="text-[var(--fg-muted)]">{chartCopy.lowLabel} </span>
            <span className="text-[var(--fg-primary)]">{activeCandle.low.toFixed(2)}</span>
          </span>
          <span>
            <span className="text-[var(--fg-muted)]">{chartCopy.closeLabel} </span>
            <span className={activeBullish ? 'font-semibold text-[var(--fg-primary)]' : 'text-[var(--fg-secondary)]'}>
              {activeCandle.close.toFixed(2)}
            </span>
          </span>
        </div>

        <p className="text-xs leading-relaxed text-[var(--fg-secondary)]">
          {activeCandle.annotation || chartCopy.hoverPrompt}
        </p>
      </div>

      {/* Interactive SVG Financial Chart Canvas */}
      <div className="relative z-10 px-2 py-3 sm:px-4 sm:py-4">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          role="img"
          tabIndex={0}
          aria-label={`${chartCopy.symbol} ${chartCopy.illustrativeTag} candlestick chart`}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerDown}
          onPointerLeave={() => setHoveredIndex(null)}
          onKeyDown={handleKeyDown}
          className="block h-auto w-full select-none touch-pan-y rounded-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--fg-primary)]"
        >
          {/* Subtle Horizontal Grid Lines + Right Price Axis */}
          {PRICE_TICKS.map((tick) => {
            const y = priceToY(tick);
            const overlapsCallout =
              layers.setup &&
              [
                priceToY(XAUUSD_TRADE_PLAN.takeProfitPrice),
                priceToY(XAUUSD_TRADE_PLAN.entryPrice),
                priceToY(XAUUSD_TRADE_PLAN.stopLossPrice),
              ].some((cy) => Math.abs(cy - y) < 18);

            return (
              <g key={tick}>
                <line
                  x1={pad.left}
                  y1={y}
                  x2={svgWidth - pad.right}
                  y2={y}
                  stroke={gridHStroke}
                  strokeWidth={1}
                />
                {!overlapsCallout && (
                  <text
                    x={svgWidth - pad.right + 8}
                    y={y + 4}
                    fill={axisText}
                    fontSize={isCompact ? 13 : 11}
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {tick.toFixed(2)}
                  </text>
                )}
              </g>
            );
          })}

          {/* Subtle Vertical Session Grid & Timeline */}
          {timelineCandles.map((candle) => {
            const x = indexToX(candle.index);
            return (
              <g key={`t-${candle.index}`}>
                <line
                  x1={x}
                  y1={pad.top}
                  x2={x}
                  y2={svgHeight - pad.bottom}
                  stroke={gridVStroke}
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={svgHeight - 10}
                  textAnchor="middle"
                  fill={axisText}
                  fontSize={isCompact ? 13 : 11}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {candle.time}
                </text>
              </g>
            );
          })}

          {/* Order Blocks & Fair Value Gaps */}
          {XAUUSD_ZONES.map((zone) => {
            if (zone.kind === 'OB' && !layers.ob) return null;
            if (zone.kind === 'FVG' && !layers.fvg) return null;

            const startX = indexToX(Math.max(firstVisibleIndex, zone.startIndex)) - stepX * 0.4;
            const endX = indexToX(Math.min(lastVisibleIndex, zone.endIndex)) + stepX * 0.4;
            const topY = priceToY(zone.topPrice);
            const bottomY = priceToY(zone.bottomPrice);
            const rectH = Math.max(4, bottomY - topY);

            const isOb = zone.kind === 'OB';
            const fill = isOb ? obFill : fvgFill;
            const stroke = isOb ? obStroke : fvgStroke;
            const labelColor = isOb ? fgPrimary : fgMuted;

            return (
              <g key={zone.id}>
                <rect
                  x={startX}
                  y={topY}
                  width={Math.max(10, endX - startX)}
                  height={rectH}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={1}
                  strokeDasharray={isOb ? undefined : '4 3'}
                  rx={3}
                />
                <text
                  x={endX - 8}
                  y={topY + (isCompact ? 15 : 15)}
                  textAnchor="end"
                  fill={labelColor}
                  fontSize={isCompact ? 13 : 11}
                  fontWeight={600}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {isCompact ? zone.kind : zone.shortLabel}
                </text>
              </g>
            );
          })}

          {/* Risk / Reward Projection Zones + Entry / SL / TP */}
          {layers.setup && (
            <g>
              {(() => {
                const startX = indexToX(XAUUSD_TRADE_PLAN.startIndex);
                const endX = indexToX(XAUUSD_TRADE_PLAN.endIndex) + stepX * 0.45;
                const entryY = priceToY(XAUUSD_TRADE_PLAN.entryPrice);
                const slY = priceToY(XAUUSD_TRADE_PLAN.stopLossPrice);
                const tpY = priceToY(XAUUSD_TRADE_PLAN.takeProfitPrice);
                const boxWidth = Math.max(12, endX - startX);

                return (
                  <>
                    {/* Reward Zone */}
                    <rect
                      x={startX}
                      y={tpY}
                      width={boxWidth}
                      height={Math.max(4, entryY - tpY)}
                      fill={rewardFill}
                      stroke={rewardStroke}
                      strokeWidth={1}
                    />
                    {/* Risk Zone */}
                    <rect
                      x={startX}
                      y={entryY}
                      width={boxWidth}
                      height={Math.max(4, slY - entryY)}
                      fill={riskFill}
                      stroke={riskStroke}
                      strokeWidth={1}
                    />

                    {/* TP / Entry / SL Lines */}
                    <line
                      x1={startX}
                      y1={tpY}
                      x2={svgWidth - pad.right}
                      y2={tpY}
                      stroke={tpLine}
                      strokeWidth={1.2}
                      strokeDasharray="3 3"
                    />
                    <line
                      x1={startX}
                      y1={entryY}
                      x2={svgWidth - pad.right}
                      y2={entryY}
                      stroke={enLine}
                      strokeWidth={1.2}
                    />
                    <line
                      x1={startX}
                      y1={slY}
                      x2={svgWidth - pad.right}
                      y2={slY}
                      stroke={slLine}
                      strokeWidth={1.2}
                      strokeDasharray="3 3"
                    />

                    {/* Right Price Callouts */}
                    <g>
                      <rect
                        x={svgWidth - pad.right + 4}
                        y={tpY - 10}
                        width={isCompact ? 70 : 76}
                        height={20}
                        rx={2}
                        fill={fgPrimary}
                        stroke={fgPrimary}
                        strokeWidth={1}
                      />
                      <text
                        x={svgWidth - pad.right + 8}
                        y={tpY + 4}
                        fill={bgPrimary}
                        fontSize={isCompact ? 12 : 10.5}
                        fontWeight={600}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {isCompact ? `TP ${XAUUSD_TRADE_PLAN.takeProfitPrice.toFixed(0)}` : `TP ${XAUUSD_TRADE_PLAN.takeProfitPrice.toFixed(2)}`}
                      </text>
                    </g>

                    <g>
                      <rect
                        x={svgWidth - pad.right + 4}
                        y={entryY - 10}
                        width={isCompact ? 70 : 76}
                        height={20}
                        rx={2}
                        fill={enBadgeFill}
                        stroke={enBadgeStroke}
                        strokeWidth={1}
                      />
                      <text
                        x={svgWidth - pad.right + 8}
                        y={entryY + 4}
                        fill={fgPrimary}
                        fontSize={isCompact ? 12 : 10.5}
                        fontWeight={600}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {isCompact ? `E ${XAUUSD_TRADE_PLAN.entryPrice.toFixed(0)}` : `EN ${XAUUSD_TRADE_PLAN.entryPrice.toFixed(2)}`}
                      </text>
                    </g>

                    <g>
                      <rect
                        x={svgWidth - pad.right + 4}
                        y={slY - 10}
                        width={isCompact ? 70 : 76}
                        height={20}
                        rx={2}
                        fill={slBadgeFill}
                        stroke={slBadgeStroke}
                        strokeWidth={1}
                      />
                      <text
                        x={svgWidth - pad.right + 8}
                        y={slY + 4}
                        fill={fgMuted}
                        fontSize={isCompact ? 12 : 10.5}
                        fontWeight={600}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {isCompact ? `SL ${XAUUSD_TRADE_PLAN.stopLossPrice.toFixed(0)}` : `SL ${XAUUSD_TRADE_PLAN.stopLossPrice.toFixed(2)}`}
                      </text>
                    </g>

                    {!isCompact && (
                      <text
                        x={startX + 8}
                        y={tpY + 18}
                        fill={fgPrimary}
                        fontSize={11}
                        fontWeight={600}
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {XAUUSD_TRADE_PLAN.riskRewardLabel}
                      </text>
                    )}
                  </>
                );
              })()}
            </g>
          )}

          {/* Liquidity, Support & Resistance Levels */}
          {XAUUSD_LEVELS.map((lvl) => {
            if (lvl.kind === 'Liquidity' && !layers.liquidity) return null;
            if ((lvl.kind === 'Support' || lvl.kind === 'Resistance') && !layers.setup) {
              return null;
            }
            if (lvl.endIndex < firstVisibleIndex) return null;

            const startX = indexToX(Math.max(firstVisibleIndex, lvl.startIndex));
            const endX = indexToX(Math.min(lastVisibleIndex, lvl.endIndex));
            const y = priceToY(lvl.price);

            const isLiq = lvl.kind === 'Liquidity';
            const stroke = isLiq ? liqStroke : srStroke;
            const labelColor = isLiq ? fgPrimary : fgMuted;
            const shortLabel =
              lvl.id === 'sell-side-liq'
                ? isCompact
                  ? 'SSL Sweep'
                  : 'Sell-Side Liquidity Sweep'
                : lvl.id === 'buy-side-liq'
                  ? isCompact
                    ? 'BSL'
                    : 'Buy-Side Liquidity'
                  : lvl.label;

            const labelYOffset =
              lvl.id === 'buy-side-liq'
                ? -7
                : lvl.id === 'key-resistance' || lvl.id === 'sell-side-liq'
                  ? 14
                  : -6;

            return (
              <g key={lvl.id}>
                <line
                  x1={startX}
                  y1={y}
                  x2={endX}
                  y2={y}
                  stroke={stroke}
                  strokeWidth={1.15}
                  strokeDasharray={isLiq ? '2 4' : '6 4'}
                />
                <text
                  x={startX + 4}
                  y={y + labelYOffset}
                  fill={labelColor}
                  fontSize={isCompact ? 12.5 : 10.5}
                  fontWeight={600}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {shortLabel}
                </text>
                {isLiq && lvl.sweepIndex !== undefined && lvl.sweepIndex >= firstVisibleIndex && (
                  <circle
                    cx={indexToX(lvl.sweepIndex)}
                    cy={y}
                    r={4}
                    fill={bgPrimary}
                    stroke={fgPrimary}
                    strokeWidth={1.4}
                  />
                )}
              </g>
            );
          })}

          {/* Candlesticks */}
          {visibleCandles.map((candle) => {
            const cx = indexToX(candle.index);
            const highY = priceToY(candle.high);
            const lowY = priceToY(candle.low);
            const openY = priceToY(candle.open);
            const closeY = priceToY(candle.close);
            const isBull = candle.close >= candle.open;

            const bodyTop = Math.min(openY, closeY);
            const bodyHeight = Math.max(2, Math.abs(closeY - openY));

            const fill = isBull ? fgPrimary : bearFill;
            const bodyStroke = isSelectedStroke(activeCandle.index === candle.index, isBull, isDark);
            const wickColor = isBull ? fgPrimary : bearWick;
            const isSelected = activeCandle.index === candle.index;

            return (
              <g key={candle.index}>
                {isSelected && (
                  <rect
                    x={cx - stepX / 2}
                    y={pad.top}
                    width={stepX}
                    height={plotHeight}
                    fill={selectedColFill}
                  />
                )}
                <line
                  x1={cx}
                  y1={highY}
                  x2={cx}
                  y2={lowY}
                  stroke={wickColor}
                  strokeWidth={isSelected ? 1.8 : 1.25}
                />
                <rect
                  x={cx - candleBodyWidth / 2}
                  y={bodyTop}
                  width={candleBodyWidth}
                  height={bodyHeight}
                  fill={fill}
                  stroke={bodyStroke}
                  strokeWidth={isSelected ? 1.2 : 0.9}
                  rx={1}
                />
              </g>
            );
          })}

          {/* Market Structure Breaks (CHoCH & BOS) */}
          {XAUUSD_STRUCTURES.map((struct) => {
            if (struct.kind === 'CHoCH' && !layers.choch) return null;
            if (struct.kind === 'BOS' && !layers.bos) return null;
            if (struct.endIndex < firstVisibleIndex) return null;

            const startX = indexToX(Math.max(firstVisibleIndex, struct.startIndex));
            const endX = indexToX(Math.min(lastVisibleIndex, struct.endIndex));
            const y = priceToY(struct.price);
            const isChoch = struct.kind === 'CHoCH';
            const color = isChoch ? fgPrimary : fgMuted;

            return (
              <g key={struct.id}>
                <line
                  x1={startX}
                  y1={y}
                  x2={endX}
                  y2={y}
                  stroke={color}
                  strokeWidth={1.5}
                  strokeDasharray="5 3"
                />
                <text
                  x={(startX + endX) / 2}
                  y={y - 7}
                  textAnchor="middle"
                  fill={color}
                  fontSize={isCompact ? 13.5 : 11.5}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                >
                  {struct.label}
                </text>
              </g>
            );
          })}

          {/* Interactive Crosshair for Active/Hovered Candle */}
          {activeCandle.index >= firstVisibleIndex && (
            <g className="pointer-events-none">
              <line
                x1={indexToX(activeCandle.index)}
                y1={pad.top}
                x2={indexToX(activeCandle.index)}
                y2={svgHeight - pad.bottom}
                stroke={crosshairStroke}
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <line
                x1={pad.left}
                y1={priceToY(activeCandle.close)}
                x2={svgWidth - pad.right}
                y2={priceToY(activeCandle.close)}
                stroke={crosshairStroke}
                strokeWidth={1}
                strokeDasharray="3 3"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Bottom Terminal Plan Readout & Educational Disclaimer */}
      <div className="relative z-10 flex flex-col gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3.5 text-xs sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 font-mono tabular-nums">
          <span>
            <span className="text-[var(--fg-muted)]">{chartCopy.entryLabel} </span>
            <span className="font-semibold text-[var(--fg-primary)]">
              {XAUUSD_TRADE_PLAN.entryPrice.toFixed(2)}
            </span>
          </span>
          <span>
            <span className="text-[var(--fg-muted)]">{chartCopy.stopLossLabel} </span>
            <span className="font-semibold text-[var(--fg-secondary)]">
              {XAUUSD_TRADE_PLAN.stopLossPrice.toFixed(2)}
            </span>
          </span>
          <span>
            <span className="text-[var(--fg-muted)]">{chartCopy.takeProfitLabel} </span>
            <span className="font-semibold text-[var(--fg-primary)]">
              {XAUUSD_TRADE_PLAN.takeProfitPrice.toFixed(2)}
            </span>
          </span>
          <span>
            <span className="text-[var(--fg-muted)]">{chartCopy.riskRewardLabel} </span>
            <span className="font-semibold text-[var(--fg-primary)]">
              {XAUUSD_TRADE_PLAN.riskRewardLabel}
            </span>
          </span>
          <span className="text-[var(--fg-secondary)]">{chartCopy.riskGuidelineLabel}</span>
        </div>

        <p className="text-xs text-[var(--fg-muted)]">{chartCopy.disclaimer}</p>
      </div>
    </div>
  );
}
