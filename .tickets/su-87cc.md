---
id: su-87cc
status: closed
deps: [su-m6hw]
links: []
created: 2026-11-03T03:51:16Z
type: feature
priority: 2
assignee: Shane Keulen
parent: su-j2e8
tags: [extension, form]
---
# @sth-ui/form: form state as a Foldkit submodel

Port use-form and use-field as a submodel: values, errors, touched, dirty, submitting, getInputProps equivalents that wire sth-ui inputs (value, Message, error), reset, setValues, setFieldValue, initialize. Validation from Effect Schema (replacing zod/yup resolvers), the premade validators, nested object and list fields (insertListItem, removeListItem, reorderListItem), form status and form actions. Source: ~/tmp/investigations/sth-ui/source/mantine/packages/@mantine/form.


## Notes

**2026-11-05T19:28:15Z**

Ported as the @sth-ui/form package. paths.ts and lists.ts port Mantine's immutable path helpers (refusing prototype paths) and list state moves; validators.ts ports every premade validator; validate.ts ports rule records with list items and formRootRule, validate functions, async rules as Effects, field validation, shouldValidateOnChange and getStatus, with schemaResolver for Effect Schema and standardResolver for any Standard Schema. form.ts is useForm as a submodel: values, errors, touched, dirty, submitting, validating, initialize, reset, setValues, setFieldValue, list actions, validate on change or blur with debounce, async validation with stale results dropped, submit with transformValues. inputs.ts wires sth-ui inputs (getInputProps); field.ts is useField. Logic at 100%, stories for the three demos, docs pages under Form.
