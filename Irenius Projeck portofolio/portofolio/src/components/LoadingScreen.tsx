import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-background transition-opacity duration-500 ${
        done ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative h-16 w-16">
          <div className="absolute inset-0 rounded-full border-2 border-foreground/10" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-purple border-r-brand-blue animate-spin" />
          <div className="absolute inset-2 rounded-full bg-gradient-brand opacity-40 blur-md" />
        </div>
        <div className="font-display text-sm tracking-[0.3em] text-muted-foreground uppercase">Loading</div>
      </div>
    </div>
  );
}
