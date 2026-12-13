# Live demo guide · Week 01

## Before class

- Start the student platform at `http://127.0.0.1:5173`. Confirm the browser can enter fullscreen and the projector uses an extended desktop.
- Open the student notebook and CSV locally, run the first fit cell and stop before test. Open the private solution in a separate laptop-only window. On a mirrored display, use the printable script privately and project only the student site.
- Download the learner files from Resources. Keep one copy beside the presenter laptop in case the internet is unavailable.
- Rehearse slides 17, 19, 21, 23 and 25. Ask for a prediction before changing a control. Use **Reset slide** to restore the initial state.

## Demonstrate the evidence chain

| Slide | Action | What to say and look for |
| --- | --- | --- |
| 17 | Ask for 60/20/20, then increase training to 75%. | Confirm the initial 432/144/144 and point to the smaller fixed total left for validation and test. Python also stratifies the outcome. |
| 19 | Read the first branch. Set interest to 1, then 5 and compare paths. | Leaf label counts come from training. If a feature never appears along this path, changing it can leave the prediction unchanged. |
| 21 | Read training and validation bars at depth 1, 5 and unlimited. | Values come from Python fits. The selected depth gives 74.3% validation accuracy. The test split did not guide selection. |
| 23 | Add 10 false positives and explain the change. Try an empty cell, then reset. | Precision drops from 56/83 to 56/93. Recall stays 56/73. An empty input is rejected. |
| 25 | Run the prepared notebook through a fit and validation score. | `np.loadtxt` reads the CSV. Slice the last column as y and the rest as X. `train_test_split` partitions row indices. `fit` learns a tree. `score` compares predicted and known validation outcomes. `predict` applies a locked model. |

For the team reference at the end, running the full depth search yields depth 5 and a test matrix of [[44, 27], [17, 56]]. The starter has depth 2 until learners implement selection. Avoid changing the model after viewing test unless the new comparison stays on validation or a fresh hold-out is available.

If Python or Colab fails, open the browser chart and matrix offline, copy the numbers onto the board, and trace an event by hand. For a dead projector, draw the slide 18 one-split illustration and walk through worked example 5 in pairs.
