# Learning guide · How does AI learn?

A club needs to order food before the event begins. You know the advertised price, the journey time and how interested the people on your fictional list are. You would like to predict who will show up. Begin with this decision, then introduce the model as one possible source of evidence. An organiser can review the prediction and decide how much food to order.

## Outcomes and starting point

By the end, you should be able to distinguish AI, machine learning, deep learning and generative AI; identify the three learning paradigms; prepare pre-event inputs and outcomes; explain how a decision tree learns and applies a split; and evaluate it using a held-out confusion matrix. For the conceptual lesson you only need arithmetic with percentages and the ability to read a table. Python learners should recognise lists, function calls and assignment. The notebook supplies the rest.

## From hand-written rules to fitted rules

If club policy says free entry applies on weekends, implement that policy directly. You can inspect the rule and determine an answer for any date. Attendance is different. There is no official rule for whether someone turns up. We can collect past examples, choose a class of models and let a training procedure find patterns that make the previous outcomes easier to predict. Traditional programming may still validate inputs, format the result and make the final application work.

**Artificial intelligence** is the broader field concerned with systems that perform tasks such as planning, perception and reasoning. Early research included hand-written rules and search. Data-driven methods grew as examples and computing power became easier to access. A chess search and a learned spam filter can both be AI systems. **Machine learning** fits a model from examples or experience, guided by an objective. **Deep learning** uses machine learning models with multiple neural layers that learn representations. **Generative AI** describes systems that create content such as text or images. Many modern generative systems use deep networks, but a deep vision classifier can instead output a label. A decision tree is a fitted model with branching rules. It belongs to machine learning and inside the broader AI field.

A **model** is a mathematical mapping or set of rules that can produce an output. A **learning algorithm** is how we find that mapping. An **application** combines a model or other logic with input validation, an interface, storage and the surrounding user decision. Ask learners to point to the model inside a ride app, a hypothetical music recommender or an event planner. This prepares them for the integration work in Week 8.

## What signals can teach a system?

- **Supervised learning** has examples paired with desired outputs. Attend/miss is a **classification** label. Predicting total turnout as a number is **regression**. A model trained on tagged messages learns to predict spam from new messages. The words are available information and the spam determination is the label.
- **Unsupervised learning** seeks structure without supplied target labels. Cluster songs by tempo and energy. Clusters depend on feature representation, scales and explicit modelling choices. Humans examine whether the groups are useful. Clustering by these features alone cannot establish which playlist a listener will prefer.
- **Reinforcement learning** learns decisions from reward feedback while interacting with an environment. A racing game agent can try braking early. It might lose ground now but avoid a crash and finish faster. Its decisions affect future situations and rewards. A single labelled input–output pair does not capture this sequential trade-off.

Use the type of feedback to classify a task. The same race footage could support supervised turn prediction if labelled, unsupervised driving style discovery if unlabelled, or reinforcement learning in a simulator with lap-time rewards. Do not infer the paradigm from the topic or the name of the model.

## Design the prediction problem before looking at the tree

Each **record** describes one fictional student–event opportunity. A **feature** is a measured input. The **label** is the known historical answer for supervised learning. Set a prediction deadline, such as seven days before the event. Prior attendance at earlier events is admissible. This event's QR check-in is **target leakage** because it reveals information unavailable by the deadline. Leakage can also occur when fitting a data-cleaning step using rows reserved for evaluation.

**Preprocessing** means converting or cleaning data so the model can use it. Check data types, allowed ranges, blanks and duplicated rows. Use one row definition consistently. Our dataset uses numeric category IDs for a short code-along. IDs impose an arbitrary order on threshold splits, so pairing some categories requires more splits. An optional lab replaces the IDs with one column per category. For real data, decide how to handle an unknown or missing value and fit any learned imputation rules using training data alone.

The source data limits what a model can learn. If records are mostly tech events, performance at arts events may be uncertain. A high-interest sample can hide errors on learners who have never attended an event. Overall accuracy may conceal uneven errors. A real project would inspect group sizes and outcomes, protect personal information and evaluate at the time and population of intended use. This classroom generator encodes fictional relationships and random outcomes.

## Train once per candidate, infer on new rows

Imagine a game of twenty questions. Each yes/no question routes the case to a smaller group. The **root** is the first question. A **node** can ask another question. A **branch** follows its answer. A **leaf** is the final group and votes using its training labels. During **training**, the algorithm tests feature thresholds and favours splits that make the child groups purer. During **inference**, a new feature row follows the fitted thresholds. It supplies neither a known label nor a new split.

A model's answer is a **prediction**. Even if eight out of ten training records in a leaf attended, those ten records are small and potentially unrepresentative. Their fraction is the tree's estimate under its training setup. It is not a guarantee for an individual. Similarly, a threshold that uses friends attending describes a useful pattern in the generated data, and changing one value in the browser demonstrates the model's behaviour. The effect of inviting a friend in the real world would need a causal study.

## Make evaluation reflect new use

Hold out examples before training. Each candidate learns from **training** rows. Use **validation** to choose among candidates, then use **test** as a final check for a locked model. If you repeatedly pick a model after checking its test result, the test set begins to guide choices and its result stops being an independent check. **Stratification** keeps approximate class proportions in this synthetic row split. For repeated students or time-ordered real data, use groups or a later period to avoid overly optimistic evaluation.

A shallow tree can **underfit** if it misses useful patterns and performs poorly on both training and validation rows. An unrestricted tree can **overfit** by responding to accidental patterns specific to the training sample. Training accuracy can improve even as validation worsens. **Generalisation** is performance on fresh cases from the intended setting. A gap is a diagnostic, and a tiny or shifted validation sample can also change scores.

## Read the errors in the units of the decision

Treat “attended” as the positive class. **TP** means a predicted attendee did attend. **TN** means a predicted non-attendee did not attend. **FP** means a seat may be over-reserved. **FN** means a real attendee risks being missed. **Accuracy** is correct over all. **Precision** is the number of correct positives over predicted positives. **Recall** is the number of correct positives over actual positives. When there are no predicted positives, precision is undefined. A **baseline** such as predicting the majority training class puts the headline accuracy in context. The 144 test rows in the classroom give a comparison on fictional data and a useful error trade-off to discuss.

## Before teaching

Ask yourself three questions aloud. When is the label known? Where does a learned split come from? Which kind of mistake costs your fictional club more? Then connect this to Week 2. The next model still learns from training examples and needs evaluation, but it will adjust numerical weights rather than choosing a hierarchy of threshold questions.

| Term | Working definition |
| --- | --- |
| Feature / label | Input available for inference / known outcome used for supervised learning |
| Objective | Quantity or criterion a training procedure attempts to improve |
| Threshold | Cut-off comparing a numeric input against a learned boundary |
| Impurity | How mixed the labels are within a group of cases |
| Hyperparameter | A setting chosen before fitting a candidate, such as its maximum depth |
| Distribution shift | A change between the data used for development and the cases encountered in use |
| Model card | Short record of intended use, evaluation, assumptions and failure conditions |
