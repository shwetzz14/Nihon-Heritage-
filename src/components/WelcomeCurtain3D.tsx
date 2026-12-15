import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SkipForward } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { usePrefersReducedMotion } from './HeroAtmosphere3D';

interface WelcomeCurtain3DProps {
  isOpen: boolean;
  onComplete: () => void;
}

const TRAIN_DURATION_MS = 2500;
const COMPLETE_TRIGGER_MS = 3020; // Plus 0.38s smooth exit fade = ~3.4s total

function easeInOutSine(x: number): number {
  const clamped = Math.max(0, Math.min(1, x));
  return -(Math.cos(Math.PI * clamped) - 1) / 2;
}

function ShinkansenTrainSvg({ isDark }: { isDark: boolean }) {
  return (
    <svg
      viewBox="0 0 980 128"
      className="h-full w-full overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Crisp aerodynamic white-to-washi fuselage */}
        <linearGradient id="shinkansen-fuselage" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#F7F4EC" />
          <stop offset="84%" stopColor="#E6DEC9" />
          <stop offset="100%" stopColor="#CBBFA3" />
        </linearGradient>

        {/* Warm glowing cabin windows */}
        <linearGradient id="shinkansen-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="45%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>

        {/* Warm aerodynamic light trail behind train */}
        <linearGradient id="warm-trail-core" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.92" />
          <stop offset="22%" stopColor="#F59E0B" stopOpacity="0.62" />
          <stop offset="56%" stopColor="#B8332A" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#B8332A" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="warm-trail-haze" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.46" />
          <stop offset="45%" stopColor="#B8332A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#B8332A" stopOpacity="0" />
        </linearGradient>

        {/* Crisp speed-line streak gradient */}
        <linearGradient id="speed-streak-white" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor={isDark ? '#FFFBEB' : '#FFFFFF'} stopOpacity="0.9" />
          <stop offset="45%" stopColor="#FDE68A" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#F7F4EC" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="speed-streak-vermilion" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor="#B8332A" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#E06B60" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#B8332A" stopOpacity="0" />
        </linearGradient>

        {/* Soft glow under the train */}
        <radialGradient id="underbody-glow" cx="55%" cy="50%" r="52%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity={isDark ? '0.68' : '0.52'} />
          <stop offset="48%" stopColor="#F59E0B" stopOpacity={isDark ? '0.32' : '0.24'} />
          <stop offset="80%" stopColor="#B8332A" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#B8332A" stopOpacity="0" />
        </radialGradient>

        {/* Forward headlight beam cone */}
        <linearGradient id="headlight-cone" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.88" />
          <stop offset="35%" stopColor="#FDE68A" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </linearGradient>

        {/* Glowing warm window halo filter */}
        <filter id="cabin-window-halo" x="-50%" y="-80%" width="200%" height="260%">
          <feGaussianBlur stdDeviation="3.4" result="softHalo" />
          <feMerge>
            <feMergeNode in="softHalo" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Headlight & underbody soft bloom */}
        <filter id="train-soft-bloom" x="-60%" y="-80%" width="220%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Warm Luminous Light Trail Behind the Shinkansen */}
      <g>
        <path
          d="M -520 64 L 68 38 L 68 92 L -520 74 Z"
          fill="url(#warm-trail-haze)"
          filter="url(#train-soft-bloom)"
        />
        <rect x="-460" y="61" width="510" height="7" rx="3.5" fill="url(#warm-trail-core)" />
        <rect x="-390" y="48" width="430" height="2.6" rx="1.3" fill="url(#speed-streak-white)" />
        <rect x="-350" y="75" width="390" height="2.4" rx="1.2" fill="url(#speed-streak-vermilion)" />
        <rect x="-270" y="34" width="330" height="1.6" rx="0.8" fill="url(#speed-streak-white)" opacity="0.75" />
        <rect x="-220" y="87" width="290" height="1.5" rx="0.75" fill="url(#speed-streak-white)" opacity="0.58" />
        {/* Upper slipstream speed-line streaks skimming past the roof */}
        <rect x="110" y="21" width="260" height="1.5" rx="0.75" fill="url(#speed-streak-white)" opacity="0.62" />
        <rect x="440" y="26" width="240" height="1.4" rx="0.7" fill="url(#speed-streak-white)" opacity="0.55" />
        <rect x="650" y="36" width="160" height="1.2" rx="0.6" fill="url(#speed-streak-vermilion)" opacity="0.5" />
      </g>

      {/* Warm Glow Reflected Under Train & Along Rail Bed */}
      <ellipse cx="515" cy="102" rx="450" ry="18" fill="url(#underbody-glow)" />
      <ellipse cx="510" cy="99" rx="415" ry="5.5" fill="#1C1B18" fillOpacity={isDark ? '0.45' : '0.24'} />

      {/* Overhead Pantographs */}
      <g stroke={isDark ? '#D6C9B0' : '#3E3932'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M196 34 L212 18 L200 18" />
        <path d="M190 18 L220 18" strokeWidth="2.6" />
        <path d="M526 34 L542 18 L530 18" />
        <path d="M520 18 L550 18" strokeWidth="2.6" />
      </g>

      {/* Aerodynamic White Body + Long Tapered Shinkansen Bullet Nose */}
      <path
        d="
          M 26 40
          C 26 35, 32 32, 42 32
          L 764 32
          C 806 32, 848 39, 888 53
          C 918 63, 945 71, 956 80
          C 962 85, 958 93, 942 94
          L 30 94
          C 22 94, 18 89, 18 82
          L 18 48
          C 18 43, 22 40, 26 40 Z
        "
        fill="url(#shinkansen-fuselage)"
        stroke="#1C1B18"
        strokeOpacity="0.46"
        strokeWidth="1.35"
      />

      {/* Specular Roof Crown Highlight */}
      <path
        d="M 46 35.5 L 758 35.5 C 796 35.5, 832 41, 864 51"
        stroke="#FFFFFF"
        strokeOpacity="0.88"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Sumi Dark Underbody Fairing Skirt */}
      <path
        d="M 28 84.5 L 944 84.5 L 932 94 L 32 94 Z"
        fill="#1C1B18"
        fillOpacity="0.92"
      />

      {/* Coach Articulation Seams */}
      <line x1="268" y1="33" x2="268" y2="93" stroke="#1C1B18" strokeOpacity="0.28" strokeWidth="1.5" />
      <line x1="538" y1="33" x2="538" y2="93" stroke="#1C1B18" strokeOpacity="0.28" strokeWidth="1.5" />

      {/* Signature Vermilion (#B8332A) & Sumi (#1C1B18) Horizontal Stripes */}
      <path
        d="M 20 66 L 814 66 C 856 66, 898 70, 938 79.5 L 929 82.8 C 892 75.5, 854 72, 814 72 L 20 72 Z"
        fill="#B8332A"
      />
      <path
        d="M 20 74.2 L 812 74.2 C 852 74.2, 888 77.2, 922 83.2 L 916 85.4 C 884 80.4, 850 78, 812 78 L 20 78 Z"
        fill="#1C1B18"
      />

      {/* Tapered Sculpted Cockpit Windshield */}
      <path
        d="M 784 42 C 810 42, 840 48, 866 59 L 820 60 C 804 60, 790 54, 784 42 Z"
        fill="#1C1B18"
      />
      <path
        d="M 794 45.5 C 814 46.5, 836 51, 854 57"
        stroke="#F7F4EC"
        strokeOpacity="0.52"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Glowing Warm Passenger Cabin Windows with Soft Halos */}
      <g filter="url(#cabin-window-halo)">
        {/* Coach 1 */}
        {[48, 78, 108, 138, 168, 198, 228].map((wx) => (
          <rect
            key={`w1-${wx}`}
            x={wx}
            y={46}
            width="21"
            height="12"
            rx="3.5"
            fill="url(#shinkansen-window)"
          />
        ))}
        {/* Coach 2 */}
        {[292, 322, 352, 382, 412, 442, 472, 502].map((wx) => (
          <rect
            key={`w2-${wx}`}
            x={wx}
            y={46}
            width="21"
            height="12"
            rx="3.5"
            fill="url(#shinkansen-window)"
          />
        ))}
        {/* Lead Coach */}
        {[562, 592, 622, 652, 682, 712, 742].map((wx) => (
          <rect
            key={`w3-${wx}`}
            x={wx}
            y={46}
            width="21"
            height="12"
            rx="3.5"
            fill="url(#shinkansen-window)"
          />
        ))}
      </g>

      {/* Luminous Nose Headlight + Forward Beam Cone */}
      <g filter="url(#train-soft-bloom)">
        <path
          d="M 936 74 L 1060 58 L 1060 94 L 936 80 Z"
          fill="url(#headlight-cone)"
        />
        <ellipse cx="928" cy="76.5" rx="9" ry="3.5" fill="#FFFBEB" />
        <ellipse cx="932" cy="76.5" rx="4.5" ry="2" fill="#FFFFFF" />
      </g>
    </svg>
  );
}

export function WelcomeCurtain3D({ isOpen, onComplete }: WelcomeCurtain3DProps) {
  const { language, theme, t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const isDark = theme === 'dark';

  const stageRef = useRef<HTMLDivElement | null>(null);
  const fujiGroupRef = useRef<SVGGElement | null>(null);
  const hillsGroupRef = useRef<SVGGElement | null>(null);
  const mistBackRef = useRef<SVGGElement | null>(null);
  const mistFrontRef = useRef<SVGGElement | null>(null);
  const trainWrapRef = useRef<HTMLDivElement | null>(null);
  const railShimmerRef = useRef<HTMLDivElement | null>(null);
  const revealMaskRef = useRef<HTMLDivElement | null>(null);
  const noseGlowBeamRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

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

  // Frame-accurate requestAnimationFrame loop driving:
  // 1) Train crossing (2.5s ease-in-out sine)
  // 2) Exact nose-position clip-path unmasking of headline + vertical calligraphy
  // 3) Nose-edge soft glow beam
  // 4) Synchronized rail shimmer
  // 5) Subtle parallax on Mount Fuji, hills, and drifting mist bands
  useEffect(() => {
    if (!isOpen) return;

    if (prefersReducedMotion) {
      if (revealMaskRef.current) {
        revealMaskRef.current.style.clipPath = 'inset(-40px 0% -40px -40px)';
      }
      if (noseGlowBeamRef.current) {
        noseGlowBeamRef.current.style.opacity = '0';
      }
      if (trainWrapRef.current) {
        trainWrapRef.current.style.transform = 'translate3d(20vw, 0, 0)';
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = 'scaleX(1)';
      }
      const reducedTimer = window.setTimeout(() => {
        onCompleteRef.current();
      }, 1150);
      return () => window.clearTimeout(reducedTimer);
    }

    let rafId = 0;
    let startTime = 0;
    let completed = false;

    const measureGeometry = () => {
      const stageRect = stageRef.current?.getBoundingClientRect();
      const trainRect = trainWrapRef.current?.getBoundingClientRect();
      const revealRect = revealMaskRef.current?.getBoundingClientRect();

      const vw = stageRect?.width || window.innerWidth;
      const trainW = trainRect?.width || Math.min(860, Math.max(440, vw * 0.56));
      const boxLeft = revealRect ? revealRect.left - (stageRect?.left || 0) : vw * 0.18;
      const boxWidth = revealRect?.width || vw * 0.64;

      return { vw, trainW, boxLeft, boxWidth };
    };

    let isActive = true;
    let geo = measureGeometry();
    const handleResize = () => {
      geo = measureGeometry();
    };
    window.addEventListener('resize', handleResize);
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (isActive) {
          geo = measureGeometry();
        }
      });
    }

    // Initialize clean starting frame immediately
    if (revealMaskRef.current) {
      revealMaskRef.current.style.clipPath = 'inset(-40px 100% -40px -40px)';
    }
    if (noseGlowBeamRef.current) {
      noseGlowBeamRef.current.style.opacity = '0';
    }

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;

      const trainProgress = Math.min(1, elapsed / TRAIN_DURATION_MS);
      const eased = easeInOutSine(trainProgress);
      const totalProgress = Math.min(1, elapsed / COMPLETE_TRIGGER_MS);

      const { vw, trainW, boxLeft, boxWidth } = geo;

      // Train moves cleanly from left off-screen until its full body & tail clear right edge
      const startLeft = -trainW - 40;
      const endLeft = vw + 140;
      const trainLeft = startLeft + (endLeft - startLeft) * eased;

      // Exact tip of the aerodynamic Shinkansen nose in viewport px
      const noseX = trainLeft + trainW * 0.975;

      if (trainWrapRef.current) {
        trainWrapRef.current.style.transform = `translate3d(${trainLeft.toFixed(1)}px, 0, 0)`;
      }

      // Rail shimmer sweeps in lockstep directly beneath & slightly ahead of the train
      if (railShimmerRef.current) {
        const shimmerX = noseX - vw * 0.28;
        const shimmerOpacity =
          trainProgress < 0.06
            ? trainProgress / 0.06
            : trainProgress > 0.9
            ? Math.max(0, (1 - trainProgress) / 0.1)
            : 0.95;
        railShimmerRef.current.style.transform = `translate3d(${shimmerX.toFixed(1)}px, 0, 0)`;
        railShimmerRef.current.style.opacity = shimmerOpacity.toFixed(3);
      }

      // Drive clip-path mask directly from the train's nose X position
      if (revealMaskRef.current) {
        const revealRatio = Math.max(
          0,
          Math.min(1, (noseX - boxLeft) / Math.max(1, boxWidth))
        );
        const rightInsetPct = (1 - revealRatio) * 100;
        revealMaskRef.current.style.clipPath = `inset(-40px ${rightInsetPct.toFixed(2)}% -40px -40px)`;
      }

      // Soft vertical glow beam hugging the nose edge as it carves across the viewport & text
      if (noseGlowBeamRef.current) {
        const activeZoneStart = boxLeft - 140;
        const activeZoneEnd = boxLeft + boxWidth + 140;
        let beamOpacity = 0;
        if (noseX >= activeZoneStart && noseX <= activeZoneEnd) {
          const localNorm =
            (noseX - activeZoneStart) / Math.max(1, activeZoneEnd - activeZoneStart);
          beamOpacity = Math.sin(localNorm * Math.PI);
        }
        noseGlowBeamRef.current.style.transform = `translate3d(${noseX.toFixed(1)}px, 0, 0)`;
        noseGlowBeamRef.current.style.opacity = (beamOpacity * 0.95).toFixed(3);
      }

      // Light cinematic parallax on Mount Fuji, hills, and gently drifting blurred mist bands
      if (fujiGroupRef.current) {
        const fujiShiftX = 16 - eased * 32;
        fujiGroupRef.current.style.transform = `translate3d(${fujiShiftX.toFixed(2)}px, 0, 0)`;
      }
      if (hillsGroupRef.current) {
        const hillsShiftX = 24 - eased * 48;
        hillsGroupRef.current.style.transform = `translate3d(${hillsShiftX.toFixed(2)}px, 0, 0)`;
      }
      if (mistBackRef.current) {
        const mistBackX = -22 + totalProgress * 58;
        mistBackRef.current.style.transform = `translate3d(${mistBackX.toFixed(2)}px, 0, 0)`;
      }
      if (mistFrontRef.current) {
        const mistFrontX = 26 - totalProgress * 64;
        mistFrontRef.current.style.transform = `translate3d(${mistFrontX.toFixed(2)}px, 0, 0)`;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${totalProgress.toFixed(4)})`;
      }

      if (elapsed >= COMPLETE_TRIGGER_MS && !completed) {
        completed = true;
        onCompleteRef.current();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      isActive = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isOpen, prefersReducedMotion]);

  const headlineText = language === 'ja' ? '日本へようこそ' : 'WELCOME TO JAPAN';
  const verticalCalligraphyText = language === 'ja' ? '日本遺産へ' : '日本へようこそ';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={stageRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.welcome3d.ariaLabel}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] overflow-hidden bg-[#F7F4EC] text-[#1C1B18] select-none dark:bg-[#12110F] dark:text-[#F7F4EC]"
        >
          {/* 1. FULL-SCREEN UKIYO-E / WOODBLOCK INLINE SVG BACKDROP */}
          <svg
            viewBox="0 0 1600 900"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              {/* Woodblock Bokashi Sky Wash */}
              <linearGradient id="ukiyoe-sky" x1="0" y1="0" x2="0" y2="1">
                {isDark ? (
                  <>
                    <stop offset="0%" stopColor="#12110F" />
                    <stop offset="46%" stopColor="#1A1714" />
                    <stop offset="76%" stopColor="#262019" />
                    <stop offset="100%" stopColor="#151310" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#F7F4EC" />
                    <stop offset="48%" stopColor="#F3EDE0" />
                    <stop offset="76%" stopColor="#EAE0CB" />
                    <stop offset="100%" stopColor="#DFD3B9" />
                  </>
                )}
              </linearGradient>

              {/* Vermilion Ukiyo-e Rising Sun */}
              <radialGradient id="ukiyoe-sun" cx="46%" cy="44%" r="54%">
                <stop offset="0%" stopColor={isDark ? '#D9493E' : '#C93A30'} stopOpacity="0.96" />
                <stop offset="72%" stopColor="#B8332A" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#99251D" stopOpacity="0.82" />
              </radialGradient>

              {/* Soft Atmospheric Halo Around Vermilion Sun */}
              <radialGradient id="ukiyoe-sun-halo" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#B8332A" stopOpacity={isDark ? '0.28' : '0.2'} />
                <stop offset="55%" stopColor="#B8332A" stopOpacity={isDark ? '0.09' : '0.07'} />
                <stop offset="100%" stopColor="#B8332A" stopOpacity="0" />
              </radialGradient>

              {/* Mount Fuji Woodblock Sumi Bokashi Slope */}
              <linearGradient id="fuji-woodblock-slope" x1="0" y1="0" x2="0" y2="1">
                {isDark ? (
                  <>
                    <stop offset="0%" stopColor="#3B362E" stopOpacity="0.98" />
                    <stop offset="48%" stopColor="#28241E" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#181512" stopOpacity="0.92" />
                  </>
                ) : (
                  <>
                    <stop offset="0%" stopColor="#1C1B18" stopOpacity="0.9" />
                    <stop offset="34%" stopColor="#2E2B25" stopOpacity="0.82" />
                    <stop offset="72%" stopColor="#5C5345" stopOpacity="0.52" />
                    <stop offset="100%" stopColor="#A69880" stopOpacity="0.22" />
                  </>
                )}
              </linearGradient>

              {/* Fuji Snow Cap Gradient */}
              <linearGradient id="fuji-snow-cap" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="72%" stopColor="#F7F4EC" />
                <stop offset="100%" stopColor="#E6DFCE" />
              </linearGradient>

              {/* Layered Foothill Gradients */}
              <linearGradient id="hill-far" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isDark ? '#2B2620' : '#7D7260'} stopOpacity={isDark ? '0.78' : '0.32'} />
                <stop offset="100%" stopColor={isDark ? '#181512' : '#C8BCA3'} stopOpacity={isDark ? '0.9' : '0.18'} />
              </linearGradient>
              <linearGradient id="hill-near" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={isDark ? '#211D18' : '#3E3930'} stopOpacity={isDark ? '0.92' : '0.42'} />
                <stop offset="100%" stopColor={isDark ? '#14120F' : '#857862'} stopOpacity={isDark ? '0.96' : '0.25'} />
              </linearGradient>

              {/* Soft Blurred Kasumi Mist Band Filter */}
              <filter id="kasumi-mist-blur" x="-15%" y="-60%" width="130%" height="220%">
                <feGaussianBlur stdDeviation="14" />
              </filter>

              {/* Subtle Archival Washi Paper-Grain Filter */}
              <filter id="ukiyoe-paper-grain" x="0%" y="0%" width="100%" height="100%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.76"
                  numOctaves="3"
                  stitchTiles="stitch"
                  result="noise"
                />
                <feColorMatrix
                  type="saturate"
                  values="0"
                  in="noise"
                  result="monoNoise"
                />
              </filter>
            </defs>

            {/* Full Sky Canvas */}
            <rect width="1600" height="900" fill="url(#ukiyoe-sky)" />

            {/* Subtle Ukiyo-e Horizontal Woodblock Sky Grain Lines */}
            <g stroke={isDark ? '#F7F4EC' : '#1C1B18'} strokeOpacity={isDark ? '0.035' : '0.04'} strokeWidth="1">
              <line x1="0" y1="110" x2="1600" y2="110" />
              <line x1="0" y1="184" x2="1600" y2="184" />
              <line x1="0" y1="262" x2="1600" y2="262" />
            </g>

            {/* PARALLAX LAYER A: Vermilion Sun & Centered Snow-Capped Mount Fuji */}
            <g ref={fujiGroupRef} style={{ willChange: 'transform' }}>
              {/* Vermilion Sun Aura + Crisp Ukiyo-e Disc */}
              <circle cx="1038" cy="248" r="215" fill="url(#ukiyoe-sun-halo)" />
              <circle cx="1038" cy="248" r="96" fill="url(#ukiyoe-sun)" />
              <circle
                cx="1038"
                cy="248"
                r="96"
                fill="none"
                stroke="#1C1B18"
                strokeOpacity={isDark ? '0.25' : '0.16'}
                strokeWidth="1.2"
              />

              {/* Far Flanking Mountain Ranges */}
              <path
                d="M -80 720 L -80 562 Q 120 492 315 554 Q 445 595 570 538 L 1040 538 Q 1190 598 1345 524 Q 1495 452 1680 546 L 1680 720 Z"
                fill="url(#hill-far)"
              />

              {/* Iconic Centered Mount Fuji Woodblock Silhouette (Center X = 800) */}
              <path
                d="M 150 740 Q 435 618 618 418 Q 702 325 752 246 L 848 246 Q 898 325 982 418 Q 1165 618 1450 740 Z"
                fill="url(#fuji-woodblock-slope)"
              />

              {/* Hand-Carved Sumi Contour & Volcanic Ridge Shading */}
              <path
                d="M 178 732 Q 446 614 622 415 Q 704 324 752 246 L 848 246 Q 896 324 978 415 Q 1154 614 1422 732"
                fill="none"
                stroke={isDark ? '#DFD6C3' : '#1C1B18'}
                strokeOpacity={isDark ? '0.28' : '0.45'}
                strokeWidth="2"
              />
              {/* Subtle Woodblock Vertical Flank Ridges */}
              <path
                d="M 760 280 Q 672 440 492 612 M 840 280 Q 928 440 1108 612 M 800 322 Q 796 456 762 594"
                fill="none"
                stroke={isDark ? '#F7F4EC' : '#1C1B18'}
                strokeOpacity={isDark ? '0.09' : '0.14'}
                strokeWidth="1.4"
              />

              {/* Crisp Snow-Capped Peak (Hokusai Woodblock Scalloped Ridges) */}
              <path
                d="M 752 246 L 848 246 Q 888 308 944 374 Q 912 356 888 386 Q 860 348 828 392 Q 802 352 772 392 Q 742 350 712 384 Q 688 358 656 374 Q 712 308 752 246 Z"
                fill="url(#fuji-snow-cap)"
              />
              {/* Snow-Cap Sunlit vs Shaded Fold */}
              <path
                d="M 800 246 L 814 324 L 828 392 L 848 246 Z"
                fill={isDark ? '#1C1B18' : '#8A7E6B'}
                fillOpacity={isDark ? '0.22' : '0.18'}
              />
              <path
                d="M 752 246 L 848 246 Q 888 308 944 374"
                fill="none"
                stroke="#1C1B18"
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
            </g>

            {/* SOFT BLURRED DRIFTING MIST BANDS (BACK LAYER) */}
            <g ref={mistBackRef} filter="url(#kasumi-mist-blur)" style={{ willChange: 'transform' }}>
              <path
                d="M -60 492 C 130 460, 360 468, 560 492 C 740 512, 930 496, 1140 476 C 1340 458, 1510 472, 1680 494 L 1680 546 C 1420 562, 1080 548, 760 562 C 420 574, 150 554, -60 544 Z"
                fill={isDark ? '#D6C9B0' : '#FCFBF7'}
                fillOpacity={isDark ? '0.14' : '0.78'}
              />
              <ellipse
                cx="390"
                cy="428"
                rx="260"
                ry="24"
                fill={isDark ? '#C4A86E' : '#FFFFFF'}
                fillOpacity={isDark ? '0.1' : '0.68'}
              />
              <ellipse
                cx="1210"
                cy="444"
                rx="290"
                ry="26"
                fill={isDark ? '#C4A86E' : '#FFFFFF'}
                fillOpacity={isDark ? '0.1' : '0.65'}
              />
            </g>

            {/* PARALLAX LAYER B: Layered Foothills + Distant Vermilion Torii Silhouette */}
            <g ref={hillsGroupRef} style={{ willChange: 'transform' }}>
              {/* Midground Lake Shore & Rolling Hills */}
              <path
                d="M -80 790 L -80 618 Q 165 568 380 622 Q 615 676 835 612 Q 1080 546 1320 610 Q 1500 655 1680 590 L 1680 790 Z"
                fill="url(#hill-near)"
              />

              {/* Woodblock Sumi Pine Ridge Contour */}
              <path
                d="M -60 620 Q 165 570 380 624 Q 615 678 835 614 Q 1080 548 1320 612 Q 1500 656 1660 594"
                fill="none"
                stroke={isDark ? '#DFD6C3' : '#1C1B18'}
                strokeOpacity={isDark ? '0.2' : '0.26'}
                strokeWidth="1.5"
              />

              {/* Calm Water / Mist Reflection Band Below Hills */}
              <rect
                x="-80"
                y="686"
                width="1760"
                height="214"
                fill={isDark ? '#141210' : '#E7DEC9'}
                fillOpacity={isDark ? '0.94' : '0.62'}
              />

              {/* Distant Vermilion Torii Gate Silhouette on Left Lakeside Promontory */}
              <g transform="translate(238, 524) scale(0.68)">
                {/* Upper Curved Kasagi Beam */}
                <path
                  d="M 8 24 Q 95 39 182 24 L 177 35 Q 95 48 13 35 Z"
                  fill="#B8332A"
                />
                {/* Sumi Ink Cap Trim */}
                <path
                  d="M 10 22 Q 95 36 180 22 L 182 26 Q 95 40 8 26 Z"
                  fill="#1C1B18"
                />
                {/* Shimaki & Nuki Crossbeams */}
                <rect x="26" y="38" width="138" height="6" rx="1" fill="#1C1B18" fillOpacity="0.85" />
                <rect x="19" y="61" width="152" height="9" rx="1" fill="#B8332A" />
                {/* Central Gakuzuka Strut */}
                <rect x="89" y="44" width="12" height="19" rx="1" fill="#1C1B18" />
                {/* Twin Slightly Battered Pillars */}
                <path d="M 48 44 L 59 44 L 54 166 L 39 166 Z" fill="#B8332A" />
                <path d="M 131 44 L 142 44 L 151 166 L 136 166 Z" fill="#B8332A" />
                {/* Subtle Water Reflection Below Torii */}
                <path d="M 41 168 L 53 168 L 49 188 L 43 188 Z" fill="#B8332A" fillOpacity="0.28" />
                <path d="M 137 168 L 149 168 L 147 188 L 141 188 Z" fill="#B8332A" fillOpacity="0.28" />
              </g>
            </g>

            {/* SOFT BLURRED DRIFTING MIST BANDS (FRONT VALLEY LAYER) */}
            <g ref={mistFrontRef} filter="url(#kasumi-mist-blur)" style={{ willChange: 'transform' }}>
              <path
                d="M -100 634 C 170 612, 420 648, 690 626 C 950 606, 1240 644, 1680 618 L 1680 676 C 1340 692, 980 668, 620 684 C 280 698, 60 676, -100 672 Z"
                fill={isDark ? '#C4A86E' : '#F7F4EC'}
                fillOpacity={isDark ? '0.12' : '0.82'}
              />
            </g>

            {/* Subtle Paper-Grain Woodblock Texture Overlay */}
            <rect
              width="1600"
              height="900"
              filter="url(#ukiyoe-paper-grain)"
              opacity={isDark ? '0.065' : '0.055'}
              style={{ mixBlendMode: isDark ? 'soft-light' : 'multiply' }}
            />
          </svg>

          {/* 2. NOSE-SYNCHRONIZED SOFT GLOW BEAM (tracks noseX left-to-right during reveal) */}
          <div
            ref={noseGlowBeamRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-[12vh] bottom-[15vh] left-0 z-30 w-24 -ml-12 opacity-0"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Outer warm vermilion-amber atmospheric bloom */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FBBF24]/45 to-transparent blur-xl" />
            <div className="absolute inset-y-8 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#B8332A]/30 to-transparent blur-md" />
            {/* Crisp luminous ivory seam right at the Shinkansen nose edge */}
            <div className="absolute inset-y-6 left-1/2 w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFFBEB]/90 to-transparent blur-[1px]" />
          </div>

          {/* 3. CENTERPIECE REVEAL TYPOGRAPHY (Unmasked left-to-right directly from train nose position) */}
          <div className="relative z-20 flex h-full w-full flex-col items-center justify-center px-5 pb-[18vh] sm:px-8 sm:pb-[20vh]">
            {/* Unmasking container controlled directly by train nose clip-path */}
            <div
              ref={revealMaskRef}
              className="relative flex flex-col items-center justify-center gap-4 text-center sm:gap-5 md:flex-row md:items-center md:gap-8"
              style={{
                clipPath: prefersReducedMotion
                  ? 'inset(-40px 0% -40px -40px)'
                  : 'inset(-40px 100% -40px -40px)',
                willChange: 'clip-path',
              }}
            >
              {/* Soft readability halo behind 3D typography */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-12 -inset-y-6 rounded-full bg-[#F7F4EC]/55 blur-2xl dark:bg-[#12110F]/65"
              />

              {/* (a) Bold 3D-Extruded Serif Headline — Playfair Display 900 */}
              <div className="relative flex flex-col items-center md:items-start">
                <div className="mb-3 inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 rotate-[-4deg] items-center justify-center rounded-[4px] border-2 border-[#B8332A] bg-[#F7F4EC]/92 font-shippori text-sm font-bold text-[#B8332A] shadow-sm dark:border-[#E25449] dark:bg-[#1C1815]/92 dark:text-[#E25449]"
                  >
                    日
                  </span>
                  <span className="font-mono-num text-[11px] font-medium tracking-[0.24em] text-[#1C1B18]/75 dark:text-[#F7F4EC]/75">
                    {t.welcome3d.editionNote}
                  </span>
                </div>

                <h1
                  className={`relative leading-[1.02] text-welcome-3d ${
                    language === 'ja'
                      ? 'font-shippori font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] tracking-[0.14em]'
                      : 'font-playfair-900 text-4xl sm:text-6xl md:text-7xl lg:text-[5.25rem] tracking-[0.06em]'
                  }`}
                >
                  {headlineText}
                </h1>
              </div>

              {/* (b) Glowing Vermilion Vertical Calligraphy (writing-mode: vertical-rl, Shippori Mincho) */}
              <div className="relative flex items-center justify-center md:border-l md:border-[#1C1B18]/20 md:pl-7 dark:md:border-[#F7F4EC]/20">
                <span className="font-shippori writing-vertical-rl vermilion-glow text-2xl font-bold tracking-[0.34em] sm:text-3xl md:text-[2.1rem]">
                  {verticalCalligraphyText}
                </span>
              </div>
            </div>
          </div>

          {/* 4. FOREGROUND SHINKANSEN & SHIMMERING RAILS IN FRONT OF MOUNT FUJI */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-[13vh] z-[25] sm:bottom-[14vh]"
          >
            <div className="relative h-20 w-full sm:h-24 md:h-28">
              {/* Subtle Overhead Catenary Wire & Support Masts */}
              <div className="absolute inset-x-0 top-3 h-px bg-[#1C1B18]/18 dark:bg-[#F7F4EC]/16" />
              <div className="absolute inset-x-0 top-3 flex justify-between px-[8%] opacity-25 dark:opacity-20">
                {[0, 1, 2, 3, 4].map((mast) => (
                  <span
                    key={mast}
                    className="h-20 w-[1.5px] bg-[#1C1B18] sm:h-24 dark:bg-[#DFD6C3]"
                  />
                ))}
              </div>

              {/* Animated SVG Shinkansen Driven by requestAnimationFrame */}
              <div
                ref={trainWrapRef}
                className="absolute bottom-3 left-0 h-[4.25rem] w-[480px] sm:h-[5.4rem] sm:w-[660px] md:h-[6.5rem] md:w-[840px]"
                style={{
                  transform: 'translate3d(-1000px, 0, 0)',
                  willChange: 'transform',
                }}
              >
                <ShinkansenTrainSvg isDark={isDark} />
              </div>

              {/* Foreground Elevated Steel Rail Bed + Shimmer Sweeping Along the Rails */}
              <div className="absolute inset-x-0 bottom-0 h-4 overflow-hidden border-y border-[#1C1B18]/30 bg-[#DFD6C3]/90 shadow-[0_6px_18px_rgba(28,27,24,0.16)] dark:border-[#4A4236] dark:bg-[#221F1B]/95">
                {/* Twin Brushed Steel Track Lines */}
                <div className="absolute inset-x-0 top-[2px] h-[2px] bg-[#1C1B18]/55 dark:bg-[#DFD6C3]/45" />
                <div className="absolute inset-x-0 bottom-[3px] h-[1px] bg-[#1C1B18]/25 dark:bg-[#DFD6C3]/20" />

                {/* Synchronized Metallic & Warm Shimmer Sweeping Along Rails */}
                <div
                  ref={railShimmerRef}
                  className="absolute inset-y-0 left-0 w-[44vw] max-w-[640px] opacity-0"
                  style={{ willChange: 'transform, opacity' }}
                >
                  <div className="h-full w-full bg-gradient-to-r from-transparent via-[#FDE68A]/95 to-transparent blur-[1px]" />
                  <div className="absolute inset-x-[18%] top-[1px] h-[2px] bg-gradient-to-r from-transparent via-white to-transparent" />
                </div>
              </div>

              {/* Woodblock Viaduct Concrete Pillars Below Rails */}
              <div className="absolute inset-x-0 top-full flex justify-around px-6 opacity-45 dark:opacity-35">
                {[0, 1, 2, 3, 4, 5, 6].map((pillar) => (
                  <span
                    key={pillar}
                    className="h-24 w-3 bg-gradient-to-b from-[#1C1B18]/35 to-transparent sm:w-4 dark:from-[#8C7B60]/45"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Minimal Progress Hairline Near Bottom Center */}
          <div className="pointer-events-none absolute inset-x-0 bottom-6 z-30 flex justify-center">
            <div className="h-[2px] w-48 overflow-hidden rounded-full bg-[#1C1B18]/15 dark:bg-[#F7F4EC]/15">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-[#1C1B18] via-[#B8332A] to-[#F59E0B] dark:from-[#DFD6C3] dark:via-[#E25449] dark:to-[#FBBF24]"
                style={{ transform: 'scaleX(0)', willChange: 'transform' }}
              />
            </div>
          </div>

          {/* Discreet "Skip Intro" Control in Top-Right Corner */}
          <button
            type="button"
            onClick={onComplete}
            className="absolute right-5 top-5 z-40 inline-flex h-10 items-center gap-1.5 rounded-full border border-[#1C1B18]/20 bg-[#F7F4EC]/90 px-4 text-xs font-medium text-[#1C1B18] shadow-sm backdrop-blur-md transition-colors hover:border-[#B8332A]/60 hover:bg-white dark:border-[#DFD6C3]/20 dark:bg-[#1C1B18]/90 dark:text-[#F7F4EC] dark:hover:border-[#E25449]/60 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8332A]"
          >
            <span>{t.welcome3d.skipIntro}</span>
            <SkipForward className="h-3.5 w-3.5 text-[#B8332A] dark:text-[#E25449]" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
