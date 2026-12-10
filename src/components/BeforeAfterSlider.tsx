import React, { useRef, useState } from 'react';
import type { Lang } from '../types';
import { UI_COPY, tText } from '../i18n/translations';
import { assetUrl } from '../utils/assets';

interface BeforeAfterSliderProps {
  beforeUrl: string;
  afterUrl: string;
  alt: string;
  lang: Lang;
  aspectRatio?: number;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({
  beforeUrl,
  afterUrl,
  alt,
  lang,
  aspectRatio = 1.5,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(48);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(3, Math.min(97, raw)));
  };

  return (
    <div className="space-y-2">
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        style={{ aspectRatio: `${aspectRatio}` }}
        className="mat-bevel-window relative w-full overflow-hidden select-none touch-none cursor-ew-resize bg-[#141E1B]"
        role="slider"
        aria-label={tText(UI_COPY.story.dragCompare, lang)}
        aria-valuemin={3}
        aria-valuemax={97}
        aria-valuenow={Math.round(percent)}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPercent((p) => Math.max(3, p - 4));
          if (e.key === 'ArrowRight') setPercent((p) => Math.min(97, p + 4));
        }}
      >
        <img
          src={assetUrl(afterUrl)}
          alt={alt}
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
        >
          <img
            src={assetUrl(beforeUrl)}
            alt={`${alt} (Flat RAW)`}
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute top-3 left-3 bg-[#15201D]/80 px-2.5 py-1 font-ui-clean text-[11px] text-[#EFE5D4]">
          {tText(UI_COPY.story.beforeLabel, lang)}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 bg-[#A94731]/88 px-2.5 py-1 font-ui-clean text-[11px] text-[#FCF8F0]">
          {tText(UI_COPY.story.afterLabel, lang)}
        </span>

        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${percent}%` }}>
          <div className="h-full w-[1.5px] -translate-x-1/2 bg-[#FCF8F0] shadow-[0_0_8px_rgba(0,0,0,0.55)]" />
          <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 flex h-9 w-7 items-center justify-center bg-[#FCF8F0] text-[#18221E] border border-[#18221E]/35 shadow-md">
            <span className="font-mono-tech text-[10px]">◄►</span>
          </div>
        </div>
      </div>

      <p className="text-center font-thai-literary italic text-xs text-[#4A5B54]">
        {tText(UI_COPY.story.dragCompare, lang)}
      </p>
    </div>
  );
};
