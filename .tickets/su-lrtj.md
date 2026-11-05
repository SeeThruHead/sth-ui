---
id: su-lrtj
status: closed
deps: [su-h3dq, su-m6hw]
links: []
created: 2026-11-03T03:50:38Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, spotlight]
---
# Spotlight

Command center for your application. Mantine @mantine/spotlight; source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/spotlight. Port every prop, variant, named part and CSS variable, with the same defaults.

## Acceptance Criteria

Same bar as core components: Mantine's props and Styles API, stories with play functions, docs page, light/dark/phone, checks green with 100% coverage.


## Notes

**2026-11-05T17:59:31Z**

Ported in core as Spotlight: model.ts follows Mantine's spotlight store (open, close, toggle, query changes selecting the first action, up and down selection wrapping as selectAction, Enter or click triggering an action and closing unless closeOnActionTrigger or the action's closeSpotlightOnTrigger says not to, query and selection cleared after the exit transition unless clearQueryOnClose is false). filter.ts ports defaultSpotlightFilter, the group flattening and limitActions. The view renders Mantine's parts in core's Modal with the search Input, highlighted labels, groups, nothing found and footer; the shortcut uses the hotkey parser, moved from @sth-ui/hooks into core/hooks/hotkey.ts so core can use it. Logic and stories at 100%.
