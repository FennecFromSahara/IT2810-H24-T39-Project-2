import path from "path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "/project2/",
  plugins: [react()],
  server: {
    open: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "src/setupTests.ts",

      coverage: {
        provider: 'v8',
        reporter: ['text', 'html'], 
        include: ['src/components/**/*.ts', 'src/components/**/*.tsx'],
        exclude: ['node_modules', 'test/**'],
        all: true,
      },
    
    },
  },
);
