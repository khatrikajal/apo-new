import { useEffect, useRef } from 'react';

interface SquareCell {
  col: number;
  row: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  twinkleThreshold: number;
  tint: 'cobalt' | 'sky' | 'cyan' | 'ice';
  isActiveTwinkler: boolean;
}

const BLUE_SHADES: Record<
  SquareCell['tint'],
  { fill: [number, number, number]; glow: string }
> = {
  cobalt: { fill: [37, 99, 235], glow: 'rgba(37, 99, 235, 0.72)' }, // #2563EB
  sky: { fill: [14, 165, 233], glow: 'rgba(14, 165, 233, 0.78)' }, // #0EA5E9
  cyan: { fill: [56, 189, 248], glow: 'rgba(56, 189, 248, 0.85)' }, // #38BDF8
  ice: { fill: [125, 211, 252], glow: 'rgba(186, 230, 253, 0.9)' }, // #7DD3FC / #BAE6FD
};

interface BlinkingSquaresBackgroundProps {
  squareSize?: number;
  gap?: number;
}

export function BlinkingSquaresBackground({
  squareSize = 26,
  gap = 8,
}: BlinkingSquaresBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = squareSize + gap;
    let width = 0;
    let height = 0;
    let cells: SquareCell[] = [];
    let rafId = 0;

    // Subtle pointer shine tracking
    let pointerX = -9999;
    let pointerY = -9999;

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
    };

    const buildGrid = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / step) + 1;
      const rows = Math.ceil(height / step) + 1;
      const nextCells: SquareCell[] = [];

      const tints: SquareCell['tint'][] = ['cobalt', 'sky', 'cyan', 'ice'];

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          // Deterministic-feeling organic scatter per cell
          const seed = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
          const rand = seed - Math.floor(seed);

          const seed2 = Math.sin(col * 39.346 + row * 11.135) * 24634.6345;
          const rand2 = seed2 - Math.floor(seed2);

          // Bias stronger blue shine subtly toward right/top-right & outer perimeter
          const nx = col / Math.max(cols - 1, 1);
          const ny = row / Math.max(rows - 1, 1);
          const directionalBoost = 0.55 + nx * 0.45 + (1 - Math.abs(ny - 0.48)) * 0.2;

          const tintIndex =
            rand2 > 0.84 ? 3 : rand2 > 0.52 ? 2 : rand2 > 0.22 ? 1 : 0;

          nextCells.push({
            col,
            row,
            baseAlpha: (0.04 + rand * 0.06) * directionalBoost,
            phase: rand * Math.PI * 2,
            speed: 0.45 + rand2 * 1.35,
            twinkleThreshold: 0.55 + rand * 0.3,
            tint: tints[tintIndex],
            isActiveTwinkler: rand > 0.42,
          });
        }
      }

      cells = nextCells;
    };

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle deep electric-blue ambient backdrop bloom behind the grid
      const bgGlowRight = ctx.createRadialGradient(
        width * 0.84,
        height * 0.34,
        10,
        width * 0.84,
        height * 0.34,
        Math.max(width, height) * 0.52
      );
      bgGlowRight.addColorStop(0, 'rgba(14, 165, 233, 0.22)');
      bgGlowRight.addColorStop(0.45, 'rgba(37, 99, 235, 0.11)');
      bgGlowRight.addColorStop(1, 'rgba(2, 5, 13, 0)');
      ctx.fillStyle = bgGlowRight;
      ctx.fillRect(0, 0, width, height);

      const bgGlowBottom = ctx.createRadialGradient(
        width * 0.78,
        height * 0.85,
        10,
        width * 0.78,
        height * 0.85,
        Math.max(width, height) * 0.42
      );
      bgGlowBottom.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
      bgGlowBottom.addColorStop(0.5, 'rgba(30, 64, 175, 0.08)');
      bgGlowBottom.addColorStop(1, 'rgba(2, 5, 13, 0)');
      ctx.fillStyle = bgGlowBottom;
      ctx.fillRect(0, 0, width, height);

      const radius = 5;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const x = cell.col * step + gap * 0.5;
        const y = cell.row * step + gap * 0.5;

        // Soft directional edge fade near extreme top/bottom/left corners
        const nx = (x + squareSize * 0.5) / width;
        const ny = (y + squareSize * 0.5) / height;
        const edgeFadeX = Math.min(1, Math.min(nx * 5.2, (1 - nx) * 4.2 + 0.35));
        const edgeFadeY = Math.min(1, Math.min(ny * 4.5 + 0.2, (1 - ny) * 4.5 + 0.2));
        const mask = Math.max(0.18, edgeFadeX * edgeFadeY);

        let blink = 0;
        if (cell.isActiveTwinkler) {
          const wave = prefersReducedMotion
            ? 0.5 + 0.5 * Math.sin(cell.phase * 2.3)
            : 0.5 + 0.5 * Math.sin(t * cell.speed + cell.phase);

          if (wave > cell.twinkleThreshold) {
            const norm = (wave - cell.twinkleThreshold) / (1 - cell.twinkleThreshold);
            // Smooth sparkling peak curve
            blink = Math.pow(norm, 1.8);
          }
        }

        // Subtle interactive pointer illumination
        let hoverBoost = 0;
        if (pointerX > -500) {
          const dx = x + squareSize * 0.5 - pointerX;
          const dy = y + squareSize * 0.5 - pointerY;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            hoverBoost = Math.pow(1 - dist / 170, 2) * 0.55;
          }
        }

        const intensity = Math.min(1, blink + hoverBoost);
        const shade = BLUE_SHADES[cell.tint];
        const [r, g, b] = shade.fill;
        const alpha = (cell.baseAlpha + intensity * 0.72) * mask;

        // Draw subtle resting square outline / body
        ctx.beginPath();
        ctx.roundRect(x, y, squareSize, squareSize, radius);

        if (intensity > 0.25) {
          ctx.save();
          ctx.shadowColor = shade.glow;
          ctx.shadowBlur = 10 + intensity * 18;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fill();

          // Crisp bright cyan-white top-edge specular shine on glowing squares
          ctx.strokeStyle = `rgba(186, 230, 253, ${(intensity * 0.78 * mask).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(56, 189, 248, ${(0.075 * mask).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    buildGrid();
    rafId = requestAnimationFrame(drawFrame);

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      if (prefersReducedMotion) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(canvas);

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [squareSize, gap]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="h-full w-full block"
    />
  );
}
