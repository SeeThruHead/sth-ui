---
id: su-h3dq
status: closed
deps: [su-obkn]
links: []
created: 2026-11-03T03:50:29Z
type: task
priority: 0
assignee: Shane Keulen
parent: su-j2e8
tags: [foundation]
---
# Storybook for every component

Storybook (html-vite) with a theme and colour scheme toolbar, stories beside each component, play functions run as component tests in a real browser (vitest + addon-vitest), 100% coverage of components.


## Notes

**2026-11-03T04:40:08Z**

Proof.
1) Checks: moon core:check green, 34 stories at 100%. Static build: storybook:build succeeds.
2) Real behaviour: found and fixed two defects by using it: (a) the production build rendered unstyled because StyleX had no CSS asset to append to; the preview now imports .storybook/preview.css and the built iframe links iframe-*.css with every rule (served on 6121, screenshots match dev); (b) a startup race in the StyleX dev plugin showed a Lightning CSS 'Invalid empty selector' overlay on first load; Vite warmup of src/**/*.ts removes it (fresh restart, immediate load, no error in the log). Onboarding checklist and what's-new pop-up turned off (sidebarOnboardingChecklist, menuOnboardingChecklist, disableWhatsNewNotifications); Introduction story sorts first; theme and scheme toolbar driven in pass 1.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-h3dq/buttons-button--variants-scheme_dark-1000.png and theming-theme--every-accent-scheme_light-390.png (static build), manager-1280.png, manager-390.png.
