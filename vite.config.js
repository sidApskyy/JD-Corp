import { defineConfig } from "vite";
import { resolve } from "node:path";
import { pages } from "./pages.config.js";

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p.file.replace(/\.html$/, "").replace(/\//g, "-"), resolve(__dirname, p.file)]))
    }
  }
});
