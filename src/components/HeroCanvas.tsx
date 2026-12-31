import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

type HeroCanvasProps = {
  /** Ref to the enclosing hero section for pointer tracking & visibility pausing */
  containerRef: React.RefObject<HTMLElement | null>;
};

const LINE_COUNT = 34;

/**
 * Fluid kinetic ribbon field — pure Canvas2D with C∞-smooth water physics.
 * - Zero discontinuities or step snaps: cursor parting uses dy/σ · exp(-r²/2σ²),
 *   so ribbons part smoothly around the pointer and return continuously through zero.
 * - Viscous push/pull wake tracks pointer velocity with frame-rate-independent damping.
 * - Scroll phase is softly damped so wheel ticks glide like current instead of stepping.
 */
const HeroCanvas = ({ containerRef }: HeroCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let lastFrameMs = performance.now();
    let elapsedSec = 0;

    // Pre-allocated curve buffers (zero per-frame GC pauses)
    let step = 14;
    let pointCount = 0;
    let ptsX = new Float32Array(0);
    let ptsY = new Float32Array(0);

    // Fluid damped scroll phase
    let targetScroll = window.scrollY;
    let smoothScroll = window.scrollY;

    // Fluid damped pointer + velocity wake
    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      prevX: -9999,
      prevY: -9999,
      velX: 0,
      velY: 0,
      targetPresence: 0,
      presence: 0,
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      step = width < 640 ? 18 : 12;
      pointCount = Math.ceil((width + step * 2) / step) + 1;
      ptsX = new Float32Array(pointCount);
      ptsY = new Float32Array(pointCount);
      for (let k = 0; k < pointCount; k++) {
        ptsX[k] = -step + k * step;
      }
    };

    const sampleY = (u: number, x: number, lineIdx: number, t: number, scrollPhase: number) => {
      const n = lineIdx / (LINE_COUNT - 1);
      // Fan ribbons gracefully from left-mid to right-top (calm rising current)
      const baseY = height * (-0.06 + n * 1.12);
      const slope = (u - 0.5) * -height * 0.16;

      // Coupled slow harmonic waves for organic water-surface swell
      const w1 = Math.sin(u * 3.1 + t * 0.30 + lineIdx * 0.145 + scrollPhase) * (28 + n * 18);
      const w2 = Math.sin(u * 5.9 - t * 0.19 + lineIdx * 0.27 - scrollPhase * 0.45) * (10 + (1 - n) * 5);
      const w3 = Math.cos(u * 1.7 + t * 0.14 - lineIdx * 0.085) * 22;

      // Smooth breathing taper near viewport edges
      const envelope = 0.34 + Math.sin(u * Math.PI) * 0.66;
      let y = baseY + slope + (w1 + w2 + w3) * envelope;

      // C∞-smooth push-and-pull fluid displacement (zero step discontinuity, zero sharp edge)
      if (pointer.presence > 0.002) {
        const dx = x - pointer.x;
        const dy = y - pointer.y;

        // Broad, gentle anisotropic Gaussian kernel (wider horizontally like calm water)
        const sigmaX = 210;
        const sigmaY = 128;
        const nx = dx / sigmaX;
        const ny = dy / sigmaY;
        const gaussArg = 0.5 * (nx * nx + ny * ny);

        // Skip only beyond ~4σ where exp(-8) ≈ 0.0003 (completely invisible)
        if (gaussArg < 8) {
          const bell = Math.exp(-gaussArg) * pointer.presence;

          // Smooth parting push: ny * exp(-r²/2σ²) passes continuously through 0 at dy = 0
          const partPush = ny * bell * 44;

          // Viscous water pull/drag following the pointer's vertical & lateral wake
          const dragPull = pointer.velY * bell * 0.36;
          const lateralRipple = Math.sin((dx - pointer.velX * 0.8) / sigmaX) * bell * pointer.velX * 0.14;

          y += partPush + dragPull + lateralRipple;
        }
      }

      return y;
    };

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const scrollPhase = smoothScroll * 0.0014;

      for (let i = 0; i < LINE_COUNT; i++) {
        const n = i / (LINE_COUNT - 1);
        const isWarmBand = i >= 17 && i <= 26;
        const isAccentLine = i % 5 === 0;

        // Atmospheric depth: whisper-faint behind nav/headline, richer behind showcase reel
        const depthFactor = 0.42 + Math.pow(n, 1.15) * 0.88;
        const baseAlpha = (isAccentLine ? 0.19 : 0.082) * depthFactor;

        for (let k = 0; k < pointCount; k++) {
          const x = ptsX[k];
          ptsY[k] = sampleY(x / width, x, i, timeSec, scrollPhase);
        }

        // Seamless cobalt → slate → warm Kinet orange gradient sweep
        const grad = ctx.createLinearGradient(0, 0, width, height);
        if (isWarmBand) {
          const warmStrength = Math.sin(((i - 17) / 9) * Math.PI);
          grad.addColorStop(0, `rgba(59, 130, 246, ${(baseAlpha * 0.55).toFixed(3)})`);
          grad.addColorStop(0.45, `rgba(148, 163, 184, ${(baseAlpha * 0.65).toFixed(3)})`);
          grad.addColorStop(0.76, `rgba(255, 110, 38, ${(baseAlpha * (0.85 + warmStrength * 0.85)).toFixed(3)})`);
          grad.addColorStop(1, `rgba(255, 90, 0, ${(baseAlpha * 0.45).toFixed(3)})`);
        } else {
          grad.addColorStop(0, `rgba(37, 99, 235, ${(baseAlpha * 0.95).toFixed(3)})`);
          grad.addColorStop(0.42, `rgba(147, 197, 253, ${(baseAlpha * 0.85).toFixed(3)})`);
          grad.addColorStop(0.8, `rgba(59, 130, 246, ${(baseAlpha * 0.55).toFixed(3)})`);
          grad.addColorStop(1, `rgba(29, 78, 158, ${(baseAlpha * 0.35).toFixed(3)})`);
        }

        ctx.beginPath();
        ctx.moveTo(ptsX[0], ptsY[0]);
        for (let k = 1; k < pointCount - 1; k++) {
          const xc = (ptsX[k] + ptsX[k + 1]) * 0.5;
          const yc = (ptsY[k] + ptsY[k + 1]) * 0.5;
          ctx.quadraticCurveTo(ptsX[k], ptsY[k], xc, yc);
        }
        ctx.lineTo(ptsX[pointCount - 1], ptsY[pointCount - 1]);

        ctx.strokeStyle = grad;
        ctx.lineWidth = (isAccentLine ? 1.12 : 0.68) * (0.78 + n * 0.34);
        ctx.stroke();
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible) return;

      // Frame-rate-independent dt (smooth on 60Hz, 120Hz ProMotion, and after tab refocus)
      const dt = Math.min((now - lastFrameMs) * 0.001, 0.05);
      lastFrameMs = now;
      elapsedSec += dt;

      // Exponential smoothing helpers (consistent feel regardless of monitor refresh rate)
      const posEase = 1 - Math.exp(-dt * 4.8);
      const presenceEase = 1 - Math.exp(-dt * 3.2);
      const velDecay = Math.exp(-dt * 4.2);
      const scrollEase = 1 - Math.exp(-dt * 5.0);

      pointer.prevX = pointer.x;
      pointer.prevY = pointer.y;
      pointer.x += (pointer.targetX - pointer.x) * posEase;
      pointer.y += (pointer.targetY - pointer.y) * posEase;

      // Measure damped velocity of the fluid body, clamped gently so fast flicks never spike
      const rawVx = (pointer.x - pointer.prevX) / Math.max(dt, 0.008) * 0.06;
      const rawVy = (pointer.y - pointer.prevY) / Math.max(dt, 0.008) * 0.06;
      const clampedVx = Math.max(-90, Math.min(90, rawVx));
      const clampedVy = Math.max(-90, Math.min(90, rawVy));
      pointer.velX = pointer.velX * velDecay + clampedVx * (1 - velDecay);
      pointer.velY = pointer.velY * velDecay + clampedVy * (1 - velDecay);

      pointer.presence += (pointer.targetPresence - pointer.presence) * presenceEase;
      smoothScroll += (targetScroll - smoothScroll) * scrollEase;

      drawFrame(elapsedSec);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reducedMotion || rafId || !isVisible) return;
      lastFrameMs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType !== 'mouse') return;
      const rect = container.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (pointer.x < -1000) {
        pointer.x = nx;
        pointer.y = ny;
        pointer.prevX = nx;
        pointer.prevY = ny;
      }
      pointer.targetX = nx;
      pointer.targetY = ny;
      pointer.targetPresence = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetPresence = 0;
    };

    const handleScroll = () => {
      targetScroll = window.scrollY;
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) {
        drawFrame(2.4);
      }
    });

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0 },
    );

    resize();
    drawFrame(reducedMotion ? 2.4 : 0);

    resizeObserver.observe(container);
    visibilityObserver.observe(container);
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });

    startLoop();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [containerRef]);

  return (
    <motion.canvas
      ref={canvasRef}
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 0.95 }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{
        maskImage:
          'radial-gradient(ellipse 115% 105% at 50% 50%, black 42%, transparent 98%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 115% 105% at 50% 50%, black 42%, transparent 98%)',
      }}
    />
  );
};

export default HeroCanvas;
