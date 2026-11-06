import { Array as Arr, Option, Record, Result, Schema } from "effect"

export const Manifest = Schema.Struct({
  name: Schema.String,
  description: Schema.optional(Schema.String),
  license: Schema.optional(Schema.String),
  dependencies: Schema.optional(Schema.Record(Schema.String, Schema.String))
})
export type Manifest = typeof Manifest.Type

export type Release = {
  readonly version: string
  readonly registry: string
  readonly repository: string
  readonly versions: Readonly<Record<string, string>>
}

export class UnpublishedDependency extends Schema.TaggedError<
  UnpublishedDependency,
  { readonly brand: unique symbol }
>()("UnpublishedDependency", {
  from: Schema.String,
  dependency: Schema.String
}) {
  override get message(): string {
    return `${this.from} depends on ${this.dependency} from the workspace, which is not published`
  }
}

const entry = { types: "./lib/*.d.ts", default: "./lib/*.js" }

export const publishedExports = {
  "./package.json": "./package.json",
  "./*.ts": entry,
  "./*.js": entry,
  "./*": entry
}

export class NotAReleaseTag extends Schema.TaggedError<NotAReleaseTag, { readonly brand: unique symbol }>()(
  "NotAReleaseTag",
  { tag: Schema.String }
) {
  override get message(): string {
    return `${this.tag} is not a release tag; a release is tagged like v0.1.0`
  }
}

export const releaseVersion = (tag: string): Result.Result<string, NotAReleaseTag> => {
  const found = /^v(\d+\.\d+\.\d+)$/u.exec(tag)

  return found?.[1] === undefined ? Result.fail(new NotAReleaseTag({ tag })) : Result.succeed(found[1])
}

export const distTag = (version: string): "canary" | "latest" => (version.includes("-canary.") ? "canary" : "latest")

const identifier = (sha: string) => (/^0\d*$/u.test(sha) ? `g${sha}` : sha)

export const canaryVersion = (date: string, sha: string): string =>
  `0.0.0-canary.${date}.${identifier(sha.slice(0, 8))}`

const resolve = (manifest: Manifest, versions: Release["versions"]) => (dependency: string, range: string) => {
  if (!range.startsWith("workspace:")) return Result.succeed(range)

  return Option.match(Record.get(versions, dependency), {
    onNone: () => Result.fail(new UnpublishedDependency({ from: manifest.name, dependency })),
    onSome: Result.succeed
  })
}

export const publishedManifest = (
  manifest: Manifest,
  release: Release
): Result.Result<object, UnpublishedDependency> => {
  const entries = Object.entries(manifest.dependencies ?? {})
  const resolved = Result.all(
    entries.map(([dependency, range]) =>
      Result.map(resolve(manifest, release.versions)(dependency, range), (version) => [dependency, version] as const)
    )
  )

  return Result.map(resolved, (dependencies) => ({
    name: manifest.name,
    version: release.version,
    ...(manifest.description === undefined ? {} : { description: manifest.description }),
    license: manifest.license ?? "MIT",
    type: "module",
    repository: { type: "git", url: release.repository },
    exports: publishedExports,
    files: ["lib", "src", "!src/**/*.test.ts", "!src/**/*.stories.ts", "NOTICE", "LLMS.md"],
    ...(Arr.isArrayNonEmpty(dependencies) ? { dependencies: Object.fromEntries(dependencies) } : {}),
    publishConfig: { registry: release.registry }
  }))
}

export const npmrc = (registry: string, tokenVariable: string): string =>
  `registry=${registry}\n${registry.replace(/^https?:/u, "")}:_authToken=\${${tokenVariable}}\n`
