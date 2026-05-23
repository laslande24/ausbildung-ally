import { useEffect, useState } from "react";
import { FileText, Globe, Brain, Sparkles, Check } from "lucide-react";

const steps = [
  { icon: FileText, label: "Lebenslauf wird gelesen..." },
  { icon: Globe, label: "Stellenanzeige wird analysiert..." },
  { icon: Brain, label: "KI gleicht Profil mit Anforderungen ab..." },
  { icon: Sparkles, label: "Motivationsschreiben wird formuliert..." },
];

export function ProcessingState() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((c) => (c < steps.length - 1 ? c + 1 : c));
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl border border-border bg-card p-10 shadow-[var(--shadow-elevated)]">
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <div className="h-20 w-20 animate-spin rounded-full border-4 border-secondary border-t-accent" />
          <Sparkles className="absolute inset-0 m-auto h-7 w-7 text-accent" />
        </div>
        <h3 className="mt-6 text-xl font-semibold text-foreground">Analyse läuft</h3>
        <p className="mt-1 text-sm text-muted-foreground">Dies dauert in der Regel 10–20 Sekunden.</p>
      </div>

      <div className="mt-8 space-y-3">
        {steps.map((s, i) => {
          const Icon = s.icon;
          const done = i < current;
          const active = i === current;
          return (
            <div
              key={i}
              className={`flex items-center gap-3 rounded-lg border p-3 transition-all ${
                active
                  ? "border-accent/30 bg-accent/5"
                  : done
                  ? "border-success/20 bg-success/5"
                  : "border-border bg-secondary/30 opacity-60"
              }`}
            >
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-md ${
                  done
                    ? "bg-success text-success-foreground"
                    : active
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {done ? <Check className="h-5 w-5" /> : <Icon className={`h-5 w-5 ${active ? "animate-pulse" : ""}`} />}
              </div>
              <span
                className={`text-sm font-medium ${
                  active ? "text-foreground" : done ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
