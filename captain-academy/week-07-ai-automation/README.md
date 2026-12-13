# Week 07 · AI Agents & Automation

**Status** Upcoming. This design brief supports lesson development.

## How does AI take action?

An automation follows a defined workflow. An agent can use model outputs to choose a next action. Validate data at every tool boundary and route external actions through human review.

## Learning objectives

- Read an HTTP request and validate JSON against an expected shape.
- Trace a tool call and explain the role of validation and a human checkpoint.
- Build a draft-only workflow that handles a missing field or unavailable tool.

Cover chatbots, automation and agents, APIs, HTTP requests and responses, JSON, structured outputs, function calling, triggers, actions, branches, memory, human review and error handling.

## Interactive classroom plan

- Inspect an illustrative local request, response and status code.
- Edit a JSON record and display schema validation errors.
- Arrange a workflow with keyboard controls and optional drag-and-drop.
- Simulate function calling with approved offline mock tools.
- Trace the agent's chosen branch and human approval checkpoint.
- Inject a timeout or malformed output and observe the fallback.

Ask for a prediction before each reveal. Give each demo a repeatable default, reset, a clear source label and a fallback. Reserve depth for the demos that serve the three objectives.

## Practical and Project HAWK

Build a meeting secretary for a fictional transcript. Produce a summary, action items and draft updates for review. Use local mock endpoints. For **Act**, keep a JSON draft, a visible review checkpoint and a recorded malformed-input or timeout test. Reuse Week 4’s structured prompting and Week 5’s evidence attribution. Provide a complete sample transcript and a local tool sandbox.

## 120-minute outline

Start with a prediction or observation (10 min). Teach the core mechanism (30 min). Move into guided demos (20 min), a break (10 min), the team practical (35 min), a Project HAWK share (10 min) and an exit check (5 min). Investigate this case during rehearsal. a draft omits an owner, invents a deadline or treats an unavailable tool as successful.

Use the [academy index](../README.md) for the private folder convention.
