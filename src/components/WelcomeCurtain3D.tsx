import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SkipForward } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  LayeredJapanBackdrop3D,
  SakuraEmberField,
  usePrefersReducedMotion,
} from './HeroAtmosphere3D';

interface WelcomeCurtain3DProps {
  isOpen: boolean;
  onComplete: () => void;
}

const SHOJI_ROWS = [0, 1, 2, 3, 4];
const SHOJI_COLS = [0, 1, 2];

function ShojiDoorPanel({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';

  return (
    <div
      className={`relative h-full w-full overflow-hidden border-[#463A2C] bg-[#F5F0E3] shadow-[0_24px_60px_rgba(28,27,24,0.38)] dark:border-[#3A3126] dark:bg-[#1B1916] ${
        isLeft ? 'border-r-[6px]' : 'border-l-[6px]'
      }`}
    >
      {/* Translucent Washi paper inner backlight gradient */}
      <div
        className={`pointer-events-none absolute inset-0 ${
          isLeft
            ? 'bg-gradient-to-r from-[#EAE2CE]/80 via-[#F7F4EC]/95 to-[#FFFBF2]'
            : 'bg-gradient-to-l from-[#EAE2CE]/80 via-[#F7F4EC]/95 to-[#FFFBF2]'
        } dark:from-[#151310] dark:via-[#1E1B17] dark:to-[#29231B]`}
      />

      {/* Hinoki wood perimeter frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 border-[3px] border-[#5E4E3B]/75 dark:border-[#5C4C38]/70">
        {/* Traditional Kumiko Shoji Grid Lattice */}
        <div className="grid h-full w-full grid-cols-3 grid-rows-5">
          {SHOJI_ROWS.map((r) =>
            SHOJI_COLS.map((c) => (
              <div
                key={`${side}-${r}-${c}`}
                className="border border-[#7E6B53]/30 dark:border-[#7A664A]/28"
              />
            ))
          )}
        </div>
      </div>

      {/* Lower wooden kickboard (Koshita) */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 h-[14%] border-t-[3px] border-[#5E4E3B]/75 bg-[#E7DEC9]/90 sm:inset-x-5 sm:bottom-5 dark:border-[#5C4C38]/70 dark:bg-[#221E18]/90" />

      {/* Circular Hikite recessed door handle near center seam */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 h-11 w-11 rounded-full border-2 border-[#7E6B53]/70 bg-[#DFD6C3]/85 shadow-inner dark:border-[#8C7554]/70 dark:bg-[#2B251E] ${
          isLeft ? 'right-5 sm:right-7' : 'left-5 sm:left-7'
        }`}
      >
        <div className="absolute inset-2 rounded-full border border-[#B8332A]/45 dark:border-[#E06B60]/45" />
      </div>
    </div>
  );
}

export function WelcomeCurtain3D({ isOpen, onComplete }: WelcomeCurtain3DProps) {
  const { language, t } = useLanguage();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [stageTilt, setStageTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Automatic 2.8-second luxury reveal completion
  useEffect(() => {
    if (!isOpen) return;
    const durationMs = prefersReducedMotion ? 1100 : 2800;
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
      rx: relY * -9,
      ry: relX * 11,
      px: relX * -18,
      py: relY * -12,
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
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.035 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#F7F4EC] text-[#1C1B18] perspective-1200 dark:bg-[#12110F] dark:text-[#F7F4EC]"
        >
          {/* Subtle Washi Paper Texture & Warm Kinari Radial Vignette */}
          <div className="pointer-events-none absolute inset-0 washi-canvas opacity-95" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(168,139,86,0.16),transparent_62%)] dark:bg-[radial-gradient(circle_at_50%_46%,rgba(196,168,110,0.14),transparent_60%)]" />

          {/* Multi-Layered 3D Background Scene Revealed Behind Shoji Doors */}
          <LayeredJapanBackdrop3D
            tiltX={stageTilt.px}
            tiltY={stageTilt.py}
            variant="curtain"
          />

          {/* Floating 3D Sakura Petals (Light) / Golden Embers (Dark) */}
          <SakuraEmberField density="curtain" />

          {/* Centerpiece 3D Depth Stage with Extruded Serif & Glowing Vermilion Calligraphy */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.88, z: -120 }
            }
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 1, scale: 1, z: 0 }
            }
            transition={{
              delay: prefersReducedMotion ? 0.05 : 0.38,
              type: 'spring',
              stiffness: 110,
              damping: 18,
            }}
            className="relative z-10 flex flex-col items-center px-6 text-center preserve-3d"
            style={{
              transform: prefersReducedMotion
                ? undefined
                : `rotateX(${stageTilt.rx}deg) rotateY(${stageTilt.ry}deg)`,
              transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Floating Vermilion Hanko Seal on Forward Z-Plane */}
            <motion.div
              initial={{ opacity: 0, y: -12, rotate: -10 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ delay: prefersReducedMotion ? 0.05 : 0.55, duration: 0.55 }}
              style={{ transform: 'translateZ(56px)' }}
              className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[5px] border-2 border-[#B8332A] bg-[#B8332A]/10 font-editorial text-xl font-bold text-[#B8332A] shadow-[0_10px_28px_rgba(184,51,42,0.22)] dark:border-[#E06B60] dark:bg-[#B8332A]/25 dark:text-[#F08A7B]"
            >
              日
            </motion.div>

            {/* Primary 3D-Extruded Serif Centerpiece + Glowing Vermilion Vertical Calligraphy */}
            <div className="relative flex flex-col items-center justify-center gap-5 md:flex-row md:gap-8 preserve-3d">
              <div style={{ transform: 'translateZ(42px)' }} className="relative">
                {/* Soft Kinari Halo Behind Letters */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-10 -inset-y-4 rounded-full bg-[#A88B56]/12 blur-2xl dark:bg-[#C4A86E]/12"
                />
                <h1
                  className={`relative font-editorial font-semibold leading-[1.04] tracking-[0.14em] text-kinari-shimmer ${
                    language === 'ja'
                      ? 'text-4xl sm:text-6xl md:text-7xl tracking-[0.22em]'
                      : 'text-4xl sm:text-6xl md:text-[4.65rem]'
                  }`}
                >
                  {t.welcome3d.headline}
                </h1>
              </div>

              {/* Glowing Vermilion Vertical Calligraphy (日本へようこそ) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: prefersReducedMotion ? 0.1 : 0.68,
                  duration: 0.65,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transform: 'translateZ(68px)' }}
                className="flex items-center gap-2 border-t border-[#DFD6C3] pt-3 md:border-l md:border-t-0 md:pl-6 md:pt-0 dark:border-[#3A342B]"
              >
                <span className="font-editorial text-xl font-semibold tracking-[0.34em] text-[#B8332A] vermilion-glow md:writing-vertical-rl md:text-2xl dark:text-[#F08A7B]">
                  {language === 'ja' ? '日本遺産・世界遺産' : t.welcome3d.verticalCalligraphy}
                </span>
              </motion.div>
            </div>

            {/* Bilingual Subtitle & Edition Line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReducedMotion ? 0.1 : 0.78, duration: 0.55 }}
              style={{ transform: 'translateZ(26px)' }}
              className="mt-5 flex flex-col items-center gap-2"
            >
              <p className="font-editorial text-lg tracking-[0.26em] text-[#7A6642] sm:text-xl dark:text-[#D5BC87]">
                {t.welcome3d.subtitle}
              </p>
              <p className="font-mono-num text-[11px] tracking-[0.2em] text-stone-500 dark:text-stone-400">
                {t.welcome3d.editionNote}
              </p>
            </motion.div>

            {/* Minimal Progress Hairline */}
            <div className="mt-7 h-[2px] w-40 overflow-hidden rounded-full bg-[#DFD6C3] dark:bg-[#2F2B25]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: prefersReducedMotion ? 1 : 2.65, ease: 'linear' }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-gradient-to-r from-[#A88B56] via-[#B8332A] to-[#A88B56]"
              />
            </div>
          </motion.div>

          {/* Traditional Japanese 3D Shoji Lattice Doors (Sliding & Pivoting Open in 3D Perspective) */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 flex perspective-1200 preserve-3d"
            >
              {/* Warm Golden Light Seam Flashing as Shoji Doors Part */}
              <motion.div
                initial={{ opacity: 0.75, scaleY: 0.25 }}
                animate={{ opacity: [0.85, 0.95, 0], scaleY: [0.35, 1.05, 1.1] }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-1/2 top-0 bottom-0 w-1.5 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#E6C57E] to-transparent blur-[3px]"
              />

              {/* Left Shoji Door */}
              <motion.div
                initial={{ x: '0%', rotateY: 0 }}
                animate={{ x: '-56%', rotateY: -66 }}
                transition={{
                  delay: 0.22,
                  duration: 1.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-1/2 preserve-3d"
              >
                <ShojiDoorPanel side="left" />
              </motion.div>

              {/* Right Shoji Door */}
              <motion.div
                initial={{ x: '0%', rotateY: 0 }}
                animate={{ x: '56%', rotateY: 66 }}
                transition={{
                  delay: 0.22,
                  duration: 1.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: 'right center' }}
                className="h-full w-1/2 preserve-3d"
              >
                <ShojiDoorPanel side="right" />
              </motion.div>
            </div>
          )}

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
