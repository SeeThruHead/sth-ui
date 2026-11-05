import type { Duration } from "effect"
import { Stream } from "effect"
import { colorSchemeChanges, darkQuery } from "./useColorScheme/colorScheme.ts"
import type { ColorScheme } from "./useColorScheme/colorScheme.ts"
import { idleChanges } from "./useIdle/idle.ts"
import type { IdleOptions } from "./useIdle/idle.ts"
import { mediaQueryMatches } from "./useMediaQuery/mediaQuery.ts"
import { orientationChanges } from "./useOrientation/orientation.ts"
import type { Orientation } from "./useOrientation/orientation.ts"
import { eventsOf } from "./useWindowEvent/windowEvent.ts"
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
