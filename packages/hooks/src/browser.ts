import type { Duration } from "effect"
import { Option, Stream } from "effect"
import { colorSchemeChanges, darkQuery } from "./useColorScheme/colorScheme.ts"
import type { ColorScheme } from "./useColorScheme/colorScheme.ts"
import { idleChanges } from "./useIdle/idle.ts"
import type { IdleOptions } from "./useIdle/idle.ts"
import { mediaQueryMatches } from "./useMediaQuery/mediaQuery.ts"
import { orientationChanges } from "./useOrientation/orientation.ts"
import type { Orientation } from "./useOrientation/orientation.ts"
import { eventsOf } from "./useWindowEvent/windowEvent.ts"
import { watch } from "./shared/watch.ts"
import { networkOf } from "./useNetwork/network.ts"
import type { Network } from "./useNetwork/network.ts"
import type { ScrollPosition } from "./useWindowScroll/scroll.ts"
import { hotkeysOn } from "./useHotkeys/hotkey.ts"
import type { HotkeyItem, HotkeysOptions } from "./useHotkeys/hotkey.ts"
import { pointOf } from "./useLongPress/longPress.ts"
import type { ListenerOptions } from "./useWindowEvent/windowEvent.ts"

export const windowEvent = <A extends Event = Event>(type: string, options: ListenerOptions = {}): Stream.Stream<A> =>
  eventsOf<A>(window, type, options)

export const mediaQuery = (query: string): Stream.Stream<boolean> => mediaQueryMatches(window.matchMedia(query))

export const colorScheme: Stream.Stream<ColorScheme> = Stream.suspend(() =>
  colorSchemeChanges(window.matchMedia(darkQuery))
)

export const idle = (timeout: Duration.Input, options: IdleOptions = {}): Stream.Stream<boolean> =>
  idleChanges(document, timeout, options)

export const orientation: Stream.Stream<Orientation> = Stream.suspend(() =>
  orientationChanges(window.screen.orientation)
)

export const reducedMotion: Stream.Stream<boolean> = Stream.suspend(() =>
  mediaQuery("(prefers-reduced-motion: reduce)")
)

export const hash: Stream.Stream<string> = Stream.suspend(() =>
  watch([[window, ["hashchange"]]], () => window.location.hash)
)

export const documentVisibility: Stream.Stream<DocumentVisibilityState> = Stream.suspend(() =>
  watch([[document, ["visibilitychange"]]], () => document.visibilityState)
)

export const pageLeave: Stream.Stream<Event> = Stream.suspend(() => eventsOf(document.documentElement, "mouseleave"))

export const windowScroll: Stream.Stream<ScrollPosition> = Stream.suspend(() =>
  watch([[window, ["scroll", "resize"]]], () => ({ x: window.scrollX, y: window.scrollY }))
)

const isEventTarget = (value: unknown): value is EventTarget => value instanceof EventTarget

export const network: Stream.Stream<Network> = Stream.suspend(() => {
  const connection = Reflect.get(navigator, "connection")

  return watch(
    [
      [window, ["online", "offline"]],
      ...Option.toArray(Option.liftPredicate(connection, isEventTarget)).map(
        (target): readonly [EventTarget, ReadonlyArray<string>] => [target, ["change"]]
      )
    ],
    () => networkOf(navigator.onLine, connection)
  )
})

export const hotkeys = (items: ReadonlyArray<HotkeyItem>, options: HotkeysOptions = {}): Stream.Stream<string> =>
  Stream.suspend(() => hotkeysOn(document.documentElement, items, options))

export const mousePosition: Stream.Stream<{ readonly x: number; readonly y: number }> = Stream.suspend(() =>
  eventsOf(document, "mousemove").pipe(Stream.map(pointOf))
)

export const textSelection: Stream.Stream<string> = Stream.suspend(() =>
  watch([[document, ["selectionchange"]]], () => String(document.getSelection()))
)

export const fullscreen: Stream.Stream<boolean> = Stream.suspend(() =>
  watch([[document, ["fullscreenchange", "fullscreenerror"]]], () => document.fullscreenElement !== null)
)

export const eyeDropperSupported = (): boolean => "EyeDropper" in window && !navigator.userAgent.includes("OPR")
