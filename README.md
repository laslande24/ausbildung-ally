# 🎓 Ausbildung Optimizer

> KI-gestützte Analyse deines Lebenslaufs gegen Ausbildungsangebote in Deutschland —
> mit automatischer ATS-Bewertung und Motivationsschreiben-Generator.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Fonctionnalités

- 📋 **ATS Score** — évalue la compatibilité de ton CV avec l'offre (0–100)
- 🔍 **Mots-clés manquants** — identifie ce qui manque pour passer les filtres ATS
- 💡 **Suggestions par section** — formation, compétences, langues, soft skills…
- ✉️ **Motivationsschreiben automatique** — lettre personnalisée en allemand B2/C1
- 🔒 **100 % côté client** — aucune donnée envoyée à nos serveurs, tout reste dans ton navigateur

---

## 🚀 Démo rapide (sans clé API)

L'application fonctionne **sans clé API** en mode démonstration :

1. Clone le repo et lance l'app en local
2. Colle le texte d'une offre d'Ausbildung
3. Uploade ton CV (PDF, DOCX ou TXT)
4. Clique sur **Analysieren** → résultats d'exemple réalistes instantanément

> ⚠️ En mode démo, les résultats sont des données fixes d'exemple.
> Pour une analyse réelle et personnalisée, une clé API Claude est nécessaire (voir ci-dessous).

---

## 🤖 Mode IA (avec clé API Claude)

Pour une analyse vraiment personnalisée :

1. Crée un compte sur [console.anthropic.com](https://console.anthropic.com)
2. Génère une clé API (`sk-ant-...`)
3. Colle-la dans le champ **"Anthropic Claude API-Schlüssel"** dans l'app
4. La clé est sauvegardée uniquement dans ton `localStorage` — elle ne quitte jamais ton navigateur

> 💡 L'appel API est effectué directement depuis le navigateur vers `api.anthropic.com`.
> Aucun backend intermédiaire n'est impliqué.

### ⚠️ Limitation connue — Extraction PDF/DOCX

Actuellement, pour les fichiers `.pdf` et `.docx`, **le contenu n'est pas extrait côté client**.
Seul le nom du fichier est transmis à l'IA. Pour de meilleurs résultats :

- Utilise un fichier **`.txt`**, ou
- Copie-colle le texte de ton CV directement dans l'offre

_L'extraction native PDF/DOCX est prévue dans une prochaine version._

---

## 🛠️ Installation locale

### Prérequis

- [Node.js](https://nodejs.org) ≥ 18 ou [Bun](https://bun.sh)

### Étapes

```bash
# Cloner le dépôt
git clone https://github.com/laslande24/ausbildung-ally-07.git
cd ausbildung-ally-07

# Installer les dépendances
npm install
# ou avec Bun :
bun install

# Lancer en développement
npm run dev
# ou :
bun run dev
```

L'app sera disponible sur `http://localhost:3000`.

---

## 📁 Structure du projet

```
ausbildung-ally/
├── src/
│   ├── components/
│   │   ├── ats/              # Composants métier (InputSection, ResultsDashboard…)
│   │   └── ui/               # Composants shadcn/ui
│   ├── lib/
│   │   └── ausbildung-analysis.ts  # Logique d'analyse + appel API Claude
│   ├── routes/
│   │   ├── __root.tsx        # Layout racine (HTML shell, providers)
│   │   └── index.tsx         # Page principale
│   └── styles.css            # Thème Tailwind global
├── vite.config.ts
├── tsconfig.json
└── wrangler.jsonc            # Config Cloudflare Workers (déploiement optionnel)
```

---

## 🧰 Stack technique

| Technologie                      | Rôle                    |
| -------------------------------- | ----------------------- |
| React 19 + TypeScript            | UI et logique frontend  |
| TanStack Start + TanStack Router | Framework SSR / routing |
| Tailwind CSS v4 + shadcn/ui      | Styles et composants    |
| Claude API (Anthropic)           | Analyse IA du CV        |
| Cloudflare Workers (optionnel)   | Déploiement edge        |
| Vite 7                           | Bundler / dev server    |

---

## ☁️ Déploiement (optionnel — Cloudflare Workers)

```bash
npm run build
npx wrangler deploy
```

---

## 📄 Licence

MIT — libre d'utilisation, de modification et de distribution.

---

_Projet généré avec [Lovable](https://lovable.dev) · Amélioré et publié par [laslande24](https://github.com/laslande24)_
