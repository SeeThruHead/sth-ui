---
id: su-1a8p
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:32Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, buttons]
---
# UnstyledButton

Unstyled polymorphic button. Mantine Buttons component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/UnstyledButton. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T04:50:45Z**

Proof.
1) Checks: moon core:check and docs:check green (37 stories, 100% coverage; docs build with link check).
2) Real behaviour: drove the built docs page and Storybook with Playwright. Keyboard focus shows the ring (outline solid); mod gives data-kind=card; clicking a button and a div logs them; a disabled span does not. Found and fixed: a div/span UnstyledButton had role=button but Enter/Space did nothing; now Enter and Space activate it (OnKeyDownPreventDefault, other keys pass through), proved by KeyboardActivation story and by pressing Enter/Space in Storybook (events div, span). Found and fixed: text used the browser's button font; now inherits the theme font (asserted). mod moved into the Styles API so every component gets Mantine's Box mod.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-1a8p/usage-focused.png, usage-dark-phone.png.
