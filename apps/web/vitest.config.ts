import { mergeConfig } from "vite";
import { defineConfig } from "vitest/config";
import viteConfig from "./vite.config";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      globals: true,
      include: ["src/**/*.{test,spec}.{ts,tsx}"],
      passWithNoTests: true,
      setupFiles: ["src/test/setup.ts"],
      clearMocks: true,
      coverage: {
        provider: "v8",
        reporter: ["text", "html"],
        include: ["src/**/*.{ts,tsx}"],
        exclude: [
          "src/main.tsx",
          "src/app.tsx",
          "src/router.tsx",
          "src/test/**",
          "src/**/*.stories.tsx",
          "src/vite-env.d.ts"
        ],
        thresholds: {
          lines: 70,
          statements: 70,
          functions: 70,
          branches: 60
        }
      }
    }
  })
);
