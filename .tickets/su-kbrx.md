---
id: su-kbrx
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, inputs]
---
# Input

Base component to create custom inputs. Mantine Inputs component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Input. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T01:32:18Z**

Proof. Ported Mantine 9.7.4 Input: Input (variants default/filled/unstyled, sizes xs-xl at 30/36/42/50/60px with 12-20px text, radius, error and success styles with withErrorStyles/withSuccessStyles, disabled, readOnly, pointer, multiline, left/right sections with widths and pointer events, loading on either side, component input/textarea/select/button, withAria, value with onInput/onChange, onFocus/onBlur, parts wrapper/input/section, Mantine's data attributes), InputWrapper (label, description, error, success, required/withAsterisk, inputWrapperOrder, labelElement, size, parts root/label/required/description/error/success), InputLabel, InputDescription, InputError, InputSuccess, InputPlaceholder and InputClearButton. Foldkit has no context, so InputWrapper hands the field its wiring (id, aria-describedby, the 5px offsets Mantine's getInputOffsets gives) through input: (wiring) => ui.Input(h, { ...wiring }). Measured mantine.dev in Chrome and match: 36px field, 12px padding, 14px text, 34px line height, rgb(206,212,218) border, 8px radius, placeholder rgb(173,181,189), 34px sections in rgb(134,142,150), focus border rgb(34,139,230), label 14px weight 600, notes 12px, ClearButton 22px. Bug found and fixed on the way: stylesApi put the component id on the root element too, so the label pointed at a div; Input and InputWrapper now keep id for the field. Checks: Input 21 stories; a full core:check passed (284 stories, 100% coverage); later full runs each failed one known flake only (su-m23l images, su-76bc Modal Scrollbar Gap, both P0 now). Docs page follows mantine.dev's Input page. Screenshots in ~/tmp/ralph/su-j2e8/su-kbrx: ours-top, ours-sections, ours-phone, mantine-top, mantine-sections. Same pass: fixed CI run 1638 (Tabs Usage asserted a Mac font width; now checks the width from its parts).
