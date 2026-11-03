import { BunRuntime, BunServices } from "@effect/platform-bun"
import { Effect, FileSystem, Path, Schema } from "effect"

const prettyJson = Schema.fromJsonString(Schema.Unknown, { space: 2 })

const continues = (line: string): boolean => /^\s/.test(line) || /^[})\]|&]/.test(line)

const typeAt = (lines: ReadonlyArray<string>, start: number): ReadonlyArray<string> => {
  const rest = lines.slice(start + 1)
  const end = rest.findIndex((line) => !continues(line))

  return lines.slice(start, start + 1 + (end === -1 ? rest.length : end))
}

const signatureAt = (lines: ReadonlyArray<string>, start: number): ReadonlyArray<string> => {
  const window = lines.slice(start, start + 8)
  const arrow = window.findIndex((line) => line.includes("=>"))
  if (arrow === -1) return [(lines[start] ?? "").split(" = ")[0] ?? ""]

  return window
    .slice(0, arrow + 1)
    .map((line, index) => (index === arrow ? line.slice(0, line.indexOf("=>") + 2) : line))
}

export const exportsOf = (source: string): string => {
  const lines = source.split("\n")

  return lines
    .flatMap((line, index) => {
      if (line.startsWith("export type ")) return [typeAt(lines, index).join("\n")]
      if (line.startsWith("export const ")) return [signatureAt(lines, index).join("\n")]

      return []
    })
    .join("\n\n")
}

const isComponentFile = (folder: string, file: string): boolean => file === `${folder}.ts`

const program = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const root = path.join(import.meta.dirname, "../../../packages/core/src")
  const folders = yield* fs.readDirectory(path.join(root, "components"))
  const files = yield* Effect.forEach(folders, (folder) =>
    fs
      .readDirectory(path.join(root, "components", folder))
      .pipe(
        Effect.map((names) =>
          names.filter((name) => isComponentFile(folder, name)).map((name) => `components/${folder}/${name}`)
        )
      )
  )
  const pairs = yield* Effect.forEach(files.flat(), (file) =>
    fs.readFileString(path.join(root, file)).pipe(Effect.map((source) => [file, exportsOf(source)] as const))
  )
  const out = path.join(import.meta.dirname, "../src/props.json")
  const json = yield* Schema.encodeEffect(prettyJson)(Object.fromEntries(pairs))
  yield* fs.writeFileString(out, `${json}\n`)
  yield* Effect.logInfo(`${pairs.length} components to ${out}`)
})

program.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain)
