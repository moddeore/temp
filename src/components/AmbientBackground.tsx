import { useEffect, useMemo, useState } from 'react';

export function AmbientBackground() {
  const [mouse, setMouse] = useState({ x: -500, y: -500 });
  const [scrollY, setScrollY] = useState(0);

  const particles = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        top: `${(i * 37) % 100}%`,
        left: `${(i * 53 + 11) % 100}%`,
        opacity: 0.18 + ((i * 19) % 45) / 100,
        delay: `${(i * 0.4) % 3.5}s`,
      })),
    []
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY });
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl bg-primary"
        style={{
          transform: `translate(${mouse.x - 192}px, ${mouse.y - 192}px)`,
          transition: 'transform 0.22s ease-out',
        }}
      />
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse-subtle"
          style={{
            top: p.top,
            left: p.left,
            opacity: p.opacity,
            animationDelay: p.delay,
          }}
        />
      ))}
      <div
        className="absolute w-72 h-72 rounded-full opacity-10 blur-3xl bg-accent"
        style={{
          top: '10%',
          right: '5%',
          transform: `translateY(${scrollY * 0.08}px)`,
        }}
      />
      <div
        className="absolute w-72 h-72 rounded-full opacity-10 blur-3xl bg-primary"
        style={{
          bottom: '5%',
          left: '10%',
          transform: `translateY(${-scrollY * 0.05}px)`,
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:64px_64px]" />
    </div>
  );
}
