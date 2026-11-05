---
id: su-nc6l
status: closed
deps: [su-hqhe]
links: []
created: 2026-11-03T22:08:42Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [docs]
---
# Docs: configurator examples like Mantine's

The Usage example of components Mantine gives a configurator (Button, Badge, Tabs, Loader...) gets one: variant select, colour swatches, size and radius sliders, booleans, with the code panel updating to match. Driven through story args. Reference: Mantine's docs site in ~/tmp/investigations/sth-ui/source/mantine/apps/mantine.dev (pages under src/pages, site components under src/components) and its demos in packages/@docs/demos (read only).

## Acceptance Criteria

Button, ActionIcon, Loader and every later component with a configurator on mantine.dev has one; changing a control changes the example and its code.


## Notes

**2026-11-05T22:16:21Z**

Configurator infrastructure: core stories/controls.ts (typed controls, valuesOf, initialArgs), harness configure(); docs Configurator.tsx drives the story through updateStoryArgs postMessage and prints the code with every non-default prop; examples tool lifts each demos/configurator.ts literal into src/configurators.json. First batch: 30 core components (Button, Badge, ActionIcon, Loader and the static usage demos). Still to do: model-driven components (inputs, combobox family, sliders, Tabs, Stepper...), Flex/Text/Title/Fieldset, charts, dates, carousel.

**2026-11-05T23:06:04Z**

Done: 103 configurators (core, charts, dates, carousel), one per component Mantine gives a configurator, on each docs page in place of the usage example. Menu is the exception: Mantine's Menu configurator only drives alignItemsLabels, which our Menu lacks; noted on su-qd04.

**2026-11-05T23:06:24Z**

Correction: 101 configurators, not 103 (count from apps/docs/src/configurators.json).
