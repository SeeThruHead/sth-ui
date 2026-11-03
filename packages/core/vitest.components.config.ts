import stylex from "@stylexjs/unplugin/vite"
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"

export default defineConfig({
  plugins: [
    stylex({
      devMode: "full",
      enableMediaQueryOrder: false
    }),
    storybookTest({ configDir: ".storybook" })
  ],
  test: {
    name: "core-components",
    testTimeout: 20_000,
    passWithNoTests: true,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({}),
      instances: [{ browser: "chromium" as const }],
      connectTimeout: 180_000
    },
    coverage: {
      enabled: true,
      provider: "istanbul",
      include: ["src/components/**", "src/styles/StylesApi.ts", "src/styles/shared.ts", "src/Ui.ts"],
      exclude: ["**/*.stories.ts", "**/*.test.ts"],
      reporter: ["text-summary", "text"],
      thresholds: { lines: 100, branches: 100, functions: 100, statements: 100 }
    }
  }
})
