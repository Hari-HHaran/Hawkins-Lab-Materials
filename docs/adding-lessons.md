# Add a week

1. Read [AGENTS.md](../AGENTS.md), the week’s Captain Academy brief and the [course outcomes](../curriculum/learning-outcomes.md). Agree on three measurable learner outcomes and the Project HAWK evidence.
2. Write the core practical and choice of evidence, including a novice-friendly starter, a private executable solution, synthetic or licensed data and an offline fallback.
3. In the lesson folder, add `slides.js` and local quiz data. Give each slide a stable ID, type, title, minutes and lead. Add the appropriate content, question, optional reveal and optional demonstration key. Code slides carry their own code example. Activity slides can supply a sharing duration. Quiz entries need `prompt`, `choices`, zero-based `correct` and `explanation`. Keep private notes out of student entries.
4. Export the slides, optional simulation component and public resources from the lesson's `index.js`. Put model maths in utils or the weekly folder, and data in the weekly lab with an exporter and parity cases if needed. Declare student downloads in `scripts/sync-lab-resources.mjs`.
5. Finish the Academy material, including the private script with one entry per student slide. Match its IDs, titles and durations to the final student lesson. The current private presenter is configured for Week 01; extend its local week registry and preview paths when adding Week 02.
6. Run the test suite, notebook, viewer, private presenter and projector checks. Check student build contents. Update public status and slide count in `src/lessons/weeks.js` only when the week is fully usable. Update the project milestone and curriculum index.

## Week 02 starting point

Begin with [Neural Networks](../captain-academy/week-02-neural-networks/README.md) and its [practical brief](../practical-labs/week-02-neural-networks/README.md). Reuse the Week 01 split and baseline. Build the editable two-input neuron, an activation comparison and a pauseable learning-rate demo, then integrate a small trained classifier with recorded metrics and a valid notebook. Test each calculation before turning it into a visual.

## Continuation prompt

> Continue HawKins Lab with Week NN, using the existing checkout. Read AGENTS.md, the weekly Captain Academy and practical briefs, the lesson authoring guide and Week 01 as the reference. Deliver one 120-minute beginner lesson with roughly 30 purposeful slides, working resettable simulations, an offline fallback, the captain guides and private materials, a reproducible hands-on lab and the matching Project HAWK milestone. Label evidence sources and verify model results. Test navigation, projected layouts, the build, notebooks and privacy boundaries. Mark the week available after the full lesson passes. Keep the work local unless I explicitly request sharing.
