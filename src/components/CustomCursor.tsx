import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let ringX = targetX;
    let ringY = targetY;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setIsVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const interactiveEl = target?.closest('a, button, [data-cursor], input, textarea, select') as HTMLElement | null;
      setIsInteractive(Boolean(interactiveEl));
      setHoverLabel(interactiveEl?.getAttribute('data-cursor-label') || null);
    };

    const handleLeave = () => {
      setIsVisible(false);
    };

    const animate = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    rafId = requestAnimationFrame(animate);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] hidden transition-opacity duration-200 md:block ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          hoverLabel
            ? 'h-20 w-20 border-[#D5FF3F] bg-[#D5FF3F] text-[#101010]'
            : isInteractive
              ? 'h-11 w-11 border-[#D5FF3F] bg-[#D5FF3F]/15'
              : 'h-8 w-8 border-[#D5FF3F]/75 bg-transparent'
        }`}
      >
        {hoverLabel ? (
          <span className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#101010]">
            {hoverLabel}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-2 w-2 rounded-full bg-[#D5FF3F] transition-opacity duration-150 ${
          hoverLabel ? 'opacity-0' : 'opacity-100'
        }`}
      />
    </div>
  );
}
