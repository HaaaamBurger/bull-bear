import { useEffect, useRef, type RefObject } from 'react';
import {
  createChart,
  LineStyle,
  type AreaData,
  type IChartApi,
  type IPriceLine,
  type ISeriesApi,
} from 'lightweight-charts';
import type { PriceCandle } from '@/game';
import {
  CHART_BAR_SPACING_PX,
  CHART_COLORS,
  CHART_FONT_FAMILY,
  CHART_HEIGHT_PX,
  CHART_LINE_WIDTH,
  CHART_POINT_RADIUS,
  CHART_RIGHT_OFFSET_BARS,
  CHART_TREND_COLORS,
  CHART_TREND_DAYS,
} from '@/shared/constants/theme';
import { localeTag, t } from '@/shared/i18n';
import { toChartDate } from '@/shared/format';

type ChartRefs = {
  chart: IChartApi;
  series: ISeriesApi<'Area'>;
  syncedCompanyId: string | null;
  syncedLength: number;
  averagePriceLine: IPriceLine | null;
};

function createStyledChart(container: HTMLElement): ChartRefs {
  const chart = createChart(container, {
    autoSize: true,
    height: CHART_HEIGHT_PX,
    localization: { locale: localeTag() },
    layout: {
      background: { color: CHART_COLORS.background },
      textColor: CHART_COLORS.text,
      fontFamily: CHART_FONT_FAMILY,
    },
    grid: { vertLines: { visible: false }, horzLines: { color: CHART_COLORS.grid } },
    rightPriceScale: { borderVisible: false },
    timeScale: {
      borderVisible: false,
      rightOffset: CHART_RIGHT_OFFSET_BARS,
      barSpacing: CHART_BAR_SPACING_PX,
    },
  });
  const series = chart.addAreaSeries({
    lineWidth: CHART_LINE_WIDTH,
    pointMarkersVisible: true,
    pointMarkersRadius: CHART_POINT_RADIUS,
  });
  return { chart, series, syncedCompanyId: null, syncedLength: 0, averagePriceLine: null };
}

function toChartPoint({ month, day, close }: PriceCandle): AreaData {
  return { time: toChartDate(month, day), value: close };
}

function isRisingTrend(candles: PriceCandle[]): boolean {
  const recent = candles.slice(-CHART_TREND_DAYS);
  return (recent.at(-1)?.close ?? 0) >= (recent[0]?.open ?? 0);
}

function applyTrendColors(series: ISeriesApi<'Area'>, isRising: boolean) {
  const palette = isRising ? CHART_TREND_COLORS.up : CHART_TREND_COLORS.down;
  series.applyOptions({
    lineColor: palette.line,
    topColor: palette.fillTop,
    bottomColor: palette.fillBottom,
  });
}

function showLatestDays(chart: IChartApi) {
  chart.timeScale().applyOptions({ barSpacing: CHART_BAR_SPACING_PX });
  chart.timeScale().scrollToRealTime();
}

function useChartInstance(containerRef: RefObject<HTMLDivElement>) {
  const refs = useRef<ChartRefs | null>(null);
  useEffect(() => {
    if (!containerRef.current) return;
    refs.current = createStyledChart(containerRef.current);
    return () => {
      refs.current?.chart.remove();
      refs.current = null;
    };
  }, [containerRef]);
  return refs;
}

function useCandleSync(refs: RefObject<ChartRefs | null>, candles: PriceCandle[], companyId: string) {
  useEffect(() => {
    const current = refs.current;
    const lastCandle = candles.at(-1);
    if (!current || !lastCandle) return;
    const isSameSeries = current.syncedCompanyId === companyId && candles.length - current.syncedLength <= 1;
    if (isSameSeries) {
      current.series.update(toChartPoint(lastCandle));
    } else {
      current.series.setData(candles.map(toChartPoint));
      showLatestDays(current.chart);
    }
    applyTrendColors(current.series, isRisingTrend(candles));
    current.syncedCompanyId = companyId;
    current.syncedLength = candles.length;
  }, [refs, candles, companyId]);
}

function useAveragePriceLine(refs: RefObject<ChartRefs | null>, averagePrice: number | null) {
  useEffect(() => {
    const current = refs.current;
    if (!current) return;
    if (current.averagePriceLine) current.series.removePriceLine(current.averagePriceLine);
    current.averagePriceLine = averagePrice
      ? current.series.createPriceLine({
          price: averagePrice,
          color: CHART_COLORS.averagePrice,
          lineStyle: LineStyle.Dashed,
          lineWidth: 1,
          title: t().COMPANY_TEXTS.averagePriceLine,
        })
      : null;
  }, [refs, averagePrice]);
}

export type PriceChartData = {
  companyId: string;
  candles: PriceCandle[];
  averagePrice: number | null;
};

export function usePriceChart(containerRef: RefObject<HTMLDivElement>, data: PriceChartData) {
  const refs = useChartInstance(containerRef);
  useCandleSync(refs, data.candles, data.companyId);
  useAveragePriceLine(refs, data.averagePrice);
}
