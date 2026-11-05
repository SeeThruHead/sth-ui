import { packageSuite } from "@sth-ui/testing/Suites.ts"

const suite = await packageSuite({
  name: "charts-logic",
  include: ["src/**/*.test.ts"],
  covered: ["src/Sparkline/geometry.ts", "src/pie/pie.ts"]
})

export default {
  ...suite,
  test: { ...suite.test, coverage: { ...suite.test?.coverage, reportsDirectory: "coverage/logic" } }
}
