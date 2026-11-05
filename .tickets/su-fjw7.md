---
id: su-fjw7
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
# CopyButton

Copies given text to clipboard. Mantine Buttons component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/CopyButton. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-05T00:47:27Z**

CopyButton built as Mantine's: it renders nothing itself; children gets { copied, copy } and returns your button. Model in model.ts: Pressed writes the value with navigator.clipboard.writeText (a WriteClipboard command; a refusal leaves copied false), Copied sets copied and schedules ResetAfter(timeout, default 1000) guarded by a generation so stale results and timers are ignored. Component tests now run with clipboard-read and clipboard-write granted so the stories copy for real. Proof on STHDEV: logic tests 2/2 (incl. the refusal path and the timer, model.ts at 100%); CopyButton stories 4/4 three runs (Usage, Copying reads https://mantine.dev back from the clipboard and returns to Copy url after the timeout, Timeout, WaitingLonger still copied at 1.3s and back by 2s); core:check and docs:check green at 100%; Playwright on the built Storybook read the clipboard back for both demos. Screenshots ~/tmp/ralph/su-j2e8/su-fjw7: ours-usage-before/after, ours-timeout-before/after.
