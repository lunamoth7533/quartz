---
note_type: topic
title: "Causal directed acyclic graphs and target trial emulation"
description: "How causal diagrams are used to choose adjustment sets and recognise colliders, and how the target-trial framework disciplines observational analyses of treatments, with immortal time bias and psychiatric examples."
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
# Causal directed acyclic graphs and target trial emulation

## Definition

A directed acyclic graph (DAG) is a diagram of assumed causal relations used to identify the confounding variables that need conditioning when a causal effect is estimated. [[P33330936 Tennant 2021 DAGs in applied health research#^p33330936-reporting|Tennant 2021]] *(abstract-checked)* Target trial emulation is an observational design that applies the structure of a randomised trial to a large observational dataset, the target trial being the hypothetical trial that would ideally answer the question. [[P39937060 Andrade 2025 Target trial emulation explained#^p39937060-definition|Andrade 2025]] *(abstract-checked)*

## How it works

**Graph first, adjustment second.** A DAG is drawn from the analyst's assumptions, and the adjustment set it implies is then read from the graph. In a review of 234 health articles that used DAGs, 48% reported the implied adjustment set and 21% reported their target estimand. [[P33330936 Tennant 2021 DAGs in applied health research#^p33330936-reporting|Tennant 2021]] *(abstract-checked)* The graphs were not small, averaging 12 nodes and 29 arcs, and 37% included unobserved variables. [[P33330936 Tennant 2021 DAGs in applied health research#^p33330936-size|Tennant 2021]] *(abstract-checked)* A published graph is an assumption to be argued with, not proof that adjustment removes confounding. [[P33330936 Tennant 2021 DAGs in applied health research#^p33330936-caution-assumption|Appraisal: Tennant 2021]]

**Colliders.** Conditioning on a common effect of two causes can create bias. Lu and colleagues separate collider restriction bias, from confining analysis to one level of a collider or its descendant, from collider adjustment bias, from putting the collider in a regression model. [[P37939152 Lu 2024 Collider stratification bias#^p37939152-distinction|Lu 2024]] *(abstract-checked)* They argue that the second is better described as overadjustment than as selection bias, since adjusting in a model selects no sample. [[P37939152 Lu 2024 Collider stratification bias#^p37939152-overadjustment|Lu 2024]] *(abstract-checked)* The practical consequence is that a covariate should be added because the graph says it blocks a confounding path, not because it is associated with exposure and outcome. [[P37939152 Lu 2024 Collider stratification bias#^p37939152-caution-practice|Appraisal: Lu 2024]]

**Target trial: aligning time zero.** Many observational analyses can be read as attempts to emulate a target trial, and emulation fails when analysts depart from the principles of randomised design. [[P27237061 Hernan 2016 Target trial and immortal time bias#^p27237061-emulation|Hernán 2016]] *(abstract-checked)* Biases, including immortal time bias, arise when the start of follow-up, eligibility and treatment assignment are not aligned. [[P27237061 Hernan 2016 Target trial and immortal time bias#^p27237061-alignment|Hernán 2016]] *(abstract-checked)*

**Immortal time.** Immortal time is follow-up during which the outcome could not occur because of how exposure is defined. [[P18056625 Suissa 2008 Immortal time bias#^p18056625-definition|Suissa 2008]] *(abstract-checked)* Rate ratios are distorted in proportion to the length of the immortal period, and more so when the outcome hazard falls over time. [[P18056625 Suissa 2008 Immortal time bias#^p18056625-magnitude|Suissa 2008]] *(abstract-checked)* The same structure arises whenever treatment status is assigned from a prescription that appears after follow-up has begun. [[P18056625 Suissa 2008 Immortal time bias#^p18056625-caution-psychiatry|Appraisal: Suissa 2008]]

**Psychiatric examples.** A teaching article on emulation summarises two published studies. In bipolar depression, antidepressant use, with or without mood stabilisers, was not followed by a higher 1-year risk of hypomania, mania or mixed episodes, nor by a lower risk of depressive recurrence. In pregnancy, benzodiazepine and z-drug exposure was not tied to poorer fifth-grade numeracy or literacy. [[P39937060 Andrade 2025 Target trial emulation explained#^p39937060-examples|Andrade 2025]] *(abstract-checked)* The author calls these findings suggestive, not definitive. [[P39937060 Andrade 2025 Target trial emulation explained#^p39937060-limits|Andrade 2025]] *(abstract-checked)*

**Reading rule.** For any observational treatment claim, ask what the target trial would have been, where time zero falls, and which graph justifies the adjustment set; a study that cannot answer these has not yet stated its causal question. [[P27237061 Hernan 2016 Target trial and immortal time bias#^p27237061-alignment|Hernán 2016]] *(abstract-checked)*

## Evidence and status

The best direct evidence on emulation is a 2026 meta-analysis of 107 emulation and trial pairs, which found a correlation of 0.59 (95% CI 0.45 to 0.70) and agreement on standardised difference in 79% of pairs. [[P42156120 Wang 2026 Target trial emulation versus RCTs#^p42156120-concordance|Wang 2026]] *(abstract-checked)* Among 63 pairs with closer design emulation, correlation was 0.83 and agreement 87%. [[P42156120 Wang 2026 Target trial emulation versus RCTs#^p42156120-closer|Wang 2026]] *(abstract-checked)* Claims-data emulations tended to understate trial effects. [[P42156120 Wang 2026 Target trial emulation versus RCTs#^p42156120-determinants|Wang 2026]] *(abstract-checked)* Because only questions that were also trialled can be benchmarked, these figures may flatter the method. [[P42156120 Wang 2026 Target trial emulation versus RCTs#^p42156120-caution-benchmark|Appraisal: Wang 2026]]

## Uncertainties

- The sources here do not cover mediators in depth, so the handling of a variable on the causal path between exposure and outcome is argued in other notes rather than evidenced here.
- Specifying a target trial fixes the comparison but does not remove unmeasured confounding. [[P27237061 Hernan 2016 Target trial and immortal time bias#^p27237061-caution-limit|Appraisal: Hernán 2016]]
- The review of DAG use measured reporting, not the correctness of any graph. [[P33330936 Tennant 2021 DAGs in applied health research#^p33330936-caution-assumption|Appraisal: Tennant 2021]]

## Recent research

- **2026 · Systematic review and meta-analysis (BMJ).** Concordance between emulations and their benchmark trials was moderate overall and higher when the emulation followed the trial design closely. [[P42156120 Wang 2026 Target trial emulation versus RCTs#^p42156120-closer|Wang 2026]] *(abstract-checked)*
- **2025 · Educational article (Journal of Clinical Psychiatry).** Emulation is presented as a pragmatic real-world design that cannot by itself drive causal inference. [[P39937060 Andrade 2025 Target trial emulation explained#^p39937060-limits|Andrade 2025]] *(abstract-checked)*
- **2024 · Commentary (American Journal of Epidemiology).** Collider restriction and collider adjustment are distinguished as different problems. [[P37939152 Lu 2024 Collider stratification bias#^p37939152-distinction|Lu 2024]] *(abstract-checked)*

## Connections

- [[Causality and counterfactuals]] - the counterfactual definition of an effect that a DAG and a target trial both try to make estimable.
- [[Bias and confounding]] - confounding, selection and immortal time bias are the failure families these tools are built to prevent.
- [[Observational designs]] - the designs to which a target trial specification is applied.
- [[Evidence types and causal inference]] - places emulation on the ladder between cohort studies and randomised trials.

**Cross-domain connection (curation).** Register-based studies of psychotropic drugs in the bipolar and ADHD maps depend on exactly these choices of time zero and adjustment set, so their treatment-outcome claims are readable only with this note beside them. [[Bias and confounding]] [[Observational designs]]

## Detailed lesson

- [[Lesson - Causal directed acyclic graphs and target trial emulation]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 03 - Research Methods and Evidence Literacy|Research Methods and Evidence Literacy]]
