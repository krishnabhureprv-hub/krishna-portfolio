import { useState } from 'react';
import { Film, Image as ImageIcon, Lock, Wifi } from 'lucide-react';

function getDisplayPath(src = '') {
  const clean = src.replace(/^\/+/, '');
  return clean ? `public/${clean}` : 'public/showcase/preview.png';
}

function BrowserWireframePlaceholder({ src, label, isVideo }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-elevated text-ink">
      <div className="relative flex h-full w-full flex-col p-3 sm:p-4">
        <div className="flex flex-1 gap-3">
          {/* Sidebar placeholder */}
          <div className="hidden w-[22%] flex-col gap-2 border border-line bg-surface p-2.5 sm:flex">
            <div className="h-2 w-3/4 bg-line-strong" />
            <div className="mt-1 h-2 w-full bg-accent" />
            <div className="h-2 w-5/6 bg-line" />
            <div className="h-2 w-2/3 bg-line" />
            <div className="h-2 w-4/5 bg-line" />
            <div className="mt-auto h-5 w-full border border-line bg-canvas" />
          </div>

          {/* Main canvas placeholder */}
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((idx) => (
                <div key={idx} className="border border-line bg-surface p-2">
                  <div className="h-1.5 w-1/2 bg-line-strong" />
                  <div
                    className={`mt-2 h-2.5 w-3/4 ${
                      idx === 0 ? 'bg-accent' : 'bg-line-strong'
                    }`}
                  />
                </div>
              ))}
            </div>

            <div className="relative flex flex-1 items-end gap-1.5 overflow-hidden border border-line bg-surface p-3">
              {[38, 62, 48, 76, 58, 86, 70, 92, 66, 82].map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 ${i % 3 === 0 ? 'bg-accent' : 'bg-line-strong'}`}
                  style={{ height: `${h}%` }}
                />
              ))}

              {/* Center label plate */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-canvas/85 px-3 text-center">
                {label && (
                  <span className="font-display text-xs font-bold tracking-tight text-ink sm:text-sm">
                    {label}
                  </span>
                )}
                <span className="inline-flex max-w-full items-center gap-1.5 truncate rounded-none border border-line-strong bg-surface px-2.5 py-1 text-[11px] text-ink">
                  {isVideo ? (
                    <Film className="h-3 w-3 shrink-0 text-accent-text" />
                  ) : (
                    <ImageIcon className="h-3 w-3 shrink-0 text-accent-text" />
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

function PhoneWireframePlaceholder({ src, label, isVideo }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-elevated text-ink">
      <div className="relative flex h-full flex-col gap-2 p-2.5 pt-7">
        {/* Top bar placeholder */}
        <div className="flex items-center justify-between">
          <div className="h-2 w-12 bg-line-strong" />
          <div className="h-3.5 w-3.5 bg-accent" />
        </div>

        {/* Stat banner */}
        <div className="border border-line bg-surface p-2">
          <div className="h-1.5 w-10 bg-line-strong" />
          <div className="mt-1.5 h-2.5 w-14 bg-accent" />
        </div>

        {/* Tile grid */}
        <div className="grid flex-1 grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="border border-line bg-surface p-1.5">
              <div className={`h-1/2 w-full ${idx === 0 ? 'bg-accent' : 'bg-line'}`} />
              <div className="mt-1.5 h-1.5 w-3/4 bg-line-strong" />
            </div>
          ))}
        </div>

        {/* Filename plate */}
        <div className="absolute inset-x-1.5 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1 rounded-none border border-line-strong bg-surface px-2 py-2 text-center">
          {label && (
            <span className="font-display text-[10px] font-bold leading-tight text-ink">
              {label}
            </span>
          )}
          <span className="inline-flex max-w-full items-center gap-1 text-[9px] leading-tight text-muted">
            {isVideo ? (
              <Film className="h-2.5 w-2.5 shrink-0 text-accent-text" />
            ) : (
              <ImageIcon className="h-2.5 w-2.5 shrink-0 text-accent-text" />
            )}
            <span className="break-all leading-tight">
              {getDisplayPath(src).replace('public/showcase/', '')}
            </span>
          </span>
        </div>

        {/* Bottom action bar */}
        <div className="h-5 w-full bg-accent" />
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
      className={`arch-device overflow-hidden rounded-none border border-line-strong bg-surface ${className}`}
    >
      {/* Clean Royal Blue top hairline */}
      <div className="h-[2px] w-full bg-accent" />

      {/* Neutral window chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-elevated px-3 py-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-none bg-line-strong" />
          <span className="h-2 w-2 rounded-none bg-line-strong" />
          <span className="h-2 w-2 rounded-none bg-line-strong" />
        </div>
        <div className="ml-2 flex min-w-0 flex-1 items-center gap-1.5 rounded-none border border-line bg-canvas px-2.5 py-0.5 text-[11px] text-muted">
          <Lock className="h-2.5 w-2.5 shrink-0 text-accent-text" />
          <span className="truncate">{urlLabel}</span>
        </div>
      </div>

      {/* Viewport */}
      <div className={`relative w-full overflow-hidden bg-canvas ${aspectClass}`}>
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
      className={`arch-device relative overflow-hidden rounded-none border-2 border-line-strong bg-device-bezel p-1 ${className}`}
    >
      {/* Clean Royal Blue top hairline */}
      <div className="mb-1 h-[2px] w-full bg-accent" />

      {/* Inner screen */}
      <div className="relative aspect-[9/19] w-full overflow-hidden rounded-none border border-device-line bg-well">
        {/* Status bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between bg-device-bar px-2.5 py-1">
          <span className="text-[8px] font-semibold tabular-nums text-device-fg">9:41</span>
          <div className="h-1.5 w-8 bg-device-line" />
          <Wifi className="h-2.5 w-2.5 text-device-fg" />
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
            isVideo={isPrimaryVideo}
          />
        )}

        {/* Home indicator */}
        <div className="pointer-events-none absolute bottom-1.5 left-1/2 z-20 h-[2px] w-10 -translate-x-1/2 bg-device-fg/60" />
      </div>
    </div>
  );
}
