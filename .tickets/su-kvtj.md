---
id: su-kvtj
status: closed
deps: [su-h3dq, su-m6hw, su-9xq3, su-ks2z, su-udm8]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# ColorPicker

Pick colors in hex(a), rgb(a), hsl(a) and hsv(a) formats. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/ColorPicker. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T05:36:52Z**

Built: color.ts ports Mantine's parsers and converters (hex, hexa, rgb, rgba, hsl, hsla, transparent, luminance); model.ts holds HSVA, the saturation drag and the hue/alpha ColorSlider submodels; the view has saturation (role slider, aria-valuetext rgba, arrows by 5%), hue and alpha sliders, preview for alpha formats, swatches with a luminance check, hidden input by name, sizes xs to xl, fullWidth, focusable, labels, Styles API parts and data-saturation/preview/swatch/full-width. Logic tests 7/7 at 100%; stories 14/14 three runs (geometry against Mantine's sizes, dragging saturation/hue/alpha, keys, formats switch converting the value, swatches and per row, swatches only, sizes, full width, unfocusable, dark). core:check docs:check exit 0 at 100%. Screenshots ~/tmp/ralph/su-j2e8/su-kvtj: ours/mantine usage (same measurements and thumb positions), swatches, dark, phone.
