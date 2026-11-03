import { packageSuite } from "@sth-ui/testing/Suites.ts"

const suite = await packageSuite({
  name: "core-logic",
  include: ["src/theme/**/*.test.ts", "src/hooks/**/*.test.ts", "tools/**/*.test.ts"],
  covered: ["src/theme/units.ts", "src/hooks/splitter.ts", "tools/color.ts", "tools/accentSlots.ts"]
})

export default {
  ...suite,
  test: { ...suite.test, coverage: { ...suite.test?.coverage, reportsDirectory: "coverage/logic" } }
}
