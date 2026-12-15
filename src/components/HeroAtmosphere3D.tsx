import React, { useEffect, useState } from 'react';

interface ParticleSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  endX: string;
  opacity: number;
  blurClass: string;
  color: string;
  emberColor: string;
}

const PARTICLES: ParticleSpec[] = [
  { id: 1, left: '6%', size: 15, duration: '15.5s', delay: '-2.1s', sway: '42px', endX: '-18px', opacity: 0.72, blurClass: 'blur-[0.4px]', color: '#F2B8C2', emberColor: '#E9C27B' },
  { id: 2, left: '14%', size: 11, duration: '19s', delay: '-9.4s', sway: '-30px', endX: '24px', opacity: 0.52, blurClass: 'blur-[1.4px]', color: '#F7D2D8', emberColor: '#D99B52' },
  { id: 3, left: '23%', size: 18, duration: '13.8s', delay: '-5.2s', sway: '54px', endX: '-12px', opacity: 0.65, blurClass: 'blur-[1px]', color: '#E8A4B0', emberColor: '#F3CF8A' },
  { id: 4, left: '31%', size: 12, duration: '17.2s', delay: '-12.6s', sway: '-38px', endX: '28px', opacity: 0.62, blurClass: 'blur-[0.3px]', color: '#F5C4CC', emberColor: '#E59F52' },
  { id: 5, left: '41%', size: 14, duration: '16.4s', delay: '-3.8s', sway: '36px', endX: '-24px', opacity: 0.58, blurClass: 'blur-[0.6px]', color: '#F0B6C0', emberColor: '#F0C77A' },
  { id: 6, left: '51%', size: 10, duration: '21s', delay: '-14.2s', sway: '-26px', endX: '18px', opacity: 0.48, blurClass: 'blur-[1.6px]', color: '#F8D7DD', emberColor: '#D48A45' },
  { id: 7, left: '60%', size: 16, duration: '14.6s', delay: '-7.5s', sway: '48px', endX: '-22px', opacity: 0.7, blurClass: 'blur-[0.4px]', color: '#ECAAB6', emberColor: '#F4CE85' },
  { id: 8, left: '69%', size: 13, duration: '18.3s', delay: '-1.4s', sway: '-42px', endX: '20px', opacity: 0.6, blurClass: 'blur-[0.8px]', color: '#F4C6CE', emberColor: '#E3A45B' },
  { id: 9, left: '78%', size: 19, duration: '14.2s', delay: '-11.1s', sway: '52px', endX: '-32px', opacity: 0.54, blurClass: 'blur-[1.8px]', color: '#E9A5B2', emberColor: '#F2C06B' },
  { id: 10, left: '86%', size: 12, duration: '16.8s', delay: '-4.9s', sway: '-34px', endX: '14px', opacity: 0.68, blurClass: 'blur-[0.3px]', color: '#F6CCD3', emberColor: '#E8B568' },
  { id: 11, left: '93%', size: 15, duration: '19.5s', delay: '-8.7s', sway: '30px', endX: '-26px', opacity: 0.56, blurClass: 'blur-[1.1px]', color: '#F0B4BF', emberColor: '#DC9448' },
  { id: 12, left: '47%', size: 17, duration: '15.9s', delay: '-13.4s', sway: '44px', endX: '-16px', opacity: 0.46, blurClass: 'blur-[2px]', color: '#F7CFD6', emberColor: '#F6D798' },
  { id: 13, left: '19%', size: 13, duration: '20.2s', delay: '-16.1s', sway: '-28px', endX: '22px', opacity: 0.55, blurClass: 'blur-[0.7px]', color: '#EEB0BB', emberColor: '#E2A65A' },
  { id: 14, left: '73%', size: 11, duration: '17.6s', delay: '-6.3s', sway: '38px', endX: '-20px', opacity: 0.64, blurClass: 'blur-[0.4px]', color: '#F5C4CC', emberColor: '#F1C574' },
];

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface SakuraEmberFieldProps {
  density?: 'hero' | 'curtain';
}

export function SakuraEmberField({ density = 'hero' }: SakuraEmberFieldProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return null;
  }

  const list = density === 'curtain' ? PARTICLES.slice(0, 10) : PARTICLES;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden perspective-1200 select-none"
    >
      {/* Light Mode: Floating 3D Sakura Petals */}
      <div className="absolute inset-0 dark:hidden preserve-3d">
        {list.map((p) => (
          <span
            key={`sakura-${p.id}`}
            className={`animate-sakura-drift absolute -top-8 ${p.blurClass}`}
            style={
              {
                left: p.left,
                '--petal-duration': p.duration,
                '--petal-delay': p.delay,
                '--petal-sway': p.sway,
                '--petal-end-x': p.endX,
                '--petal-opacity': p.opacity,
              } as React.CSSProperties
            }
          >
            <svg
              width={p.size}
              height={Math.round(p.size * 1.18)}
              viewBox="0 0 24 28"
              fill="none"
            >
              {/* Classic notched cherry blossom petal */}
              <path
                d="M12 27C6 22 2 15.5 2 9.5C2 4.6 5.4 1.5 9.2 1.5C10.7 1.5 11.5 2.4 12 4.2C12.5 2.4 13.3 1.5 14.8 1.5C18.6 1.5 22 4.6 22 9.5C22 15.5 18 22 12 27Z"
                fill={p.color}
                fillOpacity="0.88"
              />
              <path
                d="M12 24.5C11.7 18.5 11.8 12.5 12 6.8"
                stroke="#B8332A"
                strokeOpacity="0.22"
                strokeWidth="0.8"
                strokeLinecap="round"
              />
            </svg>
          </span>
        ))}
      </div>

      {/* Dark Mode: Warm Rising Golden Lantern Embers */}
      <div className="hidden dark:block absolute inset-0 preserve-3d">
        {list.map((p) => {
          const emberSize = Math.max(4, Math.round(p.size * 0.34));
          return (
            <span
              key={`ember-${p.id}`}
              className={`animate-ember-rise absolute bottom-0 rounded-full ${p.blurClass}`}
              style={
                {
                  left: p.left,
                  width: `${emberSize}px`,
                  height: `${emberSize}px`,
                  backgroundColor: p.emberColor,
                  boxShadow: `0 0 ${emberSize * 3}px ${p.emberColor}, 0 0 ${emberSize * 1.2}px #B8332A`,
                  '--ember-duration': p.duration,
                  '--ember-delay': p.delay,
                  '--ember-sway': p.sway,
                  '--ember-end-x': p.endX,
                  '--ember-opacity': p.opacity,
                } as React.CSSProperties
              }
            />
          );
        })}
      </div>
    </div>
  );
}

interface LayeredJapanBackdrop3DProps {
  tiltX?: number;
  tiltY?: number;
  variant?: 'hero' | 'curtain';
}

export function LayeredJapanBackdrop3D({
  tiltX = 0,
  tiltY = 0,
  variant = 'hero',
}: LayeredJapanBackdrop3DProps) {
  const isCurtain = variant === 'curtain';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none preserve-3d"
    >
      {/* Far Depth Plane: Rising Sun Disc & Serene Mount Fuji Silhouette */}
      <div
        className="absolute inset-x-0 bottom-0 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tiltX * 0.45}px, ${tiltY * 0.35}px, -40px)`,
        }}
      >
        <svg
          viewBox="0 0 800 340"
          className={`w-full h-auto ${
            isCurtain
              ? 'opacity-[0.26] dark:opacity-[0.28]'
              : 'opacity-[0.13] dark:opacity-[0.16]'
          }`}
          preserveAspectRatio="xMidYMax slice"
        >
          {/* Vermilion Sun Disc */}
          <circle
            cx="575"
            cy="128"
            r="56"
            className="fill-[#B8332A]/35 dark:fill-[#B8332A]/45"
          />
          {/* Mount Fuji Far Slope */}
          <path
            d="M40 340 L268 182 Q335 134 366 96 L434 96 Q465 134 532 182 L760 340 Z"
            className="fill-[#A88B56]/35 dark:fill-[#C4A86E]/25"
          />
          {/* Fuji Snow Crown Line */}
          <path
            d="M366 96 L434 96 L464 134 Q444 126 424 140 Q404 124 384 140 Q364 126 336 134 Z"
            className="fill-[#F7F4EC]/75 dark:fill-[#F7F4EC]/25"
          />
        </svg>
      </div>

      {/* Mid Depth Plane: Soft Layered Mountain Mist Ridges */}
      <div
        className="absolute inset-x-0 bottom-0 transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${tiltX * 0.85}px, ${tiltY * 0.55}px, -15px)`,
        }}
      >
        <svg
          viewBox="0 0 800 220"
          className={`w-full h-auto ${
            isCurtain
              ? 'opacity-[0.24] dark:opacity-[0.26]'
              : 'opacity-[0.11] dark:opacity-[0.15]'
          }`}
          preserveAspectRatio="xMidYMax slice"
        >
          <path
            d="M0 220 L0 150 Q120 118 240 148 T520 132 T800 156 L800 220 Z"
            className="fill-[#8B7347]/30 dark:fill-[#8B7347]/25"
          />
          <line
            x1="48"
            y1="178"
            x2="290"
            y2="178"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <line
            x1="490"
            y1="168"
            x2="742"
            y2="168"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Near Depth Plane: Minimalist Architectural Torii Gate Silhouette */}
      <div
        className={`absolute bottom-0 transition-transform duration-300 ease-out ${
          isCurtain ? 'right-[8%] w-52 sm:w-64' : 'right-6 w-40 sm:w-48'
        }`}
        style={{
          transform: `translate3d(${tiltX * 1.35}px, ${tiltY * 0.9}px, 16px)`,
        }}
      >
        <svg
          viewBox="0 0 220 200"
          className={`w-full h-auto ${
            isCurtain
              ? 'opacity-[0.34] dark:opacity-[0.4]'
              : 'opacity-[0.16] dark:opacity-[0.22]'
          }`}
        >
          {/* Kasagi curved top lintel */}
          <path
            d="M16 42 Q110 56 204 42 L198 54 Q110 66 22 54 Z"
            className="fill-[#B8332A] dark:fill-[#E06B60]"
          />
          {/* Shimaki secondary lintel */}
          <rect x="34" y="57" width="152" height="7" rx="1" className="fill-[#1C1B18] dark:fill-[#C4A86E]" />
          {/* Nuki lower tie beam */}
          <rect x="28" y="84" width="164" height="9" rx="1" className="fill-[#B8332A] dark:fill-[#E06B60]" />
          {/* Gakuzuka center plaque */}
          <rect x="103" y="64" width="14" height="22" rx="1" className="fill-[#1C1B18] dark:fill-[#C4A86E]" />
          {/* Left & Right Hashira pillars */}
          <path d="M58 64 L68 64 L62 200 L48 200 Z" className="fill-[#B8332A] dark:fill-[#E06B60]" />
          <path d="M152 64 L162 64 L172 200 L158 200 Z" className="fill-[#B8332A] dark:fill-[#E06B60]" />
          {/* Pillar stone bases */}
          <rect x="44" y="186" width="22" height="14" rx="1" className="fill-[#1C1B18]/75 dark:fill-[#C4A86E]/70" />
          <rect x="154" y="186" width="22" height="14" rx="1" className="fill-[#1C1B18]/75 dark:fill-[#C4A86E]/70" />
        </svg>
      </div>
    </div>
  );
}
