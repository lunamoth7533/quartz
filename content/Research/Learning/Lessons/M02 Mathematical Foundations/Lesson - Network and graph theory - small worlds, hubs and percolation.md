---
note_type: lesson
title: "Network and graph theory - small worlds, hubs and percolation"
module: "m02"
module_title: "Mathematical, Statistical and Complex Systems Foundations"
lesson_order: 7
domain: [mathematical-foundations]
condition: []
prerequisites: ["Dynamical systems - attractors, bifurcations and hysteresis"]
sources: ["P19190637", "P27655008", "P26393868", "P23537483", "P40822854", "P28127906", "P36927618"]
source_count: 7
question_count: 3
word_count: 800
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m02]
---

# Network and graph theory - small worlds, hubs and percolation

> **Path:** [[Learning Path]] → [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]] → lesson 7 of 8
> **Prerequisites:** [[Lesson - Dynamical systems - attractors, bifurcations and hysteresis|Dynamical systems - attractors, bifurcations and hysteresis]]
> **Navigation:** ← [[Lesson - Dynamical systems - attractors, bifurcations and hysteresis|Dynamical systems - attractors, bifurcations and hysteresis]] · **Network and graph theory - small worlds, hubs and percolation** · [[Lesson - Structural causal models and do-calculus|Structural causal models and do-calculus]] →

**Module.** M02 Mathematical, Statistical and Complex Systems Foundations · **Topic.** [[Network and graph theory - small worlds, hubs and percolation]]

## Why this matters

Claims such as "the brain is a small-world network" or "this symptom is the hub of the disorder" borrow vocabulary from graph theory. To judge them, a reader needs to know what each measure computes and what it cannot show. The same vocabulary appears in connectomics, in symptom-network psychopathology and in physics models of robustness, and the evidence behind it differs sharply between those uses.

## The core model

A graph is nodes plus edges. Brain regions or neurons can be nodes, with structural or functional links as edges, and a reviewed introduction covers the basic principles of the measures built on this. [[P19190637 Bullmore 2009 Complex brain networks graph theory#^p19190637-intro|Bullmore 2009]]

Three descriptive ideas recur. First, a small-world network pairs high clustering with short path length, so neighbours of a node tend to be linked to each other while any two nodes remain only a few steps apart. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-def|Bassett 2017]] Second, hubs are highly connected nodes, and brain systems have been described as having them alongside small-world topology. [[P19190637 Bullmore 2009 Complex brain networks graph theory#^p19190637-small|Bullmore 2009]] Third, modules are groups of nodes densely connected among themselves, found with community-detection methods that each have advantages and shortcomings. [[P26393868 Sporns 2016 Modular brain networks#^p26393868-modules|Sporns 2016]]

How a graph is built matters. Binary graphs are simple and popular, while weighted graphs retain more biologically relevant information. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-weighted|Bassett 2017]]

Percolation asks a different question: as nodes or links are removed, when does the network stop holding together as one connected whole? In one physics model, links crossing damaged tiles were deleted, and damaging a vanishing fraction of tiles was enough to break large-scale connectivity in randomly embedded networks with long-range links. [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-perc|Blagojević 2025]] [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-longrange|Blagojević 2025]]

In psychopathology the nodes are symptoms. The network approach proposes that a disorder arises from causal interplay among symptoms, with feedback loops, and it offers measures such as which symptom is most central. [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-premise|Borsboom 2013]] [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-methods|Borsboom 2013]] It predicts hysteresis and sudden transitions, but it is a proposal with early empirical support. [[P28127906 Borsboom 2017 Network theory#^p28127906-consequences|Borsboom 2017]] [[P28127906 Borsboom 2017 Network theory#^p28127906-status|Borsboom 2017]]

## Worked example (hypothetical)

This scenario is invented for practice. A group estimates a network from cross-sectional ratings of ten symptoms in 400 people. One symptom, "sleep loss", has the highest centrality, and the authors suggest treating it first. Reading the claim: the centrality value describes the sample's association pattern. A depression-network review found that confounding beyond measurement error was addressed in only five of 41 studies and that positivity was never discussed, so a causal reading of edges needs those assumptions stated. [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-assumptions|Huang 2023]] The more cautious conclusion is that sleep loss is well connected in this sample, which is a hypothesis for interventional work and not evidence that treating it would collapse the network.

## Common confusions

- A "small-world" label is not a property of the brain alone; it depends on how the graph was thresholded and weighted. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-caution-weighted|Appraisal: Bassett 2017]]
- Central symptoms are not necessarily causal levers; in an estimated network centrality is a statistical property of the sample. [[P23537483 Borsboom 2013 Network analysis of psychopathology#^p23537483-caution-centrality|Appraisal: Borsboom 2013]]
- Percolation results from a physics model do not transfer to brains or symptom networks without a separate argument. [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-caution-analogy|Appraisal: Blagojević 2025]]

## What the sources do not establish

The sources do not give a percolation result for brain or symptom data, nor numerical cut-offs for calling a node a hub. They do not show that modules found by an algorithm are functional units, since the review itself lists many methods with differing shortcomings. [[P26393868 Sporns 2016 Modular brain networks#^p26393868-modules|Sporns 2016]] They do not show that symptom networks identify causes, because the audit of depression studies found those assumptions seldom tested. [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-conclusion|Huang 2023]]

## Check yourself

1. Which two quantities define a small-world network, and why does the weighted-versus-binary choice matter for the label?
2. A study reports that one symptom has the highest centrality. What additional assumptions are needed before calling it a treatment target?
3. Why is the physics percolation model in this lesson an analogy and not evidence about neural networks?

## Answer notes

1. High clustering and short path length define it. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-def|Bassett 2017]] Binary graphs discard information that weighted graphs keep, so the label can change with construction. [[P27655008 Bassett 2017 Small-world brain networks revisited#^p27655008-weighted|Bassett 2017]]
2. Assumptions about confounding, measurement error and positivity, which the review found rarely discussed, plus causal edges that cross-sectional data cannot show. [[P36927618 Huang 2023 Causal assumptions in depression networks#^p36927618-assumptions|Huang 2023]]
3. It concerns spatially embedded networks with physical links damaged tile by tile, and the abstract analyses no biological system. [[P40822854 Blagojević 2025 Network dismantling by physical damage#^p40822854-perc|Blagojević 2025]]

## Next steps

- [[Lesson - Network and connectome models]] - applies these measures to connectomes in detail.
- [[Lesson - Structural causal models and do-calculus]] - the formal conditions under which network arrows can be read as causes.
