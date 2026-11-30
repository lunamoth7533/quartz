---
note_type: topic
title: "Levels of analysis"
description: "Why the same system is described at molecular, cellular, circuit, cognitive and behavioural levels, and what each level can and cannot explain."
content_layer: reference
concept_kind: framework
domain: [computational-brain-theories, research-methods]
secondary_domain: []
condition: []
source_count: 7
reviewed: 2026-09-25
up: "[[Computational Neuroscience and Brain Theories Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/computational, research/domain/methods]
---
# Levels of analysis

## Definition

Levels of analysis are the distinct descriptions used for the same system: molecules and channels, cells, circuits, systems, cognition and behaviour. A claim at one level is not automatically a claim at another.

## How it works

**Distinct vocabularies.** The same phenomenon can be described at the level of molecules, cells, circuits, behaviour or self-report. A channel conductance, a synaptic weight, a network trajectory and a behavioural choice are different kinds of description; a claim at one level does not translate automatically into another, and translating between them requires an explicit model. [[F92 Neuronal Dynamics#^f92-models|Neuronal Dynamics]]

**Models are built at specific levels.** Computational work develops formal models of neurons, from integrate-and-fire to conductance-based descriptions, connecting model parameters to measured quantities, and builds models from single neurons up to networks, using simulations to test whether a mechanism can reproduce a cognitive phenomenon. Modelling makes the translation explicit: a model states which cellular properties are assumed to produce which circuit behaviour, and can fail informatively. A model at one level is an argument about what that level must implement, not a measurement at any level. [[F92 Neuronal Dynamics#^f92-models|Neuronal Dynamics]] [[F91 Computational Cognitive Neuroscience#^f91-levels|Computational Cognitive Neuroscience]]

**The three-level vocabulary earns its keep in failures.** Marr-style levels - computation, algorithm, implementation - organise both successes and failures: a model can succeed at one level while missing another, and the interesting results are often the mismatches - an algorithm that reproduces behaviour while being biologically implausible, or a neural detail with no computational consequence. Framing mismatches as failures at a named level keeps critique precise rather than global. [[F91 Computational Cognitive Neuroscience#^f91-levels|Computational Cognitive Neuroscience]] [[F92 Neuronal Dynamics#^f92-models|Neuronal Dynamics]]

**Identifiability limits the inference.** Levels are not a hierarchy of importance: molecular detail can be irrelevant to a behavioural question, and behavioural data can be insufficient to distinguish mechanisms - both directions of failure occur. Different models can produce similar behaviour, so a good fit is not evidence that the hypothesised mechanism is the true one; parameter recovery checks and model comparison with reported uncertainty are the minimum discipline. The same degeneracy appears physiologically: circuits with different underlying parameters can produce similar outputs, which the neuromodulation literature treats as a fundamental problem for relating structure to function. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Computational modelling rules]] [[P23040802 Marder 2012 Neuromodulation#^p23040802-degeneracy|Neuromodulation]]

**Why translational claims are level-crossing claims.** A claim that a cellular finding "explains" a behaviour crosses implementation to computation in one step; a claim that a task deficit "is" a circuit problem crosses the other way. Each crossing needs the explicit model that the levels article demands, and most cross-level overreach in psychiatric literature is a crossing performed without one. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Computational modelling rules]] [[Translational validity]]

**Research frameworks use this explicitly.** RDoC organises research by units of analysis - genes, molecules, cells, circuits, physiology, behaviour and self-report - crossed with domains of function in a matrix used to design studies. That is a practical application of the levels idea and a design tool for keeping levels explicit, rather than a claim that one unit explains another. [[F121 NIMH RDoC#^f121-matrix|RDoC]] [[F121 NIMH RDoC#^f121-purpose|RDoC]]

**Framework breadth cuts both ways.** A framework that accommodates many theories can be difficult to falsify in specific cases, and distinct algorithms within one named framework differ substantially, so evidence for one is not automatically evidence for another. Claiming a level is not the same as making a prediction at it. [[P20068583 Friston 2010 Free-energy principle#^p20068583-status|The free-energy principle]] [[P26809759 Spratling 2017 Predictive coding algorithms#^p26809759-plural|Predictive coding algorithms]] [[P26809759 Spratling 2017 Predictive coding algorithms#^p26809759-difference|Predictive coding algorithms]] *(abstract-checked)*

**Reading rule.** For any mechanistic sentence, name the level it is claimed at, the measurement that supports it, and the bridge assumption that carries it to another level. Marr-style levels are a vocabulary for asking that question, not a licence to assume the answer. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-validation|Computational modelling rules]]

## Evidence and status

The distinction is conceptual and uncontroversial; the practical difficulty is that most empirical work measures one level and infers another.

## Connections

- [[Reductionism, emergence and multiple realizability]] - asks what licenses a claim that a lower-level finding explains a higher-level one.
- [[Levels of explanation and mechanistic explanation]] - asks which Marr-style level counts as explanation and how mechanistic accounts span levels.
- [[Causation and explanatory pluralism in psychiatry]] - the philosophical case for several kinds of explanation across levels.
- [[Consciousness and the hard problem]] - the explanatory gap as a limiting case of relating levels.

This note frames [[Neural coding and population codes]], [[Dynamical systems models]] and the whole computational domain. It is also the conceptual reference for [[Translational validity]] in the methods domain.

**Cross-domain connection (curation).** RDoC's matrix is the institutional version of this idea - the same construct studied across units from genes to self-report - and this note supplies its conceptual justification plus its caveat: units at different levels are not reducible to each other, so a matrix is not a hierarchy of importance. [[F121 NIMH RDoC#^f121-matrix|Research Domain Criteria]] [[Categorical versus dimensional classification]]

## Uncertainties

- There is no agreed rule for when a lower-level difference is sufficient to explain a higher-level one.

## Detailed lesson

- [[Lesson - Levels of analysis]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 12 - Computational Neuroscience and Brain Theories|Computational Neuroscience and Brain Theories]]
