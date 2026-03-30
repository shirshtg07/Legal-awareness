# Legal Awareness for Common Citizens in India

A modern, responsive, beginner-friendly static website that explains **rights** and **legal procedures** in simple **Hindi + English mix**, with practical step-by-step guidance.

## Pages

- `index.html` — Homepage (tagline, quick actions, downloads)
- `rights.html` — Know Your Rights (filters + “What to do” steps)
- `complaint-guide.html` — FIR / Cyber complaint / Consumer complaint (step-by-step + mock UI)
- `cyber-help.html` — Cyber crime help (1930, immediate steps, types)
- `legal-terms.html` — Legal terms dictionary (search + category filters)
- `faq.html` — FAQ accordion + Ask-a-Question form + simple chatbot UI

## How to run locally

Because the site uses ES Modules (`<script type="module">`), open it through a local server (not `file://`).

### Option A: Python (recommended)

From this folder:

```bash
cd /Users/shirshanand/AWARENESS
python3 -m http.server 8000
```

Then open:

- `http://localhost:8000/index.html`

### Option B: VS Code Live Server

Install the **Live Server** extension and run “Open with Live Server” on `index.html`.

## Downloadable PDF guides

- `assets/pdf/fir-guide.pdf`
- `assets/pdf/cyber-guide.pdf`
- `assets/pdf/consumer-guide.pdf`

## Accessibility & UX

- Large buttons + readable fonts (elder-friendly)
- Mobile-first layout
- “Emergency Help / आपात मदद” button always visible
- Optional “Listen / सुनें” buttons use browser Text-to-Speech (SpeechSynthesis)

## Customize content

Most content lives in `js/data.js`. Add more rights, terms, FAQs, and steps there; the UI auto-renders.

> Note: Video sections are placeholders. Replace with your own short Hindi/English explainers (YouTube embeds or hosted videos).
