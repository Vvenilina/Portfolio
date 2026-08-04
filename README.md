<<<<<<< HEAD
# Portfolio Website

A Vite + React portfolio site with case-study pages.
=======
# Portfolio — Vvenilina

Live site: **https://vvenilina.github.io/Portfolio/**
>>>>>>> eba6df3 (Add complete portfolio source and GitHub Pages deployment workflow.)

## Local development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

<<<<<<< HEAD
This repo is configured for [GitHub Pages](https://pages.github.com/) with automatic deployment via GitHub Actions.

### One-time setup

1. Create a new GitHub repository and push this project to the `main` branch.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually). The site will be published at:

   `https://<your-username>.github.io/<repo-name>/`

### Custom domain or user site

If the repository is named `<username>.github.io` (a user/organization site served from the root), update the workflow build step to use `/` instead of the repo name:

```yaml
env:
  VITE_BASE_PATH: /
```

### Preview production build locally

Simulate the GitHub Pages base path (replace `my-repo` with your repository name):

```bash
# Windows PowerShell
$env:VITE_BASE_PATH="/my-repo/"; npm run build; npm run preview

# macOS / Linux
VITE_BASE_PATH=/my-repo/ npm run build && npm run preview
```
=======
Deployment is automatic via GitHub Actions when you push to `main`.

### One-time setup (if not done yet)

1. Push the **full project** to https://github.com/Vvenilina/Portfolio (must include `src/`, `.github/`, `scripts/`, and `public/`).
2. On GitHub go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions** (not “Deploy from a branch”).
4. Push to `main` or run the **Deploy to GitHub Pages** workflow manually under the **Actions** tab.

Your site URL: `https://vvenilina.github.io/Portfolio/`

### Preview production build locally

```powershell
npm run build
npm run preview
```

The base path `/Portfolio/` is already configured in `vite.config.ts`.
>>>>>>> eba6df3 (Add complete portfolio source and GitHub Pages deployment workflow.)
