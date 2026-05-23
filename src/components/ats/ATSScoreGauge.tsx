import { useEffect, useState } from "react";

interface Props {
  score: number;
}

export function ATSScoreGauge({ score }: Props) {
  const [animated, setAnimated] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const dur = 1200;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setAnimated(Math.round(score * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const radius = 90;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  const color =
    score < 50 ? "var(--color-destructive)" : score < 75 ? "var(--color-warning)" : "var(--color-success)";
  const label = score < 50 ? "Verbesserung nötig" : score < 75 ? "Solide Basis" : "Sehr gut";

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg width="220" height="220" className="-rotate-90">
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke="var(--color-muted)"
            strokeWidth="14"
          />
          <circle
            cx="110"
            cy="110"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke 0.3s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold tracking-tight text-foreground tabular-nums">{animated}</span>
          <span className="text-sm font-medium text-muted-foreground">von 100</span>
        </div>
      </div>
      <div
        className="rounded-full px-4 py-1.5 text-sm font-semibold"
        style={{ backgroundColor: `color-mix(in oklab, ${color} 15%, transparent)`, color }}
      >
        {label}
      </div>
    </div>
  );
}
