import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, existsSync, mkdirSync } from "node:fs";

const installers = [
  "Billing_Pro_POS_Setup_v1.0.0.exe",
  "Billing_Pro_v1.0.apk",
].filter((file) => existsSync("downloads/" + file));

export default defineConfig({
  base: "./",
  define: { __INSTALLERS__: JSON.stringify(installers) },
  plugins: [
    react(),
    {
      name: "package-downloads",
      apply: "build",
      writeBundle({ dir }) {
        copyFileSync("404.html", dir + "/404.html");
        mkdirSync(dir + "/downloads", { recursive: true });
        for (const file of installers)
          copyFileSync("downloads/" + file, dir + "/downloads/" + file);
      },
    },
  ],
  server: { port: 8090, host: true },
  build: { outDir: "dist", emptyOutDir: false },
});
