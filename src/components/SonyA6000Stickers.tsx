import React from 'react';
import type { Lang } from '../types';
import { UI_COPY, tText } from '../i18n/translations';
import { WashiTapeStrip } from './PaperElements';

interface StickerProps {
  lang: Lang;
  onInspectGear?: () => void;
  className?: string;
  compact?: boolean;
}

/**
 * Hand-scissored Zine Cutout Sticker of the Gray Sony α6000 + E PZ 16-50mm F3.5-5.6 OSS Kit Lens.
 * Features hand-cut irregular paper margin, fine risograph ink stipple grain,
 * and accurate Graphite Gray + SELP1650 details so it feels tactile and handmade rather than CAD.
 */
export const SonyA6000CameraSticker: React.FC<StickerProps> = ({
  lang,
  onInspectGear,
  className = '',
  compact = false,
}) => {
  return (
    <button
      type="button"
      onClick={onInspectGear}
      title={tText(UI_COPY.hero.cameraStickerHint, lang)}
      className={`group relative inline-flex flex-col items-center text-left focus:outline-none cursor-pointer transition-transform duration-500 ease-out hover:-translate-y-1 hover:rotate-[-1.8deg] ${className}`}
    >
      <WashiTapeStrip
        tone="kraft"
        className={`absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-3 z-20 ${
          compact ? 'w-14' : 'w-18'
        }`}
      />

      <svg
        viewBox="0 0 300 205"
        className={`sticker-diecut-shadow ${compact ? 'w-44 h-auto' : 'w-52 sm:w-60 h-auto'}`}
        role="img"
        aria-label="Gray Sony alpha 6000 with 16-50mm kit lens zine paper sticker"
      >
        <defs>
          <linearGradient id="a6kGrayTop" x1="0" y1="0" x2="1" y2="0.14">
            <stop offset="0%" stopColor="#A6ABAA" />
            <stop offset="36%" stopColor="#BFC3C2" />
            <stop offset="72%" stopColor="#8E9493" />
            <stop offset="100%" stopColor="#757B7A" />
          </linearGradient>
          <linearGradient id="a6kGrayFace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#989D9C" />
            <stop offset="56%" stopColor="#7F8584" />
            <stop offset="100%" stopColor="#656B6A" />
          </linearGradient>
          <linearGradient id="a6kGrip" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1B1F1E" />
            <stop offset="46%" stopColor="#2C3130" />
            <stop offset="86%" stopColor="#191D1C" />
            <stop offset="100%" stopColor="#121514" />
          </linearGradient>
          <linearGradient id="selpBarrel" x1="0.15" y1="0.1" x2="0.85" y2="0.9">
            <stop offset="0%" stopColor="#BCBFBE" />
            <stop offset="48%" stopColor="#868C8B" />
            <stop offset="100%" stopColor="#585E5D" />
          </linearGradient>
          <radialGradient id="selpOptic" cx="36%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#559285" stopOpacity="0.86" />
            <stop offset="35%" stopColor="#203D38" />
            <stop offset="72%" stopColor="#111C1B" />
            <stop offset="100%" stopColor="#080D0C" />
          </radialGradient>
          <pattern id="gripTexture" width="3.8" height="3.8" patternUnits="userSpaceOnUse">
            <circle cx="1.2" cy="1.2" r="0.62" fill="#0E1110" fillOpacity="0.66" />
            <circle cx="3.1" cy="3.0" r="0.52" fill="#3B4140" fillOpacity="0.4" />
          </pattern>
          {/* Subtle risograph ink-dot texture across sticker surface */}
          <pattern id="zineInkGrain" width="6" height="6" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.8" r="0.45" fill="#18221E" fillOpacity="0.09" />
            <circle cx="4.6" cy="4.4" r="0.38" fill="#FCF8F0" fillOpacity="0.08" />
          </pattern>
          <path id="lensTopArc" d="M 127,117 A 33,33 0 0,1 193,117" />
          <path id="lensBottomArc" d="M 124,119 A 36,36 0 0,0 196,119" />
        </defs>

        {/* Hand-scissored uneven ivory paper backing (organic human scissor wobble, NOT CAD rounded rect!) */}
        <path
          d="M 32,33 L 40,22 L 66,20 L 96,21 L 111,26 L 164,25 L 214,27 L 252,25 L 265,37 L 266,64 L 273,70 L 272,85 L 265,91 L 266,130 L 263,161 L 250,174 L 198,173 L 179,181 L 146,181 L 125,173 L 78,175 L 38,172 L 28,159 L 27,118 L 28,89 L 20,83 L 22,70 L 29,65 Z"
          fill="#FAF4E9"
          stroke="#D7C8AE"
          strokeWidth="1.4"
        />

        {/* Flat-top Gray Sony a6000 Chassis */}
        <g>
          {/* Mode Dial, ON/OFF + Shutter, C1 */}
          <rect x="44" y="32" width="23" height="6.5" rx="1" fill="#4A504F" />
          <path
            d="M47 32 V38.5 M50 32 V38.5 M53 32 V38.5 M56 32 V38.5 M59 32 V38.5 M62 32 V38.5 M65 32 V38.5"
            stroke="#252A29"
            strokeWidth="1"
          />
          <path d="M70 36.5 L94 36.5 L97 40.5 L68 40.5 Z" fill="#323837" />
          <polygon points="94,34.5 100,36.8 97,40.5 92,39.5" fill="#222726" />
          <rect x="74" y="31.5" width="16" height="5.5" rx="1.6" fill="#C7CBCB" stroke="#6C7271" strokeWidth="0.7" />
          <rect x="103" y="35.8" width="7" height="3" rx="0.8" fill="#8D9291" />
          <rect x="145" y="36.2" width="30" height="2.6" rx="0.5" fill="#7D8382" />

          {/* Strap Lugs */}
          <rect x="31" y="72" width="6" height="9" rx="1.2" fill="#8F9493" />
          <polygon points="27,77 35,73.5 35,84" fill="#1E2322" />
          <rect x="253" y="72" width="6" height="9" rx="1.2" fill="#8F9493" />
          <polygon points="263,77 255,73.5 255,84" fill="#1E2322" />

          {/* Body shell */}
          <rect x="36" y="38.5" width="218" height="124.5" rx="7" fill="url(#a6kGrayFace)" stroke="#4C5251" strokeWidth="0.9" />
          <path d="M 36,46.5 Q 36,38.5 44,38.5 L 246,38.5 Q 254,38.5 254,46.5 L 254,66.5 L 36,66.5 Z" fill="url(#a6kGrayTop)" />
          <line x1="88" y1="66.5" x2="254" y2="66.5" stroke="#4D5352" strokeWidth="1.1" />
          <line x1="88" y1="67.7" x2="254" y2="67.7" stroke="#C8CDCC" strokeWidth="0.7" strokeOpacity="0.65" />

          {/* Flush Flash Seam + EVF line + Stereo Mic Pinholes */}
          <path d="M 137,38.5 L 138.5,45.5 L 181.5,45.5 L 183,38.5" fill="none" stroke="#606665" strokeWidth="0.85" />
          <line x1="215" y1="38.5" x2="215" y2="66.5" stroke="#646A69" strokeWidth="0.8" strokeOpacity="0.7" />
          <circle cx="131" cy="43" r="0.9" fill="#323837" />
          <circle cx="189" cy="43" r="0.9" fill="#323837" />
          <path d="M 86,157 L 252,157 Q 254,163 246,163 L 86,163 Z" fill="#555B5A" />

          {/* Matte Black Grip */}
          <path
            d="M 44,39.5 L 84,39.5 Q 92,39.5 93,51 L 93,154 Q 93,163 84,163 L 44,163 Q 36,163 36,154 L 36,48 Q 36,39.5 44,39.5 Z"
            fill="url(#a6kGrip)"
          />
          <path
            d="M 44,41.5 L 83,41.5 Q 90,41.5 91,51 L 91,153 Q 91,161 83,161 L 44,161 Q 38,161 38,153 L 38,49 Q 38,41.5 44,41.5 Z"
            fill="url(#gripTexture)"
          />
          <path d="M 79,44 Q 84,101 79,159" fill="none" stroke="#484F4D" strokeWidth="1.5" strokeOpacity="0.65" />

          {/* Vertical AF Illuminator Lamp */}
          <rect x="97.5" y="50.5" width="5.4" height="10" rx="1.4" fill="#F5EEE2" stroke="#424847" strokeWidth="0.9" />
          <rect x="98.8" y="52" width="2.8" height="7" rx="0.7" fill="#E27844" fillOpacity="0.82" />

          {/* Markings */}
          <text x="160" y="58.5" textAnchor="middle" fill="#F9F6EE" fontSize="10.2" fontWeight="700" letterSpacing="2.2" fontFamily="Georgia, serif">
            SONY
          </text>
          <text x="220" y="59.5" fill="#E25B22" fontSize="13.5" fontWeight="700" fontFamily="Georgia, serif">
            α
          </text>
          <text x="230.5" y="59" fill="#F4F0E8" fontSize="7.8" fontWeight="700" letterSpacing="0.3" fontFamily="sans-serif">
            6000
          </text>

          {/* Lens release button */}
          <circle cx="215" cy="134" r="5.3" fill="#454B4A" />
          <circle cx="215" cy="134" r="3.9" fill="#A2A8A7" stroke="#2D3332" strokeWidth="0.7" />
        </g>

        {/* SELP1650 Kit Lens */}
        <g className="origin-[160px_117px]">
          <path d="M 209,101 L 216,104 L 216,126 L 209,129 Z" fill="#343A39" stroke="#1E2322" strokeWidth="0.8" />
          <rect x="212" y="110.5" width="4.5" height="8.5" rx="1" fill="#929897" />
          <text x="219" y="107.5" fill="#49504F" fontSize="4.5" fontWeight="700" fontFamily="monospace">T</text>
          <text x="219" y="127" fill="#49504F" fontSize="4.5" fontWeight="700" fontFamily="monospace">W</text>

          <circle cx="163" cy="120" r="52.5" fill="#101815" fillOpacity="0.22" />
          <circle cx="160" cy="117" r="53" fill="#4A504F" />
          <circle cx="160" cy="117" r="51.2" fill="#B8BCBB" stroke="#686E6D" strokeWidth="0.9" />
          <circle cx="160" cy="117" r="48.2" fill="url(#selpBarrel)" stroke="#3B4140" strokeWidth="1.1" />
          <circle cx="160" cy="117" r="45.5" fill="none" stroke="#414746" strokeWidth="2.2" strokeDasharray="1.3 1.7" strokeOpacity="0.68" />
          <circle cx="160" cy="117" r="42.6" fill="#7F8584" stroke="#AAAEAD" strokeWidth="0.8" />
          <circle
            cx="160"
            cy="117"
            r="40.2"
            fill="#1A1F1E"
            stroke="#313736"
            strokeWidth="0.9"
            className="origin-[160px_117px] transition-transform duration-700 ease-out group-hover:rotate-[8deg]"
          />
          <circle cx="160" cy="117" r="29.5" fill="#131817" stroke="#2B3230" strokeWidth="0.8" />

          <text fill="#E5E1D7" fontSize="4.7" fontWeight="600" letterSpacing="0.8" fontFamily="monospace">
            <textPath href="#lensTopArc" xlinkHref="#lensTopArc" startOffset="50%" textAnchor="middle">
              E 3.5-5.6/PZ 16-50 OSS
            </textPath>
          </text>
          <text fill="#B5B1A7" fontSize="4.3" letterSpacing="0.7" fontFamily="monospace">
            <textPath href="#lensBottomArc" xlinkHref="#lensBottomArc" startOffset="50%" textAnchor="middle">
              0.25m/0.82ft · Ø40.5
            </textPath>
          </text>

          <circle cx="160" cy="117" r="24" fill="#0D1211" stroke="#262E2C" strokeWidth="0.9" />
          <rect x="140" y="102" width="40" height="30" rx="6.5" fill="#0A0E0D" stroke="#222928" strokeWidth="0.95" />
          <circle cx="160" cy="117" r="15" fill="url(#selpOptic)" />
          <circle cx="160" cy="117" r="7.8" fill="#070B0A" stroke="#2B4640" strokeWidth="0.7" />
          <ellipse cx="153" cy="110.5" rx="5" ry="2.2" transform="rotate(-30 153 110.5)" fill="#EAF5EF" fillOpacity="0.55" />
          <circle cx="166" cy="123" r="1.9" fill="#E89E86" fillOpacity="0.6" />
        </g>

        {/* Risograph paper-print halftone grain overlaid onto camera cutout */}
        <rect x="34" y="30" width="225" height="142" fill="url(#zineInkGrain)" pointerEvents="none" />
      </svg>

      {!compact && (
        <span className="mt-1 font-thai-literary italic text-xs text-[#4A5B54] group-hover:text-[#A94731] transition-colors">
          {tText(UI_COPY.hero.cameraStickerHint, lang)}
        </span>
      )}
    </button>
  );
};

/**
 * Hand-scissored Zine Cutout Sticker of the Sony ILCE-6000L Retail Box.
 */
export const SonyA6000BoxSticker: React.FC<StickerProps> = ({
  lang,
  onInspectGear,
  className = '',
  compact = false,
}) => {
  return (
    <button
      type="button"
      onClick={onInspectGear}
      title={tText(UI_COPY.hero.boxStickerLabel, lang)}
      className={`group relative inline-flex flex-col items-center focus:outline-none cursor-pointer transition-transform duration-500 ease-out hover:-translate-y-1 hover:rotate-[2deg] ${className}`}
    >
      <WashiTapeStrip
        tone="terracotta"
        className={`absolute -top-2 right-5 rotate-[11deg] z-20 ${
          compact ? 'w-12' : 'w-16'
        }`}
      />

      <svg
        viewBox="0 0 240 185"
        className={`sticker-diecut-shadow ${compact ? 'w-36 h-auto' : 'w-44 sm:w-48 h-auto'}`}
        role="img"
        aria-label="Sony ILCE-6000L camera box paper sticker"
      >
        {/* Hand-scissored uneven ivory cardstock outline */}
        <path
          d="M 21,37 L 82,24 L 146,12 L 185,26 L 219,39 L 217,94 L 216,143 L 154,157 L 93,170 L 52,152 L 19,135 L 20,82 Z"
          fill="#FAF4E9"
          stroke="#D7C8AE"
          strokeWidth="1.4"
        />

        <g>
          <polygon points="30,43 146,21 208,45 92,68" fill="#232827" />
          <polygon points="128,24.5 146,21 208,45 190,48.6" fill="#E25B22" />
          <line x1="60" y1="37.5" x2="122" y2="62" stroke="#3F4645" strokeWidth="0.9" />

          <polygon points="30,43 92,68 92,158 30,130" fill="#E25B22" />
          <polygon points="39,101 82,119 82,146 39,127" fill="#FAF6EE" />
          <g transform="matrix(0.88, 0.38, 0, 1, 43, 110)">
            <text x="0" y="0" fill="#18221E" fontSize="5.6" fontWeight="700" fontFamily="monospace">ILCE-6000L</text>
            <text x="0" y="7" fill="#4A5552" fontSize="4.4" fontFamily="monospace">GRAY · 16-50mm</text>
            <path
              d="M1 9.5 V15 M4 9.5 V15 M6 9.5 V15 M9 9.5 V15 M11 9.5 V15 M15 9.5 V15 M18 9.5 V15 M21 9.5 V15 M25 9.5 V15 M28 9.5 V15"
              stroke="#18221E"
              strokeWidth="1"
            />
          </g>
          <g transform="matrix(0.88, 0.38, 0, 1, 48, 72)">
            <text x="0" y="0" fill="#FAF6EE" fontSize="18" fontWeight="700" fontFamily="Georgia, serif">α</text>
            <text x="0" y="11" fill="#FAF6EE" fontSize="5.4" fontFamily="monospace">E-mount</text>
          </g>

          <polygon points="92,68 208,45 208,135 92,158" fill="#F4EFE6" />
          <polygon points="92,68 208,45 208,62 92,85" fill="#1D2221" />
          <polygon points="92,144 208,121 208,135 92,158" fill="#252B2A" />
          <polygon points="92,141 208,118 208,121.5 92,144.5" fill="#E25B22" />

          <g transform="matrix(0.98, -0.195, 0, 1, 100, 79)">
            <text x="0" y="0" fill="#FAF6EE" fontSize="9.5" fontWeight="700" letterSpacing="1.8" fontFamily="Georgia, serif">SONY</text>
            <text x="74" y="-1" fill="#E25B22" fontSize="6.2" fontWeight="700" fontFamily="monospace">E-mount</text>
            <text x="0" y="22" fill="#E25B22" fontSize="17" fontWeight="700" fontFamily="Georgia, serif">α</text>
            <text x="12" y="21.5" fill="#18221E" fontSize="13.5" fontWeight="700" fontFamily="sans-serif">6000</text>
            <text x="0" y="31" fill="#4D5755" fontSize="5.1" fontFamily="monospace">ILCE-6000L · PZ 16-50mm</text>

            <g transform="translate(62, 13)">
              <rect x="0" y="3" width="38" height="23" rx="2" fill="#8E9493" stroke="#3B4140" strokeWidth="0.7" />
              <rect x="0" y="3" width="9" height="23" rx="1.5" fill="#202524" />
              <circle cx="23" cy="15.5" r="9.2" fill="#727877" stroke="#232827" strokeWidth="0.8" />
              <circle cx="23" cy="15.5" r="6" fill="#181E1D" />
              <circle cx="21.5" cy="14" r="1.4" fill="#DCEAE4" fillOpacity="0.6" />
            </g>

            <text x="0" y="72.5" fill="#FAF6EE" fontSize="5" letterSpacing="0.5" fontFamily="monospace">
              EXMOR APS HD · 24.3MP
            </text>
          </g>
        </g>
      </svg>

      {!compact && (
        <span className="mt-1 font-thai-literary italic text-xs text-[#4A5B54] group-hover:text-[#A94731] transition-colors">
          {tText(UI_COPY.hero.boxStickerLabel, lang)}
        </span>
      )}
    </button>
  );
};
