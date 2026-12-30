import { useMemo, useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import {
  ERP_CATEGORIES,
  ERP_METRICS,
  ERP_RANGES,
  ERP_SERIES,
} from '../../../data/demoData';
import { aggregateErpSeries } from '../../../utils/erpAnalytics';
import { formatCompactINRFromPaise, formatINRFromPaise } from '../../../utils/ui';

function formatMetricValue(metric, value, { compact = false } = {}) {
  if (metric === 'revenue') {
    return compact
      ? formatCompactINRFromPaise(value)
      : formatINRFromPaise(value, { showDecimals: false });
  }
  if (metric === 'orders') {
    return `${value} orders`;
  }
  return `${value} units`;
}

export default function ErpAnalyticsDemo() {
  const [rangeId, setRangeId] = useState('6m');
  const [metric, setMetric] = useState('revenue');
  const [category, setCategory] = useState('all');
  const [viewport, setViewport] = useState('desktop');
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const selectedRange = ERP_RANGES.find((r) => r.id === rangeId) ?? ERP_RANGES[1];

  const stats = useMemo(
    () =>
      aggregateErpSeries(ERP_SERIES, {
        months: selectedRange.months,
        category,
        metric,
      }),
    [selectedRange.months, category, metric]
  );

  const activePoint =
    hoveredIndex !== null && stats.points[hoveredIndex]
      ? stats.points[hoveredIndex]
      : stats.points[stats.points.length - 1];

  // SVG chart geometry
  const width = 620;
  const height = 210;
  const padLeft = 18;
  const padRight = 18;
  const padTop = 20;
  const padBottom = 32;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;

  const maxVal = Math.max(...stats.points.map((p) => p.value), 1);
  const minVal = Math.min(...stats.points.map((p) => p.value), 0);
  const valSpan = Math.max(maxVal - minVal * 0.65, 1);
  const baseLine = minVal * 0.65;

  const coords = stats.points.map((point, idx) => {
    const x =
      stats.points.length === 1
        ? padLeft + innerW / 2
        : padLeft + (idx / (stats.points.length - 1)) * innerW;
    const y = padTop + innerH - ((point.value - baseLine) / valSpan) * innerH;
    return { ...point, x, y, idx };
  });

  const linePath = coords
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    coords.length > 0
      ? `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + innerH).toFixed(1)} Z`
      : '';

  const isMobilePreview = viewport === 'mobile';

  return (
    <div className="preview-frame overflow-hidden" aria-label="Interactive operations analytics demo">
      {/* Header & viewport switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-6">
        <div>
          <p className="text-[14px] font-medium text-ink">Operations overview</p>
          <p className="text-[12px] text-ink-muted">Interactive demo · Synthetic data</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-[8px] border border-line bg-surface p-0.5" role="group" aria-label="Date range">
            {ERP_RANGES.map((range) => {
              const active = rangeId === range.id;
              return (
                <button
                  key={range.id}
                  type="button"
                  onClick={() => {
                    setRangeId(range.id);
                    setHoveredIndex(null);
                  }}
                  className={`min-h-[30px] rounded-[6px] px-2.5 font-mono text-[12px] font-medium transition-colors ${
                    active ? 'control-shadow bg-elevated text-ink' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {range.label}
                </button>
              );
            })}
          </div>

          <div className="hidden rounded-[8px] border border-line bg-surface p-0.5 sm:inline-flex" role="group" aria-label="Preview layout">
            <button
              type="button"
              onClick={() => setViewport('desktop')}
              aria-label="Desktop view"
              aria-pressed={viewport === 'desktop'}
              className={`inline-flex h-[30px] w-[30px] items-center justify-center rounded-[6px] transition-colors ${
                viewport === 'desktop' ? 'control-shadow bg-elevated text-ink' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewport('mobile')}
              aria-label="Mobile view"
              aria-pressed={viewport === 'mobile'}
              className={`inline-flex h-[30px] w-[30px] items-center justify-center rounded-[6px] transition-colors ${
                viewport === 'mobile' ? 'control-shadow bg-elevated text-ink' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Controls row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-surface/50 px-4 py-2.5 sm:px-6">
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Metric">
          {ERP_METRICS.map((item) => {
            const active = metric === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMetric(item.id)}
                className={`min-h-[32px] rounded-[6px] px-3 text-[12px] font-medium transition-colors ${
                  active
                    ? 'bg-accent text-accent-ink'
                    : 'text-ink-secondary hover:bg-elevated hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <label className="flex items-center gap-2 text-[12px] text-ink-muted">
          <span className="sr-only">Filter by product line</span>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setHoveredIndex(null);
            }}
            className="min-h-[32px] rounded-[6px] border border-line bg-elevated px-2.5 text-[12px] font-medium text-ink focus:border-accent focus:outline-none"
          >
            {ERP_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Dashboard Body */}
      <div className={`p-4 sm:p-6 ${isMobilePreview ? 'flex justify-center bg-surface/40' : ''}`}>
        <div
          className={`w-full transition-all duration-200 ${
            isMobilePreview
              ? 'max-w-[340px] rounded-[16px] border border-line bg-elevated p-4'
              : ''
          }`}
        >
          {/* Consistent summary KPIs */}
          <div className={`grid gap-4 pb-5 ${isMobilePreview ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3'}`}>
            <div>
              <p className="text-[12px] text-ink-muted">
                {metric === 'revenue'
                  ? `Revenue (${selectedRange.label})`
                  : metric === 'orders'
                    ? `Orders (${selectedRange.label})`
                    : 'Ending inventory'}
              </p>
              <div className="mt-1 flex flex-wrap items-baseline gap-2">
                <span className="font-mono text-[22px] font-medium tracking-[-0.02em] tabular-nums text-ink sm:text-[26px]">
                  {formatMetricValue(metric, stats.activeHeadline, { compact: metric === 'revenue' })}
                </span>
                {stats.deltaPercent !== null && (
                  <span
                    className={`rounded-[6px] px-1.5 py-0.5 font-mono text-[11px] font-medium tabular-nums ${
                      stats.deltaPercent >= 0
                        ? 'bg-live-bg text-live'
                        : 'bg-warn-bg text-warn'
                    }`}
                  >
                    {stats.deltaPercent >= 0 ? '+' : ''}
                    {stats.deltaPercent}%
                  </span>
                )}
              </div>
            </div>

            <div>
              <p className="text-[12px] text-ink-muted">Total orders</p>
              <p className="mt-1 font-mono text-[19px] font-medium tabular-nums text-ink">
                {stats.totalOrders}
              </p>
            </div>

            {!isMobilePreview && (
              <div className="hidden sm:block">
                <p className="text-[12px] text-ink-muted">Avg. order value</p>
                <p className="mt-1 font-mono text-[19px] font-medium tabular-nums text-ink">
                  {formatCompactINRFromPaise(stats.avgOrderValuePaise)}
                </p>
              </div>
            )}
          </div>

          {/* Interactive SVG Chart */}
          <div className="rounded-[12px] border border-line bg-surface/40 px-3 pt-3 pb-2">
            <div className="mb-2 flex items-center justify-between gap-2 px-1 text-[12px]">
              <span className="font-medium text-ink">
                {activePoint ? `${activePoint.month} · ` : ''}
                <span className="font-mono tabular-nums text-accent">
                  {activePoint ? formatMetricValue(metric, activePoint.value) : '—'}
                </span>
              </span>
              <span className="text-ink-muted">
                Peak: {stats.peakPoint ? stats.peakPoint.month : '—'}
              </span>
            </div>

            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-[180px] w-full select-none sm:h-[205px]"
              role="img"
              aria-label={`Chart showing ${metric} over the last ${selectedRange.months} months`}
            >
              {/* Subtle horizontal hairlines */}
              {[0.25, 0.6, 0.95].map((ratio) => {
                const y = padTop + innerH * ratio;
                return (
                  <line
                    key={ratio}
                    x1={padLeft}
                    x2={width - padRight}
                    y1={y}
                    y2={y}
                    stroke="var(--border-subtle)"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Soft tinted area fill (subtle, flat single opacity) */}
              {areaPath && (
                <path
                  d={areaPath}
                  fill="var(--accent-subtle)"
                  opacity="0.75"
                />
              )}

              {/* Data line */}
              {linePath && (
                <path
                  d={linePath}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.25"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}

              {/* Interactive points */}
              {coords.map((pt) => {
                const isSelected = activePoint?.month === pt.month;
                return (
                  <g
                    key={pt.month}
                    onMouseEnter={() => setHoveredIndex(pt.idx)}
                    onClick={() => setHoveredIndex(pt.idx)}
                    onFocus={() => setHoveredIndex(pt.idx)}
                    tabIndex={0}
                    role="button"
                    aria-label={`${pt.month}: ${formatMetricValue(metric, pt.value)}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    <rect
                      x={pt.x - 22}
                      y={padTop}
                      width="44"
                      height={innerH + padBottom}
                      fill="transparent"
                    />
                    {isSelected && (
                      <line
                        x1={pt.x}
                        x2={pt.x}
                        y1={pt.y}
                        y2={padTop + innerH}
                        stroke="var(--border-strong)"
                        strokeWidth="1"
                        strokeDasharray="3 3"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 5 : 3.25}
                      fill={isSelected ? 'var(--accent)' : 'var(--bg-elevated)'}
                      stroke="var(--accent)"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={height - 10}
                      textAnchor="middle"
                      fill={isSelected ? 'var(--text-primary)' : 'var(--text-muted)'}
                      fontSize="11"
                      fontFamily="var(--font-mono)"
                      fontWeight={isSelected ? '600' : '400'}
                    >
                      {pt.month}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
