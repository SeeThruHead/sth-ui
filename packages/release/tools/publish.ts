import { BunRuntime, BunServices } from "@effect/platform-bun"
import { Effect, FileSystem, Path, Schema } from "effect"
import { Command, Flag } from "effect/cli"
import { ChildProcess, ChildProcessSpawner } from "effect/process"
import { canaryVersion, distTag, Manifest, npmrc, publishedManifest, releaseVersion } from "../src/Manifest.ts"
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
  yield* run(`publish ${name}`, stage, "bun", [
    "publish",
    "--tag",
    distTag(release.version),
    ...(dryRun ? ["--dry-run"] : [])
  ])
  yield* Effect.logInfo(`${dryRun ? "Packed" : "Published"} @sth-ui/${name}@${release.version}`)
})

const registryFlag = Flag.String("registry").pipe(Flag.withDefault("https://gitea.sthloc.vip/api/packages/sth/npm/"))

const dryRunFlag = Flag.Boolean("dry-run").pipe(Flag.withDefault(false))

const publishAll = Effect.fn("publish.all")(function* (version: string, registry: string, dryRun: boolean) {
  const path = yield* Path.Path
  const root = path.join(import.meta.dirname, "../../..")
  const release = {
    version,
    registry,
    repository: "https://gitea.sthloc.vip/sth/sth-ui",
    versions: Object.fromEntries(order.map((name) => [`@sth-ui/${name}`, version]))
  }
  yield* Effect.forEach(order, (name) => publishOne(name, root, release, dryRun))
})

const canary = Command.make(
  "canary",
  {
    date: Flag.String("date").pipe(Flag.withDescription("Commit time in UTC as YYYYMMDDHHmmss")),
    sha: Flag.String("sha").pipe(Flag.withDescription("Commit sha")),
    registry: registryFlag,
    dryRun: dryRunFlag
  },
  ({ date, sha, registry, dryRun }) => publishAll(canaryVersion(date, sha), registry, dryRun)
).pipe(Command.withDescription("Build and publish a canary of every consumable @sth-ui package"))

const release = Command.make(
  "release",
  {
    tag: Flag.String("tag").pipe(Flag.withDescription("The release tag, like v0.1.0")),
    registry: registryFlag,
    dryRun: dryRunFlag
  },
  Effect.fn("publish.release")(function* ({ tag, registry, dryRun }) {
    const version = yield* Effect.fromResult(releaseVersion(tag))
    yield* publishAll(version, registry, dryRun)
  })
).pipe(Command.withDescription("Build and publish a numbered release of every consumable @sth-ui package as latest"))

const publish = Command.make("publish").pipe(Command.withSubcommands([canary, release]))

Command.run(publish, { version: "0.0.0" }).pipe(Effect.provide(BunServices.layer), BunRuntime.runMain)
