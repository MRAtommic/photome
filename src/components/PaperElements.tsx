import React from 'react';

/**
 * Realistic serrated-edge torn Washi Masking Tape SVG (pure vector shadow, zero CSS filter lag).
 */
export const WashiTapeStrip: React.FC<{
  className?: string;
  tone?: 'kraft' | 'terracotta' | 'sage';
}> = ({ className = '', tone = 'kraft' }) => {
  const fills = {
    kraft: { base: '#DFC9A3', fiber: '#CBB187', edge: '#B79C72' },
    terracotta: { base: '#DDA089', fiber: '#C8836A', edge: '#AE6A52' },
    sage: { base: '#8BA69B', fiber: '#708E82', edge: '#587469' },
  }[tone];

  return (
    <svg
      viewBox="0 0 132 32"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Pure vector shadow under tape */}
      <path
        d="M5 5 L128 4 L125 9 L130 13 L126 18 L131 23 L125 27 L129 30 L6 31 L9 26 L4 21 L8 17 L3 12 L8 8 Z"
        fill="#16221E"
        fillOpacity="0.16"
      />
      <path
        d="M4 3 L127 2 L124 7 L129 11 L125 16 L130 21 L124 25 L128 28 L5 29 L8 24 L3 19 L7 15 L2 10 L7 6 Z"
        fill={fills.base}
        fillOpacity="0.88"
        stroke={fills.edge}
        strokeWidth="0.6"
        strokeOpacity="0.45"
      />
      <path
        d="M12 9 L118 8 M18 20 L114 21"
        stroke={fills.fiber}
        strokeWidth="0.7"
        strokeOpacity="0.45"
        strokeDasharray="14 6 5 4"
      />
    </svg>
  );
};

/**
 * Classic handmade photo-album triangular corner mounts (มุมสอดรูปกระดาษคราฟต์/ดำ).
 */
export const ArchivalPhotoCorners: React.FC<{ color?: string }> = ({
  color = '#203932',
}) => (
  <>
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="pointer-events-none absolute -top-1 -left-1 w-5 h-5 z-20"
    >
      <polygon points="0,0 24,0 0,24" fill={color} />
      <line x1="2" y1="20" x2="20" y2="2" stroke="#FCF8F0" strokeOpacity="0.28" strokeWidth="0.8" />
    </svg>
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="pointer-events-none absolute -top-1 -right-1 w-5 h-5 z-20"
    >
      <polygon points="24,0 24,24 0,0" fill={color} />
      <line x1="4" y1="2" x2="22" y2="20" stroke="#FCF8F0" strokeOpacity="0.28" strokeWidth="0.8" />
    </svg>
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-1 -left-1 w-5 h-5 z-20"
    >
      <polygon points="0,24 24,24 0,0" fill={color} />
      <line x1="2" y1="4" x2="20" y2="22" stroke="#FCF8F0" strokeOpacity="0.28" strokeWidth="0.8" />
    </svg>
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-1 -right-1 w-5 h-5 z-20"
    >
      <polygon points="24,24 0,24 24,0" fill={color} />
      <line x1="4" y1="22" x2="22" y2="4" stroke="#FCF8F0" strokeOpacity="0.28" strokeWidth="0.8" />
    </svg>
  </>
);

/**
 * Delicate Thai Kranok / Lotus Paper-Cut Editorial Divider Ornament.
 */
export const ThaiPaperDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-4 select-none ${className}`} aria-hidden="true">
    <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#203932]/30" />
    <svg viewBox="0 0 64 24" className="w-14 h-5 text-[#A94731]">
      <path d="M32 2 C35 7 37 11 32 19 C27 11 29 7 32 2 Z" fill="currentColor" />
      <path d="M27 17 C21 15 17 11 15 7 C20 8 25 11 27 17 Z" fill="#203932" fillOpacity="0.72" />
      <path d="M37 17 C43 15 47 11 49 7 C44 8 39 11 37 17 Z" fill="#203932" fillOpacity="0.72" />
      <circle cx="8" cy="12" r="1.4" fill="#203932" fillOpacity="0.45" />
      <circle cx="56" cy="12" r="1.4" fill="#203932" fillOpacity="0.45" />
    </svg>
    <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#203932]/30" />
  </div>
);

/**
 * Tone-on-tone Embossed Cut-Paper Relief Backdrop (มิติกระดาษฉลุซ้อนนูนต่ำบนพื้นหลังหน้ากระดาษสา).
 * Gives the cream folio background sculptural shadow-box depth at 0ms GPU cost!
 */
export const EmbossedPaperBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 overflow-hidden select-none"
  >
    {/* Architectural Monograph Outer Folio Guide Lines & Print Registration Crosshairs on wide screens */}
    <div className="hidden xl:block absolute inset-y-8 left-7 w-px bg-[#203932]/10" />
    <div className="hidden xl:block absolute inset-y-8 right-7 w-px bg-[#203932]/10" />
    <span className="hidden xl:block absolute top-12 left-5 font-mono-tech text-[10px] text-[#203932]/28">
      ┼
    </span>
    <span className="hidden xl:block absolute top-12 right-5 font-mono-tech text-[10px] text-[#203932]/28">
      ┼
    </span>

    {/* Right-side Tone-on-Tone Embossed Concentric Paper Arch & Origami Birds Relief */}
    <svg
      viewBox="0 0 520 520"
      className="absolute -right-28 top-28 w-[420px] sm:w-[500px] h-auto opacity-85"
    >
      {[230, 192, 154, 118].map((r) => (
        <g key={r} transform="translate(260, 260)">
          <circle cx="0" cy="4" r={r} fill="#D5C4A8" fillOpacity="0.32" />
          <circle
            cx="0"
            cy="0"
            r={r}
            fill="#F4ECDE"
            fillOpacity="0.55"
            stroke="#FFFDF8"
            strokeWidth="1.2"
          />
        </g>
      ))}
      {/* Subtle embossed Thai temple spire watermark inside paper relief */}
      <g transform="translate(260, 326)" fill="#DFD0B7" stroke="#FFFDF8" strokeWidth="0.9">
        <path d="M 0,-96 L 6,-78 L 12,-56 L 19,-32 L 26,0 L -26,0 L -19,-32 L -12,-56 L -6,-78 Z" />
      </g>
    </svg>

    {/* Lower-left Tone-on-Tone Embossed Scalloped Paper Foliage Relief */}
    <svg
      viewBox="0 0 460 420"
      className="absolute -left-24 bottom-24 w-[380px] sm:w-[440px] h-auto opacity-80"
    >
      <g transform="translate(180, 230)">
        {[165, 130, 96].map((r) => (
          <g key={r}>
            <circle cx="3" cy="5" r={r} fill="#D5C4A8" fillOpacity="0.30" />
            <circle
              cx="0"
              cy="0"
              r={r}
              fill="#F3EBDC"
              fillOpacity="0.55"
              stroke="#FFFDF8"
              strokeWidth="1.2"
            />
          </g>
        ))}
        {/* Embossed paper birds */}
        <g transform="translate(95, -95)">
          <polygon points="0,4 -16,-11 -3,-2" fill="#D5C4A8" />
          <polygon points="0,4 17,-10 3,-1" fill="#FCF8F0" />
        </g>
        <g transform="translate(132, -72) scale(0.8)">
          <polygon points="0,4 -16,-11 -3,-2" fill="#D5C4A8" />
          <polygon points="0,4 17,-10 3,-1" fill="#FCF8F0" />
        </g>
      </g>
    </svg>
  </div>
);
