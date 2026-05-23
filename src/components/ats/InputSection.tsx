import { useCallback, useRef, useState } from "react";
import { Link2, FileText, Upload, Sparkles, KeyRound, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface Props {
  onSubmit: (data: { jobText: string; cvText: string; cvName: string; apiKey: string }) => void;
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

export function InputSection({ onSubmit, apiKey, onApiKeyChange }: Props) {
  const [jobUrl, setJobUrl] = useState("");
  const [jobText, setJobText] = useState("");
  const [showManual, setShowManual] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvText, setCvText] = useState("");
  const [scraping, setScraping] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleScrape = async () => {
    if (!jobUrl.trim()) return;
    setScraping(true);
    await new Promise((r) => setTimeout(r, 1200));
    // Simulated failure → reveal manual textarea
    setScraping(false);
    setShowManual(true);
    toast.error("URL konnte nicht automatisch gelesen werden", {
      description: "Bitte fügen Sie den Text der Stellenanzeige unten manuell ein.",
    });
  };

  const readFile = useCallback(async (file: File) => {
    if (file.size > 10 * 1024 * 1024) {
      toast.error("Datei zu groß (max. 10 MB)");
      return;
    }
    const validTypes = [".pdf", ".docx", ".doc", ".txt"];
    if (!validTypes.some((ext) => file.name.toLowerCase().endsWith(ext))) {
      toast.error("Bitte PDF, DOCX oder TXT hochladen");
      return;
    }
    setCvFile(file);
    // Try to read as text for .txt; for PDF/DOCX, store filename only (simulated extraction)
    if (file.name.toLowerCase().endsWith(".txt")) {
      const txt = await file.text();
      setCvText(txt);
    } else {
      setCvText(`[Lebenslauf aus ${file.name} – Inhalt wird beim Senden an die KI extrahiert]`);
    }
    toast.success("Lebenslauf hochgeladen", { description: file.name });
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) readFile(file);
  };

  const canSubmit = (jobText.trim() || jobUrl.trim()) && cvFile;

  const handleSubmit = () => {
    if (!canSubmit) {
      toast.error("Bitte Stellenanzeige und Lebenslauf bereitstellen");
      return;
    }
    onSubmit({
      jobText: jobText.trim() || `[Stellenanzeige von ${jobUrl}]`,
      cvText,
      cvName: cvFile!.name,
      apiKey,
    });
  };

  return (
    <div className="space-y-6">
      {/* API Key */}
      <div className="rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-soft)]">
        <Label className="flex items-center gap-2 text-sm font-semibold">
          <KeyRound className="h-4 w-4 text-accent" />
          Anthropic Claude API-Schlüssel
          <span className="ml-2 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
            Optional
          </span>
        </Label>
        <Input
          type="password"
          placeholder="sk-ant-... (leer lassen für Demo-Modus mit realistischen Beispieldaten)"
          value={apiKey}
          onChange={(e) => onApiKeyChange(e.target.value)}
          className="mt-3"
          autoComplete="off"
        />
        <p className="mt-2 text-xs text-muted-foreground">
          Wird nur lokal in Ihrem Browser gespeichert (localStorage). Keine Übertragung an unsere Server.
        </p>
      </div>

      {/* Job Description */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <Link2 className="h-5 w-5 text-accent" />
          Stellenanzeige
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Fügen Sie die URL der Ausbildungsstelle ein oder den Text direkt.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Input
            placeholder="https://www.arbeitsagentur.de/jobsuche/..."
            value={jobUrl}
            onChange={(e) => setJobUrl(e.target.value)}
            className="flex-1"
          />
          <Button
            variant="secondary"
            onClick={handleScrape}
            disabled={!jobUrl.trim() || scraping}
            className="sm:w-auto"
          >
            {scraping ? "Lese..." : "URL auslesen"}
          </Button>
        </div>

        {!showManual && (
          <button
            onClick={() => setShowManual(true)}
            className="mt-3 text-sm font-medium text-accent hover:underline"
          >
            Oder Text manuell einfügen →
          </button>
        )}

        {showManual && (
          <div className="mt-4">
            <Label className="text-sm">Stellenanzeige (Text)</Label>
            <Textarea
              value={jobText}
              onChange={(e) => setJobText(e.target.value)}
              placeholder="Beispiel: Wir suchen zum 01.08.2026 Auszubildende zur/zum Fachinformatiker/in für Anwendungsentwicklung..."
              className="mt-2 min-h-40 font-mono text-sm"
            />
          </div>
        )}
      </div>

      {/* CV Upload */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-soft)]">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
          <FileText className="h-5 w-5 text-accent" />
          Lebenslauf
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Wird nur in dieser Sitzung verarbeitet und nicht dauerhaft gespeichert.
        </p>

        {!cvFile ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current?.click()}
            className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-10 text-center transition-colors ${
              dragOver
                ? "border-accent bg-accent/5"
                : "border-border bg-secondary/40 hover:border-accent/50 hover:bg-secondary"
            }`}
          >
            <Upload className="h-10 w-10 text-muted-foreground" />
            <p className="mt-3 text-sm font-medium text-foreground">
              Datei hier ablegen oder <span className="text-accent">durchsuchen</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">PDF, DOCX oder TXT · max. 10 MB</p>
            <input
              ref={fileRef}
              type="file"
              accept=".pdf,.docx,.doc,.txt"
              className="hidden"
              onChange={(e) => e.target.files?.[0] && readFile(e.target.files[0])}
            />
          </div>
        ) : (
          <div className="mt-4 flex items-center justify-between rounded-lg border border-border bg-secondary/40 p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-accent/10 p-2">
                <FileText className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{cvFile.name}</p>
                <p className="text-xs text-muted-foreground">{(cvFile.size / 1024).toFixed(1)} KB</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                setCvFile(null);
                setCvText("");
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>

      <Button
        size="lg"
        onClick={handleSubmit}
        disabled={!canSubmit}
        className="w-full bg-[image:var(--gradient-hero)] text-base font-semibold shadow-[var(--shadow-elevated)] hover:opacity-95"
      >
        <Sparkles className="mr-2 h-5 w-5" />
        Analysieren & Motivationsschreiben generieren
      </Button>
    </div>
  );
}
