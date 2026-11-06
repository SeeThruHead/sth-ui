import { describe, expect, it } from "@effect/vitest"
import { Result } from "effect"
import { canaryVersion, npmrc, publishedExports, publishedManifest, UnpublishedDependency } from "./Manifest.ts"

const release = {
  version: "0.0.0-canary.20261105110142.ae72433f",
  registry: "https://gitea.sthloc.vip/api/packages/sth/npm/",
  repository: "https://gitea.sthloc.vip/sth/sth-ui",
  versions: { "@sth-ui/core": "0.0.0-canary.20261105110142.ae72433f" }
}

describe("published manifests", () => {
  it("names canaries by commit date and sha, keeping semver valid", () => {
    expect(canaryVersion("20261105110142", "ae72433f9d")).toBe("0.0.0-canary.20261105110142.ae72433f")
    expect(canaryVersion("20261105110142", "01234567")).toBe("0.0.0-canary.20261105110142.g01234567")
    expect(canaryVersion("20261105110142", "12345678")).toBe("0.0.0-canary.20261105110142.12345678")
  })

  it("points the same .ts paths the workspace uses at the built files", () => {
    const manifest = Result.getOrThrow(
      publishedManifest(
        {
          name: "@sth-ui/charts",
          description: "Charts",
          dependencies: { "@sth-ui/core": "workspace:*", effect: "4.1.2" }
        },
        release
      )
    )
    expect(manifest).toEqual({
      name: "@sth-ui/charts",
      version: release.version,
      description: "Charts",
      license: "MIT",
      type: "module",
      repository: { type: "git", url: release.repository },
      exports: publishedExports,
      files: ["lib", "src", "!src/**/*.test.ts", "!src/**/*.stories.ts", "NOTICE", "LLMS.md"],
      dependencies: { "@sth-ui/core": release.version, effect: "4.1.2" },
      publishConfig: { registry: release.registry }
    })
    expect(publishedExports["./*.ts"]).toEqual({ types: "./lib/*.d.ts", default: "./lib/*.js" })
  })

  it("leaves out dependencies when there are none and keeps a stated licence", () => {
    const manifest = Result.getOrThrow(publishedManifest({ name: "@sth-ui/icons", license: "ISC" }, release))
    expect(manifest).not.toHaveProperty("dependencies")
    expect(manifest).not.toHaveProperty("description")
    expect(manifest).toMatchObject({ license: "ISC" })
  })

  it("refuses a workspace dependency that is not being published", () => {
    const result = publishedManifest(
      { name: "@sth-ui/core", dependencies: { "@sth-ui/testing": "workspace:*" } },
      release
    )
    expect(result).toEqual(
      Result.fail(new UnpublishedDependency({ from: "@sth-ui/core", dependency: "@sth-ui/testing" }))
    )
    expect(new UnpublishedDependency({ from: "a", dependency: "b" }).message).toBe(
      "a depends on b from the workspace, which is not published"
    )
  })

  it("writes an .npmrc that reads the token from the environment", () => {
    expect(npmrc(release.registry, "NPM_PUBLISH_TOKEN")).toBe(
      "registry=https://gitea.sthloc.vip/api/packages/sth/npm/\n//gitea.sthloc.vip/api/packages/sth/npm/:_authToken=${NPM_PUBLISH_TOKEN}\n"
    )
  })
})
