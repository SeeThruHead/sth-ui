import { dag, Directory, object, func } from "@dagger.io/dagger"

const chromeSandboxNeedsNamespacesSeccompBlocks = { insecureRootCapabilities: true }

const browserTasks = ["core:test-components", "charts:test-components", "hooks:test-components", "dates:test-components"]

@object()
export class SthUiCi {
  @func()
  async check(source: Directory): Promise<string> {
    return dag
      .container()
      .from("oven/bun:1.4.2")
      .withDirectory("/repo", source, {
        exclude: ["**/node_modules", "**/.data*", "**/.env*", "**/dist", "**/coverage", "dagger/sdk", ".moon/cache"]
      })
      .withWorkdir("/repo")
      .withExec([
        "sh",
        "-c",
        "apt-get update -qq && apt-get install -y -qq --no-install-recommends git ca-certificates"
      ])
      .withExec(["git", "config", "--global", "--add", "safe.directory", "/repo"])
      .withExec(["bun", "install", "--frozen-lockfile", "--ignore-scripts"])
      .withExec(["bun", "run", "patch"])
      .withExec([
        "sh",
        "-c",
        "for app in apps/* packages/*; do if grep -q '\"browsers:install\"' $app/package.json; then (cd $app && bun run browsers:install); fi; done"
      ])
      .withExec(["chown", "-R", "bun:bun", "/repo"])
      .withUser("bun")
      .withExec(["git", "config", "--global", "--add", "safe.directory", "/repo"])
      .withExec(["bun", "run", "moon", "run", ":typecheck", ":lint", ":format", ":build", "--concurrency", "4"])
      .withExec(["bun", "run", "moon", "run", "core:test-logic", "charts:test-logic", "hooks:test-logic", "dates:test-logic", "icons:test", "lint:test", "testing:test", "--concurrency", "4"])
      .withExec(
        ["bun", "run", "moon", "run", ...browserTasks, "--concurrency", "1"],
        chromeSandboxNeedsNamespacesSeccompBlocks
      )
      .stdout()
  }
}
