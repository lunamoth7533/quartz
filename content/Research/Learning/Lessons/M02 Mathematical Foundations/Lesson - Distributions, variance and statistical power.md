---
note_type: lesson
title: "Distributions, variance and statistical power"
module: "m02"
module_title: "Mathematical, Statistical and Complex Systems Foundations"
lesson_order: 2
domain: [mathematical-foundations]
condition: []
prerequisites: ["Probability, conditional probability and Bayes' theorem"]
sources: ["P29346210", "P28367284", "P35286105", "P23571845", "P16060722", "P37013585", "F143"]
source_count: 7
question_count: 3
word_count: 700
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m02]
---

# Distributions, variance and statistical power

> **Path:** [[Learning Path]] → [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]] → lesson 2 of 8
> **Prerequisites:** [[Lesson - Probability, conditional probability and Bayes' theorem|Probability, conditional probability and Bayes' theorem]]
> **Navigation:** ← [[Lesson - Probability, conditional probability and Bayes' theorem|Probability, conditional probability and Bayes' theorem]] · **Distributions, variance and statistical power** · [[Lesson - Linear models, mixed effects and latent variables|Linear models, mixed effects and latent variables]] →

**Module.** M02 Mathematical, Statistical and Complex Systems Foundations · **Topic.** [[Distributions, variance and statistical power]]

## Why this matters

A small study with a striking result is the most common headline in neuroscience and psychiatry. This lesson explains why such results are often exaggerated, using three ideas: how sample averages behave, what sample size depends on, and what low power does to the effects that get published.

## The core model

Start with spread. The variance is the average squared distance from the mean, and the standard deviation is its square root, in the units of the data. [[F143 OpenStax Measures of the spread of the data#^f143-variance|OpenStax: measures of spread]] A sample variance divides by n - 1 rather than by the number of values. [[F143 OpenStax Measures of the spread of the data#^f143-sample|OpenStax: measures of spread]] The standard error is about estimates, not people: the standard error of the mean is the standard deviation of the means that repeated samples would give. [[F143 OpenStax Measures of the spread of the data#^f143-standard-error|OpenStax: measures of spread]]

Every study reports an estimate from one sample, and a different sample would give a slightly different number. The central limit theorem describes that spread: the averages of random samples of a given size follow a normal distribution centred on the population mean. [[P28367284 Kwak 2017 Central limit theorem#^p28367284-clt|Kwak 2017]] It is a statement about averages, not about raw data. The commonest misconception among surveyed social scientists is that it says data become normal. [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-misconception|Zhang 2023]] It also covers sums. [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-sums|Zhang 2023]]

Power is the chance of detecting a true effect. Planning needs four inputs: the significance level, the type II error rate, the effect of interest and the variability of the outcome. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-inputs|Mascha 2018]] More variability or higher desired power needs more people; a larger target difference needs fewer. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-direction|Mascha 2018]]

Low power has a second cost beyond missed effects: it makes a significant result less likely to be real. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-two-costs|Button 2013]] The chance a claimed finding is true depends on prior odds, power, the number of tests and bias, not on the p value alone. [[P16060722 Ioannidis 2005 Why most findings are false#^p16060722-probability|Ioannidis 2005]]

The result is inflation. Across 87 meta-analyses in ecology and evolution, average power was 15% and effects were exaggerated about four-fold; publication bias made both worse. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-power|Yang 2023]] [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-errors|Yang 2023]] Neuroscience shows the same pattern of very low average power with overestimated effects. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-neuro|Button 2013]]

## Worked example (hypothetical)

This scenario is invented for practice. Twenty research groups each test a real but small effect with 20 participants per group, so each study has low power, say 15%. About three of the twenty reach significance. Because only large observed differences cross the threshold in a small noisy sample, those three report effects several times larger than the truth. If only the significant ones are published, a reader of the literature sees three large effects and no sign of the other seventeen. A single large study of 400 participants per group would estimate the effect much more precisely and report something near the truth.

## Common confusions

- "A significant result in a small study is more impressive." Low power reduces the chance that a significant result reflects a true effect. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-two-costs|Button 2013]]
- "The central limit theorem makes my data normal." It concerns the distribution of means. [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-misconception|Zhang 2023]]
- "Statistical significance settles importance." Clinical significance matters more than statistical significance. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-ethics|Mascha 2018]]

## What the sources do not establish

The power figures come from neuroscience reviews and an ecology registered report, with model-based corrections, so they show the direction of the problem and not the exact size in psychiatry. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-caution-field|Appraisal: Yang 2023]] [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-caution-assumed-effects|Appraisal: Button 2013]] The survey of misconceptions gives no sample size in its abstract. [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-caution-survey|Appraisal: Zhang 2023]] The textbook section defines variance and standard error but gives only the notation for the standard error of the mean and leaves its derivation and use to a later chapter, so that link is not sourced here. [[F143 OpenStax Measures of the spread of the data#^f143-limit|OpenStax: measures of spread]]

## Check yourself

1. What does the central limit theorem say about, and what does it not say about, the shape of raw data?
2. Name the four quantities needed to calculate a sample size for comparing two groups.
3. Why do underpowered studies tend to report inflated effects?

## Answer notes

1. It says that averages of random samples follow a normal distribution around the population mean; it does not say that raw data become normal. [[P28367284 Kwak 2017 Central limit theorem#^p28367284-clt|Kwak 2017]] [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-misconception|Zhang 2023]]
2. Significance level, type II error rate, effect of interest and expected variability. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-inputs|Mascha 2018]]
3. Only the large observed effects cross the significance threshold when power is low, and publication bias then selects among them; the sources report exaggeration of about four-fold in one field. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-power|Yang 2023]]

## Next steps

- [[Lesson - Effect sizes and uncertainty]] - the magnitude side of the same problem.
- [[Lesson - Linear models, mixed effects and latent variables]] - how variance is partitioned when data are clustered or repeated.
