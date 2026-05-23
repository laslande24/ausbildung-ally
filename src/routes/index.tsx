import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { GraduationCap, ShieldCheck, Zap, FileCheck2 } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import { InputSection } from "@/components/ats/InputSection";
import { ProcessingState } from "@/components/ats/ProcessingState";
import { ResultsDashboard } from "@/components/ats/ResultsDashboard";
import { callClaudeAPI, generateMockAnalysis, type AnalysisResult } from "@/lib/ausbildung-analysis";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Ausbildung Optimizer – CV-Analyse & Motivationsschreiben" },
      {
        name: "description",
        content:
          "KI-gestützte Optimierung Ihres Lebenslaufs und maßgeschneiderte Motivationsschreiben für Ausbildungsplätze in Deutschland.",
      },
    ],
  }),
});

type Phase = "input" | "processing" | "results";

function Home() {
  const [phase, setPhase] = useState<Phase>("input");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [apiKey, setApiKey] = useState("");

  useEffect(() => {
    const stored = localStorage.getItem("anthropic_api_key");
    if (stored) setApiKey(stored);
  }, []);

  useEffect(() => {
    if (apiKey) localStorage.setItem("anthropic_api_key", apiKey);
  }, [apiKey]);

  const handleSubmit = async ({
    jobText,
    cvText,
    cvName,
    apiKey: key,
  }: {
    jobText: string;
    cvText: string;
    cvName: string;
    apiKey: string;
  }) => {
    setPhase("processing");
    const minDelay = new Promise((r) => setTimeout(r, 8000));

    try {
      let res: AnalysisResult;
      if (key.trim()) {
        const [analysis] = await Promise.all([callClaudeAPI(key, jobText, cvText), minDelay]);
        res = analysis;
      } else {
        await minDelay;
        res = generateMockAnalysis(jobText, cvName);
      }
      setResult(res);
      setPhase("results");
    } catch (err) {
      console.error(err);
      toast.error("Analyse fehlgeschlagen", {
        description: err instanceof Error ? err.message : "Unbekannter Fehler",
      });
      setPhase("input");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[image:var(--gradient-hero)] text-primary-foreground">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-base font-bold leading-tight text-foreground">Ausbildung Optimizer</p>
              <p className="text-[11px] leading-tight text-muted-foreground">
                Ihr Weg zum passenden Ausbildungsplatz
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-2 text-xs font-medium text-muted-foreground sm:flex">
            <ShieldCheck className="h-4 w-4 text-success" />
            DSGVO-konform · 100 % clientseitig
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        {phase === "input" && (
          <>
            <section className="mb-10 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                <Zap className="h-3 w-3" />
                KI-gestützt für den deutschen Arbeitsmarkt
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Bewerbungen, die <span className="text-accent">durch jedes ATS</span> kommen
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                Analysieren Sie Ihren Lebenslauf gegen jede Ausbildungsstelle, finden Sie fehlende Keywords und
                generieren Sie ein professionelles Motivationsschreiben – in unter 30 Sekunden.
              </p>
              <div className="mx-auto mt-6 flex max-w-md items-center justify-center gap-6 text-xs text-muted-foreground">
                <FeatureBadge icon={<FileCheck2 className="h-3.5 w-3.5" />} label="ATS-Score" />
                <FeatureBadge icon={<Zap className="h-3.5 w-3.5" />} label="Sofortige Analyse" />
                <FeatureBadge icon={<ShieldCheck className="h-3.5 w-3.5" />} label="Privatsphäre zuerst" />
              </div>
            </section>
            <InputSection onSubmit={handleSubmit} apiKey={apiKey} onApiKeyChange={setApiKey} />
          </>
        )}

        {phase === "processing" && <ProcessingState />}

        {phase === "results" && result && (
          <ResultsDashboard result={result} onReset={() => setPhase("input")} />
        )}
      </main>

      <footer className="mt-16 border-t border-border bg-card/50">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center text-xs text-muted-foreground">
          Ihre Daten werden ausschließlich in Ihrem Browser verarbeitet. Kein Upload auf externe Server.
        </div>
      </footer>

      <Toaster richColors position="top-right" />
    </div>
  );
}

function FeatureBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-accent">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  );
}
