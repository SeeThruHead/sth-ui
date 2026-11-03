import type { Config } from "@docusaurus/types"
import type * as Preset from "@docusaurus/preset-classic"

const config: Config = {
  title: "sth-ui",
  tagline: "Mantine's components on Foldkit and Effect, styled with StyleX",
  url: "http://127.0.0.1:3220",
  baseUrl: "/",
  onBrokenLinks: "throw",
  markdown: { hooks: { onBrokenMarkdownLinks: "throw" } },
  clientModules: ["./src/fonts.ts"],
  i18n: { defaultLocale: "en", locales: ["en"] },
  presets: [
    [
      "classic",
      {
        docs: { routeBasePath: "/", sidebarPath: "./sidebars.ts" },
        blog: false,
        theme: { customCss: "./src/css/custom.css" }
      } satisfies Preset.Options
    ]
  ],
  themeConfig: {
    colorMode: { defaultMode: "light", respectPrefersColorScheme: true },
    navbar: {
      title: "sth-ui",
      logo: { alt: "", src: "img/logo.svg" },
      items: [
        { to: "/", label: "Getting started", position: "left", activeBaseRegex: "^/$" },
        { to: "/theming/theme", label: "Theming", position: "left" },
        { to: "/styling/styles-api", label: "Styling", position: "left" },
        { to: "/buttons/button", label: "Components", position: "left" },
        { href: "pathname:///storybook/index.html", label: "Storybook", position: "right" }
      ]
    },
    docs: { sidebar: { hideable: false, autoCollapseCategories: false } },
    tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 }
  } satisfies Preset.ThemeConfig
}

export default config
