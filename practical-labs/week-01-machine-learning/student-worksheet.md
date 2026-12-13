# Student worksheet · What would you predict?

**Before training (5 min).** Pick a fictional event. Set a prediction deadline. Record one feature known before that deadline, one label and one example of leakage. What would you do if the workload field were missing?

**Train and select (17 min).** Run the split and predict the three row counts. Add depth candidates 1, 5, 12 and unrestricted to the starter. Record two candidates' training and validation scores. Select the strongest validation result, preferring the shallower tree on a tie. Lock your choice before evaluating test.

**Probe errors (13 min).** Compare your chosen tree with the majority baseline. Record the confusion matrix row by row. Which mistaken allocations would your organiser pay for? Probe two cases that vary by one input. Explain what the result tells you about the fitted tree.

**Share (10 min).** Show a worked prediction, one number from held-out evaluation, one caveat about fictional data and one situation where a human should review the result. Keep your input names, allowed values and sample prediction for Project HAWK.

## Offline route

On slide 21, choose two depths and read the measured train and validation scores. Lock a depth for discussion. On slide 23, interpret the displayed test matrix for the reference depth 5 model. On slide 19, vary one input and explain the branch it crosses. If your chosen depth differs, label the observed test numbers as results for the reference, and explain how you would properly obtain a test result for your candidate.
