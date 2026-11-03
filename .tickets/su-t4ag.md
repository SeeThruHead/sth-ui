---
id: su-t4ag
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:34Z
type: feature
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [core, data-display]
---
# Badge

Display badge, pill or tag. Mantine Data display component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Badge. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T23:01:31Z**

Proof. Checks: core:check (typecheck, lint, format, logic, 170 component stories at 100% coverage), docs typecheck/lint/format. Ported from Mantine 9.7.4 Badge: variants filled, light, outline, dot (a real dot element), transparent, white, default, gradient; sizes xs-xl (16-32px) and CSS lengths; radius (default 1000px), circle, fullWidth, left/right sections, autoContrast, color (palette, shade, CSS), component; parts root/section/label; Mantine's data attributes data-variant, data-block, data-circle, data-with-left-section, data-with-right-section, section data-position. Stories assert by text and role: computed colours per variant, heights per size, circle 32x32 at xl, sections and grid columns, full width 400px, autoContrast black on lime, styles API overrides, as a link, unstyled, dark dot. Real behaviour: docs page follows mantine.dev's Badge page section by section (Usage, Gradient, Rounded, Left and right sections, Full width, autoContrast, Styles API, Polymorphic), examples centred like Mantine's. Screenshots in ~/tmp/ralph/su-j2e8/su-t4ag: ours-top, mantine-top, ours-sections, mantine-sections, ours-phone. Differences filed: light variant colours (theme ticket), autoContrast for shades (su-j00m); configurator (su-nc6l).
