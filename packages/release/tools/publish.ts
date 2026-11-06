import { BunRuntime, BunServices } from "@effect/platform-bun"
import { Effect, FileSystem, Path, Schema } from "effect"
import { Command, Flag } from "effect/cli"
import { ChildProcess, ChildProcessSpawner } from "effect/process"
import { canaryVersion, Manifest, npmrc, publishedManifest } from "../src/Manifest.ts"
import type { Release } from "../src/Manifest.ts"

const order = ["icons", "core", "charts", "hooks", "dates", "code-highlight", "form", "schedule", "tiptap"] as const

const prettyJson = Schema.fromJsonString(Schema.Unknown, { space: 2 })

const manifestJson = Schema.fromJsonString(Manifest)

class StepFailed extends Schema.TaggedError<StepFailed, { readonly brand: unique symbol }>()("StepFailed", {
  step: Schema.String,
  exitCode: Schema.Finite
}) {
  override get message(): string {
    return `${this.step} exited with ${this.exitCode}`
  }
}

const run = Effect.fn("publish.run")(function* (
  step: string,
  cwd: string,
  command: string,
  args: ReadonlyArray<string>
) {
  const spawner = yield* ChildProcessSpawner.ChildProcessSpawner
  const exitCode = yield* spawner.exitCode(
    ChildProcess.make(command, args, { cwd, stdout: "inherit", stderr: "inherit" })
  )
  if (exitCode !== 0) return yield* new StepFailed({ step, exitCode })
})

const publishOne = Effect.fn("publish.package")(function* (
  name: string,
  root: string,
  release: Release,
  dryRun: boolean
) {
  const fs = yield* FileSystem.FileSystem
  const path = yield* Path.Path
  const home = path.join(root, "packages", name)
  const stage = path.join(root, ".publish", name)
  const manifest = yield* Effect.flatMap(
    fs.readFileString(path.join(home, "package.json")),
    Schema.decodeEffect(manifestJson)
  )
  const published = yield* Effect.fromResult(publishedManifest(manifest, release))
  yield* run(`build ${name}`, home, "bun", ["run", "build"])
  yield* fs.remove(stage, { recursive: true, force: true })
  yield* fs.makeDirectory(stage, { recursive: true })
  yield* fs.copy(path.join(home, "lib"), path.join(stage, "lib"))
  yield* fs.copy(path.join(home, "src"), path.join(stage, "src"))
  yield* fs.copyFile(path.join(root, "NOTICE"), path.join(stage, "NOTICE"))
  yield* fs.copyFile(path.join(root, "LLMS.md"), path.join(stage, "LLMS.md"))
  yield* fs.writeFileString(path.join(stage, "package.json"), `${yield* Schema.encodeEffect(prettyJson)(published)}\n`)
  yield* fs.writeFileString(path.join(stage, ".npmrc"), npmrc(release.registry, "NPM_PUBLISH_TOKEN"))
  yield* run(`publish ${name}`, stage, "bun", ["publish", "--tag", "canary", ...(dryRun ? ["--dry-run"] : [])])
  yield* Effect.logInfo(`${dryRun ? "Packed" : "Published"} @sth-ui/${name}@${release.version}`)
})

const publish = Command.make(
  "publish",
  {
    date: Flag.String("date").pipe(Flag.withDescription("Commit time in UTC as YYYYMMDDHHmmss")),
    sha: Flag.String("sha").pipe(Flag.withDescription("Commit sha")),
    registry: Flag.String("registry").pipe(Flag.withDefault("https://gitea.sthloc.vip/api/packages/sth/npm/")),
    dryRun: Flag.Boolean("dry-run").pipe(Flag.withDefault(false))
  },
  Effect.fn("publish")(function* ({ date, sha, registry, dryRun }) {
    const path = yield* Path.Path
    const root = path.join(import.meta.dirname, "../../..")
    const version = canaryVersion(date, sha)
    const release = {
      version,
      registry,
      repository: "https://gitea.sthloc.vip/sth/sth-ui",
      versions: Object.fromEntries(order.map((name) => [`@sth-ui/${name}`, version]))
    }
    yield* Effect.forEach(order, (name) => publishOne(name, root, release, dryRun))
  })
).pipe(Command.withDescription("Build and publish a canary of every consumable @sth-ui package"))

Command.run(publish, { version: "0.0.0" }).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain)
