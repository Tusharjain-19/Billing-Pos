# Billing Pro POS website

See [design.md](design.md) for the page plan and visual system.

Run npm install in this folder on a fresh checkout. Use npm run dev for development, npm run build for production and npm run preview to test dist.

## Installer distribution

Before building, place verified release binaries in downloads/

- Billing_Pro_POS_Setup_v1.0.0.exe
- Billing_Pro_v1.0.apk

Git ignores these binaries. Supply them in the deployment environment as well. Vite copies available packages to dist/downloads. Missing packages display a link to contact support. Restart Vite or rebuild after adding files.

Deploy dist at the domain root. Use the included 404.html for unknown paths. React navigation uses hashes. The demo and screenshots are served from public/assets.
