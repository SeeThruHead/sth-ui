import { blockAt } from "./source.ts"

type Declaration = { readonly name: string; readonly text: string; readonly story: boolean }

const declarationsOf = (lines: ReadonlyArray<string>): ReadonlyArray<Declaration> =>
  lines.flatMap((line, index) => {
    const found = /^(?:export )?const (\w+)(: StoryObj)?/.exec(line)
    if (found === null) return []

    return [{ name: found[1] ?? "", text: blockAt(lines, index).join("\n"), story: found[2] !== undefined }]
  })

const isSibling = (line: string): boolean => /^ {2}[a-zA-Z]+:/.test(line) || line.startsWith("}")

const renderOf = (story: string): string | undefined => {
  const lines = story.split("\n")
  const start = lines.findIndex((line) => line.startsWith("  render: "))
  if (start === -1) return undefined
  const rest = lines.slice(start + 1)
  const end = rest.findIndex(isSibling)
  const body = [lines[start] ?? "", ...rest.slice(0, end === -1 ? rest.length : end)]

  return body
    .map((line, index) => (index === 0 ? line.replace("  render: ", "") : line.replace(/^ {2}/, "")))
    .join("\n")
    .replace(/,$/, "")
    .replace(/,\s*\{\s*centered: true\s*\}(\s*)\)$/, "$1)")
}

const withoutStrings = (text: string): string =>
  text
    .replace(/"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, '""')
    .replace(/`[^`]*`/g, (template) => [...template.matchAll(/\$\{([^}]*)\}/g)].map((found) => found[1]).join(" "))

const mentions = (text: string, name: string): boolean => new RegExp(`\\b${name}\\b`).test(withoutStrings(text))

const helpersFor = (code: string, helpers: ReadonlyArray<Declaration>): ReadonlyArray<Declaration> => {
  const grow = (found: ReadonlyArray<Declaration>): ReadonlyArray<Declaration> => {
    const text = [code, ...found.map((helper) => helper.text)].join("\n")
    const next = helpers.filter((helper) => found.includes(helper) || mentions(text, helper.name))

    return next.length === found.length ? found : grow(next)
  }

  return grow([])
}

const sanitize = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

const startCase = (name: string): string =>
  name
    .replace(/([a-z])([A-Z0-9])/g, "$1 $2")
    .replace(/([0-9])([A-Za-z])/g, "$1 $2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1 $2")

export const storyId = (title: string, name: string): string => `${sanitize(title)}--${sanitize(startCase(name))}`

export const examplesOf = (source: string): ReadonlyArray<readonly [string, string]> => {
  const title = /title: "([^"]+)"/.exec(source)?.[1]
  if (title === undefined) return []
  const lines = source.split("\n")
  const declarations = declarationsOf(lines)
  const helpers = declarations.filter((declaration) => !declaration.story && declaration.name !== "meta")

  return declarations
    .filter((declaration) => declaration.story)
    .flatMap((story) => {
      const render = renderOf(story.text)
      if (render === undefined) return []
      const code = [...helpersFor(render, helpers).map((helper) => helper.text), render].join("\n\n")

      return [[storyId(title, story.name), code] as const]
    })
}

export const embeddedIn = (mdx: string): ReadonlyArray<string> =>
  [...mdx.matchAll(/story="([a-z0-9-]+--[a-z0-9-]+)"/g)].map((found) => found[1] ?? "")
