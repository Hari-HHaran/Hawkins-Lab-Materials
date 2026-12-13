# Captain readiness check · Week 01

Allow 25–30 minutes. Explain the reasoning aloud afterwards. Mark out of 40 using the private key.

## Multiple choice · one mark each

1. Which pair best represents a fixed rule then a learned relationship? A. Weekend entry policy, attendance prediction. B. Attendance prediction, weekend entry policy. C. Two CNN classifiers. D. Two written rules.
2. What makes attendance classification supervised? A. The data are tabular. B. A label is observed for each past opportunity. C. The model is small. D. The outcome is Boolean.
3. Which activity is unsupervised? A. Predict labelled spam. B. Predict numeric rent from leases. C. Group unlabelled songs by tempo and energy. D. Learn driving from lap rewards.
4. Which action best represents reinforcement learning? A. Decode an RGB pixel. B. Search a public timetable. C. Fit attendance labels. D. Learn a sequence of moves from cumulative game rewards.
5. Which feature leaks the target for ordering meals on Monday? A. Price already published. B. Thursday's door check-in for this event. C. Previous event count known Monday. D. Advertised duration.
6. Which data choose the maximum depth? A. Test. B. All rows fitted together. C. Validation. D. The future event.
7. With the rule x ≤ 3, where does x=3 go? A. Left. B. Right. C. Both. D. The row disappears.
8. A deeper tree improves train accuracy but hurts validation. Which is a plausible explanation? A. Better test accuracy is certain. B. It may overfit. C. It must have more input features. D. It must be underfitting more.
9. Actual attend, predicted miss is which cell? A. TN. B. TP. C. FP. D. FN.
10. What is positive precision when TP=6 and FP=2? A. 6/(6+FN). B. 8/6. C. 6/8. D. 2/8.

## Short answers · two marks each

1. Explain training and inference using the identical fitted tree.
2. Give one sensible feature for the attendance case. Explain why the prediction deadline matters.
3. Define classification and regression by giving two targets for the same event.
4. Explain how a model can have high accuracy while offering little value. Give a baseline.
5. Describe the value and one limitation of stratifying on attendance here.

## Scenarios · four marks each

1. Model A gets 75% validation and 67% test. B gets 73% validation and 72% test. The team had committed to validation accuracy. Explain which model is selected, what the test score means and how a fair comparison could be designed next time.
2. A hypothetical test matrix is [[18, 2], [5, 15]]. Write down accuracy, precision and recall, then name one relevant policy trade-off.
3. A campus events dataset contains multiple opportunities for each student and will be used next semester. Explain two reasons a random row split may mislead and propose an evaluation design.

## Practical challenges · four marks each

1. Trace two feature settings in the browser tree. Record the first changed comparison, both leaf label counts and how you would explain uncertainty in the predictions.
2. In five sentences, explain to a new captain how to regenerate the dataset, reproduce model selection and decide whether an extension was evaluated fairly.
