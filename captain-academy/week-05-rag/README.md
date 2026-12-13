# Week 05 · Retrieval Augmented Generation

**Status** Upcoming. This design brief supports lesson development.

## How do we give AI external knowledge?

RAG retrieves information before constructing a prompt. Retrieval and generation have separate opportunities to fail. A source pointer supports a claim only if the retrieved passage actually entails it.

## Learning objectives

- Trace documents through chunking, embeddings, retrieval and prompt construction.
- Compute cosine similarity for a pair of small vectors and interpret top-k.
- Measure retrieval coverage and check generated claims against retrieved evidence.

Cover document loading, chunk size and overlap, vector representations, embeddings, cosine similarity, semantic search, vector stores, top-k retrieval, context augmentation, grounding, RAG vs fine-tuning and evaluation.

## Interactive classroom plan

- Change document chunk size and overlap and inspect boundaries.
- Plot offline example embeddings and distinguish similarity from projecting distance.
- Calculate cosine similarity of two editable vectors.
- Compare lexical and semantic retrieval on a known question.
- Step through an animated RAG pipeline with pause and replay.
- Diagnose missing context, irrelevant results and unsupported output as separate failures.

Ask for a prediction before each reveal. Give each demo a repeatable default, reset, a clear source label and a fallback. Reserve depth for the demos that serve the three objectives.

## Practical and Project HAWK

Build a small study assistant from fictional lecture notes. Compare two chunk settings and measure retrieval on a fixed answerable and unanswerable question set. For **Retrieve**, keep a retrieval table with top-k evidence hits, one supported answer and one abstention or escalation. Use Week 4 prompts and evaluation principles. Provide a verified sample corpus, precomputed retrieval examples and a no-key offline baseline.

## 120-minute outline

Start with a prediction or observation (10 min). Teach the core mechanism (30 min). Move into guided demos (20 min), a break (10 min), the team practical (35 min), a Project HAWK share (10 min) and an exit check (5 min). Investigate this case during rehearsal. an answer cites a retrieved chunk that is irrelevant or only partially supports its claim.

Use the [academy index](../README.md) for the private folder convention.
