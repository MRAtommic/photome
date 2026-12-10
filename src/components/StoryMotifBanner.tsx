import React from 'react';
import type { StoryMotif } from '../types';

interface StoryMotifBannerProps {
  motif: StoryMotif;
}

/**
 * Pure-vector Paper-Cut Chapter Frieze Banner (zero SVG blur filters = instant 120fps scroll).
 */
export const StoryMotifBanner: React.FC<StoryMotifBannerProps> = ({ motif }) => {
  return (
    <div className="relative w-full overflow-hidden bg-gradient-to-b from-[#3E6358] to-[#264139]">
      <svg
        viewBox="0 0 1200 200"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-36 sm:h-48 block"
        aria-hidden="true"
      >
        {/* Stepped ivory cardstock sun arch with pure vector shadows */}
        <g transform="translate(600, 162)">
          {[
            { r: 150, fill: '#E5D6BC', rim: '#F7EFE0' },
            { r: 120, fill: '#EFE3CE', rim: '#FCF6EA' },
            { r: 90, fill: '#F7EFE0', rim: '#FFFFFF' },
            { r: 60, fill: '#FDF9F0', rim: '#FFFFFF' },
          ].map((c) => (
            <g key={c.r}>
              <circle cx="0" cy="4" r={c.r + 1.5} fill="#12231D" fillOpacity="0.22" />
              <circle cx="0" cy="0" r={c.r} fill={c.fill} stroke={c.rim} strokeWidth="1.1" />
            </g>
          ))}
        </g>

        {/* Origami folded birds */}
        <g>
          <polygon points="410,64 398,54 407,60" fill="#D8CAB2" />
          <polygon points="410,64 422,55 412,60" fill="#FCF8F0" />
          <polygon points="792,58 780,48 789,54" fill="#D8CAB2" />
          <polygon points="792,58 804,49 794,54" fill="#FCF8F0" />
        </g>

        {motif === 'northern-mist' && (
          <g>
            <path
              d="M0 138 Q220 74 470 122 Q740 60 990 116 Q1110 88 1200 110 L1200 200 L0 200 Z"
              fill="#4E7468"
              stroke="#6B9184"
              strokeWidth="1"
            />
            <g transform="translate(772, 108)">
              <polygon points="0,0 38,-28 76,0" fill="#B55038" />
              <line x1="34" y1="-25" x2="43" y2="-34" stroke="#8C3825" strokeWidth="2" />
              <line x1="42" y1="-25" x2="33" y2="-34" stroke="#8C3825" strokeWidth="2" />
              <rect x="10" y="0" width="56" height="22" fill="#CC674E" />
              <rect x="21" y="6" width="10" height="10" fill="#FAF2E1" />
              <rect x="45" y="6" width="10" height="10" fill="#FAF2E1" />
            </g>
            <path d="M380 165 Q384 114 392 78 L396 79 Q389 114 386 165 Z" fill="#213B33" />
            <g transform="translate(394, 78)" fill="#213B33">
              <path d="M0,0 Q-18,-9 -26,3 Q-12,-1 0,3 Z" />
              <path d="M0,0 Q-10,-20 3,-20 Q-2,-9 2,2 Z" />
              <path d="M0,0 Q18,-12 26,-2 Q12,-3 0,3 Z" />
            </g>
          </g>
        )}

        {motif === 'human-portrait' && (
          <g>
            <path d="M80 34 Q340 86 600 50 Q860 86 1120 34" fill="none" stroke="#182A24" strokeWidth="1.8" />
            {[250, 390, 810, 950].map((lx, i) => (
              <g key={lx} transform={`translate(${lx}, ${i % 2 === 0 ? 64 : 68})`}>
                <rect x="-4" y="-11" width="8" height="3" fill="#182A24" />
                <ellipse cx="0" cy="0" rx="9" ry="12" fill={i % 2 === 0 ? '#CD6A51' : '#E89E86'} />
                <line x1="0" y1="12" x2="0" y2="20" stroke="#FAF2E1" strokeWidth="1.2" />
              </g>
            ))}
          </g>
        )}

        {motif === 'bangkok-street' && (
          <g transform="translate(600, 152)" fill="#315248">
            <line x1="0" y1="-112" x2="0" y2="-92" stroke="#315248" strokeWidth="2" />
            <path d="M 0,-94 L 6,-80 L 4,-77 L 10,-63 L 8,-60 L 15,-44 L 22,-22 L 28,10 L -28,10 L -22,-22 L -15,-44 L -8,-60 L -10,-63 L -4,-77 L -6,-80 Z" />
            <path d="M -3.5,-45 Q 0,-53 3.5,-45 L 3.5,-30 L -3.5,-30 Z" fill="#F7EFE0" fillOpacity="0.82" />
            <path d="M -48,-54 L -43,-38 L -37,10 L -61,10 L -55,-38 Z" />
            <path d="M 48,-54 L 55,-38 L 61,10 L 37,10 L 43,-38 Z" />
          </g>
        )}

        <path
          d="M0 150 Q300 112 600 148 Q900 110 1200 144 L1200 200 L0 200 Z"
          fill="#203932"
          stroke="#3A6054"
          strokeWidth="1"
        />
        <path
          d="M0 174 Q360 146 720 176 Q1000 194 1200 164 L1200 204 L0 204 Z"
          fill="#EFE5D4"
        />
      </svg>
    </div>
  );
};
