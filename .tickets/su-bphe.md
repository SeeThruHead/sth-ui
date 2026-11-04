---
id: su-bphe
status: open
deps: []
links: []
created: 2026-11-04T03:31:12Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Tooltip.Floating, Tooltip.Group, closeDelay and interactive

Mantine Tooltip's parts not in the first port (su-bcm0): Tooltip.Floating (follows the pointer), Tooltip.Group (shared open and close delays), closeDelay, interactive, inline, keepMounted, transitionProps and arrowPosition merge. @foldkit/ui's tooltip has no close delay or pointer-follow mode, so these need either an upstream feature or a layer on top. Docs: overlays/tooltip.mdx Differences section lists them.

