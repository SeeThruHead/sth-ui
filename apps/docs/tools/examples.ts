import { BunRuntime, BunServices } from "@effect/platform-bun"
import { Effect, FileSystem, Path, Schema } from "effect"
import { embeddedIn, examplesOf } from "./stories.ts"

const prettyJson = Schema.fromJsonString(Schema.Unknown, { space: 2 })

class MissingExamples extends Schema.TaggedError<MissingExamples, { readonly brand: unique symbol }>()(
  "MissingExamples",
  {
    stories: Schema.Array(Schema.String)
  }
) {}

const filesUnder = Effect.fn("examples.filesUnder")(function* (folder: string, suffix: string) {
  const fs = yield* FileSystem.FileSystem
  const names = yield* fs.readDirectory(folder, { recursive: true })

  return names.filter((name) => name.endsWith(suffix)).map((name) => `${folder}/${name}`)
})

const program = Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const here = import.meta.dirname
  const stories = yield* filesUnder(path.join(here, "../../../packages/core/src"), ".stories.ts")
  const sources = yield* Effect.forEach(stories, (file) => fs.readFileString(file))
  const examples = Object.fromEntries(sources.flatMap(examplesOf))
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
