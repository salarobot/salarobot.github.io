# Salar Mokhtari Laleh — Academic Website

Personal academic portfolio built with React (Vite) + React Router, deployed to GitHub Pages
via GitHub Actions.

- Source: [`app/`](./app)
- Live site: https://salarobot.github.io
- Projects page pulls repositories live from the GitHub API for
  [salarobot](https://github.com/salarobot) and [salarrobot](https://github.com/salarrobot).

## Development

```bash
cd app
npm install
npm run dev
```

## Build

```bash
cd app
npm run build
```

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and publishes
it to GitHub Pages.
