# Worked examples · Week 01

## 1. Predict at the right time

The organiser wants an attendance prediction on Monday. The event is Friday. The sheet contains Monday interest rating 4, S$10 ticket price, travel time 25 minutes, Friday door scan and the attendance outcome. First state the task as predict Friday attendance on Monday. Keep interest, price and travel time. Use attendance as y. Remove the Friday scan, since it directly reveals whether the attendee arrived. A mistaken approach keeps all columns with a high statistical correlation. A safe alternative is to keep the number of past events attended up to Monday. That feature has a different time boundary from the scan.

## 2. Compare two split candidates with Gini

Eight rows are balanced, so parent Gini is 1−(4/8)²−(4/8)²=0.50. Interest ≤3 groups one yes and three no on the left, three yes and one no on the right. Each child has Gini 0.375. The weighted child Gini is (4/8)×0.375+(4/8)×0.375=0.375, giving gain 0.125. A food split yields 2 yes out of 4 on each side and gain 0. Choose interest among these two candidates. If children have different counts, multiply by their proportions. Averaging them equally is a common error. Entropy is an alternative impurity measure and can prefer a different split.

## 3. Trace the prediction and explain uncertainty

Use a deliberately small illustrative tree. The root asks interest ≤3. If yes, a second node asks friends ≤2; its leaves are [5 miss, 1 attend] and [2 miss, 4 attend]. If no, route to [1 miss, 5 attend]. For interest exactly 3, friends 3, go left, then right, and predict attend with four of six training rows at that leaf. If one fewer friend is recorded, the example reaches the five-miss leaf. The classification changes because the feature crossed a fitted boundary. This exercise cannot tell you what would happen if someone persuaded a friend to come. Evaluate estimated probabilities separately if you need a calibrated probability.

## 4. Split and choose without hearing the answer

Start with 720 rows. Hold back 40%, or 288. Divide the held block into 144 validation and 144 test. Fit each candidate on the remaining 432. Depth 5 scores 107/144 on validation and is the classroom selection from the nine candidates. An unrestricted tree fits training perfectly but has lower validation accuracy. If two validation scores tie, select the shallower candidate under the predeclared rule. A tempting mistake is to pick whichever depth has the best test score. When there are repeat records for an individual, consider splitting by participant rather than individual rows, so data from the same individual cannot cross the boundary.

## 5. Translate the matrix into a decision

The held-out confusion matrix is [[44, 27], [17, 56]] with actual rows and predicted columns. Correct cases are 44+56=100, so accuracy is 100/144=69.4%. There are 27+56=83 predicted attendees, so precision is 56/83=67.5%. There are 17+56=73 actual attendees, so recall is 56/73=76.7%. Ordering from the prediction could leave 27 reservations unused and miss 17 actual attendees at the individual level. A mistaken reading treats 27 as missed attendees. Trace row and column labels before naming cells. Compare the tree to the 50.7% held-out majority baseline. If missed attendees cost much more, discuss tuning a positive label threshold using validation and reserving an overflow buffer.

## 6. Detect weak evidence in an apparently strong model

A hypothetical club sees 95% accuracy on 100 validation records, of which 95 are attendees. It turns out the model always predicts attend. TN=0, FP=5, FN=0, TP=95. Precision is 95/100=95%, recall is 95/95=100%, and the model identifies zero missed events. A simple majority policy ties its accuracy. Identify which outcome the organiser needs to distinguish, inspect both margins, and gather suitable data. Small samples of non-attendees may make class-specific error estimates unstable. Balanced accuracy or a cost-based measure may be appropriate depending on the decision.
