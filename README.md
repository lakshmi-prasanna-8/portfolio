# Lakshmi Prasanna Valdas — AI/ML Engineer Portfolio

[View the portfolio](https://lakshmi-prasanna-8.github.io/portfolio/)

AI/ML Engineer with 3+ years of experience building production-grade machine learning systems in healthcare, financial services and enterprise technology.

## Highlights
- Current experience: Cigna Healthcare — Agentic AI prior authorization, healthcare policy RAG, streaming claims fraud detection, clinical NLP, risk stratification and MLOps.
- Previous experience: Morgan Stanley and Dell Technologies.
- Selected projects: Multimodal Financial Document Intelligence & QA and Real-Time Enterprise Anomaly & Fraud Detection Engine.
- Full technical skills, education, Oracle certifications and a downloadable resume.
- Resume-aware portfolio assistant (local, keyword-based; no backend or API key required).

## Run locally
```bash
npm ci
npm run dev
```

## Build for GitHub Pages
```bash
npm run build -- --base=/portfolio/
```

The existing GitHub Actions workflow deploys the generated site on pushes to main. Resume content is maintained in src/resumeData.js; question routing lives in src/resumeAssistant.js.
