import { BunRuntime, BunServices } from "@effect/platform-bun"
import { Effect, FileSystem, Path, Schema } from "effect"
import { demosOf, embeddedIn, withPackagePaths } from "./stories.ts"

const prettyJson = Schema.fromJsonString(Schema.Unknown, { space: 2 })

class MissingExamples extends Schema.TaggedError<MissingExamples, { readonly brand: unique symbol }>()(
  "MissingExamples",
  {
    stories: Schema.Array(Schema.String)
  }
) {
  override get message(): string {
    return `These embedded examples render no demo module: ${this.stories.join(", ")}`
  }
}

const filesUnder = Effect.fn("examples.filesUnder")(function* (folder: string, suffix: string) {
  const fs = yield* FileSystem.FileSystem
  const names = yield* fs.readDirectory(folder, { recursive: true })

  return names.filter((name) => name.endsWith(suffix)).map((name) => `${folder}/${name}`)
})

const program = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const here = import.meta.dirname
  const homes = ["core", "charts", "hooks", "dates", "code-highlight", "form", "schedule"].map((name) => ({
    name,
    src: path.join(here, "../../../packages", name, "src")
  }))
  const stories = yield* Effect.forEach(homes, (home) =>
    Effect.map(filesUnder(home.src, ".stories.ts"), (files) => files.map((file) => ({ home, file })))
  )
  const demos = yield* Effect.forEach(stories.flat(), ({ home, file }) =>
    Effect.map(fs.readFileString(file), (source) =>
      demosOf(source).map((demo) => ({ id: demo.id, home, file: path.resolve(path.dirname(file), demo.specifier) }))
    )
  )
  const entries = yield* Effect.forEach(demos.flat(), (demo) =>
    Effect.map(fs.readFileString(demo.file), (code) => {
      const packagePath = (specifier: string) =>
        `@sth-ui/${demo.home.name}/${path.relative(demo.home.src, path.resolve(path.dirname(demo.file), specifier))}`

      return [demo.id, withPackagePaths(code, packagePath).trimEnd()] as const
    })
  )
  const examples = Object.fromEntries(entries)
  const pages = yield* filesUnder(path.join(here, "../docs"), ".mdx")
  const mdx = yield* Effect.forEach(pages, (file) => fs.readFileString(file))
  const missing = mdx.flatMap(embeddedIn).filter((id) => !Object.hasOwn(examples, id))
  if (missing.length > 0) return yield* new MissingExamples({ stories: missing })
  const out = path.join(here, "../src/examples.json")
  const json = yield* Schema.encodeEffect(prettyJson)(examples)
  yield* fs.writeFileString(out, `${json}\n`)
  yield* Effect.logInfo(`${Object.keys(examples).length} examples to ${out}`)
})

program.pipe(Effect.provide(BunServices.layer), BunRuntime.runMain)
