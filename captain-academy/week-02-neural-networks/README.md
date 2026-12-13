# Week 02 · Neural Networks

**Status** Upcoming. This design brief supports lesson development.

## How do neural networks learn?

A neuron combines weighted inputs and a bias, applies an activation and passes the result on. A loss measures prediction error. A backward pass computes gradients; an optimiser applies updates.

## Learning objectives

- Calculate a forward pass for a two-input neuron by hand.
- Explain gradient direction and show how learning rate affects updates.
- Train a small network and compare held-out behaviour with a simple baseline.

Cover perceptrons, weights, bias, activation functions, layers, forward propagation, loss, gradients, gradient descent, backpropagation, epochs, batch size, learning rate and overfitting.

## Interactive classroom plan

- Adjust weights and bias in a neuron simulator; predict the output before applying an activation.
- Compare step, sigmoid and ReLU on identical inputs.
- Draw a two-class decision boundary and change the weights.
- Trace a two-layer forward pass, then highlight the backward flow of derivatives.
- Step through gradient descent on a tiny loss curve with play, pause and reset.
- Run a small deterministic classifier in a notebook and inspect actual training and validation curves.

Ask for a prediction before each reveal. Give each demo a repeatable default, reset, a clear source label and a fallback. Reserve depth for the demos that serve the three objectives.

## Practical and Project HAWK

Train a small network on a fixed two-dimensional labelled dataset, compare at least two learning rates and explain a failed or slow fit. For **Learn**, keep a hand calculation, a graph with labelled axes and real measurements, plus a held-out comparison. Reuse Week 1’s train/validation/test and baseline discipline. Provide a short refresher and all inputs for students joining in Week 2.

## 120-minute outline

Start with a prediction or observation (10 min). Teach the core mechanism (30 min). Move into guided demos (20 min), a break (10 min), the team practical (35 min), a Project HAWK share (10 min) and an exit check (5 min). Investigate this case during rehearsal. a very high learning rate overshoots. A linear classifier cannot separate a clean XOR pattern.

Use the [academy index](../README.md) for the private folder convention.
