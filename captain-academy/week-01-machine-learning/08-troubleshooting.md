# Troubleshooting · Week 01

| Symptom | Likely cause | Fix | Fallback |
| --- | --- | --- | --- |
| Notebook cannot import sklearn. | Wrong interpreter or missing packages. | Select the installed venv kernel and rerun imports. | Open slides 19, 21, 23. |
| Notebook cannot find attendance.csv. | Runtime directory differs or Colab upload expired. | Put the CSV beside the notebook or upload it to the Colab Files pane. Verify the name. | Use the synthetic reference checkpoints. |
| Model scores differ. | Different candidates, version, ordering or split seed. | Check scikit-learn 1.9.1, seed 42 and [432,144,144]. Inspect the chosen depth before comparing. | Ask the group to report its actual config. |
| Wrong class for a hand-typed event. | Feature order or units changed. | Build the row using the exported field names and convert units before inference. | Trace the browser path manually. |
| Matrix says undefined. | A denominator is zero. | Identify which total is zero. Restore the reference counts. | Draw an all-negative-prediction example. |
| A slider captures arrow keys. | Focus is in an interactive field. | Finish the edit and click Next, or focus the slide heading before using shortcuts. | Use on-screen controls. |
| Port 5173 is busy. | Another dev process is running. | Stop that process if it is yours, or set a new port for student-only viewing. The local presenter expects port 5173. | Use the production preview for a student-only session. |
| Presenter notes are missing. | No local private checkout/copy. | Verify the full path listed in the academy README. | Open the private script directly from your approved copy. |
| Fullscreen fails. | Browser or embedding context denies fullscreen. | Open the student site directly in a top-level window and use the Fullscreen button. | Maximise the window or use the browser fullscreen command. |
