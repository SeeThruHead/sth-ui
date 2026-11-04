import { Effect, Queue, Stream } from "effect"
import type { Cause } from "effect"
import { Message } from "./model.ts"

const offering =
  (queue: Queue.Queue<Message, Cause.Done>, toMessage: (event: PointerEvent) => Message) =>
  (event: PointerEvent): void => {
    Queue.offerUnsafe(queue, toMessage(event))
  }

export const draggingDocument: Stream.Stream<Message> = Stream.callback<Message>((queue) =>
  Effect.acquireRelease(
    Effect.sync(() => {
      const body = document.body.style
      const moved = offering(queue, (event) => Message.MovedPointer({ x: event.clientX, y: event.clientY }))
      const released = offering(queue, () => Message.ReleasedPointer())
      body.setProperty("user-select", "none")
      document.addEventListener("pointermove", moved)
      document.addEventListener("pointerup", released)
      document.addEventListener("pointercancel", released)

      return () => {
        document.removeEventListener("pointermove", moved)
        document.removeEventListener("pointerup", released)
        document.removeEventListener("pointercancel", released)
        body.removeProperty("user-select")
      }
    }),
    (stop) => Effect.sync(stop)
  ).pipe(Effect.flatMap(() => Effect.never))
)
