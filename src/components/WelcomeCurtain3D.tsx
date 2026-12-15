import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SkipForward } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  SakuraEmberField,
  usePrefersReducedMotion,
} from './HeroAtmosphere3D';

interface WelcomeCurtain3DProps {
  isOpen: boolean;
  onComplete: () => void;
}

function ShinkansenTrainSvg() {
  return (
    <svg
      viewBox="0 0 920 116"
      className="h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Sleek aerodynamic nose-to-tail Washi fuselage gradient */}
        <linearGradient id="shinkansen-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#F7F4EC" />
          <stop offset="86%" stopColor="#E6DEC9" />
          <stop offset="100%" stopColor="#CBBFA3" />
        </linearGradient>

        {/* Warm glowing cabin window radiance */}
        <linearGradient id="cabin-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="55%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>

        {/* Aerodynamic light trail fading gracefully behind the tail */}
        <linearGradient id="aero-trail-gold" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#B8332A" stopOpacity="0.72" />
          <stop offset="32%" stopColor="#E5B95C" stopOpacity="0.48" />
          <stop offset="70%" stopColor="#FBBF24" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#FBBF24" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="aero-trail-white" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.82" />
          <stop offset="45%" stopColor="#E6C987" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F7F4EC" stopOpacity="0" />
        </linearGradient>

        <filter id="window-bloom" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="headlight-flare" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Motion-Blur Speed Lines & Aerodynamic Light Trail Behind the Train */}
      <g>
        <rect x="-420" y="53" width="445" height="6" rx="3" fill="url(#aero-trail-gold)" />
        <rect x="-340" y="42" width="360" height="2.2" rx="1.1" fill="url(#aero-trail-white)" />
        <rect x="-280" y="65" width="300" height="1.8" rx="0.9" fill="url(#aero-trail-white)" />
        <rect x="-195" y="33" width="225" height="1.2" rx="0.6" fill="url(#aero-trail-white)" opacity="0.65" />
      </g>

      {/* Subtle Ground Shadow Under Train */}
      <ellipse cx="475" cy="96" rx="415" ry="6" fill="#1C1B18" fillOpacity="0.28" />

      {/* Overhead Pantograph Arms */}
      <g stroke="#4A4338" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M188 30 L204 16 L192 16" />
        <path d="M182 16 L212 16" strokeWidth="2.6" />
        <path d="M512 30 L528 16 L516 16" />
        <path d="M506 16 L536 16" strokeWidth="2.6" />
      </g>

      {/* Rear & Middle Coach Silhouette + Sculpted N700S Aerodynamic Lead Nose */}
      <path
        d="
          M 22 36
          C 22 31, 28 28, 36 28
          L 744 28
          C 784 28, 818 36, 852 50
          C 876 60, 898 67, 908 75
          C 914 80, 911 87, 898 88
          L 26 88
          C 19 88, 16 83, 16 76
          L 16 44
          C 16 39, 19 36, 22 36 Z
        "
        fill="url(#shinkansen-body)"
        stroke="#2E2A24"
        strokeOpacity="0.42"
        strokeWidth="1.25"
      />

      {/* Underbody Dark Sumi Fairing Skirt */}
      <path
        d="M 24 80 L 892 80 L 882 88 L 28 88 Z"
        fill="#27241F"
        fillOpacity="0.88"
      />

      {/* Coach Articulation Seam Dividers */}
      <line x1="258" y1="29" x2="258" y2="87" stroke="#1C1B18" strokeOpacity="0.24" strokeWidth="1.4" />
      <line x1="518" y1="29" x2="518" y2="87" stroke="#1C1B18" strokeOpacity="0.24" strokeWidth="1.4" />

      {/* Signature Vermilion Torii Red & Kinari Gold Livery Speed Stripes */}
      <path
        d="M 18 63 L 788 63 C 824 63, 858 67, 892 75 L 884 78 C 852 72, 822 69, 788 69 L 18 69 Z"
        fill="#B8332A"
      />
      <path
        d="M 18 71.5 L 786 71.5 C 820 71.5, 848 74, 876 78.5 L 870 80 C 844 76.5, 818 74.5, 786 74.5 L 18 74.5 Z"
        fill="#A88B56"
      />

      {/* Sculpted Cockpit Windshield */}
      <path
        d="M 756 38 C 778 38, 804 44, 826 54 L 786 55 C 772 55, 760 49, 756 38 Z"
        fill="#1C1B18"
      />
      <path
        d="M 764 41 C 781 42, 800 46, 815 52"
        stroke="#F7F4EC"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Glowing Warm Passenger Cabin Windows */}
      <g filter="url(#window-bloom)">
        {/* Car 1 Windows */}
        {[46, 76, 106, 136, 166, 196, 226].map((x) => (
          <rect
            key={`c1-${x}`}
            x={x}
            y={42}
            width="21"
            height="12"
            rx="3.5"
            fill="url(#cabin-glow)"
          />
        ))}
        {/* Car 2 Windows */}
        {[282, 312, 342, 372, 402, 432, 462, 488].map((x) => (
          <rect
            key={`c2-${x}`}
            x={x}
            y={42}
            width="21"
            height="12"
            rx="3.5"
            fill="url(#cabin-glow)"
          />
        ))}
        {/* Lead Car Windows */}
        {[542, 572, 602, 632, 662, 692, 720].map((x) => (
          <rect
            key={`c3-${x}`}
            x={x}
            y={42}
            width="21"
            height="12"
            rx="3.5"
            fill="url(#cabin-glow)"
          />
        ))}
      </g>

      {/* Aerodynamic Nose Headlight Beam */}
      <g filter="url(#headlight-flare)">
        <ellipse cx="878" cy="70" rx="8" ry="3.2" fill="#FEF9C3" />
        <path
          d="M 884 70 L 955 62 L 955 81 L 884 73 Z"
          fill="#FDE68A"
          fillOpacity="0.28"
        />
      </g>
    </svg>
  );
}

export function WelcomeCurtain3D({ isOpen, onComplete }: WelcomeCurtain3DProps) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Crisp ~3.0-second cinematic sequence
  useEffect(() => {
    if (!isOpen) return;
    const durationMs = prefersReducedMotion ? 1100 : 3050;
    const timer = window.setTimeout(() => {
      onCompleteRef.current();
    }, durationMs);
    return () => window.clearTimeout(timer);
  }, [isOpen, prefersReducedMotion]);

  // Allow instant dismissal via Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCompleteRef.current();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const relX = e.clientX / window.innerWidth - 0.5;
    const relY = e.clientY / window.innerHeight - 0.5;
    setStageTilt({
      rx: relY * -6,
      ry: relX * 8,
      px: relX * -18,
      py: relY * -10,
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t.welcome3d.ariaLabel}
          onMouseMove={handleMouseMove}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#F7F4EC] text-[#1C1B18] perspective-1200 dark:bg-[#12110F] dark:text-[#F7F4EC]"
        >
          {/* Archival Washi Grain & Soft Horizon Atmospheric Wash */}
          <div className="pointer-events-none absolute inset-0 washi-canvas opacity-95" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(184,51,42,0.09)_0%,rgba(168,139,86,0.12)_35%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_50%_42%,rgba(196,168,110,0.14)_0%,rgba(184,51,42,0.08)_38%,transparent_70%)]" />

          {/* Floating 3D Sakura Petals (Light) / Glowing Hotaru Fireflies (Dark) */}
          <SakuraEmberField density="curtain" />

          {/* 3D Woodblock Scenic Panorama Stage: Mount Fuji + Drifting Mist + Vermilion Torii + Viaduct */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden preserve-3d select-none"
            style={{
              transform: prefersReducedMotion
                ? undefined
                : `rotateX(${stageTilt.rx * 0.45}deg) rotateY(${stageTilt.ry * 0.45}deg)`,
              transition: 'transform 260ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* FAR LAYER: Sun Disc & Centered Snow-Capped Mount Fuji Woodblock Panorama */}
            <div
              className="absolute inset-x-0 bottom-[16%] sm:bottom-[14%] flex justify-center transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${stageTilt.px * 0.35}px, ${stageTilt.py * 0.25}px, -110px)`,
              }}
            >
              <svg
                viewBox="0 0 1440 460"
                className="w-full max-w-[1640px] h-auto"
                preserveAspectRatio="xMidYMax slice"
              >
                <defs>
                  <linearGradient id="fuji-slope-light" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B352D" stopOpacity="0.62" />
                    <stop offset="55%" stopColor="#6D5E4A" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#A88B56" stopOpacity="0.16" />
                  </linearGradient>
                  <linearGradient id="fuji-sun" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#B8332A" stopOpacity="0.82" />
                    <stop offset="100%" stopColor="#D97742" stopOpacity="0.48" />
                  </linearGradient>
                </defs>

                {/* Vermilion-Gold Ukiyo-e Rising Sun behind Fuji's right shoulder */}
                <motion.circle
                  cx="885"
                  cy="158"
                  r="76"
                  fill="url(#fuji-sun)"
                  initial={prefersReducedMotion ? { opacity: 0.7 } : { opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 0.82, scale: 1 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="dark:opacity-65"
                />

                {/* Distant Outer Suruga Ridge */}
                <path
                  d="M0 460 L0 368 Q190 318 370 358 T740 344 T1120 356 T1440 326 L1440 460 Z"
                  className="fill-[#A88B56]/18 dark:fill-[#C4A86E]/12"
                />

                {/* Iconic Centered Mount Fuji Silhouette */}
                <path
                  d="M 190 460 Q 430 375 568 232 Q 635 162 674 102 L 766 102 Q 805 162 872 232 Q 1010 375 1250 460 Z"
                  fill="url(#fuji-slope-light)"
                  className="dark:opacity-85"
                />

                {/* Woodblock Sumi Ink Contour Accent along Fuji Flanks */}
                <path
                  d="M 218 456 Q 438 372 572 230 Q 637 161 674 102 L 766 102 Q 803 161 868 230 Q 1002 372 1222 456"
                  fill="none"
                  stroke="#1C1B18"
                  strokeOpacity="0.34"
                  strokeWidth="1.6"
                  className="dark:stroke-[#DFD6C3] dark:stroke-opacity-30"
                />

                {/* Crisp Snow-Capped Peak Ridges (Hokusai Woodblock Scallops) */}
                <path
                  d="M 674 102 L 766 102 Q 798 152 842 198 Q 814 184 794 206 Q 770 176 742 208 Q 720 180 696 208 Q 668 178 644 204 Q 624 186 598 198 Q 642 152 674 102 Z"
                  className="fill-[#FCFBF7]/92 dark:fill-[#EAE3D5]/75"
                />
                {/* Delicate Shadow Crevasse on Snow Cap */}
                <path
                  d="M 716 102 L 728 164 L 742 208 L 766 102 Z"
                  className="fill-[#D6C9B0]/40 dark:fill-[#1C1B18]/25"
                />
              </svg>
            </div>

            {/* MID LAYER: Soft Drifting Woodblock Mist Clouds (Kasumi) */}
            <motion.div
              initial={{ x: '-3%' }}
              animate={prefersReducedMotion ? { x: '0%' } : { x: '4%' }}
              transition={{ duration: 3.2, ease: 'linear' }}
              className="absolute inset-x-0 bottom-[26%] sm:bottom-[25%] opacity-75 dark:opacity-35"
              style={{
                transform: `translate3d(${stageTilt.px * 0.6}px, ${stageTilt.py * 0.35}px, -60px)`,
              }}
            >
              <svg viewBox="0 0 1440 120" className="w-full h-auto" preserveAspectRatio="none">
                <path
                  d="M 80 62 C 150 40, 290 42, 370 58 C 430 70, 520 66, 595 52 C 520 82, 230 92, 80 62 Z"
                  className="fill-[#FCFBF7]/90 dark:fill-[#C4A86E]/25"
                />
                <path
                  d="M 860 54 C 955 34, 1110 38, 1215 58 C 1285 70, 1365 62, 1410 48 C 1340 82, 1020 88, 860 54 Z"
                  className="fill-[#FCFBF7]/85 dark:fill-[#C4A86E]/22"
                />
              </svg>
            </motion.div>

            {/* MID-NEAR LAYER: Lake Shore Foothills & Distant Vermilion Torii Gate Silhouette */}
            <div
              className="absolute inset-x-0 bottom-[14%] sm:bottom-[13%] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${stageTilt.px * 0.85}px, ${stageTilt.py * 0.45}px, -28px)`,
              }}
            >
              <svg
                viewBox="0 0 1440 200"
                className="w-full h-auto"
                preserveAspectRatio="xMidYMax slice"
              >
                {/* Soft Foothills */}
                <path
                  d="M0 200 L0 132 Q220 92 420 136 T880 128 T1440 112 L1440 200 Z"
                  className="fill-[#8B7347]/22 dark:fill-[#2A251E]/85"
                />
                {/* Distant Vermilion Torii Gate Silhouette on Left Lakeside */}
                <g transform="translate(210, 62) scale(0.56)" className="opacity-85 dark:opacity-90">
                  <path
                    d="M 12 24 Q 95 36 178 24 L 173 34 Q 95 45 17 34 Z"
                    className="fill-[#B8332A] dark:fill-[#E06B60]"
                  />
                  <rect x="28" y="37" width="134" height="6" rx="1" className="fill-[#1C1B18] dark:fill-[#C4A86E]" />
                  <rect x="22" y="60" width="146" height="8" rx="1" className="fill-[#B8332A] dark:fill-[#E06B60]" />
                  <rect x="89" y="43" width="12" height="19" rx="1" className="fill-[#1C1B18] dark:fill-[#C4A86E]" />
                  <path d="M 48 43 L 58 43 L 53 160 L 40 160 Z" className="fill-[#B8332A] dark:fill-[#E06B60]" />
                  <path d="M 132 43 L 142 43 L 150 160 L 137 160 Z" className="fill-[#B8332A] dark:fill-[#E06B60]" />
                </g>
              </svg>
            </div>

            {/* FOREGROUND VIADUCT & SHIMMERING SHINKANSEN TRACKS (IN FRONT OF MOUNT FUJI) */}
            <div
              className="relative z-10 w-full pb-[11vh] sm:pb-[12vh]"
              style={{
                transform: `translate3d(${stageTilt.px * 1.1}px, ${stageTilt.py * 0.6}px, 12px)`,
              }}
            >
              {/* Overhead Catenary Wire */}
              <div className="relative mx-auto h-20 w-full sm:h-24">
                <div className="absolute inset-x-0 top-3 h-px bg-[#1C1B18]/15 dark:bg-[#DFD6C3]/15" />

                {/* Sleek Shinkansen Bullet Train Gliding Left → Right */}
                <motion.div
                  initial={
                    prefersReducedMotion
                      ? { x: '22vw', opacity: 0.9 }
                      : { x: '-108%', opacity: 1 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { x: '22vw', opacity: 0.9 }
                      : { x: '112vw', opacity: 1 }
                  }
                  transition={{
                    delay: prefersReducedMotion ? 0 : 0.22,
                    duration: prefersReducedMotion ? 0.6 : 1.85,
                    ease: [0.3, 0.06, 0.24, 1],
                  }}
                  className="absolute bottom-2.5 left-0 h-14 w-[480px] sm:h-20 sm:w-[680px] md:h-24 md:w-[820px]"
                >
                  <ShinkansenTrainSvg />
                </motion.div>

                {/* Steel Rail Bed + Animated Track Shimmer Synchronized with Train */}
                <div className="absolute inset-x-0 bottom-0 h-3.5 overflow-hidden border-y border-[#8B7347]/45 bg-[#DFD6C3]/85 dark:border-[#4A4134] dark:bg-[#23201B]/95">
                  {/* Upper Steel Rail Line */}
                  <div className="absolute inset-x-0 top-0.5 h-[1.5px] bg-[#1C1B18]/45 dark:bg-[#D6C9B0]/45" />
                  {/* Racing Track Shimmer Glint */}
                  {!prefersReducedMotion && (
                    <motion.div
                      initial={{ x: '-100%', opacity: 0 }}
                      animate={{ x: '260%', opacity: [0, 1, 0.95, 0] }}
                      transition={{
                        delay: 0.26,
                        duration: 1.78,
                        ease: [0.3, 0.06, 0.24, 1],
                      }}
                      className="h-full w-[42%] bg-gradient-to-r from-transparent via-[#FDE68A] to-transparent blur-[1px]"
                    />
                  )}
                </div>

                {/* Architectural Viaduct Pillars Below Rail */}
                <div className="absolute inset-x-0 top-full flex justify-around px-8 opacity-45 dark:opacity-35">
                  {[0, 1, 2, 3, 4, 5].map((pillar) => (
                    <span
                      key={pillar}
                      className="h-24 w-3 bg-gradient-to-b from-[#8B7347]/55 to-transparent sm:w-4 dark:from-[#5C503E]/65"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* CENTERPIECE 3D TYPOGRAPHY: Unmasked Smoothly by the Shinkansen's Aerodynamic Trail */}
          <div
            className="relative z-20 -mt-20 flex flex-col items-center px-6 text-center sm:-mt-28 preserve-3d"
            style={{
              transform: prefersReducedMotion
                ? undefined
                : `rotateX(${stageTilt.rx}deg) rotateY(${stageTilt.ry}deg)`,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Floating Vermilion Hanko Seal on Forward Z-Plane */}
            <motion.div
              initial={{ opacity: 0, y: -10, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ delay: prefersReducedMotion ? 0.05 : 0.48, duration: 0.5 }}
              style={{ transform: 'translateZ(58px)' }}
              className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[5px] border-2 border-[#B8332A] bg-[#F7F4EC]/90 font-editorial text-lg font-bold text-[#B8332A] shadow-[0_10px_28px_rgba(184,51,42,0.22)] dark:border-[#E06B60] dark:bg-[#1C1815]/90 dark:text-[#F08A7B]"
            >
              日
            </motion.div>

            {/* Unmasking Wrapper Synced to Shinkansen Passing Center */}
            <div className="relative preserve-3d">
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { clipPath: 'inset(0 100% 0 0)', opacity: 0.95 }
                }
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { clipPath: 'inset(0 0% 0 0)', opacity: 1 }
                }
                transition={{
                  delay: prefersReducedMotion ? 0.08 : 0.62,
                  duration: prefersReducedMotion ? 0.45 : 1.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative flex flex-col items-center justify-center gap-4 md:flex-row md:gap-7 preserve-3d"
              >
                <div style={{ transform: 'translateZ(46px)' }} className="relative">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-10 -inset-y-4 rounded-full bg-[#F7F4EC]/55 blur-2xl dark:bg-[#12110F]/65"
                  />
                  <h1
                    className={`relative font-editorial font-semibold leading-[1.04] text-kinari-shimmer ${
                      language === 'ja'
                        ? 'text-4xl sm:text-6xl md:text-7xl tracking-[0.22em]'
                        : 'text-4xl sm:text-6xl md:text-[4.6rem] tracking-[0.14em]'
                    }`}
                  >
                    {t.welcome3d.headline}
                  </h1>
                </div>

                {/* Glowing Vermilion Vertical Calligraphy (日本へようこそ) */}
                <div
                  style={{ transform: 'translateZ(68px)' }}
                  className="flex items-center gap-2 border-t border-[#DFD6C3] pt-2.5 md:border-l md:border-t-0 md:pl-6 md:pt-0 dark:border-[#3A342B]"
                >
                  <span className="font-editorial text-xl font-semibold tracking-[0.34em] text-[#B8332A] vermilion-glow md:writing-vertical-rl md:text-2xl dark:text-[#F08A7B]">
                    {language === 'ja' ? '日本遺産・世界遺産' : t.welcome3d.verticalCalligraphy}
                  </span>
                </div>
              </motion.div>

              {/* Luminous Aerodynamic Light Sweep Gliding Across Typography Reveal Edge */}
              {!prefersReducedMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ left: '0%', opacity: 0 }}
                  animate={{ left: '104%', opacity: [0, 0.95, 0.9, 0] }}
                  transition={{
                    delay: 0.6,
                    duration: 1.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="pointer-events-none absolute top-0 bottom-0 w-10 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#FBBF24]/70 to-transparent blur-[6px]"
                />
              )}
            </div>

            {/* Bilingual Subtitle & Curatorial Edition Note */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0.15 : 1.08, duration: 0.55 }}
              style={{ transform: 'translateZ(26px)' }}
              className="mt-4 flex flex-col items-center gap-1.5"
            >
              <p className="font-editorial text-lg tracking-[0.26em] text-[#7A6642] sm:text-xl dark:text-[#D5BC87]">
                {t.welcome3d.subtitle}
              </p>
              <p className="font-mono-num text-[11px] tracking-[0.2em] text-stone-500 dark:text-stone-400">
                {t.welcome3d.editionNote}
              </p>
            </motion.div>

            {/* Minimal Progress Hairline */}
            <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-[#DFD6C3]/85 dark:bg-[#2F2B25]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReducedMotion ? 1.0 : 2.95, ease: 'linear' }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-[#A88B56] via-[#B8332A] to-[#FBBF24]"
              />
            </div>
          </div>

          {/* Discreet "Skip Intro" Pill Button in Top-Right Corner */}
          <button
            type="button"
            onClick={onComplete}
            className="absolute right-5 top-5 z-30 inline-flex h-10 items-center gap-1.5 rounded-full border border-[#DFD6C3] bg-[#FCFBF7]/90 px-4 text-xs font-medium text-[#1C1B18] shadow-sm backdrop-blur-md transition-colors hover:border-[#B8332A]/45 hover:bg-white dark:border-[#3A342B] dark:bg-[#1C1A17]/90 dark:text-[#F5F2EB] dark:hover:border-[#E06B60]/45 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
          >
            <span>{t.welcome3d.skipIntro}</span>
            <SkipForward className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#F08A7B]" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
