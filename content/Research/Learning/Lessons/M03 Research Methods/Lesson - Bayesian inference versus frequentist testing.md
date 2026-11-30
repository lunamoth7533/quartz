---
note_type: lesson
title: "Bayesian inference versus frequentist testing"
module: "m03"
module_title: "Research Methods and Evidence Literacy"
lesson_order: 22
domain: [research-methods]
condition: []
prerequisites: ["P-values and statistical significance", "Effect sizes and uncertainty"]
sources: ["P26168519", "P32478838", "P42521537", "P34582284", "P18582619", "P27209009"]
source_count: 6
question_count: 3
word_count: 760
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m03]
---

# Bayesian inference versus frequentist testing

> **Path:** [[Learning Path]] → [[Module 03 - Research Methods and Evidence Literacy|Research Methods and Evidence Literacy]] → lesson 22 of 24
> **Prerequisites:** [[Lesson - P-values and statistical significance|P-values and statistical significance]], [[Lesson - Effect sizes and uncertainty|Effect sizes and uncertainty]]
> **Navigation:** ← [[Lesson - Translational validity|Translational validity]] · **Bayesian inference versus frequentist testing** · [[Lesson - Causal directed acyclic graphs and target trial emulation|Causal directed acyclic graphs and target trial emulation]] →

**Module.** M03 Research Methods and Evidence Literacy · **Topic.** [[Bayesian inference versus frequentist testing]]

## Why this matters

Trial reports increasingly give "probability of benefit" beside, or instead of, a p-value. The two kinds of number are answers to different questions, and mixing them up is a reliable way to over- or under-read a result. This lesson sets out what each answers, where each is used, and how each is commonly misread.

## The core model

**Frequentist tools ask about the data under a hypothesis.** A p-value measures how surprising the data would be if a stated hypothesis were true, and it is not the probability that a conclusion is wrong. [[P18582619 Goodman 2008 Twelve P-value misconceptions#^p18582619-error|Goodman 2008]] A confidence interval is a range of values compatible with the data and the model, not a probability distribution for the parameter. [[P27209009 Greenland 2016 Statistical tests and P values#^p27209009-ci|Greenland 2016]]

**Bayesian tools ask about the hypothesis given the data.** They start from a prior, update it with the data, and report a posterior. In the EXCEL reanalysis the same trial gave a probability that mortality was higher with one procedure, first with noninformative priors and then with prior information from three other trials. [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-posterior|Brophy 2020]] [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-prior|Brophy 2020]]

**Bayes factors compare hypotheses on an evidence scale.** Goodman presents the Bayes factor as having the interpretability an evidential measure needs. [[P18582619 Goodman 2008 Twelve P-value misconceptions#^p18582619-bayes|Goodman 2008]] In 855 psychology t tests, p values and default Bayes factors nearly always favoured the same side but often disagreed about strength, and 70% of the sets with p between .01 and .05 gave only anecdotal support on the Bayes factor. [[P26168519 Wetzels 2011 Bayes factors versus p values#^p26168519-agreement|Wetzels 2011]] [[P26168519 Wetzels 2011 Bayes factors versus p values#^p26168519-anecdotal|Wetzels 2011]]

**"Bayesian" is not one procedure.** Posterior indices differ, and the usefulness of some depends on the study design and research goal. [[P34582284 Kelter 2023 Bayesian posterior indices#^p34582284-usefulness|Kelter 2023]]

## Worked example (hypothetical)

This scenario is invented for practice. A small trial of a mood-stabilising drug in older adults reports no significant difference on a memory score (p = 0.07). A reanalysis with a weakly informative prior reports a 94% probability that the drug beats placebo, with a credible interval that still includes zero.

The two statements are compatible. The p-value says the data would not be very surprising if there were no difference, by the usual threshold. The posterior says that, given the prior and the data, most of the probability lies on the benefit side. The interval including zero says the benefit could be negligible. A real reanalysis of a lithium pilot trial had the same shape: a 96.5% probability of benefit on delayed recall beside an interval from -0.03 to 0.80 SD, and the authors still called the result inconclusive. [[P42521537 da Silva 2026 Bayesian reanalysis of LATTICE lithium#^p42521537-recall|da Silva 2026]] [[P42521537 da Silva 2026 Bayesian reanalysis of LATTICE lithium#^p42521537-conclusion|da Silva 2026]]

The useful questions are which prior was used, how the probability changes under a more sceptical prior, and what size of benefit would matter.

## Common confusions

- **"A p-value of 0.03 means a 97% chance the effect is real."** No: the p-value is not the probability that a hypothesis is true or false. [[P18582619 Goodman 2008 Twelve P-value misconceptions#^p18582619-error|Goodman 2008]]
- **"A 95% confidence interval contains the parameter with 95% probability."** The interval is a compatibility range, not a posterior distribution. [[P27209009 Greenland 2016 Statistical tests and P values#^p27209009-ci|Greenland 2016]]
- **"A Bayesian answer is prior-free."** The posterior depends on the prior; adding earlier trials moved the excess-mortality probability from 99% to 85%. [[P32478838 Brophy 2020 Bayesian reanalysis of EXCEL#^p32478838-caution-prior|Appraisal: Brophy 2020]]

## What the sources do not establish

The sources show how the two approaches read the same data. They do not show that one gives better clinical decisions, supply a standard prior for any field, or name which posterior index to prefer: the Kelter abstract identifies two appealing indices without naming them. [[P34582284 Kelter 2023 Bayesian posterior indices#^p34582284-caution-choice|Appraisal: Kelter 2023]] The default Bayes factor's conservatism in the 855-test comparison belongs to its default prior. [[P26168519 Wetzels 2011 Bayes factors versus p values#^p26168519-caution-prior|Appraisal: Wetzels 2011]]

## Check yourself

1. A trial reports a posterior probability of benefit of 96% and a 95% credible interval that includes zero. What two things should you ask before treating this as strong evidence?
2. State in one sentence the question a p-value answers and the question a posterior probability answers.
3. Why can a default Bayes factor and a p-value agree on direction but disagree on strength?

## Answer notes

1. Ask what prior produced the figure and how it changes under a sceptical prior, and note that the interval still allows a negligible effect. [[P42521537 da Silva 2026 Bayesian reanalysis of LATTICE lithium#^p42521537-caution-interval|Appraisal: da Silva 2026]]
2. A p-value concerns how surprising the data are under a hypothesis; a posterior probability concerns the hypothesis given the data and a prior. [[P18582619 Goodman 2008 Twelve P-value misconceptions#^p18582619-error|Goodman 2008]]
3. They are different scales: near p = .05 the default Bayes factor often rates support as only anecdotal. [[P26168519 Wetzels 2011 Bayes factors versus p values#^p26168519-anecdotal|Wetzels 2011]]

## Next steps

- [[Lesson - P-values and statistical significance]] - the frequentist side in more detail, including the threshold problem.
- [[Lesson - Effect sizes and uncertainty]] - how intervals and effect sizes complement either kind of test.
