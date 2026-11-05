import stylex from "@stylexjs/unplugin/vite"
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin"
import { playwright } from "@vitest/browser-playwright"
import { defineConfig } from "vitest/config"

const browserBinary =
  process.env["CHROME_PATH"] === undefined ? { channel: "chrome" } : { executablePath: process.env["CHROME_PATH"] }

export default defineConfig({
  plugins: [stylex({ devMode: "full", enableMediaQueryOrder: false }), storybookTest({ configDir: ".storybook" })],
  test: {
    name: "core-components",
    testTimeout: 20_000,
    passWithNoTests: true,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({
        launchOptions: { ...browserBinary, chromiumSandbox: true },
        contextOptions: { permissions: ["clipboard-read", "clipboard-write"] }
      }),
      instances: [{ browser: "chromium" as const }],
      connectTimeout: 60_000
    },
    coverage: {
      enabled: true,
      provider: "istanbul",
      include: ["src/components/**", "src/styles/**", "src/theme/**", "src/hooks/drag.ts", "src/Ui.ts"],
      exclude: [
        "**/*.stories.ts",
        "**/demos/**",
        "**/*.test.ts",
        "**/*.stylex.ts",
        "**/model.ts",
        "src/components/Notifications/queue.ts",
        "src/hooks/hotkey.ts",
        "src/components/Spotlight/filter.ts",
        "src/components/Dropzone/validate.ts",
        "src/components/Dropzone/mimeTypes.ts",
        "src/components/Carousel/engine.ts",
        "src/components/Lightbox/zoom.ts",
        "**/initials.ts",
        "**/Tabs/keyboard.ts",
        "**/Toolbar/navigation.ts",
        "**/ColorPicker/color.ts",
        "**/Highlight/highlighter.ts",
        "**/NumberFormatter/format.ts",
        "**/Input/numberRules.ts",
        "src/styles/stylexClass.ts"
      ],
      reporter: ["text-summary", "text", "json"],
      reportsDirectory: "coverage/components",
      thresholds: { lines: 100, branches: 100, functions: 100, statements: 100 }
    }
  }
})
