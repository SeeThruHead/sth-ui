---
id: su-atk1
status: closed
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


## Notes

**2026-11-05T10:31:39Z**

Fixed: refusals no longer resend props.value. A message-free mount on the field (via Input fieldBind) listens to beforeinput and prevents a refused character after checking the field's live text and selection, as react-number-format does: minus without allowNegative, a separator without allowDecimal, and a fraction longer than decimalScale (now judged on the text the keystroke would make, so typing before the separator is allowed). AllowDecimal story types 1.5 at full speed (15) and deletes. NumberInput stories 17/17 at 100%.
