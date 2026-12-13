# Technical deep dive · Decision trees and held-out evidence

## Represent the data

Write the dataset as a feature matrix **X** with 720 rows and ten columns. Label vector **y** has length 720. A row xᵢ is available by the deadline and yᵢ is its later observed outcome. Train and predict must use the same units and column order. A shape error can be obvious, such as ten values passed as a one-dimensional vector. A swapped column can still have the right shape and silently produce an incorrect path.

The synthetic generator computes log-odds **z** from fictional variables and converts it to a probability **p = 1/(1 + exp(−z))**. At z=0, p=0.5. At z=1, p≈0.731. It draws a uniform random number u in [0,1) and labels attendance if u<p. At z=1, a draw of 0.20 yields yes and a draw of 0.90 yields no. The generator knows z and u. The model only gets the pre-event features. Even a model that knew the true probability would face uncertainty about the individual outcome. The generator's coefficients define the classroom scenario.

## Greedy split search

At a node S with yes fraction p and no fraction 1−p, Gini impurity is **G(S) = 1 − p² − (1−p)²**. Pure leaves have impurity 0; a 50/50 binary group has impurity 0.5. For a numeric feature j and threshold t, the candidate partitions rows into L with xⱼ ≤ t and R with xⱼ > t. The local improvement is

**Δ = G(S) − (|L|/|S|)G(L) − (|R|/|S|)G(R)**.

Consider 8 cases with 4 yes. A split gives 1 yes of 4 on the left and 3 yes of 4 on the right. G(S)=0.5; both children have G=1−0.25²−0.75²=0.375. The gain is 0.125. If the alternative yields 2 yes in each group of 4, each child has G=0.5 and the gain is zero. Weight by row counts so a very pure but tiny child does not dominate.

CART searches thresholds between ordered observed inputs and fits greedily: it takes a good split now, then recurses separately. Greedy local choices can miss a smaller or better overall tree. Examples where features matter in interaction can be especially awkward when no first split improves impurity. With a maximum depth of 5, there are at most five comparisons along a root-to-leaf path. Some branches stop early when pure or when no valid split remains.

```text
fit_node(rows, depth):
    count the class labels
    if stopping rule applies:
        return leaf with those counts
    evaluate each valid feature threshold
    choose the threshold with largest weighted impurity reduction
    if no valid threshold:
        return leaf with those counts
    return a split whose children are fitted on the left and right rows

infer(new_row, root):
    follow <= left or > right until a leaf
    return the class with the largest leaf count
```

At inference the classroom exporter sends the child IDs, feature ID, threshold and class counts. The browser follows the same comparisons, including float32 conversion and choosing class 0 in a tie. The expected-test fixtures are obtained independently from Python's `predict` and `apply`.

## What the split protocol measures

Training fits the candidate trees on 432 rows. Validation uses 144 untouched rows to choose one depth. Test uses 144 different rows once after selection. The 60/20/20 ratio is a teaching choice. If data are scarce, cross-validation averages across several training/validation splits, with separate untouched test data if feasible. For grouped or chronological records consider group-aware splits or forward evaluation. Independent random splits assume observations are sufficiently exchangeable for the purpose.

The reference tries limits 1, 2, 3, 4, 5, 6, 8, 12 and unrestricted. Depth 5 has training accuracy 357/432 and validation 107/144. A deeper tree can memorise accidental noise, especially with small leaves. Minimum leaf size and pruning provide other ways to regularise. Test results can be lower than the highest tuned validation score because validation contributed to selection and both are noisy samples.

The majority-class baseline learns one fact from the training split. It always returns the most frequent training class. On the held-out rows this happens to score 73/144. For the chosen depth 5 tree, the confusion entries are TN=44, FP=27, FN=17, TP=56. Accuracy (44+56)/144≈0.694, precision 56/(56+27)≈0.675 and recall 56/(56+17)≈0.767. Under a hypothetical cost of S$5 per FP and S$20 per FN, this model's loss on these rows is 27×5+17×20=S$475. Compare operating choices on validation before locking the policy.

## Limitations and extensions

Prediction quality can change with sampling, unfamiliar categories, missing features and changed event patterns. The model uses numeric categories for transparency in the demo. A one-hot pipeline avoids assuming Tech < Social < Careers < Arts, at the cost of adding columns. Learn all preprocessing inside the training pipeline. A tree does not extrapolate smoothly outside known patterns. Its empirical leaf fractions benefit from separate calibration checks if they will guide probability-sensitive decisions.

For an extension, compare validation performance as you increase `min_samples_leaf`. For a more advanced audience, explain why a random forest averages many trees fitted with randomness to reduce sensitivity to one training sample. Keep the Week 1 task centred on reading one path and interpreting the test matrix.
