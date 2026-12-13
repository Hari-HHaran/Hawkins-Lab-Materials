# HawKins Lab — AI Learning Hub

HawKins Lab is an eight-week, hands-on AI programme for students across Singapore Management University, run by SMU BIA — AI Lodge. Captain Hariharan. No prior machine learning is assumed. Each two-hour session leads from intuition to a practical team investigation and one reusable part of a hackathon prototype.

## Curriculum

| Week | Investigation | Project HAWK milestone | Status |
| --- | --- | --- | --- |
| 01 | Machine learning | Predict | Complete |
| 02 | Neural networks | Learn | Upcoming |
| 03 | Computer vision | See | Upcoming |
| 04 | Large language models | Communicate | Upcoming |
| 05 | Retrieval augmented generation | Retrieve | Upcoming |
| 06 | Generative and multimodal AI | Create | Upcoming |
| 07 | AI agents and automation | Act | Upcoming |
| 08 | AI integration | Integrate | Upcoming |

See the [course overview](curriculum/course-overview.md), [outcomes](curriculum/learning-outcomes.md) and [teaching schedule](curriculum/teaching-schedule.md).

## Run the student platform on Windows

Use Node.js 22.12 or later and pnpm 10. If pnpm 10 is missing, run `npm.cmd install --global pnpm@10` and open a new terminal.

From the repository root in the VS Code PowerShell terminal:

```powershell
Set-Location .\student-platform
pnpm.cmd install --frozen-lockfile
pnpm.cmd dev
```

Open `http://127.0.0.1:5173/`. Week 01 includes 30 slides, six model and mathematical demos, quiz checkpoints, downloadable lab materials and activity timers. The lesson toolbar also has an overview and shortcut reference. Student progress is stored in the browser. Build once before an offline session with `pnpm.cmd build`, then serve the static copy locally with `pnpm.cmd preview`.

## Prepare a class and open the lab

- Captains start with the [Week 01 learning guide](captain-academy/week-01-machine-learning/01-learning-guide.md) and the [academy index](captain-academy/README.md). Private local files contain the full script, marked answers and instructor notebook.
- Open the [Week 01 lab](practical-labs/week-01-machine-learning/README.md) for the notebook, data, setup, worksheet and challenge. Open the .ipynb with the Jupyter extension in VS Code or upload it and the CSV to Colab.
- Follow the [Project HAWK brief](project-hawk/project-brief.md) and [milestones](project-hawk/weekly-milestones.md) to prepare the final mini hackathon.

## Repository structure

```text
student-platform/  Vue student site, lesson engine, weekly lesson entries and tests
captain-academy/   Preparation guides, weekly briefs and loopback presenter
practical-labs/    Worksheets, data, notebooks, challenges and offline fallbacks
project-hawk/      Project brief, milestones, rubric and runnable starter
curriculum/        Programme objectives and the session plan
resources/         Verified reading and asset provenance
docs/              Installation, build, design, contribution and lesson authoring
.captain-private/  Local gitignored scripts, answers, notes and instructor notebooks
```

Active week conventions and release checks are in [AGENTS.md](AGENTS.md). Follow [adding lessons](docs/adding-lessons.md) to implement Week 02. [Contributing](docs/contribution-guide.md) describes development and content review.

## Deployment and troubleshooting

`pnpm.cmd test` runs the model parity, invalid-input, scoring and timing checks. `pnpm.cmd build` makes `student-platform/dist/`. Only that folder is meant for student hosting. The [deployment guide](docs/deployment.md) explains how to verify and publish it when approved. [Installation](docs/installation.md) covers PowerShell, ports, dependencies and offline operation.

Dataset and model artefacts are generated for this programme from fictional records. The homepage illustration is original generated artwork. See [attribution and learning references](resources/README.md).
