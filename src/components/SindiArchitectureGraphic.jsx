import { motion } from 'framer-motion';
import {
  Activity,
  BatteryCharging,
  Camera,
  Cpu,
  Lock,
  Radio,
  ShieldCheck,
  Sparkles,
  Sun,
} from 'lucide-react';

const PIPELINE_NODES = [
  {
    id: 'camera2',
    step: '01',
    icon: Camera,
    title: 'Camera2 Lens Lock (Fork)',
    subtitle: 'Macro ~8–10cm • Wide Sensor',
    accentHex: '#2563EB',
    onAccent: '#FFFFFF',
    textClass: 'text-cobalt-text',
  },
  {
    id: 'ffi',
    step: '02',
    icon: Cpu,
    title: 'C/C++ Dart FFI Engine',
    subtitle: 'libsindi_video • 16KB Ready',
    accentHex: '#D97706',
    onAccent: '#09090B',
    textClass: 'text-amber-text',
  },
  {
    id: 'ai',
    step: '03',
    icon: Sparkles,
    title: 'On-Device AI',
    subtitle: 'PyTorch .ptl + TFLite',
    accentHex: '#2563EB',
    onAccent: '#FFFFFF',
    textClass: 'text-cobalt-text',
  },
  {
    id: 'hardware',
    step: '04',
    icon: Radio,
    title: 'USB-Serial LED & MJPEG Cast',
    subtitle: '4-Ch Control • Local QR Cast',
    accentHex: '#D97706',
    onAccent: '#09090B',
    textClass: 'text-amber-text',
  },
];

const LATENCY_BARS = [
  {
    label: 'Capture Latency',
    before: '13.8s',
    after: '2.2s',
    delta: '-84%',
    beforeWidth: '100%',
    afterWidth: '16%',
    afterColor: '#D97706',
    deltaBg: '#D97706',
    deltaInk: '#09090B',
  },
  {
    label: 'Report Render',
    before: '~13.0s',
    after: '~3.0s',
    delta: '-77%',
    beforeWidth: '94%',
    afterWidth: '23%',
    afterColor: '#2563EB',
    deltaBg: '#2563EB',
    deltaInk: '#FFFFFF',
  },
  {
    label: 'Automated Test Coverage',
    before: '2 files',
    after: '75+ files',
    delta: '37×',
    beforeWidth: '6%',
    afterWidth: '100%',
    afterColor: '#D97706',
    deltaBg: '#D97706',
    deltaInk: '#09090B',
  },
];

export default function SindiArchitectureGraphic({ compact = false }) {
  return (
    <div className="relative overflow-hidden rounded-none border border-line-strong bg-canvas p-4 text-ink sm:p-5">
      {/* Crisp technical blueprint grid — zero glow, zero blur */}
      <div className="blueprint-grid-bg pointer-events-none absolute inset-0" />

      {/* Top instrumentation header */}
      <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
          <span className="h-2 w-2 rounded-none bg-amber" aria-hidden="true" />
          <span>System Pipeline Blueprint</span>
          <span className="text-subtle">// REV 2.4</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-none border border-amber bg-amber px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#09090B]">
          <ShieldCheck className="h-3 w-3" />
          NDA-Safe • Zero Raw Imagery
        </span>
      </div>

      {/* 1. Technical Schematic Pipeline */}
      <div className="relative mb-5">
        {/* Desktop SVG dashed bus behind the 4 nodes (zero blur/glow) */}
        <svg
          className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-10 w-full -translate-y-1/2 lg:block"
          viewBox="0 0 800 40"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="40"
            y1="20"
            x2="760"
            y2="20"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <line
            x1="40"
            y1="20"
            x2="395"
            y2="20"
            stroke="#2563EB"
            strokeWidth="2"
            className="svg-pulse-flow"
          />
          <line
            x1="405"
            y1="20"
            x2="760"
            y2="20"
            stroke="#D97706"
            strokeWidth="2"
            className="svg-pulse-flow"
          />
          <rect x="196" y="16" width="8" height="8" fill="#2563EB" />
          <rect x="396" y="16" width="8" height="8" fill="#D97706" />
          <rect x="596" y="16" width="8" height="8" fill="#2563EB" />
        </svg>

        <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_NODES.map((node, idx) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="relative rounded-none border border-line-strong bg-surface p-3.5"
              >
                {/* Solid 2px top accent bar */}
                <div
                  className="absolute inset-x-0 top-0 h-[2px]"
                  style={{ backgroundColor: node.accentHex }}
                />

                <div className="flex items-center justify-between pt-0.5">
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-none"
                    style={{
                      backgroundColor: node.accentHex,
                      color: node.onAccent,
                    }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className={`font-mono text-[11px] font-bold tabular-nums ${node.textClass}`}>
                    {node.step}
                  </span>
                </div>

                <p className="mt-3 font-display text-xs font-bold leading-snug text-ink">
                  {node.title}
                </p>
                <p className="mt-1 font-mono text-[10px] text-muted">
                  {node.subtitle}
                </p>

                {/* Sharp square status marker */}
                <span
                  className="absolute right-3 bottom-3 h-1.5 w-1.5 rounded-none"
                  style={{ backgroundColor: node.accentHex }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 2 & 3: Performance Benchmarks + Anonymized Camera Studio Schematic */}
      <div className={`relative grid grid-cols-1 gap-4 ${compact ? 'md:grid-cols-2' : 'lg:grid-cols-12'}`}>
        {/* Performance Delta Bars */}
        <div
          className={`flex flex-col justify-between rounded-none border border-line-strong bg-surface p-4 ${
            compact ? '' : 'lg:col-span-6'
          }`}
        >
          <div className="mb-3.5 flex items-center justify-between border-b border-line pb-2.5">
            <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink">
              <Activity className="h-3.5 w-3.5 text-amber-text" />
              Performance Benchmarks
            </span>
            <span className="font-mono text-[10px] text-subtle">Before → After</span>
          </div>

          <div className="space-y-4">
            {LATENCY_BARS.map((item) => (
              <div key={item.label} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-display font-semibold text-ink">{item.label}</span>
                  <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                    <span className="text-subtle line-through">{item.before}</span>
                    <span className="font-bold text-ink">{item.after}</span>
                    <span
                      className="rounded-none px-1.5 py-0.5 text-[10px] font-bold"
                      style={{
                        backgroundColor: item.deltaBg,
                        color: item.deltaInk,
                      }}
                    >
                      {item.delta}
                    </span>
                  </div>
                </div>

                {/* Before bar (flat neutral) */}
                <div className="h-1.5 w-full overflow-hidden rounded-none bg-elevated">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.beforeWidth }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-none bg-line-strong"
                  />
                </div>

                {/* After bar (solid Amber or Cobalt, zero blur/shadow) */}
                <div className="h-2.5 w-full overflow-hidden rounded-none bg-elevated">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.afterWidth }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.72, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-none"
                    style={{ backgroundColor: item.afterColor }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Anonymized Camera Studio Technical Schematic */}
        <div
          className={`relative flex flex-col justify-between overflow-hidden rounded-none border border-line-strong bg-surface p-4 ${
            compact ? '' : 'lg:col-span-6'
          }`}
        >
          {/* Top HUD status bar */}
          <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2.5 font-mono text-[9px] text-muted">
            <span className="inline-flex items-center gap-1 rounded-none border border-line-strong bg-elevated px-2 py-0.5 font-semibold text-ink">
              <Lock className="h-2.5 w-2.5 text-amber-text" />
              KIOSK • 94%
              <BatteryCharging className="h-2.5 w-2.5 text-cobalt-text" />
            </span>
            <span className="uppercase tracking-[0.14em] text-subtle">
              Camera HUD Schematic
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-cobalt-text">
              <span className="h-1.5 w-1.5 rounded-none bg-cobalt" />
              IMU OK
            </span>
          </div>

          {/* Crisp wireframe viewfinder canvas */}
          <div className="blueprint-grid-bg relative flex h-44 items-center justify-center overflow-hidden rounded-none border border-line-strong bg-canvas">
            {/* Sharp corner reticle brackets */}
            <div className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-cobalt" />
            <div className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-cobalt" />
            <div className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-cobalt" />
            <div className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-cobalt" />

            {/* Left vertical LED 4-channel intensity slider */}
            <div className="absolute left-3.5 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1.5">
              <Sun className="h-3 w-3 text-amber-text" />
              <div className="relative h-20 w-1.5 border border-line-strong bg-elevated">
                <div className="absolute inset-x-0 bottom-0 h-3/4 bg-amber" />
                <div className="absolute left-1/2 top-1/4 h-2.5 w-3 -translate-x-1/2 border border-ink bg-surface" />
              </div>
              <span className="font-mono text-[8px] font-semibold text-subtle">4-CH</span>
            </div>

            {/* Center SVG blueprint reticle with clean animated dashed ring */}
            <svg className="h-32 w-32" viewBox="0 0 120 120" aria-hidden="true">
              <rect
                x="14"
                y="14"
                width="92"
                height="92"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1"
              />
              <circle
                cx="60"
                cy="60"
                r="42"
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <circle
                cx="60"
                cy="60"
                r="34"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2"
                className="svg-pulse-flow-slow"
              />
              <circle
                cx="60"
                cy="60"
                r="18"
                fill="none"
                stroke="#D97706"
                strokeWidth="1.5"
              />
              <line x1="50" y1="60" x2="70" y2="60" stroke="#D97706" strokeWidth="1" />
              <line x1="60" y1="50" x2="60" y2="70" stroke="#D97706" strokeWidth="1" />
              <rect x="58" y="58" width="4" height="4" fill="#2563EB" />
            </svg>

            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-none border border-line-strong bg-surface px-2 py-0.5 font-mono text-[8.5px] font-semibold text-ink">
              PROXIMITY ARMED • 9.2 CM
            </div>

            {/* Right MJPEG status stack */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 space-y-1 text-right font-mono text-[8px] font-semibold">
              <div className="rounded-none border border-cobalt bg-cobalt px-1.5 py-0.5 text-white">
                MJPEG LIVE
              </div>
              <div className="rounded-none border border-line-strong bg-surface px-1.5 py-0.5 text-ink">
                USB-LED
              </div>
              <div className="rounded-none border border-line-strong bg-surface px-1.5 py-0.5 text-ink">
                PTL + TFL
              </div>
            </div>

            {/* Bottom zoom step selector */}
            <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center border border-line-strong bg-surface font-mono text-[9px] tabular-nums">
              <span className="px-2 py-0.5 text-subtle">1.0×</span>
              <span className="border-l border-line px-2 py-0.5 text-subtle">1.5×</span>
              <span className="border-l border-line bg-amber px-2 py-0.5 font-bold text-[#09090B]">
                2.0×
              </span>
              <span className="border-l border-line px-2 py-0.5 text-subtle">3.0×</span>
            </div>
          </div>

          <p className="mt-2.5 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-subtle">
            Abstracted Viewfinder Schematic • No Clinical Data
          </p>
        </div>
      </div>
    </div>
  );
}
