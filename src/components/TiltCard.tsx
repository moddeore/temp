import { useState, type MouseEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  glowOnHover?: boolean;
  tiltAmount?: number;
  onClick?: () => void;
}

export function TiltCard({
  children,
  className = '',
  glowOnHover = true,
  tiltAmount = 0,
  onClick,
}: TiltCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!hovered || tiltAmount === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      x: ((py - cy) / cy) * -tiltAmount,
      y: ((px - cx) / cx) * tiltAmount,
    });
  };

  return (
    <div
      className={`perspective relative rounded-xl overflow-hidden backdrop-blur-sm bg-white/[0.04] border border-white/10 ${
        glowOnHover ? 'transition-all duration-300 hover:shadow-xl hover:shadow-primary/5' : ''
      } ${className}`}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ x: 0, y: 0 });
      }}
      onClick={onClick}
      style={{
        transform: tiltAmount === 0 ? 'none' : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: hovered ? 'none' : 'transform 0.5s ease-out',
      }}
    >
      {glowOnHover && hovered && tiltAmount > 0 && (
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${tilt.y * 10 + 50}% ${tilt.x * 10 + 50}%, rgba(var(--primary-rgb), 0.4), transparent 55%)`,
          }}
        />
      )}
      <div className="preserve-3d backface-hidden p-6 h-full">{children}</div>
    </div>
  );
}
