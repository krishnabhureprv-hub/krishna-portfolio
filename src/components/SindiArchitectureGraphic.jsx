import { ArrowRight } from 'lucide-react';

const STATS = [
  {
    value: '13.8s → 2.2s',
    label: 'Faster Capture Speed',
  },
  {
    value: '~13s → ~3s',
    label: 'Faster Report Loading',
  },
  {
    value: '134+',
    label: 'Production Updates Shipped',
  },
];

const PIPELINE_STEPS = [
  'Custom Camera',
  'Native C++ Engine',
  'On-Device AI',
  'Live TV Cast & USB Light',
];

export default function SindiArchitectureGraphic() {
  return (
    <div className="w-full">
      {/* Top Row: 3 clean elevated stat boxes side-by-side */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-none border border-well-line bg-surface p-5"
          >
            <p className="font-display text-2xl font-extrabold tracking-[-0.025em] tabular-nums text-ink sm:text-[1.75rem]">
              {stat.value}
            </p>
            <p className="mt-1.5 text-sm font-medium text-muted">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Bottom Row: Simple 4-step horizontal strip with arrow icons */}
      <div className="mt-4 flex flex-col items-stretch gap-2 border-t border-well-line pt-4 lg:flex-row lg:items-center lg:gap-2.5">
        {PIPELINE_STEPS.map((step, idx) => (
          <div key={step} className="flex flex-1 flex-col items-center gap-2 lg:flex-row lg:gap-2.5">
            <div className="flex w-full flex-1 items-center justify-center rounded-none border border-well-line bg-surface px-4 py-3.5 text-center">
              <span className="font-display text-sm font-semibold text-ink">
                {step}
              </span>
            </div>
            {idx < PIPELINE_STEPS.length - 1 && (
              <ArrowRight
                className="h-4 w-4 shrink-0 rotate-90 text-accent-text lg:rotate-0"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>

      {/* Subtle NDA note */}
      <p className="mt-4 text-center text-xs text-subtle">
        NDA-safe overview — clinical screens omitted.
      </p>
    </div>
  );
}
