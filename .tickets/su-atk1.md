---
id: su-atk1
status: open
deps: []
links: []
created: 2026-11-04T09:37:50Z
type: task
priority: 2
assignee: Shane Keulen
parent: su-j2e8
---
# NumberInput refusal resets to a stale value

NumberInput refuses a character (decimal when allowDecimal is false, minus when allowNegative is false, digits past decimalScale) by sending onChange(props.value) from beforeinput. If the previous keystroke has not rendered yet (typing faster than a frame, or a busy device), props.value is the value before it, so the refusal wipes that keystroke: typing 1.5 quickly gave 5. Seen under full-suite load in the AllowDecimal story (now waits between keys). Fix: give NumberInput its own Model or a refusal message so the refusal does not resend a value, or read the field's text.

