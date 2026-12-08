---
note_type: topic
title: "Linear models, mixed effects and latent variables"
description: "Why clustered and repeated data need mixed-effects models, and why latent-variable models such as factor analysis can fit equally well under different structures."
content_layer: reference
concept_kind: method
domain: [mathematical-foundations]
secondary_domain: [research-methods, clinical-psychiatry]
condition: []
source_count: 5
reviewed: 2026-11-30
up: "[[Mathematical, Statistical and Complex Systems Foundations Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/mathematical-foundations]
---
# Linear models, mixed effects and latent variables

## Definition

A mixed-effects (multilevel) model extends ordinary regression for outcomes that are repeated within people or clustered within families or sites, and it is also known as a hierarchical linear or random-coefficient model. [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-multilevel|Atkins 2005]] *(abstract-checked)* A latent-variable model, such as a factor model, explains the covariation among measured indicators by unmeasured factors, and the question of which structure produced the data is a question of identification. [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-equivalence|Bader 2022]] *(abstract-checked)*

## How it works

**Dependence breaks ordinary regression.** Partners and family members resemble one another more than they resemble other people, which creates problems for classical methods that treat observations as independent. [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-similar|Atkins 2005]] *(abstract-checked)* The same applies to repeated measurements on one person, and mixed-effects models are used to analyse repeated continuous outcomes in trials. [[P24268035 De Livera 2014 Models for repeated continuous outcomes#^p24268035-tutorial|De Livera 2014]] *(abstract-checked)* A tutorial on one respiratory trial presents these models as having advantages over several other common approaches, runnable in standard software. [[P24268035 De Livera 2014 Models for repeated continuous outcomes#^p24268035-advantage|De Livera 2014]] *(abstract-checked)*

**What ignoring clustering costs.** In simulations, effect estimates from ordinary least squares and from random-intercept models were on average unbiased, but estimates strayed further from the true value when the outcome was more clustered. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-unbiased|Ntani 2021]] *(abstract-checked)* The damage fell mainly on precision: ordinary least squares overstated precision when the explanatory variable varied more between clusters than within them, and the unadjusted model gave poor confidence-interval coverage and high Type I error for a continuous explanatory variable. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-precision|Ntani 2021]] *(abstract-checked)* The risk of misleading inference was greatest at an intraclass correlation of 0.01 or more. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-icc|Ntani 2021]] *(abstract-checked)*

**Extensions of the multilevel model.** The family-data tutorial develops three extensions: handling missing data, planning power and sample size, and other ways of representing couple data. [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-multilevel|Atkins 2005]] *(abstract-checked)*

**Latent structure and fit statistics.** Competing structures for psychopathology, such as the bifactor and correlated-factors models, are compared by fit indices, and in simulations with binary and skewed indicators the indices more often than not failed to identify the correlated-factors model as the one that had produced the data, and none was reliably unbiased across scenarios. [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-bias|Greene 2019]] *(abstract-checked)* The authors advise weighing model equivalence and substantive interpretability, not fit alone. [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-advice|Greene 2019]] *(abstract-checked)*

**Identification limits.** A reply to that paper shows that data drawn from a correlated three-factor model could just as well have come from a higher-order or a bifactor model, so nothing establishes the correlated-factors model as the true one. [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-equivalence|Bader 2022]] *(abstract-checked)* With added cross-loadings or correlated residuals, a standard bifactor model was closer to the data, so fit indices favouring it showed expected behaviour, not bias. [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-conclusion|Bader 2022]] *(abstract-checked)* The two papers disagree on what the simulation shows but agree on the underlying lesson: different latent structures can imply similar data, so a good fit does not identify one structure. [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-caution-contested|Appraisal: Greene 2019]] [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-caution-reply|Appraisal: Bader 2022]]

**Reading rule.** For any claim that a model "shows" a clustered or latent structure, ask whether dependence among observations was modelled, whether the standard errors reflect it, and whether rival structures that fit as well were considered; read a latent factor as a model-dependent summary, not a measured thing. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-precision|Ntani 2021]] [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-equivalence|Bader 2022]] [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-caution-contested|Appraisal: Greene 2019]] *(abstract-checked)*

## Evidence and status

The cost of ignoring clustering is shown by simulation, which is strong for the assumed random-intercept structure and silent about how clustered real datasets are. [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-limit|Ntani 2021]] [[P34233609 Ntani 2021 Consequences of ignoring clustering#^p34233609-caution-simulation|Appraisal: Ntani 2021]] *(abstract-checked)* The mixed-model tutorials rest on single worked examples. [[P24268035 De Livera 2014 Models for repeated continuous outcomes#^p24268035-limit|De Livera 2014]] [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-limit|Atkins 2005]] [[P24268035 De Livera 2014 Models for repeated continuous outcomes#^p24268035-caution-single-example|Appraisal: De Livera 2014]] *(abstract-checked)* The latent-variable evidence is a live methodological dispute between two simulation analyses. [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-limit|Greene 2019]] [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-limit|Bader 2022]] *(abstract-checked)*

## Uncertainties

- The general linear model itself (regression, t-test and ANOVA as one framework) is not stated by any abstract held here, so it is taught in the lesson only as background; a source is a gap.
- Structural equation models beyond factor models, including their path-identification rules, are not covered by the sources held. [[P35901396 Bader 2022 Reply on probifactor fit index bias#^p35901396-caution-reply|Appraisal: Bader 2022]]
- Which psychopathology structure is correct remains open, and fit indices do not settle it. [[P31318246 Greene 2019 Fit indices and psychopathology structure#^p31318246-caution-contested|Appraisal: Greene 2019]]
- How far mixed-model guidance on missing data and power carries beyond family and trial designs is not established. [[P15796656 Atkins 2005 Multilevel models for couple and family data#^p15796656-caution-domain|Appraisal: Atkins 2005]]

## Recent research

- No source in this note was published in 2023 or later; the most recent is the 2022 comment on fit-index bias, and the evidence base here is a gap to refresh.

## Connections

- [[Longitudinal and within-person inference]] - repeated measures within people are the main reason mixed models are needed, and the within-person versus between-person distinction is the interpretation problem.
- [[Measurement invariance]] - a latent-variable question: whether a factor model holds equally across groups or occasions before scores are compared.
- [[HiTOP and RDoC dimensional frameworks]] - the psychopathology structures whose factor models are compared by fit indices.
- [[Categorical versus dimensional classification]] - latent-class and latent-factor models are the statistical form of the categorical-versus-dimensional debate.
- [[Distributions, variance and statistical power]] - the step before: clustering changes the effective sample, and so the standard errors and power that a design was planned around.
- [[Time series, autocorrelation and intensive longitudinal data]] - the next step: dependence over time within one person.

**Cross-domain connection (curation).** Mixed and latent-variable models are how repeated, nested and unobservable quantities enter every domain, from trial data to dimensional diagnostic frameworks, and the same caution applies in each: the model structure is an assumption the data may not discriminate. [[HiTOP and RDoC dimensional frameworks]] [[Longitudinal and within-person inference]] [[Measurement invariance]]

## Detailed lesson

- [[Lesson - Linear models, mixed effects and latent variables]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]]
