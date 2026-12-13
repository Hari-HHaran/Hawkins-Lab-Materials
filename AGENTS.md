# HawKins Lab project instructions

HawKins Lab is the SMU BIA — AI Lodge eight-week beginner AI programme, led by captain Hariharan. Preserve beginner accessibility, actual technical evidence and a 120-minute classroom route.

## Keep the three deliverables aligned

- Student lessons are runnable presentations. Captain Academy prepares captains to teach them. Practical Labs lets teams build the same core capability. Project HAWK makes the capability reusable.
- Use the exact `week-NN-topic` directory already created across the three deliverables. Introduce no duplicate versions of a week. Use British English and match objectives, examples, slide IDs, metrics and terminology across deliverables.
- Follow [the teaching schedule](curriculum/teaching-schedule.md) and [lesson authoring guide](docs/adding-lessons.md). Aim for 25–35 purposeful slides. Give each major concept an intuitive explanation, example, visual or demo where appropriate, common error and a check for understanding.
- Treat Week 01 as the reference for scope and evidence. Finish one week end to end before exposing its student route. Keep pending weeks marked upcoming.

## Student platform

Use Vue 3 Composition API with `<script setup>`, Vue Router, Vite, JavaScript, Tailwind CSS and pnpm. Reuse the renderer, countdown, quiz and progress patterns. Keep content under `src/lessons/`, simulation components under `src/components/simulations/` and calculations independently testable. Use meaningful names and avoid dependencies unless they solve an implemented need. Store progress on the local device.

Follow [the design system](docs/design-system.md). Use warm cream on near-black, crimson for focus and emphasis, a vintage serif for titles, readable body type and a mono face for technical labels. Design for projectors, keyboard input, narrow screens and reduced motion. Use original or appropriately licensed media.

## Evidence, privacy and release

Identify each demo as trained model, mathematical simulation, illustrative example, precomputed measured output or live API. Ask learners to predict before revealing. Offer defaults, reset, validation, pause where time-based and a local fallback. Never invent results, citations or API responses. Keep training, validation and test separated, document assumptions and version reproducible assets.

Keep restricted notes, answer keys and solutions in `.captain-private/captain-academy/week-NN-topic/`. The local presenter reads this tree over loopback. Do not import it into the public app or place it under the Vite root. Share it only through approved private captain storage. Do not commit credentials or personal student data. Do not publish or push without an explicit request.

Run `pnpm.cmd install --frozen-lockfile`, `pnpm.cmd test` and `pnpm.cmd build` from `student-platform`. Check the dev server, student download links, slide jumps, keyboard focus, fullscreen, timer, local progress and reset. For models, compare inference to the exporter and report genuinely held-out evidence. Re-run dataset and notebook checks. Inspect 1366×768, 1440×900 and 1920×1080, and check that the production output contains only student artefacts.
