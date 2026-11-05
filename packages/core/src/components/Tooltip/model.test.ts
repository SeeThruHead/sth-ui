import { describe, expect, it } from "@effect/vitest"
import * as FoldkitTooltip from "@foldkit/ui/tooltip"
import { Effect } from "effect"
import { FloatingMessage, init, initFloating, isOpen, Message, update, updateFloating, updateGroup } from "./model.ts"
import type { Model, Result } from "./model.ts"

const got = (message: FoldkitTooltip.Message) => Message.GotTooltip({ message })

const run = (model: Model, messages: ReadonlyArray<Message>): Result =>
  messages.reduce<Result>((result, message) => update(result.model, message), { model, commands: [] })

const focused = (model: Model) => run(model, [got(FoldkitTooltip.Message.FocusedTrigger())])

const commandResult = (result: Result) => result.commands[0]?.effect ?? Effect.die("no command")

describe("Tooltip's close delay, interactive panel and group, as Mantine's", () => {
  it("closes at once without a close delay", () => {
    const open = focused(init({ id: "a" }))
    expect(isOpen(open.model)).toBe(true)
    const closed = update(open.model, got(FoldkitTooltip.Message.BlurredTrigger()))
    expect(isOpen(closed.model)).toBe(false)
    expect(closed.outMessage?._tag).toBe("Hidden")
    expect(update(closed.model, got(FoldkitTooltip.Message.LeftTrigger())).model.tooltip.isHovered).toBe(false)
  })

  it.live("waits for the close delay, and a return cancels it", () =>
    Effect.gen(function* () {
      const open = focused(init({ id: "a", closeDelay: 300 }))
      const leaving = update(open.model, got(FoldkitTooltip.Message.BlurredTrigger()))
      expect(isOpen(leaving.model)).toBe(true)
      expect(leaving.commands).toHaveLength(1)
      const waited = yield* commandResult(leaving)
      expect(isOpen(update(leaving.model, waited).model)).toBe(false)
      const back = update(leaving.model, got(FoldkitTooltip.Message.FocusedTrigger()))
      expect(isOpen(update(back.model, waited).model)).toBe(true)
      expect(
        update(back.model, Message.CompletedWaitBeforeClosing({ version: back.model.pendingCloseVersion })).commands
      ).toEqual([])
      const entered = run(leaving.model, [got(FoldkitTooltip.Message.EnteredTrigger())])
      expect(update(entered.model, waited).model).toEqual(entered.model)
    })
  )

  it.live("keeps an interactive tooltip open while the pointer is on the panel", () =>
    Effect.gen(function* () {
      const open = focused(init({ id: "a", interactive: true }))
      const leaving = update(open.model, got(FoldkitTooltip.Message.BlurredTrigger()))
      const waited = yield* commandResult(leaving)
      const onPanel = update(leaving.model, Message.EnteredPanel())
      expect(isOpen(update(onPanel.model, waited).model)).toBe(true)
      const off = update(onPanel.model, Message.LeftPanel())
      const offWaited = yield* commandResult(off)
      expect(isOpen(update(off.model, offWaited).model)).toBe(true)
      expect(
        update(off.model, Message.CompletedWaitBeforeClosing({ version: off.model.pendingCloseVersion })).model.tooltip
          .isHovered
      ).toBe(false)
      const plain = focused(init({ id: "b" }))
      expect(update(plain.model, Message.LeftPanel()).model).toEqual(plain.model)
      expect(update(plain.model, got(FoldkitTooltip.Message.PressedEscape())).outMessage?._tag).toBe("Hidden")
    })
  )

  it.live("opens the next tooltip of a group at once and closes the last", () =>
    Effect.gen(function* () {
      const delays = { openDelay: 500, closeDelay: 200 }
      const first = run(init({ id: "a" }), [got(FoldkitTooltip.Message.FocusedTrigger())])
      const leaving = updateGroup(
        [first.model, init({ id: "b" })],
        0,
        got(FoldkitTooltip.Message.BlurredTrigger()),
        delays
      )
      const models = leaving.map((result) => result.model)
      expect(isOpen(models[0] ?? init({ id: "x" }))).toBe(true)
      const entered = updateGroup(models, 1, got(FoldkitTooltip.Message.EnteredTrigger()), delays)
      expect(entered[1]?.model.tooltip.showDelay).toEqual(FoldkitTooltip.init({ id: "x", showDelay: 0 }).showDelay)
      const waitedShow = yield* entered[1]?.commands[0]?.effect ?? Effect.die("no command")
      expect(waitedShow._tag).toBe("GotTooltip")
      const shown = updateGroup(
        entered.map((result) => result.model),
        1,
        got(FoldkitTooltip.Message.FocusedTrigger()),
        delays
      )
      expect(shown.map((result) => isOpen(result.model))).toEqual([false, true])
      const alone = updateGroup(
        [init({ id: "c" }), init({ id: "d" })],
        0,
        got(FoldkitTooltip.Message.FocusedTrigger()),
        delays
      )
      expect(alone.map((result) => isOpen(result.model))).toEqual([true, false])
      const quiet = updateGroup(
        [init({ id: "c" }), init({ id: "d" })],
        0,
        got(FoldkitTooltip.Message.EnteredTrigger()),
        delays
      )
      expect(quiet[1]?.commands).toEqual([])
    })
  )

  it("opens Tooltip.Floating while the pointer is on its target", () => {
    const entered = updateFloating(initFloating({ id: "f" }), FloatingMessage.Entered())
    expect(entered.opened).toBe(true)
    expect(updateFloating(entered, FloatingMessage.Left()).opened).toBe(false)
  })
})
