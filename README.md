# RxTruth — An Open Agentic Web for Safer Prescription Decisions

RxTruth coordinates specialist AI agents over open public clinical and pricing datasets to make prescription information clear, verifiable, and transparent.

## Core Capabilities

1. **Prescription Decoder** – Identifies medicines, active salts, and brand/generic equivalents using **NIH RxNav**.
2. **Drug Safety Check** – Screens for drug-drug interactions, duplicate active ingredients, and Narrow Therapeutic Index (**NTI**) alerts.
3. **Price Comparison** – Compares brand and generic medicine pricing using official **CMS NADAC** benchmarks.
4. **Pharmacy Discovery** – Locates nearby community pharmacies using **OpenStreetMap**.
5. **FDA Safety Information** – Surfaces relevant drug recalls and safety notices from **OpenFDA**.
6. **Multi-Agent AI** – Coordinates specialist agents to analyze prescription-related information in one unified view.

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4
- **Animations & Smooth Scroll:** Framer Motion, Lenis
- **Icons:** Lucide React

## Local Development

```bash
npm install
npm run dev
```

## Lint & Production Build

```bash
npm run lint
npm run build
```
