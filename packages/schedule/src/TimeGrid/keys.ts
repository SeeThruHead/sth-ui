import { Option } from "effect"

export type SlotPosition = { readonly column: number; readonly slot: number }

export const slotTarget = (
  key: string,
  position: SlotPosition,
  size: { readonly columns: number; readonly slots: number }
): Option.Option<SlotPosition> => {
  if (key === "ArrowUp")
    return position.slot > 0 ? Option.some({ ...position, slot: position.slot - 1 }) : Option.none()
  if (key === "ArrowDown") {
    return position.slot < size.slots - 1 ? Option.some({ ...position, slot: position.slot + 1 }) : Option.none()
  }
  if (key === "ArrowLeft") {
    return position.column > 0 ? Option.some({ ...position, column: position.column - 1 }) : Option.none()
  }
  if (key !== "ArrowRight") return Option.none()

  return position.column < size.columns - 1 ? Option.some({ ...position, column: position.column + 1 }) : Option.none()
}
