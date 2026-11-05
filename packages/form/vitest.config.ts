import { packageSuite } from "@sth-ui/testing/Suites.ts"

const suite = await packageSuite({
  name: "form-logic",
  include: ["src/**/*.test.ts"],
  covered: [
    "src/paths.ts",
    "src/lists.ts",
    "src/validators.ts",
    "src/validate.ts",
    "src/form.ts",
    "src/inputs.ts",
    "src/field.ts"
  ]
})

export default {
  ...suite,
  test: { ...suite.test, coverage: { ...suite.test?.coverage, reportsDirectory: "coverage/logic" } }
}
