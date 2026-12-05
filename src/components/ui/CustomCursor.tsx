import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<'default' | 'pointer' | 'view'>('default');

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [data-cursor]');
      if (interactive) {
        const customType = interactive.getAttribute('data-cursor');
        setVariant(customType === 'view' ? 'view' : 'pointer');
      } else {
        setVariant('default');
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[90] pointer-events-none rounded-full transition-[width,height,border-color,background-color] duration-150 ${
          variant === 'view'
            ? 'w-16 h-16 border border-[#A3E635] bg-[#A3E635]/15'
            : variant === 'pointer'
              ? 'w-11 h-11 border border-[#8B5CF6] bg-[#8B5CF6]/15'
              : 'w-8 h-8 border border-white/50 mix-blend-difference'
        }`}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[91] pointer-events-none rounded-full transition-[width,height,background-color] duration-150 ${
          variant === 'view'
            ? 'w-2 h-2 bg-[#A3E635]'
            : variant === 'pointer'
              ? 'w-2 h-2 bg-[#8B5CF6]'
              : 'w-2 h-2 bg-white mix-blend-difference'
        }`}
      />
    </>
  );
}
