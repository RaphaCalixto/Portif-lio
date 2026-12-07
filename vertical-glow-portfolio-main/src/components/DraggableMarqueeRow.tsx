import React, { useEffect, useRef } from 'react';

interface DraggableMarqueeRowProps {
  /** Base auto-scroll speed in pixels per second. Positive moves right, negative moves left. */
  speed: number;
  children: React.ReactNode;
  className?: string;
}

export const DraggableMarqueeRow: React.FC<DraggableMarqueeRowProps> = ({
  speed,
  children,
  className = '',
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstCopyRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef({
    offsetX: 0,
    setWidth: 0,
    isHovered: false,
    isDragging: false,
    pointerId: -1,
    lastPointerX: 0,
    lastMoveTime: 0,
    /** Current horizontal velocity in px/sec */
    velocity: speed,
    /** Measured instantaneous drag velocity in px/sec */
    dragVelocity: 0,
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const firstCopy = firstCopyRef.current;
    if (!viewport || !track || !firstCopy) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = stateRef.current;
    st.velocity = prefersReducedMotion ? 0 : speed;

    const measure = () => {
      const w = firstCopy.offsetWidth;
      if (w > 0) {
        st.setWidth = w;
        // Initialize offset cleanly inside [-w, 0)
        if (st.offsetX === 0) {
          st.offsetX = -w;
        }
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(firstCopy);

    const wrapOffset = () => {
      const w = st.setWidth;
      if (w <= 0) return;
      st.offsetX = (((st.offsetX % w) + w) % w) - w;
    };

    const applyTransform = () => {
      track.style.transform = `translate3d(${st.offsetX}px, 0, 0)`;
    };

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!st.isDragging) {
        const targetAuto = prefersReducedMotion || st.isHovered ? 0 : speed;

        if (prefersReducedMotion) {
          st.velocity = 0;
        } else if (st.isHovered) {
          // While hovered: let fling momentum coast naturally to a gentle stop
          const friction = Math.pow(0.935, dt * 60);
          st.velocity *= friction;
          if (Math.abs(st.velocity) < 1.5) {
            st.velocity = 0;
          }
        } else {
          // Not hovered: decay any extra fling momentum smoothly back into steady auto-scroll
          const diff = st.velocity - targetAuto;
          if (Math.abs(diff) > 1.5) {
            const decay = Math.pow(0.94, dt * 60);
            st.velocity = targetAuto + diff * decay;
          } else {
            st.velocity = targetAuto;
          }
        }

        if (st.velocity !== 0) {
          st.offsetX += st.velocity * dt;
          wrapOffset();
          applyTransform();
        }
      }
    };

    rafId = requestAnimationFrame(tick);

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      st.isDragging = true;
      st.pointerId = e.pointerId;
      st.lastPointerX = e.clientX;
      st.lastMoveTime = performance.now();
      st.dragVelocity = 0;
      st.velocity = 0;

      viewport.setPointerCapture(e.pointerId);
      viewport.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!st.isDragging || e.pointerId !== st.pointerId) return;

      const now = performance.now();
      const dx = e.clientX - st.lastPointerX;
      const dtMs = Math.max(4, now - st.lastMoveTime);

      // 1:1 direct tracking — no spring, no lag
      st.offsetX += dx;
      wrapOffset();
      applyTransform();

      // Smoothed instantaneous velocity (px/s)
      const instantV = (dx / dtMs) * 1000;
      st.dragVelocity = st.dragVelocity * 0.45 + instantV * 0.55;

      st.lastPointerX = e.clientX;
      st.lastMoveTime = now;
    };

    const finishDrag = (e: PointerEvent) => {
      if (!st.isDragging || e.pointerId !== st.pointerId) return;
      st.isDragging = false;
      st.pointerId = -1;
      viewport.style.cursor = 'grab';

      try {
        if (viewport.hasPointerCapture(e.pointerId)) {
          viewport.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore if capture was already released
      }

      if (prefersReducedMotion) {
        st.velocity = 0;
        return;
      }

      // If pointer paused before release (> 90ms idle), damp fling velocity
      const idleMs = performance.now() - st.lastMoveTime;
      const flingScale = idleMs > 90 ? 0.15 : 1.15;
      const clampedVelocity = Math.max(-2800, Math.min(2800, st.dragVelocity * flingScale));
      st.velocity = clampedVelocity;
    };

    const onPointerEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        st.isHovered = true;
      }
    };

    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        st.isHovered = false;
      }
    };

    const onWheel = (e: WheelEvent) => {
      // Allow horizontal trackpad swipes / Shift+wheel to glide the row smoothly
      const horizontalDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
      if (Math.abs(horizontalDelta) > 0.5) {
        e.preventDefault();
        st.offsetX -= horizontalDelta * 1.15;
        wrapOffset();
        applyTransform();
        if (!prefersReducedMotion) {
          st.velocity = Math.max(-2200, Math.min(2200, -horizontalDelta * 10));
        }
      }
    };

    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', finishDrag);
    viewport.addEventListener('pointercancel', finishDrag);
    viewport.addEventListener('pointerenter', onPointerEnter);
    viewport.addEventListener('pointerleave', onPointerLeave);
    viewport.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      viewport.removeEventListener('pointerdown', onPointerDown);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerup', finishDrag);
      viewport.removeEventListener('pointercancel', finishDrag);
      viewport.removeEventListener('pointerenter', onPointerEnter);
      viewport.removeEventListener('pointerleave', onPointerLeave);
      viewport.removeEventListener('wheel', onWheel);
    };
  }, [speed]);

  return (
    <div
      ref={viewportRef}
      className={`stack-marquee-mask overflow-hidden select-none touch-pan-y cursor-grab ${className}`}
      style={{ WebkitUserSelect: 'none' }}
    >
      <div
        ref={trackRef}
        className="flex w-max will-change-transform"
        onDragStart={(e) => e.preventDefault()}
      >
        <div ref={firstCopyRef} className="flex items-stretch gap-3 pr-3 shrink-0">
          {children}
        </div>
        <div aria-hidden="true" className="flex items-stretch gap-3 pr-3 shrink-0">
          {children}
        </div>
        <div aria-hidden="true" className="flex items-stretch gap-3 pr-3 shrink-0">
          {children}
        </div>
      </div>
    </div>
  );
};

export default DraggableMarqueeRow;
