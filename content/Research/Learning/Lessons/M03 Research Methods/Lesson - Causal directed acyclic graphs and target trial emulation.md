---
note_type: lesson
title: "Causal directed acyclic graphs and target trial emulation"
module: "m03"
module_title: "Research Methods and Evidence Literacy"
lesson_order: 23
domain: [research-methods]
condition: []
prerequisites: ["Causality and counterfactuals", "Bias and confounding"]
sources: ["P33330936", "P37939152", "P27237061", "P18056625", "P39937060", "P42156120"]
source_count: 6
question_count: 3
word_count: 740
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m03]
---

# Causal directed acyclic graphs and target trial emulation

> **Path:** [[Learning Path]] → [[Module 03 - Research Methods and Evidence Literacy|Research Methods and Evidence Literacy]] → lesson 23 of 24
> **Prerequisites:** [[Lesson - Causality and counterfactuals|Causality and counterfactuals]], [[Lesson - Bias and confounding|Bias and confounding]]
> **Navigation:** ← [[Lesson - Bayesian inference versus frequentist testing|Bayesian inference versus frequentist testing]] · **Causal directed acyclic graphs and target trial emulation** · [[Lesson - Preregistration, multiverse analysis and open science|Preregistration, multiverse analysis and open science]] →

**Module.** M03 Research Methods and Evidence Literacy · **Topic.** [[Causal directed acyclic graphs and target trial emulation]]

## Why this matters

Most evidence on long-term drug outcomes in psychiatry is observational. Two tools aim to make such evidence answer a causal question honestly: a diagram that states which variables to adjust for, and a design that copies the structure of the trial that could not be run.

## The core model

**A DAG states assumptions, then yields an adjustment set.** DAGs are used to identify confounders that need conditioning when a causal effect is estimated. [[P33330936 Tennant 2021 DAGs in applied health research#^p33330936-reporting|Tennant 2021]] In 234 health articles, only 21% reported their target estimand and 48% the adjustment set the graph implied. [[P33330936 Tennant 2021 DAGs in applied health research#^p33330936-reporting|Tennant 2021]]

**Colliders punish indiscriminate adjustment.** Conditioning on a common effect of two causes can create bias, whether by restricting the sample to one level of the collider or by adding it to a regression model. [[P37939152 Lu 2024 Collider stratification bias#^p37939152-distinction|Lu 2024]] The second case is better thought of as overadjustment than selection. [[P37939152 Lu 2024 Collider stratification bias#^p37939152-overadjustment|Lu 2024]]

**A target trial fixes the comparison before the analysis.** Observational analyses fail when they depart from the principles of randomised design, and biases arise when the start of follow-up, eligibility and treatment assignment are not aligned. [[P27237061 Hernan 2016 Target trial and immortal time bias#^p27237061-emulation|Hernán 2016]] [[P27237061 Hernan 2016 Target trial and immortal time bias#^p27237061-alignment|Hernán 2016]]

**Immortal time is the standard misalignment.** It is follow-up in which the outcome could not occur because of how exposure was defined, and the distortion grows with its duration. [[P18056625 Suissa 2008 Immortal time bias#^p18056625-definition|Suissa 2008]] [[P18056625 Suissa 2008 Immortal time bias#^p18056625-magnitude|Suissa 2008]]

**How well it works.** Across 107 emulation and trial pairs the correlation was 0.59, rising to 0.83 where the emulation followed the trial design closely. [[P42156120 Wang 2026 Target trial emulation versus RCTs#^p42156120-concordance|Wang 2026]] [[P42156120 Wang 2026 Target trial emulation versus RCTs#^p42156120-closer|Wang 2026]]

## Worked example (hypothetical)

This scenario is invented for practice. A register study compares people with bipolar depression who ever received an antidepressant with those who never did, and finds fewer relapses among the treated. Follow-up begins at diagnosis, but "treated" is defined as having a prescription at any later time.

Anyone who relapsed early could not have been classed as treated, because the prescription came later. That stretch of follow-up is immortal time for the treated group, and it flatters the drug. A target trial would set time zero at the decision to start treatment, define eligibility at that moment, and compare people who start with people who do not start at the same moment. A published emulation of this kind in bipolar depression found no higher 1-year risk of hypomania, mania or mixed episodes with antidepressants and no lower risk of depressive recurrence, though its author called the findings suggestive. [[P39937060 Andrade 2025 Target trial emulation explained#^p39937060-examples|Andrade 2025]] [[P39937060 Andrade 2025 Target trial emulation explained#^p39937060-limits|Andrade 2025]]

A DAG would then be drawn for the remaining confounders, for example illness severity, and any covariate that is itself an effect of both treatment and outcome would be left out of the model.

## Common confusions

- **"A DAG proves the adjustment is correct."** A graph encodes the author's assumptions and its correctness was not assessed in the review of DAG use. [[P33330936 Tennant 2021 DAGs in applied health research#^p33330936-caution-assumption|Appraisal: Tennant 2021]]
- **"Adding more covariates is always safer."** Adding a collider can open a path rather than close one. [[P37939152 Lu 2024 Collider stratification bias#^p37939152-caution-practice|Appraisal: Lu 2024]]
- **"Emulating a trial makes an observational study causal."** It fixes the design, not the unmeasured confounding. [[P27237061 Hernan 2016 Target trial and immortal time bias#^p27237061-caution-limit|Appraisal: Hernán 2016]]

## What the sources do not establish

The sources do not give a method for choosing among competing graphs, do not evidence mediator handling, and do not report concordance specifically for psychiatric questions. [[P42156120 Wang 2026 Target trial emulation versus RCTs#^p42156120-caution-benchmark|Appraisal: Wang 2026]] The psychiatric examples are summarised second hand. [[P39937060 Andrade 2025 Target trial emulation explained#^p39937060-caution-secondhand|Appraisal: Andrade 2025]]

## Check yourself

1. In the worked example, where is the immortal time and which group does it favour?
2. Why might adjusting for a variable that both exposure and outcome influence make an estimate worse?
3. What does it mean to align eligibility, treatment assignment and the start of follow-up?

## Answer notes

1. It lies between diagnosis and the first prescription, and it favours the treated group, since people must survive relapse-free to be classed as treated. [[P18056625 Suissa 2008 Immortal time bias#^p18056625-definition|Suissa 2008]]
2. Such a variable is a collider, and conditioning on it can create bias. [[P37939152 Lu 2024 Collider stratification bias#^p37939152-distinction|Lu 2024]]
3. It means all three are fixed at one time zero, as in a randomised trial. [[P27237061 Hernan 2016 Target trial and immortal time bias#^p27237061-alignment|Hernán 2016]]

## Next steps

- [[Lesson - Bias and confounding]] - the wider set of bias families that these tools address.
- [[Lesson - Causality and counterfactuals]] - the definition of a causal effect that both tools rely on.
