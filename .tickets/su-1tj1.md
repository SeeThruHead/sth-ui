---
id: su-1tj1
status: closed
deps: [su-h3dq, su-m6hw, su-zoq9]
links: []
created: 2026-11-03T03:50:33Z
type: feature
priority: 1
assignee: Shane Keulen
parent: su-j2e8
tags: [core, overlays]
---
# Modal

An accessible overlay dialog. Mantine Overlays component (@mantine/core); source ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/core/src/components/Modal. Port every prop, variant, size, named part, CSS variable and sub-component, with the same defaults.

## Acceptance Criteria

Component with Mantine's props and Styles API; stories with play functions by role and name for every variant and state; docs page with live examples and props; light, dark and phone width; checks green with 100% coverage.


## Notes

**2026-11-03T06:19:13Z**

From Portal (su-2iua): portalled content leaves ThemeProvider's subtree, so it gets the default theme and the document's colour scheme. Modal (and every overlay) needs a fix first: either ThemeProvider can also apply its themes and color-scheme to the portal root / :root (Mantine puts its variables on :root), or Portal re-wraps its content in the active theme. Decide before Modal.

**2026-11-03T06:31:24Z**

Resolved by su-64l2: ThemeProvider (scope document, the default) themes <html>, so portalled overlays keep the theme.

**2026-11-03T07:00:36Z**

Proof.
1) Checks: moon core:check --concurrency 1 green (135 stories, 100% coverage). Modal ports title, withCloseButton/closeButtonProps, size (xs-xl, px, CSS), radius, padding, shadow, centered, fullScreen, xOffset, yOffset, zIndex, withOverlay/overlayProps, closeOnClickOutside, closeOnEscape, trapFocus, returnFocus, lockScroll, withinPortal, keepMounted, transitionProps (default fade-down 200ms), Styles API parts root/inner/content/header/overlay/title/body/close, data-centered/full-screen; dialog role with aria-modal, labelled by the title and described by the body. Built on Portal, the document theme, Overlay (fading with the content), Transition, FocusTrap and CloseButton. State: Modal.init/open/close/update; every close request is a Modal message; onClose is the out message Closed. Changes made on the way: FocusTrap waits a frame before its first focus and owns returnFocus (a Portal move drops focus; Mantine also defers); part styles accept inline styles; Modal's lifecycle Mount is always attached and follows data-opened (a conditional Mount never released, which leaked the scroll lock). Follow-up opened: Modal.Root compound parts and Modal.Stack.
2) Real behaviour: 440px dialog, body scroll locked; open moves focus inside, Escape closes and returns focus to the opener, backdrop and close button close it, events logged; centred lg 620px with 32px radius and xl padding; full screen fills the window with no radius; options story with 300px, 40px y offset, no close button, no portal, no lock, Escape and backdrop ignored, blurred backdrop; kept mounted hidden then shown at 15rem. In Chromium: Escape closed, focus inside after opening, focus back on Open modal after closing.
3) Screenshots (read): ~/tmp/ralph/su-j2e8/su-1tj1/opened.png, centered.png, phone-dark.png.
