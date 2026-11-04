---
id: su-qf4x
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Popover

Display popover section relative to given target element. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Popover. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-04T02:43:06Z**

In progress, not verified (Mac at its load limit all pass; nothing run beyond one typecheck and lint, both clean before the stories were written). Written, uncommitted: (1) a general 'bind' option on every component's root (StylesApiProps.bind: Foldkit ChildAttributes from a primitive, applied by stylesApi; GetStyles now returns Attribute | ChildAttribute, with AppShell, Input and Loader widened to match), so any component can be a Popover target the way Mantine's Popover.Target passes props to its child; (2) components/Popover/Popover.ts on @foldkit/ui's popover (re-exports Model, Message, OutMessage, update, open, close; init animated by default), embedded through h.submodel with toView building the target and Mantine's dropdown (border gray-2/dark-4, white/dark-6, sm/md padding, radius, shadow, z-index 300, max-content or target width via --button-width, 150ms fade on data-closed) and arrow (size 7, offset 5, radius, side or center, placed from the panel's data-placement with stylex.when.ancestor as Splitter does); (3) demos usage, arrow (starts open), same-width, positions (right, 16px, arrow 10px, not portaled, starts open), disabled; (4) Popover.stories.ts. Next pass, when the Mac is free: typecheck and lint at nice 10 one at a time, run src/components/Popover alone, register-check the docs page, screenshot against mantine.dev/core/popover with the docs server niced and stopped after.

**2026-11-04T02:46:14Z**

First run (src/components/Popover only, nice 10): typecheck and lint clean; 9 of 10 stories pass (usage, opening with Mantine's border/background/padding/shadow/z-index/placement/arrow, Escape returning focus, click outside, arrow at bottom-start, positions to the right with 16px plus half the arrow, not portaled, disabled, dark). Failing: Opening Same Width, dropdown 142px instead of the 280px target. @foldkit/ui's anchor sets --button-width on the panel inside Floating UI's size middleware from the reference rect; next step is to check in that story whether the reference (the Button carrying bind) measures 280px and whether the panel's width variable resolves var(--button-width), then fix. Stopped there because the Mac went over its load limit again.

**2026-11-04T03:05:20Z**

Pass 22. Fixed: (1) Same Width: the trigger lost its own inline styles when the popover opened, because Foldkit's Style attribute replaces the element's whole inline style and the bind bundle's Style (position relative, z-index 1 while open) came last; stylesApi now applies bind first so a component's own inline values win (the bundle's style only keeps a trigger above a modal backdrop, which this Popover doesn't render; revisit for a modal popup). (2) The demos that start open (arrow, positions) dropped open's commands, so with animation the panel stayed in its entering state at opacity 0, invisible in the docs; they now start with isAnimated false, and the stories assert the panel is visible. (3) The docs page follows mantine.dev's Popover page, with frame heights for the open demos; docs typecheck/lint/format pass. Remaining: Closing From Outside passed 2 of 3 runs after a fix (it now waits for focus to be in the dropdown before clicking outside, since @foldkit/ui closes on the panel's blur); the failing run's detail wasn't kept. Next: run that story alone several times with logs kept, find which step fails, then screenshot the arrow section again and commit. All uncommitted; the Mac was over its load limit for most of the pass.

**2026-11-04T03:18:38Z**

Pass 23. Flake found and fixed: the closing stories searched document.body for the dropdown's text, and the previous stories render the same demo whose portaled panel Storybook removes asynchronously, so under load the old panel was found; they now take the story's own new panel (the one with the button's -panel id that wasn't there before the click) and wait for that element to be removed, plus aria-expanded false. Proof: the click-outside story alone 4 of 4, then the whole Popover file 5 of 5 (10 stories each); typecheck and lint clean. Committed the component, the bind option and the stories. Still open: in the docs, the Arrow example (starts open, frame 200px) shows only its button although the same demo's story asserts a visible panel at opacity 1; next step is to open the embedded story (iframe.html?id=overlays-popover--arrow&embed=true) in Chrome and see where the panel is, with the docs server under nice 10 and stopped after. Screenshot: ~/tmp/ralph/su-j2e8/su-qf4x/ours-sections.png.

**2026-11-04T03:22:21Z**

Docs example resolved: opening the embedded story (iframe.html?id=overlays-popover--arrow&embed=true) in Chrome showed the panel rendered, visible, at opacity 1, placed bottom with its arrow (embed.png). The blank example in earlier docs screenshots was the screenshot script scrolling the section into view and waiting only 0.5s while the example frame loads lazily on scroll; with a 5s wait the Dropdown arrow section shows the dropdown under the target with the arrow at the start side (ours-arrow.png), matching mantine.dev's Arrow demo (mantine-sections.png). Screenshots in ~/tmp/ralph/su-j2e8/su-qf4x: ours-top, ours-arrow, ours-phone, embed, mantine-top, mantine-sections. Docs server was run under nice 10 and stopped after each use.
