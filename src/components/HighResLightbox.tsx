import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import type { Lang, StoryPhoto } from '../types';
import { UI_COPY, tText } from '../i18n/translations';
import { assetUrl } from '../utils/assets';
import { ExifPaperTag } from './ExifPaperTag';

interface HighResLightboxProps {
  photos: StoryPhoto[];
  activeIndex: number | null;
  lang: Lang;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const HighResLightbox: React.FC<HighResLightboxProps> = ({
  photos,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}) => {
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragOrigin, setDragOrigin] = useState({ x: 0, y: 0 });
  const [masterLoaded, setMasterLoaded] = useState(false);

  const photo = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    setZoomed(false);
    setPan({ x: 0, y: 0 });
    setMasterLoaded(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && photos.length > 1) {
        onChangeIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
      if (e.key === '+' || e.key === '=') setZoomed(true);
      if (e.key === '-') {
        setZoomed(false);
        setPan({ x: 0, y: 0 });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  if (activeIndex === null || !photo) return null;

  const toggleZoom = () => {
    setZoomed((z) => {
      if (z) setPan({ x: 0, y: 0 });
      return !z;
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#0F1714]/97 text-[#F8F2E7]"
      role="dialog"
      aria-modal="true"
    >
      {/* Crisp Darkroom Loupe Header */}
      <div className="flex items-center justify-between gap-3 px-4 sm:px-8 py-3 border-b border-[#FCF8F0]/12 bg-[#0C1311]">
        <div className="flex items-center gap-4 min-w-0 font-mono-tech text-xs">
          <span className="text-[#E89E86] shrink-0">
            PLATE {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
          <span className="text-[#EFE5D4]/75 truncate text-[11px]">
            {masterLoaded
              ? `▪ ${tText(UI_COPY.lightbox.masterBadge, lang)}`
              : `▪ ${tText(UI_COPY.lightbox.loadingMaster, lang)}`}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleZoom}
            className="inline-flex items-center gap-1.5 border border-[#FCF8F0]/25 hover:border-[#E89E86] hover:bg-[#A94731] px-3 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer"
          >
            {zoomed ? (
              <>
                <ZoomOut className="w-3.5 h-3.5" />
                <span>{tText(UI_COPY.lightbox.zoomReset, lang)}</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{tText(UI_COPY.lightbox.zoomIn, lang)}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={tText(UI_COPY.lightbox.close, lang)}
            className="inline-flex h-8 w-8 items-center justify-center border border-[#FCF8F0]/25 hover:bg-[#A94731] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main High-Res Print Canvas */}
      <div
        className={`relative flex-1 overflow-hidden flex items-center justify-center p-4 sm:p-8 select-none ${
          zoomed ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
        }`}
        onPointerDown={(e) => {
          if (!zoomed) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          setDragOrigin({ x: e.clientX - pan.x, y: e.clientY - pan.y });
        }}
        onPointerMove={(e) => {
          if (!dragging || !zoomed) return;
          setPan({ x: e.clientX - dragOrigin.x, y: e.clientY - dragOrigin.y });
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onClick={() => {
          if (!dragging && !zoomed) toggleZoom();
        }}
      >
        {!masterLoaded && (
          <img
            src={assetUrl(photo.urls.display)}
            alt={tText(photo.caption, lang)}
            className="max-h-[73vh] max-w-full object-contain opacity-90"
          />
        )}

        <img
          src={assetUrl(photo.urls.master || photo.urls.display)}
          alt={tText(photo.caption, lang)}
          draggable={false}
          onLoad={() => setMasterLoaded(true)}
          onDoubleClick={(e) => {
            e.stopPropagation();
            toggleZoom();
          }}
          style={{
            transform: zoomed
              ? `translate3d(${pan.x}px, ${pan.y}px, 0) scale(2.15)`
              : 'translate3d(0, 0, 0) scale(1)',
            transition: dragging ? 'none' : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`${
            masterLoaded ? 'opacity-100' : 'opacity-0 absolute'
          } max-h-[73vh] max-w-full object-contain shadow-2xl`}
        />

        {zoomed && (
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#0C1311]/90 px-4 py-1.5 font-mono-tech text-[10.5px] text-[#E89E86] border border-[#FCF8F0]/20">
            {tText(UI_COPY.lightbox.dragToPan, lang)}
          </div>
        )}

        {photos.length > 1 && !zoomed && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center bg-[#15221E]/85 hover:bg-[#A94731] text-[#FCF8F0] border border-[#FCF8F0]/20 transition-colors cursor-pointer"
              aria-label="Previous frame"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChangeIndex((activeIndex + 1) % photos.length);
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center bg-[#15221E]/85 hover:bg-[#A94731] text-[#FCF8F0] border border-[#FCF8F0]/20 transition-colors cursor-pointer"
              aria-label="Next frame"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Darkroom Caption & Shutter Log */}
      <div className="border-t border-[#FCF8F0]/12 bg-[#0C1311] px-4 sm:px-8 py-4">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            {photo.title && tText(photo.title, lang) && (
              <h3 className="font-display-art text-base text-[#FCF8F0]">
                {tText(photo.title, lang)}
              </h3>
            )}
            <p className="font-thai-literary italic text-sm text-[#EFE5D4]/80">
              {tText(photo.caption, lang)}
            </p>
          </div>
          <div className="shrink-0">
            <ExifPaperTag exif={photo.exif} lang={lang} compact dark />
          </div>
        </div>
      </div>
    </div>
  );
};
