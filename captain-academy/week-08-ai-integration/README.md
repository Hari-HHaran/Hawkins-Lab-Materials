# Week 08 · AI Integration

**Status** Upcoming. This design brief supports lesson development.

## How do we build an AI product?

An AI product combines models with application boundaries, interfaces, storage and operational decisions. Evaluate the user journey and the failure path as well as model output.

## Learning objectives

- Draw input, model, application and storage boundaries for an AI product.
- Compare two model choices including cost, latency and evaluation trade-offs.
- Demonstrate a two-capability prototype with a failure case and fallback.

Cover frontend, backend, databases, APIs, model selection, capability composition, fine-tuning, evaluation, cost, latency, deployment, hackathon preparation and presentation.

## Interactive classroom plan

- Arrange an application architecture and trace one request.
- Compare model candidates against fictional budget, latency and quality constraints.
- Calculate cost from user-supplied request volume and unit prices with explicit units.
- Inject a timeout into an application workflow simulator.
- Score a sample prototype using the Project HAWK rubric.

Ask for a prediction before each reveal. Give each demo a repeatable default, reset, a clear source label and a fallback. Reserve depth for the demos that serve the three objectives.

## Practical and Project HAWK

Run a mini hackathon using the Project HAWK starter contract. Combine two AI capabilities and demo a normal path, a measurable check and a safe fallback. For **Integrate**, keep a working prototype, architecture sketch, measured evaluation, cost assumptions and an observed failure path. Reuse any two supported components from earlier lessons. Supply mock inputs and starter interfaces so missed sessions are recoverable.

## 120-minute outline

Start with a prediction or observation (10 min). Teach the core mechanism (30 min). Move into guided demos (20 min), a break (10 min), the team practical (35 min), a Project HAWK share (10 min) and an exit check (5 min). Investigate this case during rehearsal. hidden downstream latency or failure leaves the user without a result; an expensive fallback is called repeatedly.

Use the [academy index](../README.md) for the private folder convention.
