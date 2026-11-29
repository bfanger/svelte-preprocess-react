import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import adapter from "@sveltejs/adapter-static";
import preprocessReact from "./src/lib/preprocessReact.js";
import path from "path";
import { sveltekit } from "@sveltejs/kit/vite";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    sveltekit({
      preprocess: [vitePreprocess(), preprocessReact()],
      compilerOptions: { experimental: { async: true } },
      inspector: true,
      adapter: adapter({ fallback: "index.html" }),
    }),
  ],
  css: { devSourcemap: true },
  test: {
    exclude: [...configDefaults.exclude, "dist", "playwright"],
  },
  resolve: {
    alias: {
      "svelte-preprocess-react": path.resolve("./src/lib"),
    },
  },
});
