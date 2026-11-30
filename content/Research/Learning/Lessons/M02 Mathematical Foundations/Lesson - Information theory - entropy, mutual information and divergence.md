---
note_type: lesson
title: "Information theory - entropy, mutual information and divergence"
module: "m02"
module_title: "Mathematical, Statistical and Complex Systems Foundations"
lesson_order: 5
domain: [mathematical-foundations]
condition: []
prerequisites: ["Probability, conditional probability and Bayes' theorem"]
sources: ["P30211307", "P36736445", "P39593911", "P31530143", "P29548884", "P34211385", "P20068583", "F144"]
source_count: 8
question_count: 3
word_count: 740
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m02]
---

# Information theory - entropy, mutual information and divergence

> **Path:** [[Learning Path]] → [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]] → lesson 5 of 8
> **Prerequisites:** [[Lesson - Probability, conditional probability and Bayes' theorem|Probability, conditional probability and Bayes' theorem]]
> **Navigation:** ← [[Lesson - Time series, autocorrelation and intensive longitudinal data|Time series, autocorrelation and intensive longitudinal data]] · **Information theory - entropy, mutual information and divergence** · [[Lesson - Dynamical systems - attractors, bifurcations and hysteresis|Dynamical systems - attractors, bifurcations and hysteresis]] →

**Module.** M02 Mathematical, Statistical and Complex Systems Foundations · **Topic.** [[Information theory - entropy, mutual information and divergence]]

## Why this matters

Papers on neural coding, surprise and brain states quote bits, entropy and divergence as if they were fixed physical quantities. They are not: each depends on how the data were sampled and binned. This lesson explains what the three measures mean and how to read claims that rely on them.

## The core model

Formally, Shannon entropy is H = -Σ p log2 p over the probabilities of the possible outcomes, measured in bits. [[F144 SEP Information#^f144-entropy|SEP: Information]] It is largest when all outcomes are equally likely. [[F144 SEP Information#^f144-maximum|SEP: Information]] One outcome's information is -log p, so certain outcomes carry none and rare ones carry more. [[F144 SEP Information#^f144-surprisal|SEP: Information]]

Think of entropy as the amount of uncertainty an observer has about a system. It is not only a property of the system: it is information that stays hidden because of the observer's limits, which the micro- and macrostate distinction in neuron toy models makes explicit. [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-observer|Fagerholm 2023]] Blurring the data, as limited imaging resolution does, raises entropy in these models. [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-coarse|Fagerholm 2023]]

Mutual information asks how much knowing one variable reduces uncertainty about another, such as how much a neural response tells about a stimulus. [[P34211385 Zbili 2021 Estimating entropy by compression#^p34211385-compression|Zbili 2021]] The tools suit multivariate, non-linear data and need no assumption about its structure. [[P30211307 Timme 2018 Information theory tutorial#^p30211307-properties|Timme 2018]]

Kullback-Leibler divergence measures how far one belief lies from another. One proposal reads pupil dilation as the size of the brain's model update, the divergence between prior and posterior beliefs. [[P31530143 Zenon 2019 Pupil and information gain#^p31530143-kl|Zénon 2019]] The free-energy principle relies on related quantities, proposing that perception, action and learning minimise a measure tied to surprise. [[P20068583 Friston 2010 Free-energy principle#^p20068583-claim|Friston 2010]]

In spike data, entropy captures a balance: reliable, stereotyped patterns lower it, while variability raises it and allows more capacity. [[P39593911 Luczak 2024 Entropy of spike patterns#^p39593911-balance|Luczak 2024]] A related hypothesis proposes that entropy of spontaneous brain activity tracks the richness of conscious states within limits. [[P29548884 Carhart-Harris 2018 Entropic brain revisited#^p29548884-claim|Carhart-Harris 2018]]

The catch is estimation. With limited recordings, estimates are prone to sampling bias. [[P34211385 Zbili 2021 Estimating entropy by compression#^p34211385-sampling|Zbili 2021]] With many neurons the number of possible patterns explodes, the curse of dimensionality. [[P39593911 Luczak 2024 Entropy of spike patterns#^p39593911-estimation|Luczak 2024]] Binning, data quantity and significance testing are part of the method. [[P30211307 Timme 2018 Information theory tutorial#^p30211307-practical|Timme 2018]]

## Worked example (hypothetical)

This scenario is invented for practice. Two laboratories record a neuron's responses to two stimuli. Laboratory A has 40 trials and bins spike counts into five levels; laboratory B has 400 trials and uses ten levels. A reports 0.9 bits of mutual information and B reports 0.5 bits, and a reviewer concludes the neuron codes better in A's preparation. The reasoning to apply: with few trials the estimate is biased upwards and depends on binning, so the numbers are not comparable until each is corrected and tested against shuffled data. The defensible statement is that the two estimates cannot yet be ranked.

## Common confusions

- "Higher entropy means a richer or better brain state." Entropy depends on resolution and on the measure used, and the link to experience is interpretive. [[P29548884 Carhart-Harris 2018 Entropic brain revisited#^p29548884-caution-measure|Appraisal: Carhart-Harris 2018]]
- "Mutual information shows what causes the response." It shows dependence, and the tutorial's model independence means it gives no mechanism. [[P30211307 Timme 2018 Information theory tutorial#^p30211307-caution-binning|Appraisal: Timme 2018]]
- "A theory that fits many findings is confirmed." Fitting a broad set of data, as in the pupil proposal, does not exclude rival accounts. [[P31530143 Zenon 2019 Pupil and information gain#^p31530143-caution-fit|Appraisal: Zénon 2019]]

## What the sources do not establish

The sources are tutorials, reviews and proposals. They do not establish that any information measure validly indexes a clinical state, and none tests the measures in samples with the library's conditions. The pupil framework is supported by simulation against earlier data only. [[P31530143 Zenon 2019 Pupil and information gain#^p31530143-limit|Zénon 2019]] The free-energy principle is a framework, with its breadth a basis for criticism. [[P20068583 Friston 2010 Free-energy principle#^p20068583-status|Friston 2010]] No source held here gives the formal definitions of mutual information or Kullback-Leibler divergence. [[F144 SEP Information#^f144-limit|SEP: Information]]

## Check yourself

1. Why is entropy described as a property of system and observer together?
2. Why are mutual-information estimates from a small number of trials hard to compare between laboratories?
3. What does a divergence between prior and posterior beliefs represent in the pupil proposal?

## Answer notes

1. It counts hidden information arising from the observer's limits, so coarser observation raises it. [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-observer|Fagerholm 2023]]
2. Estimates from limited data are biased and depend on binning and bias correction. [[P34211385 Zbili 2021 Estimating entropy by compression#^p34211385-sampling|Zbili 2021]]
3. It represents the size of an update of the brain's internal model. [[P31530143 Zenon 2019 Pupil and information gain#^p31530143-kl|Zénon 2019]]

## Next steps

- [[Lesson - Active inference and free energy]] - the theory that builds on divergence and surprise, with its status problems.
- [[Lesson - Neural coding and population codes]] - where mutual information is used to ask what a population carries.
