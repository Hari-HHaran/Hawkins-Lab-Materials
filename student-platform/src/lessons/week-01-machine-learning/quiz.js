export const paradigms = [
  { prompt: 'A model learns from past events labelled attended or missed.', choices: ['Supervised', 'Unsupervised', 'Reinforcement'], correct: 0, explanation: 'Past attendance gives the learner a target for each example.' },
  { prompt: 'An organiser groups unlabelled events by duration and price.', choices: ['Supervised', 'Unsupervised', 'Reinforcement'], correct: 1, explanation: 'There are features but no supplied target group.' },
  { prompt: 'A game-playing agent explores moves and earns points across a sequence of actions.', choices: ['Supervised', 'Unsupervised', 'Reinforcement'], correct: 2, explanation: 'Actions change what happens next. The learner tries to maximise cumulative reward.' },
]

export const features = [
  { prompt: 'Which column is the label for predicting attendance?', choices: ['Ticket price', 'Attended', 'Travel time'], correct: 1, explanation: 'Attended is the outcome. Price and travel time can be measured before the event.' },
  { prompt: 'Which proposed feature would leak the answer?', choices: ['Event category', 'Workload measured yesterday', 'Door check-in recorded after the event'], correct: 2, explanation: 'A check-in happens after the prediction deadline and reveals the outcome.' },
]

export const recap = [
  { prompt: 'Which data should guide the choice of max_depth?', choices: ['Validation set', 'Test set', 'All rows together'], correct: 0, explanation: 'Train each candidate on training data, select on validation and reserve test for a final check.' },
  { prompt: 'False negatives rise while true positives stay fixed. What happens to recall?', choices: ['It rises', 'It falls', 'It stays fixed'], correct: 1, explanation: 'Recall = TP ÷ (TP + FN). The denominator rises and the numerator stays fixed.' },
  { prompt: 'Training accuracy rises, but validation accuracy falls. What should you investigate?', choices: ['Possible overfitting', 'A proof of causation', 'A guaranteed improvement'], correct: 0, explanation: 'A more complex tree may capture quirks of its training rows that do not transfer.' },
  { prompt: 'Why compare a tree to a majority-class baseline?', choices: ['To choose the test labels', 'To prove fairness', 'To check whether it beats a simple policy'], correct: 2, explanation: 'A high-looking accuracy can come from predicting the common class for every row.' },
]
