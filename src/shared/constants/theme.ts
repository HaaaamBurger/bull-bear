export const CHART_COLORS = {
  background: '#171923',
  text: '#9aa0b8',
  grid: '#20232f',
  averagePrice: '#ffcc33',
} as const;

export const CHART_TREND_COLORS = {
  up: { line: '#3ddc84', fillTop: 'rgba(61, 220, 132, 0.28)', fillBottom: 'rgba(61, 220, 132, 0)' },
  down: { line: '#ff5c6c', fillTop: 'rgba(255, 92, 108, 0.28)', fillBottom: 'rgba(255, 92, 108, 0)' },
} as const;

export const CHART_BAR_SPACING_PX = 12;
export const CHART_LINE_WIDTH = 2;
export const CHART_POINT_RADIUS = 2.5;
export const CHART_TREND_DAYS = 60;
export const CHART_RIGHT_OFFSET_BARS = 3;

export const CHART_HEIGHT_PX = 280;
export const CHART_FONT_FAMILY = 'Inter, system-ui, sans-serif';
