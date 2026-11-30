---
note_type: topic
title: "Bayesian inference versus frequentist testing"
description: "How Bayesian and frequentist inference answer different questions, using priors and posteriors, Bayes factors and credible intervals against p-values and confidence intervals, with clinical examples and common misreadings."
content_layer: reference
concept_kind: method
domain: [research-methods]
secondary_domain: []
condition: []
source_count: 6
reviewed: 2026-11-30
up: "[[Research Methods and Measurement Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/methods]
---
# Bayesian inference versus frequentist testing

## Definition

Frequentist testing asks how surprising the data would be if a stated hypothesis were true, and reports that surprise as a p-value or a confidence interval. [[P27209009 Greenland 2016 Statistical tests and P values#^p27209009-ci|Greenland 2016]] Bayesian inference combines prior information with the data to give a posterior distribution, and reports quantities such as Bayes factors, credible intervals and posterior probabilities. [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-prior|Brophy 2020]] *(abstract-checked)*

## How it works

**Two different questions.** A p-value sits outside any formal system of evidence about hypotheses, and the misreading the source calls most serious is to take it as the probability that a conclusion is wrong. [[P18582619 Goodman 2008 Twelve P-value misconceptions#^p18582619-error|Goodman 2008]] *(abstract-checked)* A confidence interval is a range of parameter values compatible with the data and the model, not a probability distribution for the parameter. [[P27209009 Greenland 2016 Statistical tests and P values#^p27209009-ci|Greenland 2016]] A Bayesian analysis answers the question readers usually want answered, the probability of an effect given the data, at the cost of having to state a prior. [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-posterior|Brophy 2020]] *(abstract-checked)*

**Bayes factors as an evidence scale.** Goodman contrasts the p-value with the Bayes factor, which he presents as having the interpretability that an evidential measure needs. [[P18582619 Goodman 2008 Twelve P-value misconceptions#^p18582619-bayes|Goodman 2008]] *(abstract-checked)* Across 855 psychology t tests, p values and default Bayes factors almost always favoured the same hypothesis but often disagreed about how strongly. [[P26168519 Wetzels 2011 Bayes factors versus p values#^p26168519-agreement|Wetzels 2011]] *(abstract-checked)* Where p lay between .01 and .05, 70% of data sets gave only anecdotal support on the default Bayes factor. [[P26168519 Wetzels 2011 Bayes factors versus p values#^p26168519-anecdotal|Wetzels 2011]] *(abstract-checked)*

**The prior does real work.** In the EXCEL reanalysis, noninformative priors gave a 99% probability that total mortality was higher with the percutaneous approach, and adding prior information from three other trials lowered the probability of any excess mortality to 85%. [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-posterior|Brophy 2020]] [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-prior|Brophy 2020]] *(abstract-checked)* The same trial, analysed in its original noninferiority frame, gave a difference of 2.8% (95% CI -0.9% to 6.5%) against a margin of 4.2%, so inferiority could not be rejected. [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-frequentist|Brophy 2020]] *(abstract-checked)* The two frames report different things from the same data, and the posterior figures depend on the stated prior. [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-caution-prior|Appraisal: Brophy 2020]]

**Many Bayesian indices, not one.** Proposed Bayesian alternatives to the p-value differ, some are not beneficial, and the usefulness of others depends on study design and research goal. [[P34582284 Kelter 2023 Bayesian posterior indices#^p34582284-usefulness|Kelter 2023]] *(abstract-checked)* Choosing the index changes the question being answered. [[P34582284 Kelter 2023 Bayesian posterior indices#^p34582284-caution-choice|Appraisal: Kelter 2023]]

**Use in clinical research.** A pilot trial of lithium in mild cognitive impairment that found no significant effect on six coprimary outcomes was re-expressed with weakly informative priors, giving a 96.5% probability of benefit on delayed recall but a credible interval of -0.03 to 0.80 SD. [[P42521537 da Silva 2026 Bayesian reanalysis of LATTICE lithium#^p42521537-design|da Silva 2026]] [[P42521537 da Silva 2026 Bayesian reanalysis of LATTICE lithium#^p42521537-recall|da Silva 2026]] *(abstract-checked)* The authors still read the whole as inconclusive. [[P42521537 da Silva 2026 Bayesian reanalysis of LATTICE lithium#^p42521537-conclusion|da Silva 2026]] *(abstract-checked)*

**Reading rule.** Name the question a reported number answers (surprise under a null, or probability given a prior), and for any Bayesian figure ask what prior produced it and how the figure changes under a different one. [[P18582619 Goodman 2008 Twelve P-value misconceptions#^p18582619-misconceptions|Goodman 2008]] *(abstract-checked)*

## Evidence and status

The evidence here is mostly methodological argument and reanalysis, not trials of statistical methods. The comparison of 855 t tests supports the claim that default Bayes factors are more conservative than p values near the .05 threshold. [[P26168519 Wetzels 2011 Bayes factors versus p values#^p26168519-prudence|Wetzels 2011]] *(abstract-checked)* That conservatism belongs to the default prior, not to Bayesian inference in general. [[P26168519 Wetzels 2011 Bayes factors versus p values#^p26168519-caution-prior|Appraisal: Wetzels 2011]] The clinical reanalyses show how a stated probability can read more strongly than the interval beside it. [[P42521537 da Silva 2026 Bayesian reanalysis of LATTICE lithium#^p42521537-caution-interval|Appraisal: da Silva 2026]]

## Uncertainties

- There is no agreed default prior or reporting standard across clinical fields, and the sources here do not supply one. [[P34582284 Kelter 2023 Bayesian posterior indices#^p34582284-limit|Kelter 2023]] *(abstract-checked)*
- Reanalysing published aggregate data cannot test whether earlier trials are exchangeable with the new one. [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-caution-prior|Appraisal: Brophy 2020]]
- Whether a Bayesian analysis would change a decision depends on the decision threshold, which the abstracts do not specify.

## Recent research

- **2026 · Bayesian reanalysis of a pilot randomised trial (American Journal of Geriatric Psychiatry).** Re-expressing a null lithium pilot trial in posterior terms produced a probabilistic signal for verbal recall while the authors kept an inconclusive reading. [[P42521537 da Silva 2026 Bayesian reanalysis of LATTICE lithium#^p42521537-recall|da Silva 2026]] *(abstract-checked)*
- **2023 · Methodological comparison (Multivariate Behavioral Research).** Two posterior indices were identified as theoretically appealing and widely underused in the cognitive sciences. [[P34582284 Kelter 2023 Bayesian posterior indices#^p34582284-underused|Kelter 2023]] *(abstract-checked)*

## Connections

- [[P-values and statistical significance]] - the frequentist half of this contrast; this note adds the Bayesian alternative that the p-value note only mentions.
- [[Effect sizes and uncertainty]] - intervals of both kinds are measures of uncertainty, and the choice between them changes what the interval means.
- [[Replication and publication bias]] - the reform literature proposes Bayes factors partly because p values near .05 overstate the evidence.
- [[Meta-analysis and review limits]] - Bayesian pooling is where informative priors come from, so the prior is only as good as the earlier studies.

**Cross-domain connection (curation).** Bayesian reasoning also appears in the computational accounts of perception and prediction in the neuroscience maps, where the brain is modelled as updating priors; here the same arithmetic is a tool for reading trials, and the two uses should not be conflated. [[Effect sizes and uncertainty]] [[Causality and counterfactuals]]

## Detailed lesson

- [[Lesson - Bayesian inference versus frequentist testing]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 03 - Research Methods and Evidence Literacy|Research Methods and Evidence Literacy]]
