# Reference checkpoints

For the canonical dataset, seed 42 split, nine depth candidates and scikit-learn 1.9.1, expect 432 training rows, 144 validation rows and 144 test rows. Depth 5 achieves 82.6% train and 74.3% validation accuracy.

| Actual / predicted | Missed | Attended |
| --- | ---: | ---: |
| Missed | 44 | 27 |
| Attended | 17 | 56 |

Test accuracy is 100/144 = **69.4%**. Precision is 56/83 = **67.5%**. Recall is 56/73 = **76.7%**. The held-out majority baseline is 73/144 = **50.7%**. The starter intentionally begins with depth 2. Your result may differ if you change candidates, data, preprocessing or package version.
