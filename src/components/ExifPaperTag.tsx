import React from 'react';
import type { ExifMetadata, Lang } from '../types';
import { UI_COPY, tText } from '../i18n/translations';

interface ExifPaperTagProps {
  exif: ExifMetadata;
  lang: Lang;
  compact?: boolean;
  dark?: boolean;
}

/**
 * Understated paper note recording real camera exposure values — like pencil/stamp notes in a photo album.
 */
export const ExifPaperTag: React.FC<ExifPaperTagProps> = ({
  exif,
  lang,
  compact = false,
  dark = false,
}) => {
  const specs = [exif.focalLength, exif.aperture, exif.shutter, exif.iso].filter(Boolean);

  if (compact) {
    return (
      <div
        className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-2.5 py-1 font-mono-tech text-[11px] ${
          dark ? 'text-[#EFE5D4]/85' : 'text-[#4A5B54]'
        }`}
      >
        <span>{exif.camera || 'Sony α6000'}</span>
        {exif.lens && <span className="opacity-75">· {exif.lens}</span>}
        {specs.length > 0 && <span className="opacity-85">· {specs.join(' · ')}</span>}
      </div>
    );
  }

  return (
    <div
      className={`px-4 py-3 font-mono-tech text-[11px] border-l-2 ${
        dark
          ? 'bg-[#162520] text-[#F4ECDD] border-[#CD6A51]'
          : 'bg-[#F6EFE2] text-[#2A3A34] border-[#A94731]/65'
      }`}
    >
      <div className="text-[10px] tracking-wider opacity-65">
        {tText(UI_COPY.story.exifTitle, lang)}
      </div>
      <div className="mt-1 font-medium text-xs">
        {exif.camera || 'Sony α6000'}
        {exif.lens && <span className="block font-normal opacity-75 text-[11px] mt-0.5">{exif.lens}</span>}
      </div>
      {specs.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] opacity-85">
          {specs.map((val, i) => (
            <span key={i}>{val}</span>
          ))}
        </div>
      )}
    </div>
  );
};
