---
id: su-werl
status: closed
deps: []
links: []
created: 2026-11-03T03:50:29Z
type: task
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [foundation]
---
# Gitea repo and CI

Ask the homelab agent for sth/sth-ui on Gitea and CI; push; check CI runs the Dagger check.


## Notes

**2026-11-03T03:52:08Z**

Homelab agent created sth/sth-ui on Gitea (private, Actions on) and set origin ssh://git@gitea.sthloc.vip:2223/sth/sth-ui.git. No MOON_CACHE_TOKEN or GitHub mirror (sth-herdr has neither). First push of main done; boat-ci wakes in about 8 minutes.

**2026-11-03T04:24:29Z**

No CI run existed: the push that created main touched only .tickets/, which ci.yml ignores, so Gitea skipped it (homelab agent). Added workflow_dispatch so the homelab agent can trigger runs; the next push carries code and should start one.

**2026-11-03T04:53:11Z**

Proof: Gitea run 1515 on 4cc08f3 (docs site, includes the coverage-directory fix 5490104) passed: checkout and dagger call check (moon :check across lint, testing, core with browser stories, docs build) on the boat runner (homelab agent and prwatch both report PASSED). Earlier runs 1508/1509/1514 were cancelled by the concurrency group when a newer push arrived; 1513 failed on the shared coverage directory, fixed in 5490104.
