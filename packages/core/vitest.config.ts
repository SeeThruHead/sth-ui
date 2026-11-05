import { packageSuite } from "@sth-ui/testing/Suites.ts"

const suite = await packageSuite({
  name: "core-logic",
  include: ["src/theme/**/*.test.ts", "src/hooks/**/*.test.ts", "src/components/**/*.test.ts", "tools/**/*.test.ts"],
  covered: [
    "src/theme/units.ts",
    "src/hooks/splitter.ts",
    "src/hooks/mask.ts",
    "src/components/MaskInput/model.ts",
    "src/components/ComboboxPopover/model.ts",
    "src/components/Menubar/model.ts",
    "src/components/Cascader/model.ts",
    "src/components/NavigationProgress/model.ts",
    "src/components/ModalsManager/model.ts",
    "src/components/Modal/model.ts",
    "src/components/Notifications/model.ts",
    "src/components/Notifications/queue.ts",
    "src/hooks/hotkey.ts",
    "src/components/Spotlight/filter.ts",
    "src/components/Spotlight/model.ts",
    "src/components/Dropzone/validate.ts",
    "src/components/Dropzone/mimeTypes.ts",
    "src/components/Dropzone/model.ts",
    "src/components/Slider/model.ts",
    "src/components/Tooltip/model.ts",
    "src/components/Input/numberRules.ts",
    "src/components/Splitter/model.ts",
    "src/components/OverflowList/model.ts",
    "src/components/CopyButton/model.ts",
    "src/components/FloatingWindow/model.ts",
    "src/components/Pagination/model.ts",
    "src/components/RangeSlider/model.ts",
    "src/components/ScrollArea/model.ts",
    "src/components/Toolbar/navigation.ts",
    "src/components/Tree/model.ts",
    "src/components/TreeSelect/model.ts",
    "src/components/JsonInput/model.ts",
    "src/components/Tour/model.ts",
    "src/components/AlphaSlider/model.ts",
    "src/components/ColorPicker/color.ts",
    "src/components/ColorPicker/model.ts",
    "src/components/ColorInput/model.ts",
    "src/components/Highlight/highlighter.ts",
    "src/components/Scroller/model.ts",
    "src/components/AngleSlider/model.ts",
    "src/components/NumberFormatter/format.ts",
    "src/components/TableOfContents/model.ts",
    "src/components/Avatar/initials.ts",
    "src/components/Tabs/keyboard.ts",
    "tools/color.ts",
    "tools/accentSlots.ts"
  ]
})

export default {
  ...suite,
  test: { ...suite.test, coverage: { ...suite.test?.coverage, reportsDirectory: "coverage/logic" } }
}
