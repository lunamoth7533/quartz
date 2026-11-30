---
note_type: topic
title: "Network and graph theory - small worlds, hubs and percolation"
description: "The graph measures behind network claims in neuroscience and psychopathology: degree, path length, clustering, modularity, hubs, small-world organisation and percolation, with the limits of each."
content_layer: reference
concept_kind: framework
domain: [mathematical-foundations]
secondary_domain: [computational-brain-theories, clinical-psychiatry]
condition: []
source_count: 7
reviewed: 2026-11-30
up: "[[Mathematical, Statistical and Complex Systems Foundations Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/mathematical-foundations]
---
# Network and graph theory - small worlds, hubs and percolation

## Definition

A graph is a set of nodes joined by edges, and graph theory supplies the measures used to describe how such a system is organised, whether the nodes are brain regions or symptoms. [[P19190637 Bullmore 2009 Complex brain networks graph theory#^p19190637-intro|Bullmore 2009]] *(abstract-checked)* Percolation theory asks how a network's large-scale connectivity fails as nodes or links are removed. [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-perc|Blagojević 2025]] *(abstract-checked)*

## How it works

**Small-world organisation.** A small-world network combines high clustering with short path length, a definition now some twenty years old. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-def|Bassett 2017]] *(abstract-checked)* Structural and functional brain systems have been described as showing small-world topology, in whole-brain human imaging and at the cellular scale in animals. [[P19190637 Bullmore 2009 Complex brain networks graph theory#^p19190637-small|Bullmore 2009]] *(abstract-checked)*

**Hubs.** The same review reports highly connected hubs as a recurrent feature of brain networks. [[P19190637 Bullmore 2009 Complex brain networks graph theory#^p19190637-small|Bullmore 2009]] *(abstract-checked)* In symptom networks the analogue is centrality, the question of which symptom is most central in a person's network. [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-methods|Borsboom 2013]] *(abstract-checked)*

**Modules.** Modules are groups of nodes densely connected among themselves, and many community-detection methods exist, each with its own strengths and shortcomings. [[P26393868 Sporns 2016 Modular brain networks#^p26393868-modules|Sporns 2016]] *(abstract-checked)* Modules are found in structural and functional brain networks and often match specialised functional components. [[P26393868 Sporns 2016 Modular brain networks#^p26393868-brain|Sporns 2016]] *(abstract-checked)*

**Binary versus weighted graphs.** Analysis of binary, unweighted graphs has been popular but simple, whereas weighted graphs keep more biologically relevant information and fit modern tract-tracing data better. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-weighted|Bassett 2017]] *(abstract-checked)*

**Percolation.** In a model of spatial networks, removing links that cross damaged tiles produces a percolation transition. [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-perc|Blagojević 2025]] *(abstract-checked)* Damaging a vanishing fraction of tiles was enough to destroy large-scale connectivity in randomly embedded networks, so long-range links made them highly vulnerable. [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-longrange|Blagojević 2025]] *(abstract-checked)*

**Symptom networks.** In the network approach to psychopathology a disorder arises from causal interplay among symptoms, possibly with feedback loops, instead of from one common underlying factor. [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-premise|Borsboom 2013]] *(abstract-checked)* The approach predicts hysteresis and sudden transitions and treats comorbidity as overlap between symptom networks. [[P28127906 Borsboom 2017 Network theory#^p28127906-consequences|Borsboom 2017]]

**Reading rule.** Treat every network statistic as a property of a graph that was built with choices about nodes, edges, thresholds and weights, and treat any causal reading of it as a separate claim that needs its own assumptions. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-weighted|Bassett 2017]] [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-conclusion|Huang 2023]] *(abstract-checked)*

## Evidence and status

The evidence for graph measures in neuroscience is methodological and descriptive. The reviews are narrative and written by field leaders, so they establish the vocabulary and the main reported features (small-world topology, hubs, modules) without a pooled estimate. [[P19190637 Bullmore 2009 Complex brain networks graph theory#^p19190637-small|Bullmore 2009]] [[P26393868 Sporns 2016 Modular brain networks#^p26393868-brain|Sporns 2016]] *(abstract-checked)* The library's own reading of these reviews is that the label "small-world" depends on thresholding and weighting. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-caution-weighted|Appraisal: Bassett 2017]]

For symptom networks the status is weaker. The 2013 review sets out methods and possibilities, such as simulation models of symptom dynamics and guidance for therapy, as prospects. [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-methods|Borsboom 2013]] *(abstract-checked)* The 2017 theory paper is a proposal with early empirical support and is not a replacement for classification in clinical use. [[P28127906 Borsboom 2017 Network theory#^p28127906-status|Borsboom 2017]] A review of 41 depression network studies found that five addressed confounding beyond measurement error and none discussed positivity. [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-assumptions|Huang 2023]] *(abstract-checked)* On the library's reading, centrality in a cross-sectional estimate describes the sample and does not show causal importance. [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-caution-centrality|Appraisal: Borsboom 2013]]

## Uncertainties

- Percolation has no source in this library that applies it to brain or symptom data. The only percolation source is a physics model of spatial networks, so any use for neural or symptom networks is by analogy. [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-caution-analogy|Appraisal: Blagojević 2025]]
- Whether community-detection modules are real building blocks or artefacts of the algorithm and resolution is not settled by these reviews. [[P26393868 Sporns 2016 Modular brain networks#^p26393868-caution-caution|Appraisal: Sporns 2016]]
- The literature cited here does not give numerical benchmarks for what counts as a small-world or hub node, so thresholds should be read from the original study.

## Recent research

- **2025 · Modelling study (Communications Physics).** Shows analytically and numerically that long-range links make randomly embedded networks fragile to physical damage, a concrete percolation result that illustrates the concept but does not test it in biology. [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-longrange|Blagojević 2025]] *(abstract-checked)*
- **2023 · Systematic review (Psychological Medicine).** Audits depression network studies against causal-inference assumptions and finds those assumptions seldom discussed or tested. [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-conclusion|Huang 2023]] *(abstract-checked)*

## Connections

- [[Network and connectome models]] - applied use of these measures to the brain, the neighbouring note in computational neuroscience.
- [[Network and developmental formulations]] - symptom-network formulations in clinical practice, which rest on the measures defined here.
- [[Brain regions and networks]] - the anatomical hubs and distributed networks that graph measures describe.
- [[Causality and counterfactuals]] - what a causal reading of a network edge would require.
- [[Structural causal models and do-calculus]] - formal conditions under which a graph's arrows can be read as causes.
- [[Dynamical systems - attractors, bifurcations and hysteresis]] - the dynamics that network models of symptoms aim to generate, including hysteresis.

**Cross-domain connection (curation).** Graph measures connect connectomics, symptom-network psychopathology and complex-systems physics, and the same vocabulary carries different evidential weight in each. [[Network and connectome models]] [[Network and developmental formulations]] [[Dynamical systems - attractors, bifurcations and hysteresis]]

## Detailed lesson

- [[Lesson - Network and graph theory - small worlds, hubs and percolation]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]]
