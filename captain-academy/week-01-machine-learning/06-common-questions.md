# Common questions · Week 01

1. **Does every AI system learn?** No. A route search or rule-based expert system can solve a task using rules and search. Machine learning is one set of AI methods.
2. **Is a tree a neural network?** A tree routes an example through one branch at a time. Neural layers apply numerical functions to inputs and their weighted combinations.
3. **Why is attendance supervised?** Each historical example includes the desired output, whether the person attended.
4. **What if the output is 1 to 5?** Ask whether errors are ordered and numeric differences matter. Predicting one of five classes is classification. Predicting an expected numeric score is regression, with different evaluation.
5. **Does unsupervised mean no human input?** Humans still design the feature representation, objective, algorithm and interpretation. There just are no supplied target labels in the task.
6. **Why is a racing simulation reinforcement learning?** Only if an agent learns from the rewards of actions that affect future situations. A scripted car alone is just a simulator.
7. **Could a check-in ever be a feature?** Earlier check-ins can describe prior history. This event's later check-in would leak information for a pre-event forecast.
8. **Do we need the same data format at test time?** Yes. Match columns, categories and units. Use the fitted preprocessing rules in the same sequence.
9. **Why split by index twice?** Hold out 40%, then divide that hold-out into two equal subsets. Index arrays let you inspect overlaps and apply exactly the same membership to X and y.
10. **Why keep label proportions similar?** Stratification reduces accidental label imbalance across these small splits. Group or chronological constraints can be more important in real tasks.
11. **Why can a feature change without changing a prediction?** A numeric change might stay on the same side of every threshold on the current path. A feature may never be queried on that path.
12. **Why is a leaf vote not certainty?** The counts are empirical training evidence, sometimes from small or biased samples. A reliability check on separate data is needed for calibrated probabilities.
13. **Could depth five be wrong for a different group?** Yes. The selection depends on dataset, split, model options and evaluation target. Report those conditions with the result.
14. **What if no one is predicted to attend?** Positive precision has denominator zero. Show it as undefined and inspect recall. Some evaluation libraries allow a specified display convention.
15. **Why compare to the majority class?** It exposes accuracy achievable by the simplest rule on imbalanced data. It offers no guarantee that the rule is suitable for the decision.
16. **Does higher interest cause attendance?** Our generator deliberately associates the variables. A real model's learned association would not establish a causal effect without suitable study design.
17. **Can we include names for more accurate predictions?** The classroom dataset is fictional and contains no IDs. Avoid names. In real work decide whether any personal data are needed and use reviewed, legitimate access and minimisation.
18. **Why not train on every row after choosing a model?** Refitting can be useful, but performance on previously seen rows would no longer be an independent estimate for that refitted model. Keep a genuinely untouched evaluation route.
