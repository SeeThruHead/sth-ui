import { describe, expect, it } from "@effect/vitest"
import { Message as TransitionMessage } from "../Transition/model.ts"
import { gotTransition, Message } from "./model.ts"

describe("modal state", () => {
  it("wraps transition messages", () => {
    const message = TransitionMessage.EndedAnimation({ generation: 1 })
    expect(gotTransition(message)).toEqual(Message.GotTransition({ message }))
  })
})
