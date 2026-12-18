# Model Extraction — استخراج النماذج

دراسة تفاعلية حول عملية استخراج النماذج وبناء النماذج المقلدة في الذكاء الاصطناعي.
An interactive Arabic (RTL) study of model extraction. Built with Vite + React + TypeScript + Tailwind CSS.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build into ./dist
npm run lint     # TypeScript check
```

## Deploy to GitHub Pages

1. Push to the `main` branch.
2. In the repo go to **Settings → Pages** and set **Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys automatically.

The Vite `base` path (`/<REPO>/`) is derived from `GITHUB_REPOSITORY` during the Actions build.
