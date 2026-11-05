import { packageSuite } from "@sth-ui/testing/Suites.ts"

const suite = await packageSuite({
  name: "schedule-logic",
  include: ["src/**/*.test.ts"],
  covered: [
    "src/datetime.ts",
    "src/recurrence.ts",
    "src/events.ts",
    "src/dayLayout.ts",
    "src/labels.ts",
    "src/format.ts",
    "src/businessHours.ts",
    "src/placement.ts",
    "src/DayView/interaction.ts",
    "src/DayView/model.ts",
    "src/ScheduleHeader/keys.ts",
    "src/AgendaView/agenda.ts",
    "src/weekLayout.ts",
    "src/TimeGrid/keys.ts",
    "src/monthLayout.ts",
    "src/Schedule/model.ts",
    "src/resourcesLayout.ts",
    "src/defined.ts"
  ]
})

export default {
  ...suite,
  test: { ...suite.test, coverage: { ...suite.test?.coverage, reportsDirectory: "coverage/logic" } }
}
