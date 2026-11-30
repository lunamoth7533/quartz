---
note_type: topic
title: "Structural causal models and do-calculus"
description: "The formal machinery of causal inference: structural causal models, graphs, the do-operator, identification and mediation, with the assumptions each result depends on."
content_layer: reference
concept_kind: method
domain: [mathematical-foundations]
secondary_domain: [research-methods, neuroanatomy-systems]
condition: []
source_count: 7
reviewed: 2026-11-30
up: "[[Mathematical, Statistical and Complex Systems Foundations Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/mathematical-foundations]
---
# Structural causal models and do-calculus

## Definition

A structural causal model is a mathematical framework that unifies approaches to causation and supports analysis of causes and counterfactuals. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-scm|Pearl 2010]] *(abstract-checked)* Unlike a purely probabilistic model, a causal model predicts the effect of external interventions on the variables it describes. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-model|Weichwald 2021]] *(abstract-checked)*

## How it works

**Three kinds of query.** The framework answers three kinds of question from data combined with assumptions: effects of interventions, probabilities of counterfactuals, and direct and indirect effects. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-queries|Pearl 2010]] *(abstract-checked)* Effects of interventions are the queries that the do-operator is used to express, because they concern setting a variable from outside instead of observing it. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-queries|Pearl 2010]] [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-model|Weichwald 2021]] *(abstract-checked)*

**Assumptions are explicit.** Every causal inference rests on assumptions, and causal and counterfactual claims are conditional on them. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-assume|Pearl 2010]] *(abstract-checked)* The same survey stresses the languages used to state those assumptions and the paradigm shift needed in moving from statistical to causal analysis of multivariate data. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-assume|Pearl 2010]] *(abstract-checked)*

**Identification.** Identification means deriving an answer to a causal query from a combination of data and assumptions. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-queries|Pearl 2010]] *(abstract-checked)* The structural framework is related to the potential-outcome framework, and the two can be used together. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-assume|Pearl 2010]] *(abstract-checked)* Graphical tools carry out this step. A set of variables Z d-separates X from Y when every path between them is blocked, either by a non-collider that is in Z or by a collider such that neither it nor any of its descendants is in Z. [[F145 SEP Causal models#^f145-dseparation|SEP: Causal models]] An intervention that sets a variable replaces its equation, so in the factorised distribution only that variable's own term changes and every other variable keeps its conditional distribution given its parents. [[F145 SEP Causal models#^f145-intervention|SEP: Causal models]] The back-door criterion follows: if Z contains no descendant of X and blocks every path between X and Y that ends with an arrow into X, then P(Y | do(X), Z) equals the observational P(Y | X, Z), so the interventional quantity can be computed from data without an experiment. [[F145 SEP Causal models#^f145-backdoor|SEP: Causal models]]

**Invariance.** Freedman treats invariance of the error distributions as possibly essential to causal inference, and whether such invariance holds remains to be assessed. [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-invariance|Freedman 2004]] *(abstract-checked)*

**Interventions in neuroscience.** In cognitive neuroscience the intervention is a perturbation of neural activity, and a correctly specified causal model of a target should generalise across subjects or environments that leave its mechanisms intact. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-model|Weichwald 2021]] [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-robust|Weichwald 2021]] *(abstract-checked)* Poor generalisation then suggests either missing causes or variables at the wrong granularity. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-robust|Weichwald 2021]] *(abstract-checked)*

**Mediation.** Adjusting for a mediator in an ordinary regression to estimate a direct effect can give flawed conclusions in some circumstances. [[P24019424 Richiardi 2013 Mediation analysis in epidemiology#^p24019424-flawed|Richiardi 2013]] *(abstract-checked)* Three sources of bias are mediator-outcome confounding, exposure-mediator interaction and mediator-outcome confounding affected by the exposure. [[P24019424 Richiardi 2013 Mediation analysis in epidemiology#^p24019424-bias|Richiardi 2013]] *(abstract-checked)* A causal reading of direct and indirect effects needs stated confounding assumptions, and sensitivity analyses can quantify robustness to unmeasured confounding. [[P26653405 VanderWeele 2016 Mediation analysis practitioner's guide#^p26653405-conf|VanderWeele 2016]] [[P26653405 VanderWeele 2016 Mediation analysis practitioner's guide#^p26653405-ext|VanderWeele 2016]] *(abstract-checked)*

**The cross-world condition.** Identifying natural direct and indirect effects relies on a cross-world independence assumption that is hard to verify and hard to justify from background knowledge. [[P33512846 Andrews 2021 Cross-world independence assumption#^p33512846-crossworld|Andrews 2021]] *(abstract-checked)*

**Reading rule.** Read any causal claim as the pair of a graph and an identification argument: the numerical estimate is only as good as the arrows assumed absent. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-assume|Pearl 2010]] [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-regress|Freedman 2004]] *(abstract-checked)*

## Evidence and status

The formalism is a body of mathematical results, so the evidence question is whether applied graphs are correct, not whether the derivations hold. The foundational source is an expository survey by the framework's originator and is not an independent test. [[P20305706 Pearl 2010 An introduction to causal inference#^p20305706-caution-originator|Appraisal: Pearl 2010]]

A sceptical review argues that regressions cannot recover causal relationships without substantial prior knowledge of the mechanisms, and that few graphical-model applications have succeeded because few pathways can be excluded in advance. [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-regress|Freedman 2004]] [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-few|Freedman 2004]] *(abstract-checked)* It also holds that the invariance conditions remain to be assessed. [[P15245621 Freedman 2004 Graphical models for causation#^p15245621-invariance|Freedman 2004]] *(abstract-checked)*

In neuroscience, causal inference is limited by scarce interventional data and by the problem of choosing the right variables. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-hard|Weichwald 2021]] *(abstract-checked)* A proposed remedy is to test whether a candidate model generalises across environments or subjects. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-robust|Weichwald 2021]] *(abstract-checked)*

## Uncertainties

- The front-door criterion and the three rules of the do-calculus are not stated by any source held here; the encyclopedia entry places the rules in a supplement that was not checked. [[F145 SEP Causal models#^f145-limit|SEP: Causal models]]
- Whether graphs for psychiatric constructs can be specified well enough for identification is contested, and the library appraisal is that the variable-definition problem is not solved by the formalism. [[P32812827 Weichwald 2021 Causality in cognitive neuroscience#^p32812827-caution-variables|Appraisal: Weichwald 2021]]
- Natural direct and indirect effects depend on an assumption that is not testable from data. [[P33512846 Andrews 2021 Cross-world independence assumption#^p33512846-caution-crossworld|Appraisal: Andrews 2021]]

## Recent research

No source published in 2023 or later was read for this note. The most recent is from 2021. [[P33512846 Andrews 2021 Cross-world independence assumption#^p33512846-example|Andrews 2021]] *(abstract-checked)*

## Connections

- [[Causality and counterfactuals]] - applied reading of the counterfactual idea that the structural model formalises.
- [[Bias and confounding]] - the confounding structures that back-door adjustment is designed to handle.
- [[Evidence types and causal inference]] - which designs approximate the interventions the do-operator describes.
- [[Network and graph theory - small worlds, hubs and percolation]] - symptom networks whose arrows are read causally only under these assumptions.
- [[Probability, conditional probability and Bayes' theorem]] - the conditional-probability rules on which identification calculations rest.

**Cross-domain connection (curation).** Structural causal models tie statistical association to intervention across epidemiology, psychology and neuroscience. [[Causality and counterfactuals]] [[Bias and confounding]] [[Network and graph theory - small worlds, hubs and percolation]]

## Detailed lesson

- [[Lesson - Structural causal models and do-calculus]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]]
