# Captain Academy

Study one week at a time using the guide, deep dive and worked examples. Rehearse with the script and demo guide, then use the assessment to check whether you can explain the mechanisms and expected results. The Week 01 [academy materials](week-01-machine-learning/README.md) are complete. Future folders document planned demonstrations and outcomes.

## Private notes and solutions

This checkout’s private files go under `.captain-private/captain-academy/week-01-machine-learning/`:

- `04-teaching-script.md` and `presenter-notes.json`
- `10-assessment-answers.md`
- `instructor-solutions/attendance-solution.ipynb`

The outer `.captain-private/` and any `instructor-solutions/` folder are gitignored. A fresh public or student clone lacks these local files. To share within the captain team, copy only the private `captain-academy` tree into a separate private GitHub repository or approved shared folder. Grant access only to the captains. Each captain copies the approved private tree under `.captain-private/` in their local project checkout. Keep private assets out of the student build and do not place credentials in either checkout.

## Run the private presenter

1. Start the student dev server at `http://127.0.0.1:5173/`.
2. In a second PowerShell terminal at the repository root, run `node captain-academy/presenter/server.mjs`.
3. Open `http://127.0.0.1:4174/` on the captain's laptop. It shows the current and next student slides, timing, notes and expected responses.
4. Use **Open projector window** and move that separate window to the extended display. Use the private presenter's Previous, Next or slide picker to advance both. The public projector window supports browser fullscreen.
5. Keep the private window on the captain's screen. In a mirrored display setup, use an offline printout or a separate device for the notes.

The presenter serves only loopback and uses the local private notes. Keeping private files available on the classroom laptop is required. Use the Markdown script as the offline presenter fallback.
