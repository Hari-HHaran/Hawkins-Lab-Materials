# Synthetic attendance data

`attendance.csv` contains 720 fictional student–event opportunities. There are no real event check-ins, identifiers or student records. The 10 columns before `attended` are available at the fictional prediction deadline. `prior_attendance` refers to earlier events. The label uses 0 for missed and 1 for attended.

| Column | Meaning |
| --- | --- |
| ticket_price | Whole SGD in S$5 increments, 0–30 |
| friends | Number already planning to attend, 0–6 |
| food | Free food advertised, 0 no or 1 yes |
| travel_minutes | Estimated journey, 5–80 minutes |
| duration | Advertised duration, 30–180 minutes |
| weekend | 0 weekday or 1 weekend |
| interest | Fictional interest scale, 1–5 |
| workload | Fictional academic workload scale, 1–5 |
| category | 0 Tech, 1 Social, 2 Careers, 3 Arts |
| prior_attendance | Earlier events attended, 0–5 |
| attended | Fictional observed outcome, 0 or 1 |

Run `python practical-labs/week-01-machine-learning/datasets/generate_attendance.py` from the repository root. Seed 2026 gives the classroom CSV. The generator forms a log-odds score from pre-event variables, applies the logistic transform and independently draws the label from that probability. The probabilities never appear as input columns. The coefficients encode fictional assumptions and do not measure behaviour at SMU.

`train_and_export.py` regenerates the canonical dataset, trained tree and Python parity fixtures. The category integer is a teaching simplification. A production artefact should use an encoding whose semantics match the intended split, such as one-hot encoding, and fit preprocessing on training data.
