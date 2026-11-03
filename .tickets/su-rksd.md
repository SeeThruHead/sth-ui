---
id: su-rksd
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:30Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, layout]
---
# AppShell

Responsive shell for your application with header, navbar, aside and footer. Mantine Layout component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/AppShell. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T05:42:30Z**

Proof.
1) Checks: moon core:check and docs:check green (87 stories, 100% coverage). AppShell ports withBorder, padding (by breakpoint), header/footer (height by breakpoint, collapsed, offset), navbar/aside (width by breakpoint, breakpoint, collapsed mobile/desktop), transitionDuration/TimingFunction, zIndex, layout default/alt, disabled, mode fixed/static; parts root, header, navbar, aside, footer, main, section as Mantine's landmarks (header, nav, aside, footer, main); data-mode/layout/disabled/with-border/grow. Mantine's media-query variable logic is computed in TypeScript per breakpoint and applied through generated StyleX vars and rules (src/components/AppShell/layout.ts, rules.ts). Parts are items (appShellHeader...appShellSection) since Foldkit has no context.
2) Real behaviour: 1440: header 60, navbar 300 at top 60, main padded 316/76; all four parts with aside 240 at the right, footer 50 at the bottom, main padding 272/82, responsive widths; alt layout navbar full height and header between navbar and aside; collapsed header/navbar/aside off screen, footer offset false, zIndex 300 and +1, borders; static mode grid in a 418px box, sticky navbar under the header, main from 220px; static alt with navbar collapsed; disabled renders only main. Phone 390: navbar hidden, Toggle navigation opens it full width.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-rksd/usage-desktop.png, all-parts.png, static-mode.png, phone-dark-open.png. First shots showed the aside covering the docs width (below its md breakpoint, as Mantine); stories now collapse asides on mobile like Mantine's demos.
Split out: resizing (Mantine's resize controller and ResizeHandle) needs app-held state, ticket su-cmcf.
