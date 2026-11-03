---
id: su-87cc
status: open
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

