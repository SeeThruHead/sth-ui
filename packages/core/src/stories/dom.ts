export const present = <Found>(found: Found | null | undefined): Found => {
  if (found === null || found === undefined) throw new Error("Expected the element on the page, but it is not there")

  return found
}
