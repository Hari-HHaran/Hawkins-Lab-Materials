# Week 03 · Computer Vision

**Status** Upcoming. This design brief supports lesson development.

## How does AI see?

An image is an array of spatial measurements. Kernels transform small neighbourhoods into features that a classifier can use. Dataset diversity changes the validity of measured results.

## Learning objectives

- Read pixel values and compute one convolution or pooling result.
- Distinguish classification, detection, segmentation and OCR from their outputs.
- Train or adapt a gesture classifier and evaluate an unseen background or lighting condition.

Cover pixels, resolution, RGB, convolution and kernels, CNNs, activation maps, pooling, classification, detection, segmentation, OCR, transfer learning and dataset diversity.

## Interactive classroom plan

- Inspect a pixel's position and channel values.
- Mix RGB channels and read the numerical colour.
- Explore an image as a matrix.
- Apply an averaging or edge kernel and read one output calculation.
- Compare max and average pooling.
- Try an offline prepared classification experiment with labelled image samples.
- Hold out a background and discuss the resulting error patterns.

Ask for a prediction before each reveal. Give each demo a repeatable default, reset, a clear source label and a fallback. Reserve depth for the demos that serve the three objectives.

## Practical and Project HAWK

Build a rock–paper–scissors classifier using prepared hand images or optional webcam captures, then test on withheld conditions. For **See**, keep an RGB and kernel calculation, group-held-out confusion matrix and a documented failure case. Reuse the Week 2 distinction between layers and learned weights. Provide prepared activation examples and a ready-to-run image subset.

## 120-minute outline

Start with a prediction or observation (10 min). Teach the core mechanism (30 min). Move into guided demos (20 min), a break (10 min), the team practical (35 min), a Project HAWK share (10 min) and an exit check (5 min). Investigate this case during rehearsal. a random split mixes near-duplicate frames. Accuracy falls on a new person's hand or a new background.

Use the [academy index](../README.md) for the private folder convention.
