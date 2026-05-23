// Mock data generators with realistic German Ausbildung content

export interface AnalysisResult {
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  missingKeywords: string[];
  improvements: { section: string; current: string; suggested: string; why: string }[];
  motivationLetter: string;
  jobTitle: string;
  company: string;
}

export function generateMockAnalysis(jobText: string, cvName: string): AnalysisResult {
  // Extract a plausible job title / company from text
  const titleMatch = jobText.match(/Ausbildung\s+(?:zur?\s+|als\s+)?([A-ZÄÖÜ][\wäöüß\s-]{3,60})/);
  const jobTitle = titleMatch ? titleMatch[1].trim().split("\n")[0] : "Fachinformatiker/in für Anwendungsentwicklung";
  const company = (jobText.match(/(?:bei|@)\s+([A-ZÄÖÜ][\w&\s.-]{2,40})/)?.[1] || "Muster AG").trim();

  return {
    atsScore: 78,
    jobTitle,
    company,
    strengths: [
      "Relevante Schulabschlüsse (Mittlere Reife mit gutem Notendurchschnitt) sind klar aufgeführt",
      "Praktische Erfahrungen durch Schülerpraktikum im technischen Bereich nachgewiesen",
      "Sprachkenntnisse (Deutsch C1, Englisch B2) entsprechen den Anforderungen",
      "Soft Skills wie Teamfähigkeit und Lernbereitschaft werden mit Beispielen belegt",
      "Strukturierter, übersichtlicher Aufbau im klassischen tabellarischen Format",
    ],
    weaknesses: [
      "Keine messbaren Erfolge oder konkreten Projektbeispiele genannt",
      "EDV-Kenntnisse zu allgemein – spezifische Tools und Versionen fehlen",
      "Hobbys und Interessen wirken generisch und nicht auf die Stelle bezogen",
      "Lebenslauf länger als zwei DIN A4 Seiten – für Ausbildung unüblich",
    ],
    missingKeywords: [
      "Microsoft Office 365",
      "Kundenorientierung",
      "Eigeninitiative",
      "MINT-Fächer",
      "Schichtbereitschaft",
      "Führerschein Klasse B",
      "Erste-Hilfe-Kurs",
    ],
    improvements: [
      {
        section: "Persönliche Daten",
        current: "Max Mustermann, geboren 15.03.2006, ledig, deutsch",
        suggested: "Max Mustermann · geb. 15.03.2006 in Berlin · Musterstraße 1, 10115 Berlin · +49 151 12345678 · max.mustermann@email.de",
        why: "Vollständige Kontaktdaten erhöhen die ATS-Lesbarkeit und entsprechen DIN 5008.",
      },
      {
        section: "Schulbildung",
        current: "2018–2024 Realschule Berlin, Mittlere Reife",
        suggested: "08/2018 – 06/2024 · Realschule Berlin-Mitte · Mittlere Reife (Notendurchschnitt 2,1) · Leistungskurse: Mathematik, Informatik",
        why: "Konkrete Zeiträume, Noten und Schwerpunktfächer werden von ATS-Systemen gezielt erfasst.",
      },
      {
        section: "Praktische Erfahrungen",
        current: "Praktikum bei einer IT-Firma, 2 Wochen",
        suggested: "03/2023 (2 Wochen) · Schülerpraktikum · TechSolutions GmbH, Berlin · Mitwirkung im 1st-Level-Support, Installation von Windows-Arbeitsplätzen, erste Erfahrungen mit Active Directory",
        why: "Quantifizierte Aufgaben mit Fachbegriffen matchen direkt mit den Stellenanforderungen.",
      },
      {
        section: "EDV-Kenntnisse",
        current: "Gute PC-Kenntnisse",
        suggested: "Microsoft Office 365 (Word, Excel, PowerPoint) · Grundkenntnisse Python und HTML/CSS · Windows 11 & macOS · Erste Berührungspunkte mit Git",
        why: "Spezifische Tools sind harte ATS-Keywords – allgemeine Aussagen werden ignoriert.",
      },
      {
        section: "Sprachen",
        current: "Deutsch, Englisch",
        suggested: "Deutsch (Muttersprache, C2) · Englisch (verhandlungssicher, B2 – Cambridge Certificate) · Französisch (Grundkenntnisse, A2)",
        why: "Sprachniveaus nach GER sind in Deutschland Standard und werden gezielt gesucht.",
      },
      {
        section: "Soft Skills",
        current: "Teamfähig, zuverlässig, motiviert",
        suggested: "Teamfähigkeit (4 Jahre Fußballverein, Mannschaftskapitän) · Eigeninitiative (organisierte Schul-IT-AG) · Belastbarkeit (Nebenjob neben Schule)",
        why: "Soft Skills mit konkreten Belegen wirken glaubwürdig und werden positiv bewertet.",
      },
    ],
    motivationLetter: `Max Mustermann
Musterstraße 1
10115 Berlin
max.mustermann@email.de · +49 151 12345678

${company}
Personalabteilung
Beispielweg 10
10117 Berlin

Berlin, ${new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" })}

Bewerbung um einen Ausbildungsplatz als ${jobTitle} – Ausbildungsbeginn 01.08.${new Date().getFullYear() + 1}

Sehr geehrte Damen und Herren,

mit großem Interesse habe ich Ihre Stellenanzeige für eine Ausbildung als ${jobTitle} gelesen. Die ${company} hat mich besonders durch ihr starkes Engagement in der Nachwuchsförderung und ihren modernen Ausbildungsansatz überzeugt. Daher bewerbe ich mich hiermit um einen Ausbildungsplatz in Ihrem Unternehmen.

Bereits während meiner Schulzeit an der Realschule Berlin-Mitte habe ich meine Begeisterung für technische Zusammenhänge und strukturiertes Arbeiten entdeckt. In meinen Leistungskursen Mathematik und Informatik konnte ich diese Interessen vertiefen und schloss meine Mittlere Reife mit einem Notendurchschnitt von 2,1 ab. Ein zweiwöchiges Schülerpraktikum bei der TechSolutions GmbH bestätigte meinen Berufswunsch: Dort unterstützte ich den 1st-Level-Support, half bei der Installation von Windows-Arbeitsplätzen und erhielt erste Einblicke in das Active Directory.

Neben meinen schulischen und praktischen Erfahrungen zeichnen mich Eigeninitiative und Teamfähigkeit aus. Als Kapitän meiner Fußballmannschaft habe ich gelernt, Verantwortung zu übernehmen und gemeinsam mit anderen Ziele zu erreichen. In der Schul-IT-AG, die ich mitbegründet habe, konnte ich zudem meine Begeisterung für Technik an jüngere Schülerinnen und Schüler weitergeben. Mein Nebenjob im Einzelhandel hat mich darüber hinaus zuverlässig und belastbar gemacht.

An der Ausbildung bei ${company} reizt mich besonders die Kombination aus fundierter theoretischer Ausbildung und der Möglichkeit, früh an realen Projekten mitzuwirken. Ich bin überzeugt, dass ich mit meiner Lernbereitschaft, meinem technischen Verständnis und meiner aufgeschlossenen Art einen wertvollen Beitrag in Ihrem Team leisten kann.

Über die Einladung zu einem persönlichen Vorstellungsgespräch freue ich mich sehr.

Mit freundlichen Grüßen

Max Mustermann`,
  };
}

export async function callClaudeAPI(apiKey: string, jobText: string, cvText: string): Promise<AnalysisResult> {
  const prompt = `Du bist ein Experte für deutsche Bewerbungen und Ausbildungsplätze. Analysiere den folgenden Lebenslauf gegen die Stellenausschreibung.

STELLENAUSSCHREIBUNG:
${jobText}

LEBENSLAUF:
${cvText}

Antworte ausschließlich mit einem JSON-Objekt in folgender Struktur (keine Markdown-Codeblöcke, nur reines JSON):
{
  "atsScore": <Zahl 0-100>,
  "jobTitle": "<Berufsbezeichnung>",
  "company": "<Firmenname>",
  "strengths": ["...", "...", "..."],
  "weaknesses": ["...", "...", "..."],
  "missingKeywords": ["...", "..."],
  "improvements": [{"section":"...","current":"...","suggested":"...","why":"..."}],
  "motivationLetter": "<Vollständiges Motivationsschreiben in B2/C1 Deutsch mit Anrede, Einleitung, Hauptteil, Schluss und Unterschrift, mit \\n für Zeilenumbrüche>"
}`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "content-type": "application/json",
      "anthropic-dangerous-direct-browser-access": "true",
    },
    body: JSON.stringify({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 4096,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Claude API Fehler (${res.status}): ${errText}`);
  }

  const data = await res.json();
  const text: string = data.content?.[0]?.text ?? "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Antwort der KI konnte nicht geparst werden.");
  return JSON.parse(jsonMatch[0]) as AnalysisResult;
}
