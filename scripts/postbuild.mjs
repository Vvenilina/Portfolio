import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const dist = join(process.cwd(), "dist");
const index = join(dist, "index.html");
const fallback = join(dist, "404.html");

if (!existsSync(index)) {
  console.error("postbuild: dist/index.html not found — run vite build first.");
  process.exit(1);
}

// GitHub Pages uses 404.html as the SPA fallback for client-side routes.
copyFileSync(index, fallback);
console.log("postbuild: copied index.html → 404.html");
