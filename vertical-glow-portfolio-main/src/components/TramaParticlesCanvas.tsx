import React, { useEffect, useRef } from 'react';

function seededRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function createGlowSprite(
  coreColor: string,
  midColor: string,
  outerColor: string,
  size = 40
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, coreColor);
  grad.addColorStop(0.24, midColor);
  grad.addColorStop(0.58, outerColor);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return c;
}

function rotateEuler(
  x: number,
  y: number,
  z: number,
  ex: number,
  ey: number,
  ez: number
): [number, number, number] {
  const cx = Math.cos(ex);
  const sx = Math.sin(ex);
  const cy = Math.cos(ey);
  const sy = Math.sin(ey);
  const cz = Math.cos(ez);
  const sz = Math.sin(ez);

  // X
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;
  // Y
  const x2 = x * cy + z1 * sy;
  const z2 = -x * sy + z1 * cy;
  // Z
  const x3 = x2 * cz - y1 * sz;
  const y3 = x2 * sz + y1 * cz;

  return [x3, y3, z2];
}

const SECTION_IDS = ['home', 'about', 'portfolio', 'services', 'contact'];

export const TramaParticlesCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallViewport = window.innerWidth < 768;
    const PARTICLE_COUNT = isSmallViewport ? 720 : 1450;

    // Offscreen pre-composited bioluminescent sprites (Trama emerald -> electric lime -> hot white)
    const sprites = [
      createGlowSprite(
        'rgba(56, 229, 120, 0.95)',
        'rgba(25, 173, 87, 0.52)',
        'rgba(16, 125, 62, 0.14)',
        36
      ),
      createGlowSprite(
        'rgba(164, 248, 86, 0.96)',
        'rgba(74, 222, 118, 0.56)',
        'rgba(32, 165, 82, 0.16)',
        40
      ),
      createGlowSprite(
        'rgba(220, 255, 145, 0.98)',
        'rgba(184, 249, 71, 0.65)',
        'rgba(72, 214, 98, 0.18)',
        44
      ),
      createGlowSprite(
        'rgba(244, 255, 226, 1.0)',
        'rgba(196, 252, 92, 0.78)',
        'rgba(110, 238, 108, 0.22)',
        48
      ),
    ];

    // Precompute 5 morph target states matching portfolio sections
    const heroPos = new Float32Array(PARTICLE_COUNT * 3);
    const corePos = new Float32Array(PARTICLE_COUNT * 3);
    const terrainPos = new Float32Array(PARTICLE_COUNT * 3);
    const shieldPos = new Float32Array(PARTICLE_COUNT * 3);
    const rootsPos = new Float32Array(PARTICLE_COUNT * 3);

    const heroHeat = new Float32Array(PARTICLE_COUNT);
    const coreHeat = new Float32Array(PARTICLE_COUNT);
    const terrainHeat = new Float32Array(PARTICLE_COUNT);
    const shieldHeat = new Float32Array(PARTICLE_COUNT);
    const rootsHeat = new Float32Array(PARTICLE_COUNT);
    const baseSizes = new Float32Array(PARTICLE_COUNT);

    // Interactive spring displacement per particle in screen space
    const dispX = new Float32Array(PARTICLE_COUNT);
    const dispY = new Float32Array(PARTICLE_COUNT);
    const velX = new Float32Array(PARTICLE_COUNT);
    const velY = new Float32Array(PARTICLE_COUNT);
    const excite = new Float32Array(PARTICLE_COUNT);

    const terrainCols = isSmallViewport ? 32 : 46;
    const terrainRows = isSmallViewport ? 22 : 30;
    const terrainTotal = terrainCols * terrainRows;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const r1 = seededRandom(i * 1.13 + 1);
      const r2 = seededRandom(i * 2.37 + 7);
      const r3 = seededRandom(i * 3.71 + 19);
      const r4 = seededRandom(i * 5.19 + 31);
      baseSizes[i] = 0.75 + seededRandom(i * 7.7) * 1.45;

      // 0: HOME — Ambient organic spores + luminous canopy
      {
        const isCanopy = i < PARTICLE_COUNT * 0.3;
        if (isCanopy) {
          const angle = r1 * Math.PI * 2;
          const dist = Math.pow(r2, 0.72) * 5.6;
          heroPos[i3] = Math.cos(angle) * dist * 1.55;
          heroPos[i3 + 1] = Math.sin(angle) * dist * 0.65 + 0.6;
          heroPos[i3 + 2] = (r3 - 0.5) * 3.8 - 1.0;
          heroHeat[i] = 0.5 + r4 * 0.5;
        } else {
          heroPos[i3] = (r1 - 0.5) * 16.5;
          heroPos[i3 + 1] = (r2 - 0.5) * 10.2;
          heroPos[i3 + 2] = (r3 - 0.5) * 7.5 - 1.8;
          heroHeat[i] = r4 * 0.68;
        }
      }

      // 1: ABOUT — Dense radiant core + orbital fiber halo
      {
        if (i > PARTICLE_COUNT * 0.8) {
          const theta = r1 * Math.PI * 2;
          const rad = 2.8 + r2 * 4.5;
          corePos[i3] = Math.cos(theta) * rad;
          corePos[i3 + 1] = (r3 - 0.5) * 6.8;
          corePos[i3 + 2] = Math.sin(theta) * rad * 0.7 - 1.4;
          coreHeat[i] = 0.25 + r4 * 0.35;
        } else if (i < PARTICLE_COUNT * 0.4) {
          const u = r1 * 2 - 1;
          const theta = r2 * Math.PI * 2;
          const rad = Math.pow(r3, 1.35) * 1.25;
          const s = Math.sqrt(Math.max(0, 1 - u * u));
          corePos[i3] = s * Math.cos(theta) * rad;
          corePos[i3 + 1] = u * rad;
          corePos[i3 + 2] = s * Math.sin(theta) * rad;
          coreHeat[i] = 0.85 + (1 - rad / 1.25) * 0.15;
        } else {
          const u = r1 * 2 - 1;
          const theta = r2 * Math.PI * 2;
          const rad = 1.25 + Math.pow(r3, 1.15) * 1.9;
          const s = Math.sqrt(Math.max(0, 1 - u * u));
          corePos[i3] = s * Math.cos(theta) * rad;
          corePos[i3 + 1] = u * rad;
          corePos[i3 + 2] = s * Math.sin(theta) * rad;
          coreHeat[i] = 0.42 + (1 - (rad - 1.25) / 1.9) * 0.48;
        }
      }

      // 2: PORTFOLIO — Topographic undulating particle terrain
      {
        if (i < terrainTotal) {
          const col = i % terrainCols;
          const row = Math.floor(i / terrainCols);
          const nx = col / (terrainCols - 1) - 0.5;
          const nz = row / (terrainRows - 1) - 0.5;
          const x = nx * 9.6;
          const z = nz * 6.2;
          const peak1 = 1.35 * Math.exp(-((nx + 0.16) ** 2 * 14 + (nz - 0.05) ** 2 * 14));
          const peak2 = 1.05 * Math.exp(-((nx - 0.22) ** 2 * 18 + (nz + 0.12) ** 2 * 18));
          const peak3 = 0.65 * Math.exp(-((nx - 0.03) ** 2 * 14 + (nz - 0.24) ** 2 * 16));
          const wave = Math.sin(nx * 9.5) * Math.cos(nz * 7.5) * 0.18;
          const y = peak1 + peak2 + peak3 + wave - 0.65;

          const tilt = 0.54;
          terrainPos[i3] = x;
          terrainPos[i3 + 1] = y * Math.cos(tilt) - z * Math.sin(tilt) * 0.45;
          terrainPos[i3 + 2] = y * Math.sin(tilt) + z * Math.cos(tilt) - 0.8;
          terrainHeat[i] = Math.min(1, 0.24 + (peak1 + peak2 + peak3) * 0.65);
        } else {
          terrainPos[i3] = (r1 - 0.5) * 15;
          terrainPos[i3 + 1] = (r2 - 0.5) * 9;
          terrainPos[i3 + 2] = (r3 - 0.5) * 5 - 2;
          terrainHeat[i] = 0.22;
        }
      }

      // 3: SERVICES — Shield core + 3 tilted orbital rings
      {
        if (i < PARTICLE_COUNT * 0.3) {
          const u = r1 * 2 - 1;
          const theta = r2 * Math.PI * 2;
          const rad = Math.pow(r3, 1.35) * 0.95;
          const s = Math.sqrt(Math.max(0, 1 - u * u));
          shieldPos[i3] = s * Math.cos(theta) * rad;
          shieldPos[i3 + 1] = u * rad;
          shieldPos[i3 + 2] = s * Math.sin(theta) * rad;
          shieldHeat[i] = 0.84 + (1 - rad) * 0.16;
        } else if (i < PARTICLE_COUNT * 0.84) {
          const ringIdx = i % 3;
          const t = r1 * Math.PI * 2;
          const R = 2.45 + (r2 - 0.5) * 0.18;
          const thickness = (r3 - 0.5) * 0.14;
          const rx = Math.cos(t) * R;
          const ry = thickness;
          const rz = Math.sin(t) * R;

          const [vx, vy, vz] =
            ringIdx === 0
              ? rotateEuler(rx, ry, rz, 0.65, 0.2, 0.55)
              : ringIdx === 1
                ? rotateEuler(rx, ry, rz, -0.7, 0.4, -0.52)
                : rotateEuler(rx, ry, rz, 1.38, -0.25, 0.12);

          shieldPos[i3] = vx;
          shieldPos[i3 + 1] = vy;
          shieldPos[i3 + 2] = vz;
          shieldHeat[i] = 0.68 + r4 * 0.32;
        } else {
          shieldPos[i3] = (r1 - 0.5) * 15;
          shieldPos[i3 + 1] = (r2 - 0.5) * 9.5;
          shieldPos[i3 + 2] = (r3 - 0.5) * 5 - 2;
          shieldHeat[i] = 0.2;
        }
      }

      // 4: CONTACT — Expanding luminous roots / branches
      {
        if (i < PARTICLE_COUNT * 0.84) {
          const branch = i % 22;
          const side = branch % 2 === 0 ? 1 : -1;
          const progress = Math.pow(r1, 0.78);
          const baseAngle = (branch / 22 - 0.5) * Math.PI * 0.88;
          const reach = progress * 6.8;
          const bend = Math.sin(progress * Math.PI * 1.4 + branch) * (0.45 + progress * 0.68);
          const spread = (r2 - 0.5) * (0.09 + progress * 0.44);

          rootsPos[i3] = side * reach * Math.cos(baseAngle * 0.35);
          rootsPos[i3 + 1] = Math.sin(baseAngle) * reach * 0.58 + bend * 0.44 + spread;
          rootsPos[i3 + 2] = (r3 - 0.5) * (0.4 + progress * 1.5) - progress * 0.5;
          rootsHeat[i] = Math.max(0.22, 1.0 - progress * 0.52 + r4 * 0.2);
        } else {
          rootsPos[i3] = (r1 - 0.5) * 16;
          rootsPos[i3 + 1] = (r2 - 0.5) * 10;
          rootsPos[i3 + 2] = (r3 - 0.5) * 5 - 2;
          rootsHeat[i] = 0.24;
        }
      }
    }

    const statesPos = [heroPos, corePos, terrainPos, shieldPos, rootsPos];
    const statesHeat = [heroHeat, coreHeat, terrainHeat, shieldHeat, rootsHeat];
    const stageOpacity = [0.92, 0.68, 0.52, 0.66, 0.8];

    const computeScrollStage = (): number => {
      const vh = window.innerHeight || 900;
      const midY = window.scrollY + vh * 0.45;
      const centers: number[] = [];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const absTop = rect.top + window.scrollY;
        const center = id === 'home' ? absTop + vh * 0.4 : absTop + rect.height * 0.35;
        centers.push(center);
      }

      if (centers.length < 2) return 0;
      if (midY <= centers[0]) return 0;
      const last = centers.length - 1;
      if (midY >= centers[last]) return last;

      for (let s = 0; s < last; s++) {
        if (midY >= centers[s] && midY <= centers[s + 1]) {
          const span = Math.max(1, centers[s + 1] - centers[s]);
          const t = (midY - centers[s]) / span;
          const eased = t * t * (3 - 2 * t);
          return s + eased;
        }
      }
      return 0;
    };

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let currentStage = computeScrollStage();
    let targetStage = currentStage;

    // Pointer tracking (normalized -1..1 and raw screen px)
    let targetNormX = 0;
    let targetNormY = 0;
    let smoothNormX = 0;
    let smoothNormY = 0;
    let mousePxX = -9999;
    let mousePxY = -9999;
    let prevMousePxX = -9999;
    let prevMousePxY = -9999;
    let mouseVelX = 0;
    let mouseVelY = 0;
    let pointerActive = false;

    const onScroll = () => {
      targetStage = computeScrollStage();
    };

    const onPointerMove = (e: PointerEvent) => {
      targetNormX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetNormY = (e.clientY / Math.max(1, height) - 0.5) * 2;
      if (pointerActive) {
        mouseVelX = (e.clientX - prevMousePxX) * 0.45 + mouseVelX * 0.55;
        mouseVelY = (e.clientY - prevMousePxY) * 0.45 + mouseVelY * 0.55;
      }
      prevMousePxX = e.clientX;
      prevMousePxY = e.clientY;
      mousePxX = e.clientX;
      mousePxY = e.clientY;
      pointerActive = true;
    };

    const onPointerLeave = () => {
      pointerActive = false;
      targetNormX = 0;
      targetNormY = 0;
    };

    const onResize = () => {
      resize();
      targetStage = computeScrollStage();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave, { passive: true });
    window.addEventListener('resize', onResize);

    // Reusable buffer for cursor-activated particle filaments
    const activeNodes: { x: number; y: number; energy: number }[] = [];

    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

      // Smoothly interpolate scroll stage & pointer parallax
      currentStage += (targetStage - currentStage) * 0.075;
      smoothNormX += (targetNormX - smoothNormX) * 0.08;
      smoothNormY += (targetNormY - smoothNormY) * 0.08;
      mouseVelX *= 0.88;
      mouseVelY *= 0.88;

      const idxA = Math.min(statesPos.length - 1, Math.max(0, Math.floor(currentStage)));
      const idxB = Math.min(statesPos.length - 1, idxA + 1);
      const blend = currentStage - idxA;

      const posA = statesPos[idxA];
      const posB = statesPos[idxB];
      const heatA = statesHeat[idxA];
      const heatB = statesHeat[idxB];

      const globalOpacity =
        stageOpacity[idxA] * (1 - blend) + stageOpacity[idxB] * blend;

      // Scene 3D rotation driven by time + mouse pointer (Trama signature motion)
      const orbWeight =
        Math.max(0, 1 - Math.abs(currentStage - 1)) +
        Math.max(0, 1 - Math.abs(currentStage - 3));
      const terrainWeight = Math.max(0, 1 - Math.abs(currentStage - 2));

      const rotY = elapsed * (0.14 + orbWeight * 0.14) + smoothNormX * 0.24;
      const rotX = Math.sin(elapsed * 0.25) * 0.08 + terrainWeight * 0.12 + smoothNormY * 0.18;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      ctx.clearRect(0, 0, width, height);

      // Subtle bioluminescent cursor aura in screen space
      if (pointerActive && !prefersReducedMotion) {
        const aura = ctx.createRadialGradient(
          mousePxX,
          mousePxY,
          0,
          mousePxX,
          mousePxY,
          230
        );
        aura.addColorStop(0, 'rgba(184, 249, 71, 0.11)');
        aura.addColorStop(0.45, 'rgba(56, 229, 120, 0.045)');
        aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.globalCompositeOperation = 'source-over';
        ctx.fillStyle = aura;
        ctx.fillRect(mousePxX - 230, mousePxY - 230, 460, 460);
      }

      ctx.globalCompositeOperation = 'lighter';

      const fov = Math.min(width, height) * 0.88;
      const cameraZ = 10.6;
      const centerX = width * 0.5 + smoothNormX * 26;
      const centerY = height * 0.5 - smoothNormY * 18;

      const influenceRadius = isSmallViewport ? 125 : 185;
      const influenceRadiusSq = influenceRadius * influenceRadius;
      activeNodes.length = 0;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const i3 = i * 3;
        let x = posA[i3] + (posB[i3] - posA[i3]) * blend;
        let y = posA[i3 + 1] + (posB[i3 + 1] - posA[i3 + 1]) * blend;
        let z = posA[i3 + 2] + (posB[i3 + 2] - posA[i3 + 2]) * blend;

        // Organic ambient drift / terrain ripple
        if (!prefersReducedMotion) {
          if (terrainWeight > 0.05 && i < terrainTotal) {
            y +=
              Math.sin(x * 1.15 + elapsed * 1.7) *
              Math.cos(z * 1.15 + elapsed * 1.25) *
              0.18 *
              terrainWeight;
          } else {
            const phase = i * 0.023;
            x += Math.sin(elapsed * 0.85 + phase) * 0.055;
            y += Math.cos(elapsed * 0.78 + phase * 1.3) * 0.055;
          }
        }

        // Apply 3D Y then X rotation
        const rx = x * cosY + z * sinY;
        const rz1 = -x * sinY + z * cosY;
        const ry = y * cosX - rz1 * sinX;
        const rz = y * sinX + rz1 * cosX;

        const depth = cameraZ - rz;
        if (depth <= 1.2) continue;

        const persp = fov / depth;
        const baseScreenX = centerX + rx * persp;
        const baseScreenY = centerY - ry * persp;

        // Interactive cursor physics (repulsion + swirl ripple when mouse passes over)
        if (pointerActive && !prefersReducedMotion) {
          const curX = baseScreenX + dispX[i];
          const curY = baseScreenY + dispY[i];
          const dx = curX - mousePxX;
          const dy = curY - mousePxY;
          const distSq = dx * dx + dy * dy;

          if (distSq < influenceRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const factor = 1 - dist / influenceRadius;
            const easedForce = factor * factor;
            const nx = dx / dist;
            const ny = dy / dist;

            // Radial push + slight swirl/drag following pointer velocity
            velX[i] += nx * easedForce * 4.4 + mouseVelX * easedForce * 0.16;
            velY[i] += ny * easedForce * 4.4 + mouseVelY * easedForce * 0.16;
            excite[i] = Math.min(1, excite[i] + easedForce * 0.32);
          }
        }

        // Spring back to formation + smooth damping
        velX[i] = (velX[i] - dispX[i] * 0.068) * 0.84;
        velY[i] = (velY[i] - dispY[i] * 0.068) * 0.84;
        dispX[i] += velX[i];
        dispY[i] += velY[i];
        excite[i] *= 0.93;

        const screenX = baseScreenX + dispX[i];
        const screenY = baseScreenY + dispY[i];

        if (screenX < -40 || screenX > width + 40 || screenY < -40 || screenY > height + 40) {
          continue;
        }

        const energy = excite[i];
        if (energy > 0.18 && activeNodes.length < 44) {
          activeNodes.push({ x: screenX, y: screenY, energy });
        }

        const heat = Math.min(1, heatA[i] + (heatB[i] - heatA[i]) * blend + energy * 0.55);
        const spriteIdx =
          heat > 0.82 ? 3 : heat > 0.56 ? 2 : heat > 0.32 ? 1 : 0;

        const pointSize = Math.min(
          26,
          Math.max(4.5, baseSizes[i] * (persp * 0.095) * (1 + energy * 0.65))
        );

        const depthFade = Math.min(1, Math.max(0.22, (15 - depth) / 10));
        ctx.globalAlpha = Math.min(1, (0.38 + heat * 0.52) * depthFade * globalOpacity + energy * 0.35);

        const half = pointSize * 0.5;
        ctx.drawImage(sprites[spriteIdx], screenX - half, screenY - half, pointSize, pointSize);
      }

      // Draw luminous living-web filaments between cursor-excited particles
      if (activeNodes.length > 1 && !prefersReducedMotion) {
        ctx.lineWidth = 0.85;
        for (let a = 0; a < activeNodes.length; a++) {
          const na = activeNodes[a];
          for (let b = a + 1; b < activeNodes.length; b++) {
            const nb = activeNodes[b];
            const ddx = na.x - nb.x;
            const ddy = na.y - nb.y;
            const d2 = ddx * ddx + ddy * ddy;
            if (d2 < 8800) {
              const lineAlpha =
                (1 - Math.sqrt(d2) / 94) * Math.min(na.energy, nb.energy) * 0.42;
              if (lineAlpha > 0.02) {
                ctx.globalAlpha = lineAlpha;
                ctx.strokeStyle = '#b8f947';
                ctx.beginPath();
                ctx.moveTo(na.x, na.y);
                ctx.lineTo(nb.x, nb.y);
                ctx.stroke();
              }
            }
          }
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle radial bioluminescent ambient glow behind the particle field (Trama palette) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 55% at 50% 18%, rgba(56, 229, 120, 0.11), transparent 70%), radial-gradient(ellipse 55% 45% at 78% 58%, rgba(184, 249, 71, 0.065), transparent 72%)',
        }}
      />
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
};

export default TramaParticlesCanvas;
