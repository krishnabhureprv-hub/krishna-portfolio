import { useState } from 'react';
import { Film, Image as ImageIcon, Lock, Wifi } from 'lucide-react';

function getDisplayPath(src = '') {
  const clean = src.replace(/^\/+/, '');
  return clean ? `public/${clean}` : 'public/showcase/preview.png';
}

function BrowserWireframePlaceholder({ src, label, accent = '#3B82F6', secondary = '#06B6D4', isVideo }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070C18] text-slate-300">
      {/* Subtle architectural gradient wash */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 18% 18%, ${accent}33 0%, transparent 50%), radial-gradient(circle at 86% 82%, ${secondary}28 0%, transparent 52%)`,
        }}
      />
      <div className="fine-grid-bg pointer-events-none absolute inset-0 opacity-70" />

      {/* Abstract dashboard wireframe silhouette */}
      <div className="relative flex h-full w-full flex-col gap-2.5 p-3 sm:p-4">
        <div className="flex flex-1 gap-3">
          {/* Sidebar skeleton */}
          <div className="hidden w-[22%] flex-col gap-2 rounded-lg border border-white/8 bg-white/[0.03] p-2.5 sm:flex">
            <div className="h-2.5 w-3/4 rounded-full bg-white/15" />
            <div className="mt-1 h-2 w-full rounded-full" style={{ backgroundColor: `${accent}55` }} />
            <div className="h-2 w-5/6 rounded-full bg-white/10" />
            <div className="h-2 w-2/3 rounded-full bg-white/10" />
            <div className="h-2 w-4/5 rounded-full bg-white/10" />
            <div className="mt-auto h-6 w-full rounded-md border border-white/8 bg-white/[0.03]" />
          </div>

          {/* Main canvas skeleton */}
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="grid grid-cols-3 gap-2">
              {[0.55, 0.35, 0.45].map((opacity, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-white/8 bg-white/[0.03] p-2"
                >
                  <div className="h-1.5 w-1/2 rounded-full bg-white/15" />
                  <div
                    className="mt-2 h-3 w-3/4 rounded-sm"
                    style={{
                      backgroundColor: idx === 0 ? `${accent}` : idx === 1 ? `${secondary}` : '#10B981',
                      opacity,
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="relative flex flex-1 items-end gap-1.5 overflow-hidden rounded-lg border border-white/8 bg-white/[0.025] p-3">
              {[38, 62, 48, 76, 58, 86, 70, 92, 66, 82].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    background: `linear-gradient(180deg, ${i % 2 === 0 ? accent : secondary}75 0%, ${i % 2 === 0 ? accent : secondary}12 100%)`,
                  }}
                />
              ))}

              {/* Center glass pill showing expected filename */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#070C18]/45 px-3 text-center backdrop-blur-[2px]">
                {label && (
                  <span className="font-display text-xs font-semibold tracking-tight text-white/90 sm:text-sm">
                    {label}
                  </span>
                )}
                <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-full border border-white/15 bg-[#0B1221]/90 px-2.5 py-1 font-mono text-[10px] text-slate-300 shadow-lg sm:text-[11px]">
                  {isVideo ? (
                    <Film className="h-3 w-3 shrink-0 text-cyan-400" />
                  ) : (
                    <ImageIcon className="h-3 w-3 shrink-0 text-blue-400" />
                  )}
                  <span className="truncate">Add {getDisplayPath(src)}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneWireframePlaceholder({ src, label, accent = '#10B981', secondary = '#3B82F6', isVideo }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#070C18] text-slate-300">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 15%, ${accent}38 0%, transparent 55%), radial-gradient(circle at 50% 90%, ${secondary}28 0%, transparent 55%)`,
        }}
      />
      <div className="fine-grid-bg pointer-events-none absolute inset-0 opacity-65" />

      <div className="relative flex h-full flex-col gap-2 p-2.5 pt-7">
        {/* Top app bar skeleton */}
        <div className="flex items-center justify-between">
          <div className="h-2.5 w-14 rounded-full bg-white/20" />
          <div className="h-4 w-4 rounded-full" style={{ backgroundColor: `${accent}55` }} />
        </div>

        {/* Stat banner */}
        <div
          className="rounded-lg border border-white/10 p-2"
          style={{ background: `linear-gradient(135deg, ${accent}24, ${secondary}12)` }}
        >
          <div className="h-1.5 w-10 rounded-full bg-white/20" />
          <div className="mt-1.5 h-3 w-16 rounded-sm bg-white/30" />
        </div>

        {/* Tile grid */}
        <div className="grid flex-1 grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="rounded-lg border border-white/8 bg-white/[0.03] p-1.5"
            >
              <div
                className="h-1/2 w-full rounded"
                style={{ backgroundColor: idx % 2 === 0 ? `${accent}24` : `${secondary}20` }}
              />
              <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-white/15" />
            </div>
          ))}
        </div>

        {/* Floating expected filename pill */}
        <div className="absolute inset-x-1.5 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1.5 rounded-xl border border-white/12 bg-[#070C18]/85 px-2 py-2.5 text-center backdrop-blur-sm">
          {label && (
            <span className="font-display text-[10px] font-semibold leading-tight text-white/90">
              {label}
            </span>
          )}
          <span className="inline-flex max-w-full items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 font-mono text-[8.5px] leading-tight text-slate-300">
            {isVideo ? (
              <Film className="h-2.5 w-2.5 shrink-0 text-cyan-400" />
            ) : (
              <ImageIcon className="h-2.5 w-2.5 shrink-0 text-emerald-400" />
            )}
            <span className="break-all leading-tight">{getDisplayPath(src).replace('public/showcase/', '')}</span>
          </span>
        </div>

        {/* Bottom action bar */}
        <div className="h-6 w-full rounded-lg border border-white/10" style={{ backgroundColor: `${accent}30` }} />
      </div>
    </div>
  );
}

export function BrowserWindow({
  src,
  fallbackSrc,
  type,
  label,
  urlLabel = 'app.krishnabhure.dev',
  accent = '#3B82F6',
  secondary = '#06B6D4',
  className = '',
  aspectClass = 'aspect-[16/10]',
}) {
  const [failedSrcs, setFailedSrcs] = useState({});
  const isPrimaryVideo = type === 'video' || (src && /\.(mp4|webm)$/i.test(src));
  const activeSrc =
    src && !failedSrcs[src]
      ? src
      : fallbackSrc && !failedSrcs[fallbackSrc]
        ? fallbackSrc
        : null;
  const activeIsVideo = activeSrc ? /\.(mp4|webm)$/i.test(activeSrc) : isPrimaryVideo;

  const markFailed = (badSrc) => {
    setFailedSrcs((prev) => (prev[badSrc] ? prev : { ...prev, [badSrc]: true }));
  };

  return (
    <div
      className={`device-shadow overflow-hidden rounded-xl border border-white/12 bg-[#0B1120] ${className}`}
    >
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-white/8 bg-[#0E1629] px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-white/8 bg-[#070C18]/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
          <Lock className="h-2.5 w-2.5 shrink-0 text-emerald-400/80" />
          <span className="truncate">{urlLabel}</span>
        </div>
      </div>

      {/* Viewport */}
      <div className={`relative w-full overflow-hidden bg-[#070C18] ${aspectClass}`}>
        {activeSrc ? (
          activeIsVideo ? (
            <video
              key={activeSrc}
              src={activeSrc}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover object-top"
              onError={() => markFailed(activeSrc)}
            />
          ) : (
            <img
              key={activeSrc}
              src={activeSrc}
              alt={label || 'Application preview'}
              loading="lazy"
              className="h-full w-full object-cover object-top"
              onError={() => markFailed(activeSrc)}
            />
          )
        ) : (
          <BrowserWireframePlaceholder
            src={src}
            label={label}
            accent={accent}
            secondary={secondary}
            isVideo={isPrimaryVideo}
          />
        )}
      </div>
    </div>
  );
}

export function PhoneFrame({
  src,
  fallbackSrc,
  type,
  label,
  accent = '#10B981',
  secondary = '#3B82F6',
  className = '',
}) {
  const [failedSrcs, setFailedSrcs] = useState({});
  const isPrimaryVideo = type === 'video' || (src && /\.(mp4|webm)$/i.test(src));
  const activeSrc =
    src && !failedSrcs[src]
      ? src
      : fallbackSrc && !failedSrcs[fallbackSrc]
        ? fallbackSrc
        : null;
  const activeIsVideo = activeSrc ? /\.(mp4|webm)$/i.test(activeSrc) : isPrimaryVideo;

  const markFailed = (badSrc) => {
    setFailedSrcs((prev) => (prev[badSrc] ? prev : { ...prev, [badSrc]: true }));
  };

  return (
    <div
      className={`device-shadow relative overflow-hidden rounded-[1.8rem] border-[3px] border-slate-700/80 bg-[#050811] p-1.5 ${className}`}
    >
      {/* Inner screen */}
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[1.35rem] bg-[#070C18]">
        {/* Status notch pill */}
        <div className="pointer-events-none absolute inset-x-0 top-1.5 z-20 flex items-center justify-between px-3">
          <span className="font-mono text-[8px] font-semibold text-white/75">9:41</span>
          <div className="h-2.5 w-10 rounded-full bg-black/90 ring-1 ring-white/10" />
          <Wifi className="h-2.5 w-2.5 text-white/75" />
        </div>

        {activeSrc ? (
          activeIsVideo ? (
            <video
              key={activeSrc}
              src={activeSrc}
              autoPlay
              muted
              loop
              playsInline
              className="h-full w-full object-cover object-top"
              onError={() => markFailed(activeSrc)}
            />
          ) : (
            <img
              key={activeSrc}
              src={activeSrc}
              alt={label || 'Mobile preview'}
              loading="lazy"
              className="h-full w-full object-cover object-top"
              onError={() => markFailed(activeSrc)}
            />
          )
        ) : (
          <PhoneWireframePlaceholder
            src={src}
            label={label}
            accent={accent}
            secondary={secondary}
            isVideo={isPrimaryVideo}
          />
        )}

        {/* Home indicator */}
        <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-1 w-12 -translate-x-1/2 rounded-full bg-white/30" />
      </div>
    </div>
  );
}
