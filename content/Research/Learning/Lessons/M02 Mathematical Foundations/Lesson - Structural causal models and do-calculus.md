---
note_type: lesson
title: "Structural causal models and do-calculus"
module: "m02"
module_title: "Mathematical, Statistical and Complex Systems Foundations"
lesson_order: 8
domain: [mathematical-foundations]
condition: []
prerequisites: ["Probability, conditional probability and Bayes' theorem"]
sources: ["P20305706", "P15245621", "P24019424", "P33512846", "P32812827", "P26653405", "F145"]
source_count: 7
question_count: 3
word_count: 780
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m02]
---

# Structural causal models and do-calculus

> **Path:** [[Learning Path]] → [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]] → lesson 8 of 8
> **Prerequisites:** [[Lesson - Probability, conditional probability and Bayes' theorem|Probability, conditional probability and Bayes' theorem]]
> **Navigation:** ← [[Lesson - Network and graph theory - small worlds, hubs and percolation|Network and graph theory - small worlds, hubs and percolation]] · **Structural causal models and do-calculus** · [[Module 03 - Research Methods and Evidence Literacy|Next module: Research Methods and Evidence Literacy]] →

**Module.** M02 Mathematical, Statistical and Complex Systems Foundations · **Topic.** [[Structural causal models and do-calculus]]

## Why this matters

Statistics describes how variables vary together, and clinical questions ask what would happen if something were changed. Structural causal models give a formal bridge between the two, and they make explicit which assumptions the bridge needs. Without that, claims such as "this mediator explains the effect" cannot be checked.

## The core model

A structural causal model is a mathematical framework that unifies approaches to causation and supports the analysis of causes and counterfactuals. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-scm|Pearl 2010]] Its difference from a probabilistic model is that it predicts the effect of external interventions. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-model|Weichwald 2021]]

Three kinds of query are asked of it: effects of interventions, probabilities of counterfactuals, and direct and indirect effects. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-queries|Pearl 2010]] The do-operator is the notation for the first kind, where a variable is set by intervention and not merely observed. Identification then means answering such a query from data plus assumptions, and the survey stresses that all causal and counterfactual claims are conditional on those assumptions. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-assume|Pearl 2010]] Graphical tools do this step. A set Z d-separates two variables when every path between them is blocked: by a non-collider inside Z, or by a collider that, with all its descendants, lies outside Z. [[F145 SEP Causal models#^f145-dseparation|SEP: Causal models]] An intervention replaces the equation of the variable it sets and leaves every other variable's dependence on its parents alone. [[F145 SEP Causal models#^f145-intervention|SEP: Causal models]] The back-door criterion then says that if Z holds no descendant of X and blocks every path that enters X through an arrow pointing into it, P(Y | do(X), Z) equals the observed P(Y | X, Z). [[F145 SEP Causal models#^f145-backdoor|SEP: Causal models]]

Mediation shows why the machinery matters. Adjusting for a mediator in ordinary regression can give flawed direct-effect estimates, and three biases are mediator-outcome confounding, exposure-mediator interaction, and mediator-outcome confounding affected by the exposure. [[P24019424 Richiardi 2013 Mediation analysis in epidemiology#^p24019424-flawed|Richiardi 2013]] [[P24019424 Richiardi 2013 Mediation analysis in epidemiology#^p24019424-bias|Richiardi 2013]] A causal reading needs stated confounding assumptions, and sensitivity analyses can address unmeasured confounding. [[P26653405 VanderWeele 2016 Mediation analysis practitioner's guide#^p26653405-conf|VanderWeele 2016]] [[P26653405 VanderWeele 2016 Mediation analysis practitioner's guide#^p26653405-ext|VanderWeele 2016]] Natural direct and indirect effects further need a cross-world independence assumption that is hard to verify. [[P33512846 Andrews 2021 Cross-world independence assumption#^p33512846-crossworld|Andrews 2021]]

The framework has critics. One review argues that regressions cannot yield causal relationships without substantial prior knowledge of mechanisms, and that few graphical-model applications have succeeded because few pathways can be excluded in advance. [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-regress|Freedman 2004]] [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-few|Freedman 2004]]

## Worked example (hypothetical)

This scenario is invented for practice. A cohort study finds that childhood adversity is associated with adult low mood, and that after adjusting for sleep disturbance the association shrinks. The authors say sleep explains part of the effect. In graph terms, the claim needs sleep disturbance and mood to share no unmeasured common cause beyond the measured covariates, and it needs no exposure-induced confounding of that pair. Both are conditions the data cannot confirm, and the first is the mediator-outcome confounding named in the mediation review. [[P24019424 Richiardi 2013 Mediation analysis in epidemiology#^p24019424-bias|Richiardi 2013]] The defensible report states the graph, gives a sensitivity analysis, and calls the share explained conditional on the assumptions. [[P26653405 VanderWeele 2016 Mediation analysis practitioner's guide#^p26653405-ext|VanderWeele 2016]]

## Common confusions

- A causal diagram is not a result of the data; it encodes assumptions, including the arrows left out. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-assume|Pearl 2010]]
- Controlling for a mediator does not isolate the direct effect when mediator-outcome confounding is present. [[P24019424 Richiardi 2013 Mediation analysis in epidemiology#^p24019424-flawed|Richiardi 2013]]
- A formally valid identification result does not mean the applied graph is right, which is the point of the sceptical review. [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-caution-critique|Appraisal: Freedman 2004]]

## What the sources do not establish

The sources do not state the front-door criterion or the rules of the do-calculus. [[F145 SEP Causal models#^f145-limit|SEP: Causal models]] They do not show that psychiatric constructs can be turned into well-defined graph variables; the neuroscience review names finding the right variables as a main difficulty. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-hard|Weichwald 2021]] They also do not give a way to test the cross-world assumption. [[P33512846 Andrews 2021 Cross-world independence assumption#^p33512846-example|Andrews 2021]]

## Check yourself

1. What does a structural causal model predict that a purely probabilistic model does not?
2. Name two reasons why adjusting for a mediator can give a biased direct-effect estimate.
3. Why is the cross-world independence assumption a problem for natural direct and indirect effects?

## Answer notes

1. It predicts the effect of external interventions. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-model|Weichwald 2021]]
2. Any two of mediator-outcome confounding, exposure-mediator interaction, and mediator-outcome confounding affected by the exposure. [[P24019424 Richiardi 2013 Mediation analysis in epidemiology#^p24019424-bias|Richiardi 2013]]
3. It is hard to verify and hard to justify from background knowledge, and it can fail even without post-treatment confounding. [[P33512846 Andrews 2021 Cross-world independence assumption#^p33512846-crossworld|Andrews 2021]] [[P33512846 Andrews 2021 Cross-world independence assumption#^p33512846-example|Andrews 2021]]

## Next steps

- [[Lesson - Causality and counterfactuals]] - the applied counterfactual idea this lesson formalises.
- [[Lesson - Bias and confounding]] - the confounding structures that identification conditions must rule out.
