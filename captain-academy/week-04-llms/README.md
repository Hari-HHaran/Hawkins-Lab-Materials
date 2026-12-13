# Week 04 · Large Language Models

**Status** Upcoming. This design brief supports lesson development.

## How does AI generate language?

Tokenisation maps text to IDs. Embeddings represent token identity in vectors. Transformer attention lets each position use context under its mask. The model predicts a next-token distribution and a decoding policy selects output.

## Learning objectives

- Trace a short prompt through tokenisation and one generation step.
- Describe the effect of temperature and context limits on outputs.
- Compare prompts and models using fixed questions, a rubric and grounded evidence.

Cover nLP, tokenisation, vocabulary, embeddings, transformers, attention, next-token prediction, pretraining, inference, temperature, context windows, zero- and few-shot prompting, hallucinations and prompt evaluation.

## Interactive classroom plan

- Inspect a clearly identified tokenizer or a marked toy example.
- Play a next-token prediction game with a small vocabulary.
- Adjust temperature in a mathematical softmax simulator.
- Read a labelled, illustrative attention heatmap without treating it as a causal explanation.
- Remove early context to simulate a context-window limit.
- Compare prompts under matching conditions.
- Detect unsupported claims and verify them against a provided source.

Ask for a prediction before each reveal. Give each demo a repeatable default, reset, a clear source label and a fallback. Reserve depth for the demos that serve the three objectives.

## Practical and Project HAWK

Run a model comparison and prompt engineering competition on fixed fictional campus tasks. Use consent-safe inputs and a blind scoring rubric. For **Communicate**, keep a token trace, two controlled prompt comparisons and at least one independently checked unsupported claim. Connect predicted classes in Week 1 to token distributions over a vocabulary. Provide annotated example prompts and model outputs.

## 120-minute outline

Start with a prediction or observation (10 min). Teach the core mechanism (30 min). Move into guided demos (20 min), a break (10 min), the team practical (35 min), a Project HAWK share (10 min) and an exit check (5 min). Investigate this case during rehearsal. a fluent answer invents a policy or ignores an instruction that fell beyond the effective context.

Use the [academy index](../README.md) for the private folder convention.
