import React, { memo, useEffect, useRef } from 'react';
import type { Lang, PhotographerProfile } from '../types';
import { UI_COPY, tText } from '../i18n/translations';
import { SonyA6000BoxSticker, SonyA6000CameraSticker } from './SonyA6000Stickers';
import { ThaiPaperDivider } from './PaperElements';

interface PaperCutHeroProps {
  lang: Lang;
  profile: PhotographerProfile;
  onInspectGear: () => void;
  onScrollToStories: () => void;
}

/**
 * Hand-Scissored Organic Paper Tree — intentionally ASYMMETRIC:
 * petals have deterministic organic variation in size, angle, and vertical jitter
 * so no two petals look stamped by a math loop.
 */
const HandCutPaperTree: React.FC<{
  cx: number;
  cy: number;
  scale?: number;
  trunkHeight?: number;
  seed?: number;
  muted?: boolean;
}> = ({ cx, cy, scale = 1, trunkHeight = 290, seed = 1, muted = false }) => {
  const rows = [
    { y: 74, count: 5, spread: 68, rx: 25, ry: 26, fill: '#B54E37', rim: '#D3725A' },
    { y: 49, count: 6, spread: 89, rx: 24, ry: 26, fill: '#C55D44', rim: '#DF8169' },
    { y: 23, count: 7, spread: 100, rx: 23, ry: 25, fill: '#D46E54', rim: '#EC957D' },
    { y: -3, count: 7, spread: 102, rx: 23, ry: 24, fill: '#DF8066', rim: '#F3AA94' },
    { y: -27, count: 6, spread: 88, rx: 22, ry: 24, fill: '#EA967D', rim: '#F7BEAC' },
    { y: -51, count: 5, spread: 70, rx: 22, ry: 22, fill: '#F1AA93', rim: '#FAD2C4' },
    { y: -73, count: 4, spread: 48, rx: 21, ry: 21, fill: '#F6BFAC', rim: '#FDE3D9' },
    { y: -91, count: 2, spread: 20, rx: 20, ry: 18, fill: '#FAD1C2', rim: '#FFF0EA' },
  ];

  // Organic deterministic pseudo-random jitter so leaves look hand-scissored & arranged by hand
  const jitter = (r: number, i: number, salt: number) => {
    const x = Math.sin((r + 1) * 19.3 + (i + 1) * 37.7 + seed * 11.1 + salt * 5.3) * 10000;
    return x - Math.floor(x) - 0.5;
  };

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`} opacity={muted ? 0.86 : 1}>
      <ellipse cx="4" cy="4" rx="112" ry="113" fill="#10201B" fillOpacity="0.24" />
      <ellipse
        cx="0"
        cy="-4"
        rx="110"
        ry="112"
        fill="url(#treeDomeGrad)"
        stroke="#FCE3D8"
        strokeWidth="1"
      />

      {rows.map((row, rIdx) => {
        const petals = [];
        for (let i = 0; i < row.count; i++) {
          const t = row.count === 1 ? 0 : (i / (row.count - 1)) * 2 - 1;
          const px = t * row.spread + jitter(rIdx, i, 1) * 7.5;
          const archY = row.y + Math.abs(t) * 11 + jitter(rIdx, i, 2) * 5.5;
          const tilt = t * -14 + jitter(rIdx, i, 3) * 11;
          const rx = row.rx + jitter(rIdx, i, 4) * 3.5;
          const ry = row.ry + jitter(rIdx, i, 5) * 3.5;
          const d = `M ${-rx.toFixed(1)} -4 C ${-rx.toFixed(1)} ${(ry * 0.95).toFixed(1)}, ${rx.toFixed(1)} ${(ry * 0.95).toFixed(1)}, ${rx.toFixed(1)} -4 C ${(rx * 0.58).toFixed(1)} ${(-ry * 0.65).toFixed(1)}, ${(-rx * 0.58).toFixed(1)} ${(-ry * 0.65).toFixed(1)}, ${-rx.toFixed(1)} -4 Z`;

          petals.push(
            <g
              key={`${rIdx}-${i}`}
              transform={`translate(${px.toFixed(1)}, ${archY.toFixed(1)}) rotate(${tilt.toFixed(1)})`}
            >
              <path d={d} transform="translate(0, 4)" fill="#18221E" fillOpacity="0.21" />
              <path d={d} fill={row.fill} stroke={row.rim} strokeWidth="0.85" />
            </g>
          );
        }
        return <g key={rIdx}>{petals}</g>;
      })}

      {/* Slightly curved organic trunk (never a rigid symmetrical cylinder) */}
      <g>
        <path
          d={`M -6,58 Q -2,${trunkHeight * 0.52} -12,${trunkHeight} L 15,${trunkHeight} Q 8,${trunkHeight * 0.5} 11,58 Z`}
          fill="#101E19"
          fillOpacity="0.22"
        />
        <path
          d={`M -9,56 Q -4,${trunkHeight * 0.52} -15,${trunkHeight} L 0,${trunkHeight} Q 1,${trunkHeight * 0.5} 0,56 Z`}
          fill="#C9634B"
        />
        <path
          d={`M 0,56 Q 1,${trunkHeight * 0.5} 0,${trunkHeight} L 13,${trunkHeight} Q 7,${trunkHeight * 0.52} 8,56 Z`}
          fill="#953B27"
        />
        <path d="M -3,118 Q -24,92 -47,66 L -41,61 Q -20,86 0,104 Z" fill="#B8523B" />
        <path d="M 3,136 Q 28,108 51,82 L 56,88 Q 32,116 5,146 Z" fill="#953B27" />
      </g>
    </g>
  );
};

const OrigamiBird: React.FC<{ x: number; y: number; scale?: number; rot?: number }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
    <g transform="translate(4, 7)" fill="#13251F" fillOpacity="0.24">
      <polygon points="0,4 -16,-11 -3,-2" />
      <polygon points="0,4 17,-10 3,-1" />
    </g>
    <polygon points="0,4 -16,-11 -3,-2" fill="#D8CAB2" />
    <polygon points="0,4 17,-10 3,-1" fill="#FCF8F0" />
    <polygon points="-3,-1 3,-1 0,6" fill="#E8DEC9" />
  </g>
);

/**
 * Single Coherent Asymmetric Chao Phraya Twilight Scene:
 * - Off-center stepped cardstock sun (shifted slightly right-of-center)
 * - Un-mirrored left & right tree groupings (dense left bank grove, overhanging single bough on right)
 * - Wat Arun temple complex perched asymmetrically on the Thonburi horizon (x=970)
 * - Old Bangkok riverside wooden sala + sugar palms on the left bank
 * - Longtail boat drifting across layered paper-cut river ripples
 */
const Plane1SunAndSky = memo(() => (
  <svg viewBox="0 0 1600 780" preserveAspectRatio="xMidYMid slice" className="w-full h-full block">
    <defs>
      <linearGradient id="treeDomeGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FAD5C6" />
        <stop offset="35%" stopColor="#ECA088" />
        <stop offset="75%" stopColor="#CD684F" />
        <stop offset="100%" stopColor="#A94731" />
      </linearGradient>
      <radialGradient id="skyStageGlow" cx="56%" cy="54%" r="68%">
        <stop offset="0%" stopColor="#6D9586" />
        <stop offset="52%" stopColor="#466B5F" />
        <stop offset="100%" stopColor="#213A32" />
      </radialGradient>
    </defs>

    <rect width="1600" height="780" fill="url(#skyStageGlow)" />

    {/* Asymmetric hand-cut evening cloud bands positioned safely in upper margin */}
    <path
      d="M -20,96 Q 95,66 205,88 Q 290,58 375,84 Q 440,76 475,94 L -20,104 Z"
      fill="#52786B"
      stroke="#72998C"
      strokeWidth="0.9"
    />
    <path
      d="M 1180,104 Q 1275,78 1365,98 Q 1465,72 1620,102 L 1620,118 L 1180,112 Z"
      fill="#52786B"
      stroke="#72998C"
      strokeWidth="0.9"
    />

    {/* Off-center stepped cardstock sun (x=880, y=476) creating natural visual flow */}
    <g transform="translate(880, 476)">
      {[
        { r: 356, fill: '#E1D2B8', rim: '#F4EAD9' },
        { r: 312, fill: '#E9DBC4', rim: '#F7EFE0' },
        { r: 268, fill: '#F0E4CF', rim: '#FAF3E5' },
        { r: 226, fill: '#F5EBDA', rim: '#FCF7EC' },
        { r: 184, fill: '#FAF2E4', rim: '#FFFFFF' },
        { r: 144, fill: '#FDF8EE', rim: '#FFFFFF' },
      ].map((ring) => (
        <g key={ring.r}>
          <circle cx="0" cy="5" r={ring.r + 1.5} fill="#152721" fillOpacity="0.14" />
          <circle cx="0" cy="0" r={ring.r} fill={ring.fill} stroke={ring.rim} strokeWidth="1.2" />
        </g>
      ))}
    </g>

    {/* One natural diagonal flock of paper birds drifting toward the river */}
    <OrigamiBird x={470} y={208} scale={0.72} rot={-11} />
    <OrigamiBird x={524} y={182} scale={0.94} rot={-6} />
    <OrigamiBird x={568} y={214} scale={0.68} rot={4} />
    <OrigamiBird x={622} y={170} scale={1.06} rot={-8} />
    <OrigamiBird x={672} y={196} scale={0.82} rot={6} />
    <OrigamiBird x={1156} y={188} scale={0.76} rot={11} />
    <OrigamiBird x={1208} y={168} scale={0.62} rot={6} />
  </svg>
));

const Plane2BangkokSkyline = memo(() => (
  <svg viewBox="0 0 1600 780" preserveAspectRatio="xMidYMid slice" className="w-full h-full block">
    {/* Distant Bangkok riverside treeline silhouette */}
    <path
      d="M 0,494 Q 190,468 380,486 Q 580,464 760,488 Q 1020,456 1280,484 Q 1450,472 1600,486 L 1600,780 L 0,780 Z"
      fill="#52786C"
      stroke="#6F9588"
      strokeWidth="0.9"
    />

    {/* Wat Arun Phra Prang Complex — off-center right (x=965) framed inside the lower sun rings */}
    <g transform="translate(965, 514)" fill="#35584D">
      <line x1="0" y1="-152" x2="0" y2="-122" stroke="#35584D" strokeWidth="2.2" />
      <path d="M-5 -140 Q0 -134 5 -140" fill="none" stroke="#35584D" strokeWidth="1.6" />
      <circle cx="0" cy="-132" r="2.5" />

      <path d="M 0,-124 L 7,-107 L 5,-103 L 11,-90 L 8,-86 L 15,-71 L 12,-67 L 20,-50 L 17,-46 L 26,-26 L 34,8 L -34,8 L -26,-26 L -17,-46 L -20,-50 L -12,-67 L -15,-71 L -8,-86 L -11,-90 L -5,-103 L -7,-107 Z" />
      <path d="M -4,-66 Q 0,-75 4,-66 L 4,-50 L -4,-50 Z" fill="#F8F0DF" fillOpacity="0.86" />
      <path d="M -5,-36 Q 0,-46 5,-36 L 5,-18 L -5,-18 Z" fill="#F8F0DF" fillOpacity="0.76" />

      {/* Minor Prang Thit towers */}
      <path d="M -58,-75 L -53,-59 L -55,-56 L -49,-39 L -43,-16 L -38,8 L -78,8 L -73,-16 L -67,-39 L -61,-56 L -63,-59 Z" />
      <path d="M -60,-36 Q -58,-43 -56,-36 L -56,-24 L -60,-24 Z" fill="#F8F0DF" fillOpacity="0.68" />
      <path d="M 58,-75 L 63,-59 L 61,-56 L 67,-39 L 73,-16 L 78,8 L 38,8 L 43,-16 L 49,-39 L 55,-56 L 53,-59 Z" />
      <path d="M 56,-36 Q 58,-43 60,-36 L 60,-24 L 56,-24 Z" fill="#F8F0DF" fillOpacity="0.68" />

      {/* Ordination Hall gable roof & Chofa */}
      <g transform="translate(118, -6)">
        <path d="M -38,-14 Q -16,-30 0,-46 L 2,-57 L 5,-45 Q 20,-28 40,-14 L 46,-17 L 42,-10 L -42,-10 L -46,-17 Z" />
        <path d="M -46,-4 L 0,-27 L 46,-4 L 40,-2 L -40,-2 Z" />
        <rect x="-30" y="-2" width="4.5" height="22" />
        <rect x="-12" y="-2" width="4.5" height="22" />
        <rect x="8" y="-2" width="4.5" height="22" />
        <rect x="26" y="-2" width="4.5" height="22" />
      </g>
    </g>

    {/* Slender leaning Sugar Palms along the left riverbank */}
    <g transform="translate(595, 514)" fill="#3B5F54">
      <path d="M -4,10 Q -2,-44 7,-94 L 11,-93 Q 3,-44 2,10 Z" />
      <g transform="translate(9, -94)">
        <path d="M0,0 Q-18,-10 -28,2 Q-14,-2 0,3 Z" />
        <path d="M0,0 Q-16,-22 -24,-14 Q-11,-11 0,2 Z" />
        <path d="M0,0 Q2,-26 15,-22 Q8,-11 2,2 Z" />
        <path d="M0,0 Q22,-12 30,-1 Q15,-3 0,3 Z" />
        <path d="M0,0 Q18,5 23,16 Q10,7 -1,4 Z" />
      </g>
    </g>
    <g transform="translate(552, 522) scale(0.72)" fill="#456B5F">
      <path d="M -4,10 Q -2,-38 -7,-82 L -3,-81 Q 2,-38 2,10 Z" />
      <g transform="translate(-5, -82)">
        <path d="M0,0 Q-18,-10 -28,2 Q-14,-2 0,3 Z" />
        <path d="M0,0 Q2,-26 15,-22 Q8,-11 2,2 Z" />
        <path d="M0,0 Q22,-12 30,-1 Q15,-3 0,3 Z" />
      </g>
    </g>

    {/* Chao Phraya River Plane + Shimmering Twilight Slits */}
    <path
      d="M 0,522 Q 400,514 800,524 Q 1200,532 1600,516 L 1600,780 L 0,780 Z"
      fill="#3F6458"
      stroke="#5C8376"
      strokeWidth="0.9"
    />
    <g fill="#F6ECDC" fillOpacity="0.40">
      <rect x="908" y="538" width="114" height="2.4" rx="1.2" />
      <rect x="928" y="547" width="80" height="2.2" rx="1.1" />
      <rect x="892" y="556" width="142" height="2" rx="1" />
      <rect x="942" y="565" width="52" height="2" rx="1" />
    </g>
  </svg>
));

const Plane3TreesAndBank = memo(() => (
  <svg viewBox="0 0 1600 780" preserveAspectRatio="xMidYMid slice" className="w-full h-full block">
    {/* Asymmetric Left-Side Grove (2 staggered trees + background muted crown + wooden pier house) */}
    <HandCutPaperTree cx={378} cy={458} scale={0.56} trunkHeight={220} seed={7} muted />
    <HandCutPaperTree cx={256} cy={386} scale={0.78} trunkHeight={280} seed={3} />
    <HandCutPaperTree cx={98} cy={302} scale={1.04} trunkHeight={365} seed={1} />

    {/* Single Smaller Framing Coral Tree on Far Right (NO symmetric pair!) */}
    <HandCutPaperTree cx={1468} cy={342} scale={0.92} trunkHeight={330} seed={9} />

    {/* Left Riverbank Wooden House on Stilts overlooking the water */}
    <g transform="translate(332, 540)">
      <polygon points="4,-28 48,-62 92,-28 92,16 4,16" fill="#101F1A" fillOpacity="0.22" />
      <path
        d="M -6,-38 L -2,-32 L 45,-66 L 49,-73 L 51,-70 L 47,-64 L 94,-32 L 98,-38 L 100,-34 L 90,-28 L 0,-28 L -8,-34 Z"
        fill="#8E3A27"
      />
      <polygon points="2,-29 46,-62 90,-29" fill="#B8513A" />
      <polygon points="-8,-14 98,-14 90,-28 0,-28" fill="#A2432E" />
      <rect x="6" y="-14" width="80" height="28" fill="#CD684F" />
      <rect x="18" y="-8" width="13" height="14" fill="#FAF2E1" />
      <line x1="24.5" y1="-8" x2="24.5" y2="6" stroke="#A2432E" strokeWidth="1.2" />
      <rect x="57" y="-8" width="13" height="14" fill="#FAF2E1" />
      <line x1="63.5" y1="-8" x2="63.5" y2="6" stroke="#A2432E" strokeWidth="1.2" />
      <rect x="2" y="10" width="88" height="4" fill="#8E3A27" />
      <rect x="12" y="14" width="4.5" height="36" fill="#6E2B1C" />
      <rect x="44" y="14" width="4.5" height="36" fill="#6E2B1C" />
      <rect x="76" y="14" width="4.5" height="36" fill="#6E2B1C" />
    </g>
  </svg>
));

const Plane4RiverAndForeground = memo(() => (
  <svg viewBox="0 0 1600 780" preserveAspectRatio="xMidYMid slice" className="w-full h-full block">
    {/* Layered Chao Phraya river swells & wooden pier walkway */}
    <path
      d="M 0,584 Q 240,558 510,592 Q 860,636 1220,578 Q 1430,546 1600,574 L 1600,780 L 0,780 Z"
      fill="#305247"
      stroke="#4E7568"
      strokeWidth="0.9"
    />

    {/* Longtail Boat gliding steadily across the center-right river channel */}
    <g transform="translate(690, 566) scale(1.06)">
      <path
        d="M 0,24 Q 18,22 34,23 L 116,23 Q 136,22 154,2 Q 148,19 130,29 L 22,31 Q 8,30 0,24 Z"
        fill="#152620"
      />
      <path d="M 149,8 Q 154,17 147,23" fill="none" stroke="#E58870" strokeWidth="2.3" />
      <path d="M 46,23 L 52,11 L 98,11 L 104,23 Z" fill="#1F372F" />
      <line x1="58" y1="14" x2="92" y2="14" stroke="#F6ECDA" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.65" />
      <circle cx="30" cy="14" r="3" fill="#152620" />
      <path d="M 27,17 L 33,17 L 35,23 L 25,23 Z" fill="#152620" />
      <line x1="25" y1="19" x2="-16" y2="29" stroke="#152620" strokeWidth="1.6" />
    </g>

    {/* Warm terracotta riverbank mud/sand strip on left foreground (tucked cleanly beneath dark hill) */}
    <path
      d="M 0,632 Q 210,598 440,630 Q 650,658 920,694 L 920,780 L 0,780 Z"
      fill="#B87960"
      stroke="#D1957D"
      strokeWidth="0.9"
    />

    {/* Layered asymmetric dark sage embankments */}
    <path
      d="M 0,654 Q 320,614 660,672 Q 1030,726 1600,628 L 1600,780 L 0,780 Z"
      fill="#233F36"
      stroke="#3D6357"
      strokeWidth="0.9"
    />
    <path
      d="M 0,710 Q 420,664 860,722 Q 1240,766 1600,698 L 1600,780 L 0,780 Z"
      fill="#162A24"
      stroke="#2B4B41"
      strokeWidth="0.9"
    />

    {/* Torn hand-cut Saa-paper page edge transitioning cleanly into the book */}
    <path
      d="M 0,754 Q 380,724 790,756 Q 1180,784 1600,742 L 1600,784 L 0,784 Z"
      fill="#EFE5D4"
    />
  </svg>
));

export const PaperCutHero: React.FC<PaperCutHeroProps> = ({
  lang,
  profile,
  onInspectGear,
  onScrollToStories,
}) => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const plane1Ref = useRef<HTMLDivElement | null>(null);
  const plane2Ref = useRef<HTMLDivElement | null>(null);
  const plane3Ref = useRef<HTMLDivElement | null>(null);
  const plane4Ref = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let targetScroll = window.scrollY;
    let currentScroll = targetScroll;
    let targetPX = 0;
    let targetPY = 0;
    let currentPX = 0;
    let currentPY = 0;
    let rafId = 0;
    let running = false;
    let visible = true;

    const applyTransforms = () => {
      const dScroll = targetScroll - currentScroll;
      const dPX = targetPX - currentPX;
      const dPY = targetPY - currentPY;

      currentScroll += dScroll * 0.18;
      currentPX += dPX * 0.12;
      currentPY += dPY * 0.12;

      const s = Math.min(currentScroll, 850);

      if (plane1Ref.current) {
        plane1Ref.current.style.transform = `translate3d(${(currentPX * -6).toFixed(2)}px, ${(
          s * 0.06 +
          currentPY * -3
        ).toFixed(2)}px, 0)`;
      }
      if (plane2Ref.current) {
        plane2Ref.current.style.transform = `translate3d(${(currentPX * -12).toFixed(2)}px, ${(
          s * 0.12 +
          currentPY * -5
        ).toFixed(2)}px, 0)`;
      }
      if (plane3Ref.current) {
        plane3Ref.current.style.transform = `translate3d(${(currentPX * -18).toFixed(2)}px, ${(
          s * 0.17 +
          currentPY * -7
        ).toFixed(2)}px, 0)`;
      }
      if (plane4Ref.current) {
        plane4Ref.current.style.transform = `translate3d(${(currentPX * -24).toFixed(2)}px, ${(
          s * 0.04 +
          currentPY * -9
        ).toFixed(2)}px, 0)`;
      }
      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(${(currentPX * -4).toFixed(2)}px, ${(
          s * 0.14 +
          currentPY * -2
        ).toFixed(2)}px, 0)`;
      }

      if (Math.abs(dScroll) > 0.08 || Math.abs(dPX) > 0.003 || Math.abs(dPY) > 0.003) {
        rafId = requestAnimationFrame(applyTransforms);
      } else {
        running = false;
      }
    };

    const kick = () => {
      if (!running && visible) {
        running = true;
        rafId = requestAnimationFrame(applyTransforms);
      }
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
      kick();
    };

    const stageEl = stageRef.current;
    const onPointerMove = (e: PointerEvent) => {
      if (!stageEl) return;
      const rect = stageEl.getBoundingClientRect();
      targetPX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      kick();
    };

    const onPointerLeave = () => {
      targetPX = 0;
      targetPY = 0;
      kick();
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) kick();
      },
      { threshold: 0 }
    );
    if (stageEl) io.observe(stageEl);

    window.addEventListener('scroll', onScroll, { passive: true });
    stageEl?.addEventListener('pointermove', onPointerMove, { passive: true });
    stageEl?.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      stageEl?.removeEventListener('pointermove', onPointerMove);
      stageEl?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section className="relative w-full">
      {/* SINGLE-SCENE ASYMMETRIC CHAO PHRAYA PAPER-CUT DIORAMA */}
      <div
        ref={stageRef}
        className="relative w-full aspect-[16/10] sm:aspect-[16/8.2] min-h-[500px] max-h-[760px] overflow-hidden bg-[#243E36]"
      >
        <div
          ref={plane1Ref}
          aria-hidden="true"
          className="gpu-parallax-plane pointer-events-none absolute -inset-[3%]"
        >
          <Plane1SunAndSky />
        </div>

        <div
          ref={plane2Ref}
          aria-hidden="true"
          className="gpu-parallax-plane pointer-events-none absolute -inset-[3%]"
        >
          <Plane2BangkokSkyline />
        </div>

        <div
          ref={plane3Ref}
          aria-hidden="true"
          className="gpu-parallax-plane pointer-events-none absolute -inset-[3%]"
        >
          <Plane3TreesAndBank />
        </div>

        <div
          ref={plane4Ref}
          aria-hidden="true"
          className="gpu-parallax-plane pointer-events-none absolute -inset-[3%]"
        >
          <Plane4RiverAndForeground />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            backgroundImage: 'var(--cardstock-grain-url)',
            backgroundRepeat: 'repeat',
            backgroundSize: '192px 192px',
          }}
        />

        {/* Quiet, un-cluttered Title anchored over upper left-center sky */}
        <div
          ref={titleRef}
          className="gpu-parallax-plane relative z-20 mx-auto max-w-5xl px-6 sm:px-10 pt-14 sm:pt-20 md:pt-24 pointer-events-none text-center sm:text-left"
        >
          <div className="sm:ml-14 md:ml-24 max-w-md">
            <h1 className="font-display-art text-4xl sm:text-5xl lg:text-[64px] leading-[1.12] text-[#FCF8F0] drop-shadow-[0_2px_10px_rgba(18,32,27,0.42)]">
              {tText(profile.siteTitle, lang)}
            </h1>

            <p className="mt-3 font-thai-literary italic text-sm sm:text-[18px] leading-relaxed text-[#EFE5D4]/95 drop-shadow-[0_1px_4px_rgba(18,32,27,0.45)]">
              {tText(profile.siteTagline, lang)}
            </p>
          </div>
        </div>
      </div>

      {/* QUIET BOOK FLYLEAF NOTE + TUCKED-IN SONY α6000 STICKERS (NO 3-COLUMN SAAS BANNER!) */}
      <div className="relative z-20 mx-auto max-w-5xl px-6 sm:px-10 pt-14 sm:pt-20 pb-10">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-10 md:gap-12">
          {/* Left: Photographer's brief personal introduction */}
          <div className="max-w-md text-center md:text-left">
            <p className="font-thai-literary text-base sm:text-[17px] leading-[2.05] text-[#283832]">
              {tText(profile.bio, lang)}
            </p>

            <div className="mt-6 flex items-center justify-center md:justify-start gap-6">
              <button
                type="button"
                onClick={onScrollToStories}
                className="group inline-flex items-center gap-2 border-b border-[#18221E] pb-0.5 font-ui-clean text-sm text-[#18221E] hover:text-[#A94731] hover:border-[#A94731] transition-colors cursor-pointer"
              >
                <span>{tText(UI_COPY.hero.scrollPrompt, lang)}</span>
                <span className="transition-transform group-hover:translate-y-0.5">↓</span>
              </button>
            </div>
          </div>

          {/* Right: Gray Sony α6000 + Box stickers casually taped onto the flyleaf */}
          <div className="flex flex-wrap items-end justify-center gap-6 sm:gap-8">
            <div className="-rotate-2">
              <SonyA6000CameraSticker lang={lang} onInspectGear={onInspectGear} />
            </div>
            <div className="rotate-2">
              <SonyA6000BoxSticker lang={lang} onInspectGear={onInspectGear} />
            </div>
          </div>
        </div>

        <ThaiPaperDivider className="mt-16 sm:mt-20" />
      </div>
    </section>
  );
};
