import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage, type NightTransitionEvent } from '../i18n/LanguageContext';

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  speed: number;
  turnFreq: number;
  turnAmp: number;
  curvePhase: number;
  pulseFreq: number;
  pulsePhase: number;
  depth: number; // 0.35 (soft background blur) to 1.0 (sharp foreground)
  hueMix: number; // 0 = more #D9F99D lime-gold, 1 = more #FBBF24 warm amber
  isBurst?: boolean;
  life?: number;
  maxLife?: number;
}

interface HotaruFireflyCanvasProps {
  density?: 'hero' | 'curtain';
  reducedMotion?: boolean;
}

function createAmbientFirefly(width: number, height: number): Firefly {
  const depth = 0.35 + Math.random() * 0.65;
  const angle = Math.random() * Math.PI * 2;
  const speed = (10 + Math.random() * 18) * (0.55 + depth * 0.65);

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    angle,
    speed,
    turnFreq: 0.25 + Math.random() * 0.55,
    turnAmp: 0.45 + Math.random() * 0.9,
    curvePhase: Math.random() * Math.PI * 2,
    pulseFreq: 0.85 + Math.random() * 1.45,
    pulsePhase: Math.random() * Math.PI * 2,
    depth,
    hueMix: Math.random(),
  };
}

function createBurstFireflies(originX: number, originY: number, count: number): Firefly[] {
  const result: Firefly[] = [];
  for (let i = 0; i < count; i++) {
    // Fan downward & outward from the navbar toggle into the Hero sky
    const spreadAngle = Math.PI * 0.32 + (i / Math.max(1, count - 1)) * Math.PI * 0.62 + (Math.random() - 0.5) * 0.16;
    const speed = 75 + Math.random() * 110;
    const depth = 0.62 + Math.random() * 0.38;
    result.push({
      x: originX + (Math.random() - 0.5) * 16,
      y: Math.max(4, originY + Math.random() * 10),
      vx: Math.cos(spreadAngle) * speed,
      vy: Math.sin(spreadAngle) * speed,
      angle: spreadAngle,
      speed: 14 + Math.random() * 16,
      turnFreq: 0.4 + Math.random() * 0.5,
      turnAmp: 0.7 + Math.random() * 0.8,
      curvePhase: Math.random() * Math.PI * 2,
      pulseFreq: 1.5 + Math.random() * 1.3,
      pulsePhase: Math.random() * 1.2,
      depth,
      hueMix: Math.random(),
      isBurst: true,
      life: 0,
      maxLife: 4.5 + Math.random() * 2.5,
    });
  }
  return result;
}

export function HotaruFireflyCanvas({
  density = 'hero',
  reducedMotion = false,
}: HotaruFireflyCanvasProps) {
  const { theme, nightTransition } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const firefliesRef = useRef<Firefly[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const lastBurstIdRef = useRef<number | null>(null);

  const isActive = theme === 'dark' && !reducedMotion;

  // Spawn 9 glowing fireflies into the Hero sky whenever Night Mode is toggled on
  useEffect(() => {
    if (!isActive || density !== 'hero' || !nightTransition) return;
    if (lastBurstIdRef.current === nightTransition.id) return;
    lastBurstIdRef.current = nightTransition.id;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = Math.max(24, Math.min(rect.width - 24, nightTransition.x - rect.left));
    const relY = Math.max(6, nightTransition.y - rect.top);
    const burst = createBurstFireflies(relX, relY, 9);
    firefliesRef.current.push(...burst);
  }, [isActive, density, nightTransition]);

  useEffect(() => {
    if (!isActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = density === 'curtain' ? 14 : 24;
      const ambientCount = firefliesRef.current.filter((f) => !f.isBurst).length;
      if (ambientCount === 0) {
        const seeded: Firefly[] = [];
        for (let i = 0; i < targetCount; i++) {
          seeded.push(createAmbientFirefly(width, height));
        }
        firefliesRef.current = [...seeded, ...firefliesRef.current];
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (inside) {
        pointerRef.current.x = e.clientX - rect.left;
        pointerRef.current.y = e.clientY - rect.top;
        pointerRef.current.active = true;
      } else {
        pointerRef.current.active = false;
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const renderFrame = (now: number) => {
      rafId = window.requestAnimationFrame(renderFrame);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.004, (now - lastTime) / 1000));
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      const ptr = pointerRef.current;
      const list = firefliesRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const f = list[i];

        // Organic curved path steering
        f.angle += Math.sin(t * f.turnFreq + f.curvePhase) * f.turnAmp * dt;
        const desiredVx = Math.cos(f.angle) * f.speed;
        const desiredVy = Math.sin(f.angle) * f.speed;

        if (f.isBurst) {
          // Burst fireflies gently decelerate from launch velocity into curved ambient flight
          f.life = (f.life ?? 0) + dt;
          f.vx += (desiredVx - f.vx) * Math.min(1, dt * 1.9);
          f.vy += (desiredVy - f.vy) * Math.min(1, dt * 1.9);
          if (f.maxLife && f.life > f.maxLife) {
            list.splice(i, 1);
            continue;
          }
        } else {
          f.vx += (desiredVx - f.vx) * Math.min(1, dt * 2.2);
          f.vy += (desiredVy - f.vy) * Math.min(1, dt * 2.2);
        }

        // Subtle interactive cursor attraction with gentle halo orbit zone
        let cursorBoost = 0;
        if (ptr.active && density === 'hero') {
          const dx = ptr.x - f.x;
          const dy = ptr.y - f.y;
          const distSq = dx * dx + dy * dy;
          const maxRange = 225;
          if (distSq < maxRange * maxRange && distSq > 9) {
            const dist = Math.sqrt(distSq);
            const falloff = 1 - dist / maxRange;
            cursorBoost = falloff * 0.32;
            const nx = dx / dist;
            const ny = dy / dist;
            if (dist > 38) {
              // Gentle attraction + subtle tangential swirl
              const pull = 36 * falloff * (0.65 + f.depth * 0.5);
              f.vx += (nx * pull - ny * pull * 0.25) * dt;
              f.vy += (ny * pull + nx * pull * 0.25) * dt;
            } else {
              // Soft orbit near cursor without collapsing to one point
              const swirl = 22 * falloff;
              f.vx += -ny * swirl * dt;
              f.vy += nx * swirl * dt;
            }
          }
        }

        // Clamp speed to keep flight serenely meditative
        const maxSpeed = f.isBurst && (f.life ?? 0) < 0.75 ? 190 : 54;
        const curSpeed = Math.hypot(f.vx, f.vy);
        if (curSpeed > maxSpeed) {
          f.vx = (f.vx / curSpeed) * maxSpeed;
          f.vy = (f.vy / curSpeed) * maxSpeed;
        }

        f.x += f.vx * dt;
        f.y += f.vy * dt;

        // Wrap ambient fireflies smoothly across edges
        const pad = 28;
        if (!f.isBurst) {
          if (f.x < -pad) f.x = width + pad;
          else if (f.x > width + pad) f.x = -pad;
          if (f.y < -pad) f.y = height + pad;
          else if (f.y > height + pad) f.y = -pad;
        }

        // Bioluminescent organic pulse (fade-in / fade-out breathing glow)
        const wave = 0.5 + 0.5 * Math.sin(t * f.pulseFreq + f.pulsePhase);
        let intensity = 0.14 + 0.86 * Math.pow(wave, 2.15);
        intensity = Math.min(1, intensity + cursorBoost);

        // Smooth fade-out at the end of a burst firefly's life
        if (f.isBurst && f.maxLife && f.life !== undefined) {
          const remaining = Math.max(0, 1 - f.life / f.maxLife);
          if (remaining < 0.3) {
            intensity *= remaining / 0.3;
          }
        }

        // Depth-of-field styling: background = larger soft blurred halo, foreground = crisp bright core
        const isForeground = f.depth >= 0.72;
        const coreRadius = isForeground
          ? 1.5 + f.depth * 1.35
          : 1.9 + (1 - f.depth) * 1.4;
        const haloRadius = isForeground
          ? 11 + intensity * 12
          : 17 + (1 - f.depth) * 14 + intensity * 10;

        // Golden-green Hotaru palette: #D9F99D (217, 249, 157) & #FBBF24 (251, 191, 36)
        const rInner = Math.round(217 + f.hueMix * 24);
        const gInner = Math.round(249 - f.hueMix * 30);
        const bInner = Math.round(157 - f.hueMix * 75);

        const alphaScale = isForeground ? 0.92 : 0.46;
        const glow = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, haloRadius);

        if (isForeground) {
          glow.addColorStop(0, `rgba(247, 254, 231, ${Math.min(1, intensity * alphaScale)})`);
          glow.addColorStop(0.24, `rgba(${rInner}, ${gInner}, ${bInner}, ${intensity * 0.72})`);
          glow.addColorStop(0.55, `rgba(251, 191, 36, ${intensity * 0.24})`);
          glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
        } else {
          // Soft bokeh background firefly
          glow.addColorStop(0, `rgba(${rInner}, ${gInner}, ${bInner}, ${intensity * alphaScale})`);
          glow.addColorStop(0.45, `rgba(251, 191, 36, ${intensity * 0.2})`);
          glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
        }

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(f.x, f.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        // Crisp luminous core dot on foreground fireflies
        if (isForeground && intensity > 0.22) {
          ctx.fillStyle = `rgba(252, 255, 240, ${Math.min(1, intensity * 0.96)})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, coreRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [isActive, density]);

  if (!isActive) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

interface BurstSpec {
  id: number;
  dx: number;
  dy: number;
  midX: number;
  midY: number;
  size: number;
  delay: number;
  duration: number;
  warm: boolean;
}

const BUTTON_BURST_SPECS: BurstSpec[] = [
  { id: 1, dx: -150, dy: 120, midX: -72, midY: 42, size: 6, delay: 0.0, duration: 1.25, warm: false },
  { id: 2, dx: -95, dy: 185, midX: -54, midY: 78, size: 5, delay: 0.04, duration: 1.38, warm: true },
  { id: 3, dx: -36, dy: 210, midX: -12, midY: 96, size: 7, delay: 0.02, duration: 1.32, warm: false },
  { id: 4, dx: 22, dy: 170, midX: 28, midY: 74, size: 5, delay: 0.08, duration: 1.2, warm: true },
  { id: 5, dx: -185, dy: 72, midX: -94, midY: 18, size: 4, delay: 0.06, duration: 1.42, warm: false },
  { id: 6, dx: -125, dy: 155, midX: -48, midY: 64, size: 6, delay: 0.1, duration: 1.35, warm: true },
  { id: 7, dx: -62, dy: 140, midX: -20, midY: 56, size: 4, delay: 0.05, duration: 1.18, warm: false },
  { id: 8, dx: 54, dy: 125, midX: 36, midY: 48, size: 5, delay: 0.12, duration: 1.28, warm: true },
  { id: 9, dx: -14, dy: 132, midX: -28, midY: 62, size: 6, delay: 0.09, duration: 1.3, warm: false },
];

export function HotaruToggleBurst({
  event,
  reducedMotion,
}: {
  event: NightTransitionEvent | null;
  reducedMotion: boolean;
}) {
  const [activeEventId, setActiveEventId] = useState<number | null>(null);

  useEffect(() => {
    if (!event || reducedMotion) {
      setActiveEventId(null);
      return;
    }
    setActiveEventId(event.id);
    const timer = window.setTimeout(() => {
      setActiveEventId((cur) => (cur === event.id ? null : cur));
    }, 1550);
    return () => window.clearTimeout(timer);
  }, [event, reducedMotion]);

  if (!event || reducedMotion || activeEventId !== event.id) return null;

  return (
    <div
      key={event.id}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {BUTTON_BURST_SPECS.map((p) => (
        <motion.span
          key={p.id}
          initial={{
            x: event.x,
            y: event.y,
            scale: 0.35,
            opacity: 0,
          }}
          animate={{
            x: [event.x, event.x + p.midX, event.x + p.dx],
            y: [event.y, event.y + p.midY, event.y + p.dy],
            scale: [0.4, 1.25, 0.55],
            opacity: [0, 0.95, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute -ml-1 -mt-1 rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.warm ? '#FBBF24' : '#D9F99D',
            boxShadow: p.warm
              ? '0 0 12px 3px rgba(251, 191, 36, 0.75), 0 0 4px 1px #FEF9C3'
              : '0 0 12px 3px rgba(217, 249, 157, 0.85), 0 0 4px 1px #F7FEE7',
          }}
        />
      ))}
    </div>
  );
}
