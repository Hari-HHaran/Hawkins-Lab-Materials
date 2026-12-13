# Project HAWK starter

This CPU-only example connects the trained Week 01 tree to a transparent keyword lookup. The lookup is an illustrative application step. Replace it with an evaluated second AI capability when building the hackathon prototype.

From the repository root:

```powershell
node project-hawk/starter-template/run.mjs
node project-hawk/starter-template/run.mjs project-hawk/starter-template/example-input.json
```

The program accepts a JSON object containing a `caseId`, the ten pre-event `features`, and a `question`. Use a fictional case ID. It prints a prediction with evidence, a sample information match, and a human review state. If a feature is invalid, the workflow reports that review is needed and exits non-zero. Try an unknown question to see the source fallback.

To integrate a new capability, preserve the input/result contract and attach provenance to its output. Add positive, borderline and malformed cases. Record observed quality, latency and what happens when a capability is unavailable.
