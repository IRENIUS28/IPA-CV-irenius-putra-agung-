import { useEffect, useState } from "react";

export function ParticleBackground() {
  const [particles, setParticles] = useState<{ x: number; y: number; size: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    const arr = Array.from({ length: 40 }).map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 8,
      duration: Math.random() * 10 + 8,
    }));
    setParticles(arr);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-brand-purple/20 blur-3xl animate-blob" />
      <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-brand-blue/20 blur-3xl animate-blob" style={{ animationDelay: "4s" }} />
      <div className="absolute top-1/2 left-1/2 h-72 w-72 rounded-full bg-brand-glow/10 blur-3xl animate-blob" style={{ animationDelay: "8s" }} />
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-foreground/40"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
            opacity: 0.4,
          }}
        />
      ))}
    </div>
  );
}
