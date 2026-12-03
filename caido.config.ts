import { defineConfig } from "@caido-community/dev";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

const id = "csp-auditor";

export default defineConfig({
  id,
  name: "CSP Auditor",
  description: "Content Security Policy vulnerability scanner and analyzer",
  version: "2.0.1",
  author: {
    name: "Caido Labs Inc.",
    email: "dev@caido.io",
    url: "https://caido.io",
  },
  plugins: [
    {
      kind: "backend",
      id: "csp-auditor-backend",
      root: "packages/backend",
    },
    {
      kind: "frontend",
      id: "csp-auditor-frontend",
      root: "packages/frontend",
      backend: {
        id: "csp-auditor-backend",
      },
      vite: {
        plugins: [vue(), tailwindcss()],
        build: {
          rollupOptions: {
            external: [
              "@caido/frontend-sdk",
              "@codemirror/autocomplete",
              "@codemirror/commands",
              "@codemirror/language",
              "@codemirror/lint",
              "@codemirror/search",
              "@codemirror/state",
              "@codemirror/view",
              "@lezer/common",
              "@lezer/highlight",
              "@lezer/lr",
              "vue",
            ],
          },
        },
        resolve: {
          alias: {
            "@": path.resolve(__dirname, "packages/frontend/src"),
          },
        },
      },
    },
  ],
});
