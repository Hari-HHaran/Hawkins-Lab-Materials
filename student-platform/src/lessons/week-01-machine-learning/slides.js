import { features, paradigms, recap } from './quiz.js'

const codeSample = `# X contains input features. y contains outcomes.
model = DecisionTreeClassifier(max_depth=depth)
model.fit(X_train, y_train)
validation_accuracy = model.score(X_val, y_val)

# After selection, evaluate the chosen model once.
test_predictions = chosen_model.predict(X_test)`

const entries = [
  ['title', 'HawKins Lab', 2, 'How does AI learn?', 'Week 01 / Machine Learning', 'What would you need to predict turnout before an event starts?'],
  ['objectives', 'Your mission today', 3, 'Use examples to predict one real-looking outcome.', ['Tell learning paradigms apart.', 'Follow a decision tree from split to prediction.', 'Evaluate a model on unseen data.'], 'Which objective could you explain to a friend already?'],
  ['prediction', 'Will they show up?', 5, 'Tech talk · S$5 · three friends going · 35-minute journey.', ['Make a private prediction.', 'Name the strongest piece of evidence.', 'Name one detail you would still ask for.'], 'Which detail could change your mind?', 'We can decide with incomplete information. A model also makes a prediction from the evidence supplied.'],
  ['concept', 'What is artificial intelligence?', 2, 'AI systems perform tasks that typically require human judgement, perception or reasoning.', ['A route planner searches possible paths.', 'A spam filter learns patterns in messages.', 'A product can combine several AI techniques.'], 'Which example needs past labelled messages?'],
  ['diagram', 'Where machine learning fits', 3, 'AI is the broad field. Machine learning fits models from examples.', ['Deep learning is machine learning using multi-layer neural networks.', 'Generative AI describes systems that create content. Modern examples often use deep learning.'], 'Where does a decision tree fit?', '', 'family'],
  ['comparison', 'Rules or examples?', 2, 'Two ways to build a system that makes decisions.', [['Traditional programming', 'People write the rule. Example: entry is free on weekends.'], ['Machine learning', 'People specify the task and choose data. Training fits rules, such as a tree that predicts attendance.']], 'Which approach suits a fixed ticket policy?'],
  ['diagram', 'From examples to predictions', 2, 'Training fits the model. Inference applies the fitted model to new input.', ['Training: features and known outcomes → fitted tree.', 'Inference: new features → predicted outcome.'], 'Where does the outcome appear in this flow?', '', 'training'],
  ['concept', 'Supervised learning', 2, 'Learn a mapping from inputs to known outcomes.', ['Train with examples that come with labels.', 'Predict a class or estimate a numeric target on new examples.', 'A spam filter can train on mail marked spam or legitimate.'], 'Where do labels for past events come from?'],
  ['concept', 'Unsupervised learning', 2, 'Look for structure in examples without target labels.', ['Cluster songs using tempo and energy.', 'Different features or scales can change the apparent groups.', 'A human checks whether the groups are useful.'], 'What happens if loudness dominates all other inputs?'],
  ['concept', 'Reinforcement learning', 2, 'Choose actions to improve cumulative reward.', ['An agent observes a situation and acts.', 'Actions change future situations and rewards.', 'A short-term cost can lead to a higher long-term score.'], 'In a racing simulator, when might slowing down earn a better total reward?'],
  ['quiz', 'Which paradigm is it?', 2, 'Use the source of feedback to decide.', paradigms, 'What changes if someone supplies genre labels?'],
  ['concept', 'What goes into a dataset?', 3, 'Every row should have a clear meaning and a prediction deadline.', ['One row is one fictional student–event opportunity.', 'Check column types, missing values and duplicated records.', 'Ask who or what is missing from the sample.'], 'Would club-only records represent all faculties?'],
  ['quiz', 'Features, labels and leakage', 2, 'Features are available inputs. The label is the outcome we want to learn.', features, 'Choose a prediction time before you choose features.'],
  ['simulation', 'Inspect the attendance data', 2, 'Edit a sample row and trace how the class balance changes.', null, 'Does editing these example rows retrain the model?', '', 'dataset'],
  ['simulation', 'Classification or regression?', 2, 'Change the target to change the task and the way we measure error.', null, 'How would the task change if we predicted the total turnout?', '', 'task'],
  ['comparison', 'Three jobs for three splits', 4, 'Set aside unseen examples before fitting.', [['Train', 'Fit each candidate tree.'], ['Validation', 'Compare candidates and select a depth.'], ['Test', 'Estimate how the chosen model generalises.']], 'Why does repeated testing turn the test set into a validation set?'],
  ['simulation', 'Split the data', 2, 'Move the split boundaries without losing or repeating records.', null, 'What happens to confidence in the estimate if the test set becomes tiny?', '', 'split'],
  ['diagram', 'Inside a decision tree', 2, 'Each question routes a row down a branch. A leaf returns a class.', ['Root: the first split.', 'Branch: one outcome of a question.', 'Leaf: counts of training labels that reached the end.'], 'If the rule says interest ≤ 3, where does interest exactly 3 go?', '', 'tree'],
  ['simulation', 'Trace a trained tree', 3, 'Change campus-event inputs and follow the route to a prediction.', null, 'Predict a direction before changing a feature.', '', 'tree'],
  ['comparison', 'Too simple, too specific', 2, 'The goal is accuracy on new examples.', [['Underfitting', 'A shallow tree may miss useful patterns in both training and validation data.'], ['Overfitting', 'A deep tree may learn quirks of its training rows and perform worse on new rows.']], 'Which pattern would worry you even if training accuracy were 100%?'],
  ['simulation', 'Change model complexity', 3, 'Compare real training and validation results across tree depths.', null, 'Which depth would you choose before revealing the reference choice?', '', 'depth'],
  ['math', 'Start with a baseline', 1, 'Ask how well a simple rule would do on the same unseen examples.', ['Majority baseline: always predict the most common training label.', 'Use the same evaluation rows and metric for both models.'], 'If 90 of 100 events are attended, would 90% alone impress you?'],
  ['simulation', 'Read a confusion matrix', 2, 'Rows are observed outcomes. Columns are model predictions.', null, 'Find the missed attendees and the unnecessary reservations.', '', 'matrix'],
  ['math', 'Three measures, three questions', 2, 'Treat “attended” as the positive class.', ['Accuracy = (TP + TN) ÷ all records.', 'Precision = TP ÷ (TP + FP).', 'Recall = TP ÷ (TP + FN).'], 'Should a limited seating plan prioritise precision or recall?', 'A high precision means fewer unused reserved seats among positive predictions. Recall matters if missing an attendee is costly.'],
  ['code', 'Fit, select, then predict', 3, 'Run the prepared example before the break. Change depth during the team challenge.', ['Define X as pre-event features and y as attendance.', 'Fit candidate trees on the same training rows.', 'Select using validation, then evaluate once on test.'], 'Point to the line where training ends.', '', '', { code: codeSample, showResources: true }],
  ['break', 'Lab break', 10, 'Take ten minutes. Have the notebook and fictional dataset ready when you return.', ['VS Code and Jupyter, or Google Colab.', 'Use the browser playground if Python setup takes too long.'], 'Choose your first prediction case before you return.'],
  ['activity', 'Predict attendance as a team', 22, 'Assign a driver, an evaluator and a reporter.', ['Open the Week 1 starter notebook and inspect the dataset.', 'Fit candidate trees and compare validation accuracy.', 'Record the majority baseline and identify a costly error.'], 'What is your team optimising for?', '', '', { showResources: true }],
  ['activity', 'Improve your Project HAWK predictor', 23, 'Spend 13 minutes improving or probing the model. Then share for 10 minutes.', ['Change one factor using validation, then lock your choice.', 'Record a worked prediction, error trade-off and data limitation.', 'Share a reusable input schema plus a one-paragraph model card.'], 'Would the model generalise to a new kind of event?', '', '', { showResources: true, shareMinutes: 10 }],
  ['quiz', 'Check your understanding', 3, 'Choose an answer, then read the reasoning.', recap, 'Which answer would you now explain differently?'],
  ['recap', 'From Predict to Learn', 2, 'You trained a model, traced its decisions and checked its errors.', ['Training fits patterns. Inference uses them.', 'Held-out evaluation checks generalisation.', 'Next week, neural networks will learn by adjusting weights.'], 'What can the tree learn from examples, and what can it never guarantee?'],
]

export const slides = entries.map(([type, title, minutes, lead, content, question, reveal, demo, options], index) => ({
  id: `ml-${String(index + 1).padStart(2, '0')}`,
  type, title, minutes, lead, content, question, reveal, demo, ...options,
}))
