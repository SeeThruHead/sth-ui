---
id: su-2iua
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:35Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, miscellaneous]
---
# Portal

Renders component outside of parent element tree. Mantine Miscellaneous component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Portal. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:20:20Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (105 stories, 100% coverage). Portal ports target (CSS selector; one that matches nothing renders nothing, as Mantine), reuseTargetNode (default true: @foldkit/ui's shared portal root via portalToContainingRoot, so it stacks with foldkit Popover/Menu; false: own body > div[data-portal] removed on unmount), Styles API root, data-portal. The move is a Foldkit Mount reporting Portal.Message through toParentMessage.
2) Real behaviour: content escapes a 40px overflow-hidden box into #foldkit-portal-root; renders inside #portal-target; missing target renders nothing; own node created and removed on toggle, recreated on toggle back; unmount removes the shared root. Harness fix: each story now disposes the previous story's Foldkit runtime (document event), which also runs Mount releases, so portalled leftovers no longer leak between stories.
Known gap, noted on Modal (su-1tj1): portalled content leaves ThemeProvider, so it loses the theme font and colour scheme (screenshot usage-dark.png). Needs a decision before overlays.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-2iua/usage.png, target.png, usage-dark.png.
