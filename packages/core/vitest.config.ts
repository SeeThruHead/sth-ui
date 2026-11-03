import { packageSuite } from "@sth-ui/testing/Suites.ts"

export default packageSuite({
  name: "core-logic",
  include: ["src/theme/**/*.test.ts", "tools/**/*.test.ts"],
  covered: ["src/theme/units.ts", "tools/color.ts", "tools/accentSlots.ts"]
})
