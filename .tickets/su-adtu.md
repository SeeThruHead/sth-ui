---
id: su-adtu
status: closed
deps: []
links: []
created: 2026-11-06T13:06:29Z
type: epic
priority: 2
assignee: Shane Keulen
---
# Test update functions as foldkit Stories

Every unit test of an update function (model.test.ts and the like) is written with foldkit's Story (foldkit/test): given a model, send Messages, assert the model, the pending Commands and the out message, and resolve Commands by their definition instead of running them. Browser stories stay as they are; Scene is not used for now. Updates that take a third argument get a closure; updates that return outMessages (plural) get a shared helper in @sth-ui/testing if Story cannot assert them. Coverage stays at 100%.


## Notes

**2026-11-06T13:09:27Z**

Pattern (from Tooltip): story(update, given(model), message(...), model(assert), Command.expectExact(Def), Command.resolve(Def, childMessage)). Story maps a resolved Message back through mapMessage, so resolve with the child's own Message. Story refuses a new Message while Commands are pending: build race setups with modelAfter(update, init, messages) from @sth-ui/testing/Story.ts and send the late completion as a message. Updates with outMessages go through listingOutMessages. A Command's own effect is tested once directly with TestClock, since Story never runs it.

**2026-11-06T13:47:23Z**

All six tickets done. Every update test in core, dates, schedule, form and code-highlight is a foldkit Story; the convention is written up in docs/architecture.md under Testing update. Full core check passed: 1327 component and 445 logic tests at 100% coverage.
