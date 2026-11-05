import { packageSuite } from "@sth-ui/testing/Suites.ts"

const suite = await packageSuite({
  name: "code-highlight-logic",
  include: ["src/**/*.test.ts"],
  covered: [
    "src/JsonViewer/jsonValue.ts",
    "src/JsonViewer/model.ts",
    "src/highlighter.ts",
    "src/CodeHighlight/model.ts"
  ]
})

export default {
  ...suite,
  test: { ...suite.test, coverage: { ...suite.test?.coverage, reportsDirectory: "coverage/logic" } }
}
