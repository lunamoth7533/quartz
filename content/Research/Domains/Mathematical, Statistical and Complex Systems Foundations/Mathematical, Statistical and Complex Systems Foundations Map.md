---
note_type: map
title: "Mathematical, Statistical and Complex Systems Foundations Map"
description: "Domain hub: the quantitative grammar the rest of the library assumes - probability, statistical models, information, dynamical systems, networks and formal causal models."
map_kind: foundation
content_layer: reference
concept_kind: framework
condition: []
domain: [mathematical-foundations]
reviewed: 2026-11-30
up: "[[Home]]"
cssclasses: [research-map]
tags: [research/map, research/reference, research/domain/mathematical-foundations]
---
# Mathematical, Statistical and Complex Systems Foundations Map

This domain is the quantitative grammar the rest of the library assumes: probability and conditional probability, the distributions and variability that set statistical power, linear, mixed and latent-variable models, time series, information theory, dynamical systems, graphs and networks, and structural causal models. It states each tool formally where an open textbook or reference entry supports it, and then shows what the tool can and cannot show when it is applied to brains, symptoms and studies.

> **Reference entry point:** [[Home]] lists all the domain maps; [[Reference Index]] lists every concept article, the native views and the relationship register. **Learning route:** [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|the Mathematical, Statistical and Complex Systems Foundations module]] teaches this domain's concepts in order.

**Contents.** [[#Concept register|Concept register]], [[#Overview|Overview]], [[#Key evidence|Key evidence]], [[#Where this domain connects|Cross-domain links]], [[#Evidence boundaries|Evidence boundaries]]

## Concept register

- **Probability and statistics:** [[Probability, conditional probability and Bayes' theorem]], [[Distributions, variance and statistical power]], [[Linear models, mixed effects and latent variables]], [[Time series, autocorrelation and intensive longitudinal data]]; related: [[Screening and diagnostic accuracy]], [[Effect sizes and uncertainty]], [[P-values and statistical significance]], [[Replication and publication bias]], [[Longitudinal and within-person inference]], [[Measurement invariance]], [[Association versus individual prediction]]
- **Systems and information:** [[Information theory - entropy, mutual information and divergence]], [[Dynamical systems - attractors, bifurcations and hysteresis]], [[Network and graph theory - small worlds, hubs and percolation]], [[Structural causal models and do-calculus]]; related: [[Bayesian inference and predictive processing]], [[Neural coding and population codes]], [[Dynamical systems models]], [[Attractor networks and dynamical models of mood bistability]], [[Network and connectome models]], [[Network and developmental formulations]], [[Causality and counterfactuals]], [[Bias and confounding]]

## Overview

**Probability first.** The conditional probability of A given B is the probability that both occur divided by the probability of B, and two events are independent only when knowing one leaves the other's probability unchanged. [[F141 OpenStax Two basic rules of probability#^f141-multiplication|OpenStax: probability rules]] [[F141 OpenStax Two basic rules of probability#^f141-independence|OpenStax: probability rules]] Bayes' theorem converts the probability of the data given a hypothesis, the likelihood, into the probability of the hypothesis given the data, and the two directions can differ greatly. [[F142 SEP Bayes' theorem#^f142-theorem|SEP: Bayes' theorem]] [[F142 SEP Bayes' theorem#^f142-inverse|SEP: Bayes' theorem]] For a test, the predictive values depend on the pre-test probability, so the same sensitivity and specificity give different answers in different settings. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-prevalence|Monaghan 2021]] Medical students answered such a task correctly 34% of the time from conditional probabilities and 68% from natural frequencies. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-pretest|Feufel 2023]]

**Variability and power.** The variance is the average squared deviation from the mean, and the standard error of the mean is the standard deviation of the sampling distribution of the mean. [[F143 OpenStax Measures of the spread of the data#^f143-variance|OpenStax: measures of spread]] [[F143 OpenStax Measures of the spread of the data#^f143-standard-error|OpenStax: measures of spread]] The central limit theorem concerns the means of repeated samples, not the shape of raw data. [[P28367284 Kwak 2017 Central limit theorem#^p28367284-clt|Kwak 2017]] [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-misconception|Zhang 2023]] Low power both misses true effects and makes a significant result less likely to be true. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-two-costs|Button 2013]] Across 87 meta-analyses in ecology and evolution, average power was 15% and significant effects were exaggerated about four-fold. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-power|Yang 2023]]

**Models for structured data.** Repeated and clustered observations are not independent, which is why multilevel models extend ordinary regression. [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-similar|Atkins 2005]] Ignoring clustering mainly damages precision, inflating Type I error. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-precision|Ntani 2021]] Latent-variable structures can be equivalent, so a good fit does not identify one structure. [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-equivalence|Bader 2022]]

**Order in time.** A time series is stationary when its statistical properties stay stable, and ignoring non-stationarity can mislead. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-stationarity|Ryan 2025]] A typical momentary-assessment study scheduled six prompts a day for seven days. [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-design|Wrzus 2023]] Person-specific networks from 75 to 100 time points recovered overall shape but not the full network. [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-sensitivity|Mansueto 2023]] Inference in this field often assumes ergodicity, that a sample average licenses predictions about its individual members, and one review reports systematic violations of that assumption. [[P33621638 Mangalam 2021 Nonergodicity in biological sciences#^p33621638-assumption|Mangalam 2021]]

**Information.** Shannon entropy is minus the probability-weighted sum of log probabilities, measured in bits, and is largest when outcomes are equally likely. [[F144 SEP Information#^f144-entropy|SEP: Information]] [[F144 SEP Information#^f144-maximum|SEP: Information]] Estimates of entropy and mutual information from limited recordings are highly prone to sampling bias. [[P34211385 Zbili 2021 Estimating entropy by compression#^p34211385-sampling|Zbili 2021]]

**Dynamics.** In the dynamical systems view a healthy state has a basin of attraction and disorders are alternative attractors. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-basin|Scheffer 2024]] Rising autocorrelation, variance and correlation among emotions tracked shifts in self-recorded mood. [[P24324144 van de Leemput 2014 Critical slowing down in depression#^p24324144-ews|van de Leemput 2014]] Whether such warning signals appear depends strongly on the specific system and on noise. [[P34990190 Dablander 2023 Early warning signals limits#^p34990190-specific|Dablander 2023]]

**Networks.** A small-world network combines high clustering with short path length. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-def|Bassett 2017]] In the network approach to psychopathology a disorder arises from causal interplay among symptoms. [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-premise|Borsboom 2013]] Of 41 depression network studies, five addressed confounding beyond measurement error. [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-assumptions|Huang 2023]]

**Causal models.** A causal model, unlike a purely probabilistic one, predicts the effects of interventions. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-model|Weichwald 2021]] A set of variables d-separates two others when it blocks every path between them, and under the back-door criterion an interventional probability equals an observed conditional one. [[F145 SEP Causal models#^f145-dseparation|SEP: Causal models]] [[F145 SEP Causal models#^f145-backdoor|SEP: Causal models]] Every such inference is conditional on its assumptions. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-assume|Pearl 2010]]

## Key evidence

- **Feufel 2023, pre-post training study.** In 577 medical students, natural frequencies doubled correct Bayesian answers and training added more; it cannot show that consultations or overdiagnosis change. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-training|Feufel 2023]] [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-caution-transfer|Appraisal: Feufel 2023]]
- **Button 2013, meta-research.** Average power in neuroscience is very low, with inflated effects; its estimates rest on assumed true effects, so they fix the direction better than the size. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-neuro|Button 2013]] [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-caution-assumed-effects|Appraisal: Button 2013]]
- **Yang 2023, registered report of 87 meta-analyses.** Average power was 15% with about four-fold exaggeration; the field is ecology and evolution, so transfer to psychiatry is by analogy. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-power|Yang 2023]] [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-caution-field|Appraisal: Yang 2023]]
- **Ntani 2021, simulation.** Ignoring clustering overstated precision and raised Type I error; it cannot say how clustered real datasets are. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-precision|Ntani 2021]] [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-caution-simulation|Appraisal: Ntani 2021]]
- **Mansueto 2023, simulation.** Idiographic networks from 75-100 time points had low sensitivity; simulated data favour recovery, so this is a best case. [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-sensitivity|Mansueto 2023]] [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-caution-simulation|Appraisal: Mansueto 2023]]
- **Bos 2022 and Ludwig 2025, prospective bipolar cohorts.** Rising autocorrelation modestly raised the probability of a transition in 20 patients, and smartphone indicators in 29 patients met no clinical-utility threshold; small, possibly overlapping cohorts cannot establish a warning tool. [[P35397076 Bos 2022 Early warning signals in bipolar EMA#^p35397076-ews|Bos 2022]] [[P40738339 Ludwig 2025 Critical slowing down in smartphone data#^p40738339-utility|Ludwig 2025]] [[P40738339 Ludwig 2025 Critical slowing down in smartphone data#^p40738339-caution-utility|Appraisal: Ludwig 2025]]
- **Huang 2023, systematic review.** Depression network studies seldom discuss confounding or positivity; it audits reporting and cannot show which networks are wrong. [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-conclusion|Huang 2023]]
- **Freedman 2004, sceptical review.** Regressions recover causal structure only with substantial prior knowledge, and few graphical-model applications have succeeded; it argues rather than tests. [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-regress|Freedman 2004]] [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-few|Freedman 2004]]

## Where this domain connects

- [[Research Methods and Measurement Map]] - the applied side of probability, power and causal inference, through [[Screening and diagnostic accuracy]], [[Effect sizes and uncertainty]], [[Replication and publication bias]], [[Longitudinal and within-person inference]], [[Causality and counterfactuals]] and [[Bias and confounding]].
- [[Computational Neuroscience and Brain Theories Map]] - Bayes' rule, entropy, divergence, attractors and graphs as theories of brain function, through [[Bayesian inference and predictive processing]], [[Active inference and free energy]], [[Neural coding and population codes]], [[Dynamical systems models]] and [[Network and connectome models]].
- [[Clinical Psychiatry and Psychopathology Map]] - latent-variable and network models of symptom structure, through [[HiTOP and RDoC dimensional frameworks]], [[Categorical versus dimensional classification]] and [[Network and developmental formulations]].
- [[Bipolar Disorders Map]] - dense mood series and early-warning indicators tested on relapse, through [[Mood monitoring and early warning signs in bipolar disorder]] and [[Rapid cycling]].
- [[Neuroanatomy and Systems Neuroscience Map]] - graph measures applied to anatomical hubs and distributed systems, through [[Brain regions and networks]].
- [[Neurobiology Map]] - information measures applied to oscillatory and imaging signals, through [[Neural oscillations]].

## Evidence boundaries

Every PubMed source in this domain was checked at the level of the abstract only; the five educational sources were opened and checked as pages but are introductory or philosophical and state definitions, not evidence. The formal content is still incomplete: no source held here states the general linear model as one framework, mutual information or Kullback-Leibler divergence formally, the front-door criterion or the rules of the do-calculus. Much of the methods evidence is simulation, which shows how a tool behaves under an assumed model and not how real data behave. Applied claims are thinnest where clinical interest is highest: early-warning signals in mood rest on small prospective cohorts with mixed results, hysteresis in mood has no direct test, percolation has no biological or symptom application in the library, information measures have no clinical sample, and the latent-structure literature is a live dispute between two simulation analyses. The newest causal-model source is from 2021, and the linear-models note has no source from 2023 or later.

## In this folder

Live view of the concept notes filed under this domain, grouped by theme folder, and of the sources whose own domain is this one.

![[Domain Contents.base#Concepts by theme]]

![[Domain Contents.base#Evidence filed here]]
