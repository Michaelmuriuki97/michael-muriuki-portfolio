import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CandlePoint,
  XAUUSD_CANDLES,
  XAUUSD_LEVELS,
  XAUUSD_STRUCTURES,
  XAUUSD_TRADE_PLAN,
  XAUUSD_ZONES,
} from '../data/tradingChartData';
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

export function TradingChartTerminal({ chartCopy }: TradingChartTerminalProps) {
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
    <div className="spatial-glass-elevated relative overflow-hidden rounded-3xl border border-white/16 bg-[#0B0B10]">
      {/* Subtle burgundy & obsidian lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(74,7,31,0.28)_0%,transparent_48%),radial-gradient(circle_at_88%_82%,rgba(128,99,181,0.12)_0%,transparent_44%)]"
      />

      {/* Top Terminal Header Bar */}
      <div className="relative z-10 flex flex-col gap-3 border-b border-white/10 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
            {chartCopy.symbol}
          </span>
          <span className="font-mono text-xs text-[#B79CED]">{chartCopy.timeframe}</span>
          <span className="text-xs text-[#D9D9E0]/65">{chartCopy.illustrativeTag}</span>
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
      <div className="relative z-10 flex flex-col gap-2 border-b border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono tabular-nums">
          <span className="text-[#D9D9E0]/75">{activeCandle.time}</span>
          <span className="text-[#B79CED]">{activeCandle.session}</span>
          <span>
            <span className="text-[#D9D9E0]/55">{chartCopy.openLabel} </span>
            <span className="text-white">{activeCandle.open.toFixed(2)}</span>
          </span>
          <span>
            <span className="text-[#D9D9E0]/55">{chartCopy.highLabel} </span>
            <span className="text-white">{activeCandle.high.toFixed(2)}</span>
          </span>
          <span>
            <span className="text-[#D9D9E0]/55">{chartCopy.lowLabel} </span>
            <span className="text-white">{activeCandle.low.toFixed(2)}</span>
          </span>
          <span>
            <span className="text-[#D9D9E0]/55">{chartCopy.closeLabel} </span>
            <span className={activeBullish ? 'text-[#5FD3A2]' : 'text-[#F07A96]'}>
              {activeCandle.close.toFixed(2)}
            </span>
          </span>
        </div>

        <p className="text-xs leading-relaxed text-[#D9D9E0]/78">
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
          className="block h-auto w-full select-none touch-pan-y rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B79CED]"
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
                  stroke="rgba(217, 217, 224, 0.06)"
                  strokeWidth={1}
                />
                {!overlapsCallout && (
                  <text
                    x={svgWidth - pad.right + 8}
                    y={y + 4}
                    fill="rgba(217, 217, 224, 0.55)"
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
                  stroke="rgba(217, 217, 224, 0.04)"
                  strokeWidth={1}
                />
                <text
                  x={x}
                  y={svgHeight - 10}
                  textAnchor="middle"
                  fill="rgba(217, 217, 224, 0.55)"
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
            const fill = isOb ? 'rgba(128, 99, 181, 0.16)' : 'rgba(217, 217, 224, 0.08)';
            const stroke = isOb ? 'rgba(183, 156, 237, 0.45)' : 'rgba(217, 217, 224, 0.34)';
            const labelColor = isOb ? '#D6C2FA' : '#D9D9E0';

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
                      fill="rgba(43, 168, 122, 0.12)"
                      stroke="rgba(95, 211, 162, 0.32)"
                      strokeWidth={1}
                    />
                    {/* Risk Zone */}
                    <rect
                      x={startX}
                      y={entryY}
                      width={boxWidth}
                      height={Math.max(4, slY - entryY)}
                      fill="rgba(200, 62, 94, 0.14)"
                      stroke="rgba(240, 122, 150, 0.34)"
                      strokeWidth={1}
                    />

                    {/* TP / Entry / SL Lines */}
                    <line
                      x1={startX}
                      y1={tpY}
                      x2={svgWidth - pad.right}
                      y2={tpY}
                      stroke="rgba(95, 211, 162, 0.72)"
                      strokeWidth={1.2}
                      strokeDasharray="3 3"
                    />
                    <line
                      x1={startX}
                      y1={entryY}
                      x2={svgWidth - pad.right}
                      y2={entryY}
                      stroke="rgba(255, 255, 255, 0.72)"
                      strokeWidth={1.2}
                    />
                    <line
                      x1={startX}
                      y1={slY}
                      x2={svgWidth - pad.right}
                      y2={slY}
                      stroke="rgba(240, 122, 150, 0.78)"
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
                        rx={3}
                        fill="#14382B"
                        stroke="rgba(95, 211, 162, 0.45)"
                        strokeWidth={1}
                      />
                      <text
                        x={svgWidth - pad.right + 8}
                        y={tpY + 4}
                        fill="#84E6BC"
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
                        rx={3}
                        fill="#231D2D"
                        stroke="rgba(255, 255, 255, 0.45)"
                        strokeWidth={1}
                      />
                      <text
                        x={svgWidth - pad.right + 8}
                        y={entryY + 4}
                        fill="#FFFFFF"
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
                        rx={3}
                        fill="#3D1220"
                        stroke="rgba(240, 122, 150, 0.5)"
                        strokeWidth={1}
                      />
                      <text
                        x={svgWidth - pad.right + 8}
                        y={slY + 4}
                        fill="#F4B6C7"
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
                        fill="#84E6BC"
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
            const stroke = isLiq
              ? 'rgba(231, 162, 184, 0.72)'
              : 'rgba(217, 217, 224, 0.38)';
            const labelColor = isLiq ? '#F4B6C7' : 'rgba(217, 217, 224, 0.78)';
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
                    fill="#290813"
                    stroke="#F4B6C7"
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

            const fill = isBull ? '#2BA87A' : '#C83E5E';
            const wickColor = isBull ? '#4CC99B' : '#E26582';
            const isSelected = activeCandle.index === candle.index;

            return (
              <g key={candle.index}>
                {isSelected && (
                  <rect
                    x={cx - stepX / 2}
                    y={pad.top}
                    width={stepX}
                    height={plotHeight}
                    fill="rgba(183, 156, 237, 0.06)"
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
                  stroke={isSelected ? '#FFFFFF' : fill}
                  strokeWidth={isSelected ? 1 : 0.4}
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
            const color = isChoch ? '#B79CED' : '#E5E5EC';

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
                stroke="rgba(217, 217, 224, 0.25)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <line
                x1={pad.left}
                y1={priceToY(activeCandle.close)}
                x2={svgWidth - pad.right}
                y2={priceToY(activeCandle.close)}
                stroke="rgba(183, 156, 237, 0.3)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Bottom Terminal Plan Readout & Educational Disclaimer */}
      <div className="relative z-10 flex flex-col gap-3 border-t border-white/10 bg-[#09090D]/80 px-4 py-3.5 text-xs sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 font-mono tabular-nums">
          <span>
            <span className="text-[#D9D9E0]/60">{chartCopy.entryLabel} </span>
            <span className="font-semibold text-white">
              {XAUUSD_TRADE_PLAN.entryPrice.toFixed(2)}
            </span>
          </span>
          <span>
            <span className="text-[#D9D9E0]/60">{chartCopy.stopLossLabel} </span>
            <span className="font-semibold text-[#F4B6C7]">
              {XAUUSD_TRADE_PLAN.stopLossPrice.toFixed(2)}
            </span>
          </span>
          <span>
            <span className="text-[#D9D9E0]/60">{chartCopy.takeProfitLabel} </span>
            <span className="font-semibold text-[#84E6BC]">
              {XAUUSD_TRADE_PLAN.takeProfitPrice.toFixed(2)}
            </span>
          </span>
          <span>
            <span className="text-[#D9D9E0]/60">{chartCopy.riskRewardLabel} </span>
            <span className="font-semibold text-[#B79CED]">
              {XAUUSD_TRADE_PLAN.riskRewardLabel}
            </span>
          </span>
          <span className="text-[#D9D9E0]/75">{chartCopy.riskGuidelineLabel}</span>
        </div>

        <p className="text-xs text-[#D9D9E0]/60">{chartCopy.disclaimer}</p>
      </div>
    </div>
  );
}
