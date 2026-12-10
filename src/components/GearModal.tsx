import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Lang, PhotographerProfile } from '../types';
import { UI_COPY, tText } from '../i18n/translations';
import { SonyA6000BoxSticker, SonyA6000CameraSticker } from './SonyA6000Stickers';
import { ThaiPaperDivider } from './PaperElements';

interface GearModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  profile: PhotographerProfile;
}

export const GearModal: React.FC<GearModalProps> = ({ open, onClose, lang, profile }) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#111C18]/78 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto archival-mat p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={tText(UI_COPY.gear.close, lang)}
          className="absolute top-5 right-5 inline-flex h-8 w-8 items-center justify-center border border-[#18221E]/25 bg-[#EFE5D4] text-[#18221E] hover:bg-[#A94731] hover:text-[#FCF8F0] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="pr-10">
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.24em] text-[#A94731]">
            EQUIPMENT ARCHIVE · {profile.cameraName}
          </p>
          <h2 className="mt-2 font-display-art text-2xl sm:text-3xl text-[#18221E]">
            {tText(UI_COPY.gear.title, lang)}
          </h2>
          <p className="mt-1.5 font-thai-literary italic text-sm sm:text-base text-[#4A5B54]">
            {tText(UI_COPY.gear.subtitle, lang)}
          </p>
        </div>

        {/* Gray Sony α6000 + 16-50mm Kit Lens & Box Stickers on Archival Mat */}
        <div className="mt-6 flex flex-wrap items-center justify-around gap-6 bg-[#EFE5D4] p-6 border border-[#18221E]/15">
          <SonyA6000CameraSticker lang={lang} compact />
          <SonyA6000BoxSticker lang={lang} compact />
        </div>

        <ThaiPaperDivider className="my-6" />

        {/* Photographer Bio */}
        <div className="border-l-2 border-[#A94731] pl-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display-art text-lg text-[#18221E]">
              {tText(profile.photographerName, lang)}
            </h3>
            <span className="font-mono-tech text-[11px] text-[#4A5B54]">
              {tText(profile.location, lang)}
            </span>
          </div>
          <p className="mt-2 font-thai-literary text-sm leading-[1.9] text-[#2D3D37]">
            {tText(profile.bio, lang)}
          </p>
        </div>

        {/* ARW -> 4:4:4 JPG Craft */}
        <div className="mt-6 bg-[#203932] p-5 text-[#F8F2E7] border border-[#18221E]">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#E89E86]">
            {tText(UI_COPY.gear.workflowHeading, lang)}
          </p>
          <p className="mt-2 font-thai-literary text-sm leading-[1.9] text-[#F4ECDD]">
            {tText(profile.workflowNote, lang)}
          </p>
        </div>

        {/* Lenses Table */}
        <div className="mt-6">
          <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#4A5B54]">
            {tText(UI_COPY.gear.lensesHeading, lang)}
          </p>
          <div className="mt-3 divide-y divide-[#18221E]/12 border-y border-[#18221E]/15">
            {profile.lenses.map((lens, i) => (
              <div key={lens.id} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4">
                <div>
                  <span className="font-mono-tech text-[10px] text-[#A94731] mr-2">
                    0{i + 1}
                  </span>
                  <span className="font-ui-clean font-medium text-sm text-[#18221E]">
                    {lens.name}
                  </span>
                  <p className="mt-1 font-thai-literary text-xs leading-relaxed text-[#4A5B54] sm:pl-6">
                    {tText(lens.note, lang)}
                  </p>
                </div>
                <span className="font-mono-tech text-[11px] text-[#203932] shrink-0 sm:pl-2">
                  {lens.focalRange}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
