---
id: su-mrcn
status: closed
deps: [su-m6hw]
links: []
created: 2026-11-03T03:51:14Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, hooks]
---
# @sth-ui/hooks package

Mantine's hooks that still mean something under the Elm architecture, as Foldkit Commands, Subscriptions, Mounts and pure modules. Not ported, because Foldkit or Effect already does the job: useCounter, useDisclosure, useToggle, useSetState, useInputState, useMap, useSet, usePrevious, useId, useUncontrolled (the Model holds state); useDebounced*/useThrottled* (Effect Schedule and Stream.debounce/throttle); useInterval, useTimeout (Subscription with Stream.tick, Effect.sleep); useFetch (effect/http); useMergedRef; useHover (CSS :hover or OnMouseEnter/Leave); every lifecycle hook (useDidUpdate, useForceUpdate, useIsomorphicEffect, useLogger, useShallowEffect, useMounted, useIsFirstRender).


## Notes

**2026-11-05T14:05:37Z**

Package set up: packages/hooks (@sth-ui/hooks) with the same typecheck/lint/format/logic/component test tasks as charts (100% coverage), Storybook reusing core's preview (port 6122), stories in core's .storybook-all for the docs, docs tools reading it (hooks/<Folder>/<file>), a Hooks docs section, and dagger CI steps.

**2026-11-05T15:10:59Z**

All hook tickets closed. Added a Hooks overview docs page: how Mantine's hooks map onto Foldkit (state → pure functions over the Model, one-off effects → Commands, listening → Streams for Subscriptions, refs → Mounts), where each kind lives in the package, and which hooks are deliberately not ported and what replaces them.
