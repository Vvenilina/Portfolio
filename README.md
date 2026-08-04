# Portfolio Website

A Vite + React portfolio site with case-study pages.

## Local development

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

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
