# Contribution guide

Keep changes reviewable. Use the existing weekly names and teaching vocabulary. Prefer small components with readable names. Put calculations where they can be tested without rendering Vue. Keep expected measurements tied to the dataset, dependency versions, split seed and exact configuration.

Before handoff or an approved pull request, rebuild the public assets and verify chapter navigation, declared resources, keyboard focus, presentation sizing and the private build boundary. Read the practical from a clean environment and execute the notebook cells top to bottom. Inspect accuracy and failure cases in the intended setting.

Check `git status --short --ignored` before staging. Exclude `.captain-private/`, credentials, student information, generated browser QA artefacts and dependencies. Only publish or push with explicit authorisation.
