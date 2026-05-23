import { useState } from "react";
import { CheckCircle2, XCircle, Key, Copy, Download, Info, RotateCcw, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { toast } from "sonner";
import { ATSScoreGauge } from "./ATSScoreGauge";
import type { AnalysisResult } from "@/lib/ausbildung-analysis";

interface Props {
  result: AnalysisResult;
  onReset: () => void;
}

export function ResultsDashboard({ result, onReset }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.motivationLetter);
    setCopied(true);
    toast.success("Motivationsschreiben kopiert");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([result.motivationLetter], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Motivationsschreiben_${result.jobTitle.replace(/[^a-zA-Z0-9]/g, "_")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Dokument heruntergeladen");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Analyse abgeschlossen</p>
          <h2 className="mt-1 text-2xl font-bold text-foreground">{result.jobTitle}</h2>
          <p className="text-sm text-muted-foreground">bei {result.company}</p>
        </div>
        <Button variant="outline" onClick={onReset}>
          <RotateCcw className="mr-2 h-4 w-4" />
          Neue Analyse
        </Button>
      </div>

      {/* Section 1: ATS Score */}
      <section className="rounded-xl border border-border bg-card p-8 shadow-[var(--shadow-soft)]">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
          <div className="md:flex-1">
            <h3 className="text-xl font-bold text-foreground">ATS-Score</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Bewertung Ihres Lebenslaufs durch automatisierte Bewerbungsmanagement-Systeme (Applicant Tracking System),
              die in deutschen Unternehmen Standard sind.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
              <div className="rounded-md bg-destructive/10 p-2 font-medium text-destructive">&lt; 50: Schwach</div>
              <div className="rounded-md bg-warning/15 p-2 font-medium" style={{ color: "var(--color-warning)" }}>
                50–75: Solide
              </div>
              <div className="rounded-md bg-success/10 p-2 font-medium text-success">&gt; 75: Stark</div>
            </div>
          </div>
          <ATSScoreGauge score={result.atsScore} />
        </div>
      </section>

      {/* Section 2: CV Alignment */}
      <section>
        <h3 className="mb-4 text-xl font-bold text-foreground">CV-Abgleich</h3>
        <div className="grid gap-4 md:grid-cols-3">
          <AlignmentCard
            title="Stärken"
            items={result.strengths}
            icon={<CheckCircle2 className="h-5 w-5" />}
            color="success"
          />
          <AlignmentCard
            title="Schwächen"
            items={result.weaknesses}
            icon={<XCircle className="h-5 w-5" />}
            color="destructive"
          />
          <AlignmentCard
            title="Fehlende Keywords"
            items={result.missingKeywords}
            icon={<Key className="h-5 w-5" />}
            color="warning"
            asBadges
          />
        </div>
      </section>

      {/* Section 3: Improvements Table */}
      <section className="rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
        <div className="border-b border-border p-6">
          <h3 className="text-xl font-bold text-foreground">Optimierungsvorschläge für Ihren Lebenslauf</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Zugeschnitten auf deutsche ATS-Standards und die konkrete Stellenausschreibung.
          </p>
        </div>
        <TooltipProvider delayDuration={150}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/40 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-3">Abschnitt</th>
                  <th className="px-6 py-3">Aktuell</th>
                  <th className="px-6 py-3">Optimiert</th>
                </tr>
              </thead>
              <tbody>
                {result.improvements.map((imp, i) => (
                  <tr key={i} className="border-b border-border last:border-0 align-top">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-foreground">{imp.section}</span>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <button className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-accent hover:bg-accent/20">
                              <Info className="mr-0.5 inline h-3 w-3" />
                              Warum
                            </button>
                          </TooltipTrigger>
                          <TooltipContent side="right" className="max-w-xs">
                            {imp.why}
                          </TooltipContent>
                        </Tooltip>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{imp.current}</td>
                    <td className="px-6 py-4">
                      <div className="rounded-md border-l-2 border-success bg-success/5 p-3 text-foreground">
                        {imp.suggested}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TooltipProvider>
      </section>

      {/* Section 4: Motivation Letter */}
      <section className="rounded-xl border border-border bg-card shadow-[var(--shadow-soft)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-6">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-accent" />
            <h3 className="text-xl font-bold text-foreground">Motivationsschreiben</h3>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent">B2/C1</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleCopy}>
              <Copy className="mr-2 h-4 w-4" />
              {copied ? "Kopiert!" : "Kopieren"}
            </Button>
            <Button size="sm" onClick={handleDownload}>
              <Download className="mr-2 h-4 w-4" />
              Herunterladen
            </Button>
          </div>
        </div>
        <div className="p-8">
          <pre className="whitespace-pre-wrap break-words font-sans text-[15px] leading-relaxed text-foreground">
            {result.motivationLetter}
          </pre>
        </div>
      </section>
    </div>
  );
}

function AlignmentCard({
  title,
  items,
  icon,
  color,
  asBadges,
}: {
  title: string;
  items: string[];
  icon: React.ReactNode;
  color: "success" | "destructive" | "warning";
  asBadges?: boolean;
}) {
  const colorVar = `var(--color-${color})`;
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
      <div className="flex items-center gap-2">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{ backgroundColor: `color-mix(in oklab, ${colorVar} 12%, transparent)`, color: colorVar }}
        >
          {icon}
        </div>
        <h4 className="font-semibold text-foreground">{title}</h4>
        <span className="ml-auto text-xs font-medium text-muted-foreground">{items.length}</span>
      </div>
      {asBadges ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {items.map((item, i) => (
            <span
              key={i}
              className="rounded-md px-2.5 py-1 text-xs font-medium"
              style={{
                backgroundColor: `color-mix(in oklab, ${colorVar} 10%, transparent)`,
                color: colorVar,
              }}
            >
              {item}
            </span>
          ))}
        </div>
      ) : (
        <ul className="mt-4 space-y-2.5">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm leading-relaxed text-foreground">
              <span style={{ color: colorVar }} className="mt-1 flex-shrink-0">
                {color === "success" ? "✓" : "✗"}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
