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
    accent: 'text-cyan-400',
    border: 'border-cyan-500/30',
    glow: 'bg-cyan-500/15',
  },
  {
    id: 'ffi',
    step: '02',
    icon: Cpu,
    title: 'C/C++ Dart FFI Engine',
    subtitle: 'libsindi_video • 16KB Ready',
    accent: 'text-blue-400',
    border: 'border-blue-500/30',
    glow: 'bg-blue-500/15',
  },
  {
    id: 'ai',
    step: '03',
    icon: Sparkles,
    title: 'On-Device AI',
    subtitle: 'PyTorch .ptl + TFLite',
    accent: 'text-indigo-400',
    border: 'border-indigo-500/30',
    glow: 'bg-indigo-500/15',
  },
  {
    id: 'hardware',
    step: '04',
    icon: Radio,
    title: 'USB-Serial LED & MJPEG Cast',
    subtitle: '4-Ch Control • Local QR Cast',
    accent: 'text-emerald-400',
    border: 'border-emerald-500/30',
    glow: 'bg-emerald-500/15',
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
    barGradient: 'from-cyan-500 to-blue-500',
  },
  {
    label: 'Report Render',
    before: '~13.0s',
    after: '~3.0s',
    delta: '-77%',
    beforeWidth: '94%',
    afterWidth: '23%',
    barGradient: 'from-emerald-400 to-cyan-500',
  },
  {
    label: 'Automated Test Coverage',
    before: '2 files',
    after: '75+ files',
    delta: '37×',
    beforeWidth: '6%',
    afterWidth: '100%',
    barGradient: 'from-blue-500 to-emerald-400',
    isGrowth: true,
  },
];

export default function SindiArchitectureGraphic({ compact = false }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#050914] p-4 text-slate-100 shadow-2xl sm:p-5">
      {/* Subtle grid + ambient glow */}
      <div className="fine-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div
        className="pointer-events-none absolute -left-20 -top-20 h-60 w-60 rounded-full blur-3xl"
        style={{ background: 'rgba(6, 182, 212, 0.14)' }}
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-64 w-64 rounded-full blur-3xl"
        style={{ background: 'rgba(59, 130, 246, 0.14)' }}
      />

      {/* Top instrumentation header */}
      <div className="relative mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-3">
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
          <span>System Pipeline Architecture</span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          <ShieldCheck className="h-3 w-3" />
          NDA-Safe • Zero Raw Imagery
        </span>
      </div>

      {/* 1. Animated System Pipeline */}
      <div className="relative mb-5">
        {/* Desktop SVG pulse bus behind the 4 nodes */}
        <svg
          className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-12 w-full -translate-y-1/2 lg:block"
          viewBox="0 0 800 48"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sindiBusGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="50%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient>
          </defs>
          <line
            x1="70"
            y1="24"
            x2="730"
            y2="24"
            stroke="rgba(148,163,184,0.22)"
            strokeWidth="2"
          />
          <line
            x1="70"
            y1="24"
            x2="730"
            y2="24"
            stroke="url(#sindiBusGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="svg-pulse-flow"
          />
        </svg>

        <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PIPELINE_NODES.map((node, idx) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`relative rounded-xl border ${node.border} bg-[#0A1120]/95 p-3 backdrop-blur-md`}
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${node.glow}`}>
                    <Icon className={`h-4 w-4 ${node.accent}`} />
                  </div>
                  <span className="font-mono text-[10px] tabular-nums text-slate-500">
                    {node.step}
                  </span>
                </div>
                <p className="mt-2.5 font-display text-xs font-semibold leading-snug text-white">
                  {node.title}
                </p>
                <p className="mt-1 font-mono text-[10px] text-slate-400">
                  {node.subtitle}
                </p>
                {/* Live node pulse indicator */}
                <span className="absolute right-3 bottom-3 h-1.5 w-1.5 rounded-full bg-cyan-400/80 shadow-[0_0_8px_#06B6D4]" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 2 & 3: Performance Delta Bars + Anonymized Camera Studio HUD Wireframe */}
      <div className={`relative grid grid-cols-1 gap-4 ${compact ? 'md:grid-cols-2' : 'lg:grid-cols-12'}`}>
        {/* Performance Delta Bars */}
        <div
          className={`flex flex-col justify-between rounded-xl border border-white/8 bg-[#090F1E]/90 p-4 ${
            compact ? '' : 'lg:col-span-6'
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-300">
              <Activity className="h-3.5 w-3.5 text-cyan-400" />
              Performance Benchmarks
            </span>
            <span className="font-mono text-[10px] text-slate-500">Before → After</span>
          </div>

          <div className="space-y-4">
            {LATENCY_BARS.map((item) => (
              <div key={item.label} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-200">{item.label}</span>
                  <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                    <span className="text-slate-500 line-through">{item.before}</span>
                    <span className="font-semibold text-white">{item.after}</span>
                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-400">
                      {item.delta}
                    </span>
                  </div>
                </div>

                {/* Before bar */}
                <div className="h-2 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.beforeWidth }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-slate-600/55"
                  />
                </div>

                {/* After bar */}
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.afterWidth }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full bg-gradient-to-r ${item.barGradient} shadow-[0_0_12px_rgba(6,182,212,0.45)]`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Anonymized Dark Camera Studio HUD Wireframe */}
        <div
          className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#03060E] p-3.5 ${
            compact ? '' : 'lg:col-span-6'
          }`}
        >
          {/* Top HUD status bar */}
          <div className="mb-2.5 flex items-center justify-between gap-2 font-mono text-[9px] text-slate-400">
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
              <Lock className="h-2.5 w-2.5" />
              KIOSK • 94%
              <BatteryCharging className="h-2.5 w-2.5" />
            </span>
            <span className="uppercase tracking-[0.14em] text-slate-500">
              Camera Studio HUD
            </span>
            <span className="inline-flex items-center gap-1 text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              IMU OK
            </span>
          </div>

          {/* Abstract viewfinder canvas */}
          <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-lg border border-white/8 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12)_0%,rgba(5,9,20,0.95)_68%)]">
            {/* Corner reticle brackets */}
            <div className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t-2 border-l-2 border-cyan-400/70" />
            <div className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t-2 border-r-2 border-cyan-400/70" />
            <div className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b-2 border-l-2 border-cyan-400/70" />
            <div className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b-2 border-r-2 border-cyan-400/70" />

            {/* Left vertical LED 4-channel intensity slider */}
            <div className="absolute left-4 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1.5">
              <Sun className="h-3 w-3 text-amber-300/80" />
              <div className="relative h-20 w-1.5 rounded-full bg-white/10">
                <div className="absolute inset-x-0 bottom-0 h-3/4 rounded-full bg-gradient-to-t from-cyan-400 to-amber-300" />
                <div className="absolute left-1/2 top-1/4 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-white bg-cyan-300 shadow-[0_0_8px_#06B6D4]" />
              </div>
              <span className="font-mono text-[8px] text-slate-500">4-CH</span>
            </div>

            {/* Center proximity-arming indicator ring */}
            <svg className="h-32 w-32" viewBox="0 0 120 120" aria-hidden="true">
              <circle
                cx="60"
                cy="60"
                r="46"
                fill="none"
                stroke="rgba(148,163,184,0.18)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle
                cx="60"
                cy="60"
                r="38"
                fill="none"
                stroke="#06B6D4"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="svg-pulse-flow-slow"
              />
              <circle
                cx="60"
                cy="60"
                r="22"
                fill="rgba(6,182,212,0.06)"
                stroke="rgba(59,130,246,0.5)"
                strokeWidth="1.2"
              />
              <line x1="54" y1="60" x2="66" y2="60" stroke="#67E8F9" strokeWidth="1" />
              <line x1="60" y1="54" x2="60" y2="66" stroke="#67E8F9" strokeWidth="1" />
            </svg>

            <div className="absolute top-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#050914]/85 px-2 py-0.5 font-mono text-[8.5px] text-cyan-300">
              PROXIMITY ARMED • 9.2 CM
            </div>

            {/* Right MJPEG status pill */}
            <div className="absolute right-3 top-1/2 -translate-y-1/2 space-y-1 text-right font-mono text-[8px] text-slate-400">
              <div className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 text-emerald-300">
                MJPEG LIVE
              </div>
              <div className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5">
                USB-LED
              </div>
              <div className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5">
                PTL + TFL
              </div>
            </div>

            {/* Bottom radial zoom wheel */}
            <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-[#070D1B]/90 px-3 py-1 font-mono text-[9px] tabular-nums">
              <span className="text-slate-500">1.0×</span>
              <span className="text-slate-500">1.5×</span>
              <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 font-semibold text-cyan-300 ring-1 ring-cyan-400/40">
                2.0×
              </span>
              <span className="text-slate-500">3.0×</span>
            </div>
          </div>

          <p className="mt-2 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-slate-500">
            Abstracted Viewfinder Schematic • No Clinical Data
          </p>
        </div>
      </div>
    </div>
  );
}
