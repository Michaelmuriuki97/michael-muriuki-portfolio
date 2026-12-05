export interface CandlePoint {
  index: number;
  time: string;
  session: 'London' | 'London / NY' | 'New York';
  open: number;
  high: number;
  low: number;
  close: number;
  annotation?: string;
}

export interface StructureLineAnnotation {
  id: string;
  kind: 'CHoCH' | 'BOS';
  label: string;
  price: number;
  startIndex: number;
  endIndex: number;
  direction: 'bullish' | 'bearish';
}

export interface ZoneAnnotation {
  id: string;
  kind: 'OB' | 'FVG';
  label: string;
  shortLabel: string;
  topPrice: number;
  bottomPrice: number;
  startIndex: number;
  endIndex: number;
}

export interface HorizontalLevelAnnotation {
  id: string;
  kind: 'Liquidity' | 'Support' | 'Resistance';
  label: string;
  price: number;
  startIndex: number;
  endIndex: number;
  sweepIndex?: number;
}

export interface TradePlanAnnotation {
  startIndex: number;
  endIndex: number;
  entryPrice: number;
  stopLossPrice: number;
  takeProfitPrice: number;
  riskRewardLabel: string;
}

/**
 * Illustrative XAUUSD H1 dataset crafted for structural coherence:
 * - Candles 0..9: Bearish drift into sell-side liquidity sweep at 2631.40 (candle 9)
 * - Candle 9: Last down-close before bullish displacement -> Bullish Order Block (2631.40 - 2636.20)
 * - Candles 10..13: Impulsive rally breaking prior swing high (2640.80 at candle 6) -> CHoCH at candle 11
 *   and leaving a clean Bullish FVG between candle 10 high (2638.20) and candle 12 low (2642.10)
 * - Candles 16..22: Swing high at 2651.20 (candle 16), shallow support test (2644.00), then BOS above 2651.20 (candle 22)
 * - Candles 23..27: Rally to key resistance / buy-side liquidity sweep at 2661.50 (wick high 2663.40 on candle 26)
 * - Candles 28..35: Controlled retracement back into the Bullish OB & FVG confluence (candle 34 low 2639.60)
 * - Candles 35..43: Bullish confirmation close -> Entry (2643.20), SL (2635.80), TP (2661.80) [1:2.51 R:R]
 */
export const XAUUSD_CANDLES: CandlePoint[] = [
  { index: 0, time: '06:00', session: 'London', open: 2648.4, high: 2649.6, low: 2645.1, close: 2646.0 },
  { index: 1, time: '06:30', session: 'London', open: 2646.0, high: 2647.2, low: 2643.2, close: 2644.1 },
  { index: 2, time: '07:00', session: 'London', open: 2644.1, high: 2645.0, low: 2640.4, close: 2641.2 },
  { index: 3, time: '07:30', session: 'London', open: 2641.2, high: 2642.9, low: 2639.1, close: 2642.1 },
  { index: 4, time: '08:00', session: 'London', open: 2642.1, high: 2643.4, low: 2637.8, close: 2638.6 },
  { index: 5, time: '08:30', session: 'London', open: 2638.6, high: 2639.8, low: 2634.5, close: 2635.4, annotation: 'Equal lows forming Sell-Side Liquidity' },
  { index: 6, time: '09:00', session: 'London', open: 2635.4, high: 2640.8, low: 2635.0, close: 2639.4, annotation: 'Protected lower-high prior to CHoCH' },
  { index: 7, time: '09:30', session: 'London', open: 2639.4, high: 2640.1, low: 2635.4, close: 2636.0 },
  { index: 8, time: '10:00', session: 'London', open: 2636.0, high: 2637.1, low: 2634.6, close: 2635.1 },
  { index: 9, time: '10:30', session: 'London', open: 2635.1, high: 2636.2, low: 2631.4, close: 2633.8, annotation: 'Liquidity sweep below 2634.50 and Bullish OB origin' },
  { index: 10, time: '11:00', session: 'London', open: 2633.8, high: 2638.2, low: 2633.2, close: 2637.9, annotation: 'Impulsive displacement away from demand' },
  { index: 11, time: '11:30', session: 'London', open: 2637.9, high: 2643.9, low: 2637.6, close: 2643.2, annotation: 'CHoCH confirmed above 2640.80' },
  { index: 12, time: '12:00', session: 'London', open: 2643.2, high: 2646.4, low: 2642.1, close: 2645.6, annotation: 'Bullish FVG left between 2638.20 and 2642.10' },
  { index: 13, time: '12:30', session: 'London / NY', open: 2645.6, high: 2648.9, low: 2644.8, close: 2648.1 },
  { index: 14, time: '13:00', session: 'London / NY', open: 2648.1, high: 2649.4, low: 2645.5, close: 2646.2 },
  { index: 15, time: '13:30', session: 'London / NY', open: 2646.2, high: 2649.8, low: 2645.8, close: 2649.1 },
  { index: 16, time: '14:00', session: 'London / NY', open: 2649.1, high: 2651.2, low: 2648.2, close: 2650.2, annotation: 'Intermediate swing high before BOS' },
  { index: 17, time: '14:30', session: 'London / NY', open: 2650.2, high: 2650.6, low: 2646.2, close: 2646.9 },
  { index: 18, time: '15:00', session: 'London / NY', open: 2646.9, high: 2647.5, low: 2644.0, close: 2644.8, annotation: 'Support retest near 2644.00' },
  { index: 19, time: '15:30', session: 'London / NY', open: 2644.8, high: 2647.9, low: 2644.1, close: 2647.4 },
  { index: 20, time: '16:00', session: 'London / NY', open: 2647.4, high: 2650.4, low: 2646.8, close: 2649.8 },
  { index: 21, time: '16:30', session: 'London / NY', open: 2649.8, high: 2652.8, low: 2649.2, close: 2652.1, annotation: 'BOS break above 2651.20 structure' },
  { index: 22, time: '17:00', session: 'New York', open: 2652.1, high: 2656.5, low: 2651.6, close: 2655.9 },
  { index: 23, time: '17:30', session: 'New York', open: 2655.9, high: 2659.4, low: 2655.1, close: 2658.6 },
  { index: 24, time: '18:00', session: 'New York', open: 2658.6, high: 2661.5, low: 2657.8, close: 2660.2, annotation: 'Resistance tested near 2661.50' },
  { index: 25, time: '18:30', session: 'New York', open: 2660.2, high: 2661.2, low: 2657.1, close: 2658.0 },
  { index: 26, time: '19:00', session: 'New York', open: 2658.0, high: 2663.4, low: 2656.8, close: 2657.4, annotation: 'Buy-Side Liquidity sweep above 2661.50' },
  { index: 27, time: '19:30', session: 'New York', open: 2657.4, high: 2658.2, low: 2653.4, close: 2654.2 },
  { index: 28, time: '20:00', session: 'New York', open: 2654.2, high: 2655.0, low: 2650.6, close: 2651.3 },
  { index: 29, time: '20:30', session: 'New York', open: 2651.3, high: 2652.1, low: 2648.0, close: 2648.8 },
  { index: 30, time: '21:00', session: 'New York', open: 2648.8, high: 2649.6, low: 2646.2, close: 2647.1 },
  { index: 31, time: '21:30', session: 'New York', open: 2647.1, high: 2648.4, low: 2644.0, close: 2644.6 },
  { index: 32, time: '22:00', session: 'New York', open: 2644.6, high: 2645.2, low: 2641.2, close: 2642.0 },
  { index: 33, time: '22:30', session: 'New York', open: 2642.0, high: 2642.8, low: 2638.0, close: 2638.8, annotation: 'Retracement mitigates FVG toward Bullish OB' },
  { index: 34, time: '23:00', session: 'New York', open: 2638.8, high: 2640.2, low: 2635.2, close: 2639.2, annotation: 'Wick mitigation directly inside Bullish Order Block' },
  { index: 35, time: '23:30', session: 'New York', open: 2639.2, high: 2641.6, low: 2638.6, close: 2640.5, annotation: 'Bullish confirmation close at planned entry 2640.50' },
  { index: 36, time: '00:00', session: 'New York', open: 2640.5, high: 2646.8, low: 2640.1, close: 2646.2 },
  { index: 37, time: '00:30', session: 'New York', open: 2646.9, high: 2650.8, low: 2646.1, close: 2650.1 },
  { index: 38, time: '01:00', session: 'London', open: 2650.1, high: 2652.4, low: 2648.9, close: 2651.8 },
  { index: 39, time: '01:30', session: 'London', open: 2651.8, high: 2655.6, low: 2651.0, close: 2654.9 },
  { index: 40, time: '02:00', session: 'London', open: 2654.9, high: 2657.8, low: 2653.8, close: 2657.0 },
  { index: 41, time: '02:30', session: 'London', open: 2657.0, high: 2660.2, low: 2656.2, close: 2659.4 },
  { index: 42, time: '03:00', session: 'London', open: 2659.4, high: 2662.2, low: 2658.6, close: 2661.5, annotation: 'Target reached at Buy-Side Liquidity' },
  { index: 43, time: '03:30', session: 'London', open: 2661.5, high: 2662.8, low: 2659.8, close: 2661.0 },
];

export const XAUUSD_STRUCTURES: StructureLineAnnotation[] = [
  {
    id: 'choch-bull',
    kind: 'CHoCH',
    label: 'CHoCH',
    price: 2640.8,
    startIndex: 6,
    endIndex: 12,
    direction: 'bullish',
  },
  {
    id: 'bos-bull',
    kind: 'BOS',
    label: 'BOS',
    price: 2651.2,
    startIndex: 16,
    endIndex: 22,
    direction: 'bullish',
  },
];

export const XAUUSD_ZONES: ZoneAnnotation[] = [
  {
    id: 'bull-ob',
    kind: 'OB',
    label: 'Bullish Order Block',
    shortLabel: 'OB 2631.4–2636.2',
    topPrice: 2636.2,
    bottomPrice: 2631.4,
    startIndex: 9,
    endIndex: 36,
  },
  {
    id: 'bull-fvg',
    kind: 'FVG',
    label: 'Fair Value Gap',
    shortLabel: 'FVG 2638.2–2642.1',
    topPrice: 2642.1,
    bottomPrice: 2638.2,
    startIndex: 11,
    endIndex: 35,
  },
];

export const XAUUSD_LEVELS: HorizontalLevelAnnotation[] = [
  {
    id: 'sell-side-liq',
    kind: 'Liquidity',
    label: 'Sell-Side Liquidity Sweep',
    price: 2634.5,
    startIndex: 4,
    endIndex: 11,
    sweepIndex: 9,
  },
  {
    id: 'buy-side-liq',
    kind: 'Liquidity',
    label: 'Buy-Side Liquidity',
    price: 2661.5,
    startIndex: 23,
    endIndex: 43,
    sweepIndex: 26,
  },
  {
    id: 'key-support',
    kind: 'Support',
    label: 'Support',
    price: 2644.0,
    startIndex: 14,
    endIndex: 32,
  },
  {
    id: 'key-resistance',
    kind: 'Resistance',
    label: 'Resistance',
    price: 2659.4,
    startIndex: 23,
    endIndex: 32,
  },
];

export const XAUUSD_TRADE_PLAN: TradePlanAnnotation = {
  startIndex: 35,
  endIndex: 43,
  entryPrice: 2640.5,
  stopLossPrice: 2630.8,
  takeProfitPrice: 2662.2,
  riskRewardLabel: '1 : 2.24 R:R',
};
