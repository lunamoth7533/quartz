---
note_type: lesson
title: "Linear models, mixed effects and latent variables"
module: "m02"
module_title: "Mathematical, Statistical and Complex Systems Foundations"
lesson_order: 3
domain: [mathematical-foundations]
condition: []
prerequisites: ["Distributions, variance and statistical power"]
sources: ["P34233609", "P24268035", "P15796656", "P31318246", "P35901396"]
source_count: 5
question_count: 3
word_count: 700
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m02]
---

# Linear models, mixed effects and latent variables

> **Path:** [[Learning Path]] → [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]] → lesson 3 of 8
> **Prerequisites:** [[Lesson - Distributions, variance and statistical power|Distributions, variance and statistical power]]
> **Navigation:** ← [[Lesson - Distributions, variance and statistical power|Distributions, variance and statistical power]] · **Linear models, mixed effects and latent variables** · [[Lesson - Time series, autocorrelation and intensive longitudinal data|Time series, autocorrelation and intensive longitudinal data]] →

**Module.** M02 Mathematical, Statistical and Complex Systems Foundations · **Topic.** [[Linear models, mixed effects and latent variables]]

## Why this matters

Most data in this library are not a tidy list of independent people. They are repeated scores from the same person, children within families, patients within clinics, and questionnaire items that move together. Two tools handle this: mixed-effects models for dependence, and latent-variable models for shared structure. Each has a characteristic way of misleading.

## The core model

A linear model relates an outcome to predictors with a straight-line structure plus error, and ordinary regression assumes the errors are independent. Family members resemble one another more than they resemble strangers, which breaks that assumption. [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-similar|Atkins 2005]] Multilevel models, also called hierarchical linear or random-coefficient models, add terms that let each cluster or person have its own baseline. [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-multilevel|Atkins 2005]] They are widely used for repeated continuous outcomes in trials. [[P24268035 De Livera 2014 Models for repeated continuous outcomes#^p24268035-tutorial|De Livera 2014]]

Ignoring the clustering mostly hurts the uncertainty, not the estimate. In simulations both ordinary and random-intercept models were on average unbiased. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-unbiased|Ntani 2021]] But the unadjusted model could overstate precision and gave poor interval coverage and high Type I error for a continuous predictor, with greatest risk at an intraclass correlation of 0.01 or more. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-precision|Ntani 2021]] [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-icc|Ntani 2021]]

A latent-variable model goes further: it proposes unmeasured factors that explain why indicators correlate. The risk is that several structures fit similarly. In simulations, fit indices often failed to pick out the correlated-factors model that had produced the data, and none was reliably unbiased. [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-bias|Greene 2019]] A reply showed that data from a correlated three-factor model could equally have come from a higher-order or a bifactor model. [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-equivalence|Bader 2022]] The authors of the first paper advise weighing equivalence and interpretability, not fit alone. [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-advice|Greene 2019]]

## Worked example (hypothetical)

This scenario is invented for practice. A trial measures anxiety scores weekly for eight weeks in 120 people across 12 clinics. A plain regression of score on treatment treats 960 scores as independent. People within a clinic share staff and setting, so scores cluster, and each person's weekly scores correlate with each other. A mixed model gives each person and clinic its own baseline, so the treatment effect is judged against the real number of independent units. The estimate may barely move, but its interval widens, and a borderline result may lose significance.

## Common confusions

- "Ignoring clustering biases the effect." Estimates were on average unbiased in simulation; standard errors and error rates were the main casualty. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-unbiased|Ntani 2021]]
- "A well-fitting factor model shows the true structure." Different structures can imply the same data. [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-equivalence|Bader 2022]]
- "The Greene and Bader papers contradict each other completely." They disagree on bias, but both show fit alone does not identify a structure. [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-caution-contested|Appraisal: Greene 2019]]

## What the sources do not establish

The clustering results are simulations under a random-intercept structure and do not say how clustered real datasets are. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-caution-simulation|Appraisal: Ntani 2021]] The tutorials rest on single worked examples. [[P24268035 De Livera 2014 Models for repeated continuous outcomes#^p24268035-caution-single-example|Appraisal: De Livera 2014]] No source held here states the general linear model or the identification rules of structural equation models, so those parts are background only. Which psychopathology structure is right is unresolved.

## Check yourself

1. Why do repeated scores from one person violate the assumptions of ordinary regression?
2. In simulations, what was damaged most by ignoring clustering: the effect estimate or its precision?
3. Why can a good fit not prove that a particular factor structure is correct?

## Answer notes

1. Scores from one person or family are more alike than scores from unrelated people, so observations are not independent. [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-similar|Atkins 2005]]
2. Precision and error rates; estimates were on average unbiased. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-precision|Ntani 2021]]
3. Rival structures, such as higher-order and bifactor models, can produce the same data. [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-equivalence|Bader 2022]]

## Next steps

- [[Lesson - Measurement invariance]] - a latent-variable check on whether a measure works the same across groups.
- [[Lesson - Longitudinal and within-person inference]] - the design questions that mixed models serve.
