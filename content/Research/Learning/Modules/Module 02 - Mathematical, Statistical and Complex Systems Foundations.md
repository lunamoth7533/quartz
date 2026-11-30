---
note_type: module
title: "Module 02 - Mathematical, Statistical and Complex Systems Foundations"
module: "m02"
module_order: 2
domain: [mathematical-foundations]
condition: []
lesson_count: 8
source_count: 58
cssclasses: [research-module]
tags: [research/module, research/module/m02]
canvas: "Learning Map - Mathematical, Statistical and Complex Systems Foundations.canvas"
---

# Module 02 - Mathematical, Statistical and Complex Systems Foundations

**Lessons.** 8 · **Entry point.** [[Learning Path]]

## What this module is for

This module teaches the quantitative grammar that the rest of the library uses without stopping to explain: conditional probability and Bayes' theorem, variance and power, mixed and latent-variable models, time series, information theory, dynamical systems, networks and structural causal models.

Each lesson states the formal idea where an open textbook or reference entry supports it, then asks what the tool can show when it meets real data about brains, symptoms and studies. The sequence runs from probability through statistical models and time to the systems tools, and ends with causal models because they reuse almost everything before them. The reader is assumed to be comfortable with algebra but not with any of these formalisms.

## Learning objectives

1. Apply the multiplication rule and Bayes' theorem to turn a test's sensitivity and false-positive rate into a predictive value, and explain why prevalence changes the answer.
2. Distinguish the variance of data from the standard error of an estimate, and explain why low power both misses true effects and exaggerates significant ones.
3. Explain what ignoring clustering does to standard errors, and why equally fitting latent structures cannot be told apart by fit indices.
4. Read a claim from an intensive longitudinal series for its length, sampling, trend treatment and level of inference, and judge an early-warning or attractor claim against prospective evidence.
5. State d-separation and the back-door criterion, and separate a graph's descriptive statistics from the causal assumptions needed to read its edges as causes.

## Lesson sequence

1. [[Lesson - Probability, conditional probability and Bayes' theorem]] · 7 sources
2. [[Lesson - Distributions, variance and statistical power]] · after [[Lesson - Probability, conditional probability and Bayes' theorem]] · 7 sources
3. [[Lesson - Linear models, mixed effects and latent variables]] · after [[Lesson - Distributions, variance and statistical power]] · 5 sources
4. [[Lesson - Time series, autocorrelation and intensive longitudinal data]] · after [[Lesson - Linear models, mixed effects and latent variables]] · 8 sources
5. [[Lesson - Information theory - entropy, mutual information and divergence]] · after [[Lesson - Probability, conditional probability and Bayes' theorem]] · 8 sources
6. [[Lesson - Dynamical systems - attractors, bifurcations and hysteresis]] · after [[Lesson - Time series, autocorrelation and intensive longitudinal data]] · 10 sources
7. [[Lesson - Network and graph theory - small worlds, hubs and percolation]] · after [[Lesson - Dynamical systems - attractors, bifurcations and hysteresis]] · 7 sources
8. [[Lesson - Structural causal models and do-calculus]] · after [[Lesson - Probability, conditional probability and Bayes' theorem]] · 7 sources

## Worked-example trail
- [[Lesson - Network and graph theory - small worlds, hubs and percolation]] - hypothetical worked example: reading a most-central symptom in a cross-sectional network.
- [[Lesson - Structural causal models and do-calculus]] - hypothetical worked example: a mediation claim about sleep and low mood and the assumptions behind it.
- [[Lesson - Probability, conditional probability and Bayes' theorem]] - hypothetical worked example: a screening questionnaire's predictive value in a community versus a specialist clinic.
- [[Lesson - Distributions, variance and statistical power]] - hypothetical worked example: twenty low-power studies and the few significant, exaggerated ones that get published.
- [[Lesson - Linear models, mixed effects and latent variables]] - hypothetical worked example: a multi-clinic trial with repeated scores analysed with and without clustering.
- [[Lesson - Time series, autocorrelation and intensive longitudinal data]] - hypothetical worked example: a drifting ten-day mood series where trend, between-person and within-person readings must be separated.
- [[Lesson - Information theory - entropy, mutual information and divergence]] - hypothetical worked example: two laboratories report different mutual-information values from different trial counts and binning.
- [[Lesson - Dynamical systems - attractors, bifurcations and hysteresis]] - hypothetical worked example: rising autocorrelation before a depressive episode and whether a clinic should treat it as an alarm.

## Core and advanced branches

**Core sequence**

- Take the probability lesson first: Bayes' rule, base rates and the multiplication rule return in power, entropy and the back-door criterion.
- For any number in this module, name the model and the assumptions that produced it before judging it - a predictive value needs a base rate, a standard error a clustering structure, a number of bits an estimator.

**Advanced branch**

- Follow one data set through the domain: a ten-week mood diary analysed as a mixed model, as a time series, as a person-specific network and as a candidate early-warning signal, and list what each reading assumes.
- Draw a causal graph for a published symptom-network or mediation claim, mark the paths a back-door set would need to block, and say which arrows the study assumed absent.

## Common confusions

- Sensitivity is not the probability of the condition given a positive result; the two directions of a conditional probability differ and only a base rate links them.
- The central limit theorem is about the distribution of sample means, not about raw data becoming normal, and the standard error is not the standard deviation of the data.
- A network edge, a central node or a good model fit describes a model estimated from data; it is not by itself a cause, a mechanism or the true structure.

## Module assessment

Answer from memory first; the parent lesson holds the supporting detail.

1. A screen with high sensitivity is used where the condition is rare. Why can most positive results still be false?
   - *Working answer.* The predictive value is a conditional probability in the other direction: by Bayes' theorem it depends on the prior probability as well as on sensitivity and the false-positive rate, so at low prevalence false positives from the large unaffected group outnumber true positives. Showing the numbers as natural frequencies makes this visible.
   - *Answer sources.* [[F142 SEP Bayes' theorem#^f142-theorem|SEP: Bayes' theorem]]; [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-prevalence|Monaghan 2021]]; [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-pretest|Feufel 2023]]

2. Why should a large significant effect from a small study be read as probably exaggerated?
   - *Working answer.* Low power means that, among studies that cross the significance threshold, those that happened to overestimate the effect are over-represented, and publication bias filters further; meta-research reports very low average power with inflated effects in neuroscience and about four-fold exaggeration across ecology meta-analyses.
   - *Answer sources.* [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-two-costs|Button 2013]]; [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-power|Yang 2023]]

3. A cross-sectional symptom network shows one highly central symptom. What would be needed before reading it as the cause of the others?
   - *Working answer.* Centrality describes the estimated graph of that sample. A causal reading needs a causal graph whose assumptions are stated, in particular that confounding paths are blocked - the back-door condition - and positivity; a review found that few depression network studies addressed these.
   - *Answer sources.* [[F145 SEP Causal models#^f145-backdoor|SEP: Causal models]]; [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-assumptions|Huang 2023]]; [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-caution-centrality|Appraisal: Borsboom 2013]]

## Source boundaries

The PubMed sources in this module were checked at the level of the abstract only, and much of the methods evidence is simulation. Five open educational sources (two OpenStax textbook sections and three Stanford Encyclopedia of Philosophy entries) supply the formal definitions of probability rules, Bayes' theorem, variance and standard error, Shannon entropy, d-separation and the back-door criterion. No source held here states the general linear model as one framework, mutual information or Kullback-Leibler divergence formally, the front-door criterion or the rules of the do-calculus, so the lessons name these without teaching them. Applied claims about mood dynamics, hysteresis and percolation rest on thin or indirect evidence, and the lessons say so where they arise.

## Next steps

- Return to [[Research Methods and Measurement Map]] and its lessons to see these tools applied to designs, screening and replication.
- Move to the next module in [[Learning Path]] once the check-yourself questions are answerable without the notes.
