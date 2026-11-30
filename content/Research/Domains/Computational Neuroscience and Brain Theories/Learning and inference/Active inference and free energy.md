---
note_type: topic
title: "Active inference and free energy"
description: "A framework that treats action, perception and learning as minimising a single quantity, and the criticisms that scope raises."
content_layer: reference
concept_kind: theory
domain: [computational-brain-theories]
secondary_domain: []
condition: []
source_count: 9
reviewed: 2026-11-30
up: "[[Computational Neuroscience and Brain Theories Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/computational]
---
# Active inference and free energy

## Definition

The free-energy principle proposes that perception, action and learning all reduce a quantity related to prediction error and surprise. Active inference extends this to action, treating behaviour as a way of changing inputs to match predictions.

## How it works

**One objective for perception, action and learning.** The free-energy principle proposes that action, perception and learning all minimise a single quantity, and argues that several existing brain theories can be expressed as optimisation of value or its complement. That unifying scope is the source of both its appeal and its critics. [[P20068583 Friston 2010 Free-energy principle#^p20068583-claim|The free-energy principle]] [[P20068583 Friston 2010 Free-energy principle#^p20068583-unification|The free-energy principle]] *(abstract-checked)*

**Action as inference.** Classical accounts separate perception (inference about the world) from action (acting on it); active inference treats acting to bring about predicted states as the same kind of process as perceptual inference, so behaviour becomes part of one minimisation without a separate reward system. The reframe generates genuinely different explanations for some behaviours - seeking information, avoiding surprise - which is what makes it scientifically interesting despite its testability limits. [[P20068583 Friston 2010 Free-energy principle#^p20068583-claim|The free-energy principle]] *(abstract-checked)* [[Bayesian inference and predictive processing]]

**Relation to predictive processing.** Perception-side algorithms implement parts of the framework, and active inference adds action and policies. "Predictive coding" itself covers several distinct algorithms that all fit a generative model to sensory data but differ in their generative models and optimisation methods, so evidence for one algorithm is not evidence for another: a framework claim and an algorithmic claim are different objects. [[P26809759 Spratling 2017 Predictive coding algorithms#^p26809759-plural|Predictive coding algorithms]] [[P26809759 Spratling 2017 Predictive coding algorithms#^p26809759-difference|Predictive coding algorithms]] [[P26809759 Spratling 2017 Predictive coding algorithms#^p26809759-common|Predictive coding algorithms]] *(abstract-checked)*

**Precision-weighting.** Inference here has to settle two things at once: the state of the world that is generating the data, and how reliable the data are, so that precision is itself inferred, and attention is read as that precision estimate. [[P21160551 Feldman 2010 Attention uncertainty and free-energy#^p21160551-precision|Feldman 2010]] *(abstract-checked)* The source's worked description is directed spatial attention, the Posner paradigm. In its neuronal simulation the precision of the input depends on the inferred state, so a signal at an attended location is trusted more and a signal elsewhere less. The simulated psychophysical and electrophysiological responses were consistent with attentional bias or gating, competition for resources, attentional capture and speed-accuracy trade-offs, and when attended and unattended stimuli appeared together, biased competition emerged from the same scheme without a separate mechanism. [[P21160551 Feldman 2010 Attention uncertainty and free-energy#^p21160551-posner|Feldman 2010]] [[P21160551 Feldman 2010 Attention uncertainty and free-energy#^p21160551-competition|Feldman 2010]] *(abstract-checked)* The result is a simulation showing sufficiency, so it illustrates the mechanism rather than testing it against data. [[P21160551 Feldman 2010 Attention uncertainty and free-energy#^p21160551-caution-simulation|Appraisal: Feldman 2010]]

**The falsifiability objection.** The breadth that makes the framework unifying also makes it difficult to falsify in specific cases, since many models can be written in its terms - a statement about the shape of the theory rather than about its truth. Because the framework accommodates many results, a successful expression of a phenomenon in free-energy terms is weak evidence compared with a divergent quantitative prediction, a point the review's own status discussion makes. [[P20068583 Friston 2010 Free-energy principle#^p20068583-status|The free-energy principle]] [[P20068583 Friston 2010 Free-energy principle#^p20068583-unification|The free-energy principle]] *(abstract-checked)*

**Critiques of what it predicts.** A recent critical review of the wider Bayesian brain hypothesis lists unfalsifiability, biological implausibility and inconsistent empirical support, and holds that flexible models can be adjusted after the fact to fit almost any pattern. [[P40569419 Mangalam 2025 The myth of the Bayesian brain#^p40569419-critique|Mangalam 2025]] [[P40569419 Mangalam 2025 The myth of the Bayesian brain#^p40569419-flexibility|Mangalam 2025]] *(abstract-checked)* Its target is the whole family, so each point needs checking against active inference specifically. [[P40569419 Mangalam 2025 The myth of the Bayesian brain#^p40569419-caution-advocacy|Appraisal: Mangalam 2025]] Two philosophical papers address a different question, what the formalism entitles anyone to conclude. One argues that a theory of scientific models does not license reading properties of a Markov blanket model onto the system modelled, so the metaphysical reading called Markovian monism lacks support. [[P33612868 Beni 2021 Critical analysis of Markovian monism#^p33612868-inference|Beni 2021]] *(abstract-checked)* The other judges that reading circular, delivering only what it assumes, yet holds that the principle is not committed to it and remains a heuristic unification principle. [[P33669529 Sanchez-Canizares 2021 Free energy principle good science and questionable philosophy#^p33669529-circular|Sánchez-Cañizares 2021]] [[P33669529 Sanchez-Canizares 2021 Free energy principle good science and questionable philosophy#^p33669529-heuristic|Sánchez-Cañizares 2021]] *(abstract-checked)* These papers bear on the reach of the claims, not on whether any experimental prediction holds. [[P33612868 Beni 2021 Critical analysis of Markovian monism#^p33612868-caution-scope|Appraisal: Beni 2021]]

**What a testable version looks like.** The methods literature's requirements apply: specify a model with parameters, fit it against alternatives, check that parameters are recoverable and report comparison uncertainty, because different models can produce similar behaviour. Active inference becomes testable when it is narrowed to a model with identifiable parameters, and the domain's model-comparison article supplies the standards such a model would need to meet. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-fitting|Computational modelling rules]] [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Computational modelling rules]] [[Model comparison and identifiability]]

**Reading rule.** Ask of any active-inference claim which of three things it asserts: the principle, a specific algorithm, or a metaphysical reading, because the critiques above apply differently to each. [[P33612868 Beni 2021 Critical analysis of Markovian monism#^p33612868-critique|Beni 2021]] [[P33669529 Sanchez-Canizares 2021 Free energy principle good science and questionable philosophy#^p33669529-heuristic|Sánchez-Cañizares 2021]] *(abstract-checked)*

## Evidence and status

The framework has produced testable models in perception, motor control and interoception; whether it is a theory or a mathematical language for theories is an open disagreement in the field. [[P31078047 Doerig 2019 Unfolding argument#^p31078047-debate|The unfolding argument]] *(abstract-checked)* Separate the principle, the algorithm and the implementation, and ask which one a study actually tested: the source in this library is a theoretical review whose access was abstract-level, and the principle is a framework rather than a validated mechanism. [[P20068583 Friston 2010 Free-energy principle#^p20068583-limit|The free-energy principle]] *(abstract-checked)*

## Recent research

- **2025 · Critical review (Eur J Appl Physiol).** Argues that the Bayesian brain hypothesis is hard to falsify and flexible after the fact, and contrasts it with dynamical and embodied accounts. [[P40569419 Mangalam 2025 The myth of the Bayesian brain#^p40569419-alternatives|Mangalam 2025]] *(abstract-checked)*

## Connections

This note completes the perception-action pair with [[Bayesian inference and predictive processing]], and it belongs to the theory-comparison discussion in [[Theories of consciousness compared]].

- [[Bayesian inference and predictive processing]] - part of: the perception-side machinery in which precision is estimated.
- [[Model comparison and identifiability]] - measured by: the standards a narrowed model must meet to be tested against alternatives.
- [[Levels of analysis]] - contrasts with: separates principle, algorithm and implementation, which the critiques keep apart.
- [[Hierarchical Bayesian belief updating]] - related mechanism: belief updating is the process whose weighting precision describes.
- [[Computational psychiatry]] - applied in: the clinical use of precision ideas, to be read with the same caution.
- [[Falsifiability and scientific realism]] - how broad frameworks are judged for falsifiability.
- [[Information theory - entropy, mutual information and divergence]] - the divergence and surprise quantities on which free-energy accounts are built.
- [[Argument - Is predictive processing falsifiable as a unifying brain theory|Is predictive processing falsifiable?]] - separates fitting active inference models to behaviour from testing the theory against rivals.

**Cross-domain connection (curation).** The psychosis-application proposal the Bayesian article carries is the nearest clinical extension in this library, and it is a proposal; the levels-of-analysis article supplies the guardrail that a framework-level claim is not an implementational finding. [[P19050712 Fletcher 2009 Perceiving is believing]] [[Levels of analysis]]

## Uncertainties

- The sources read here critique the Bayesian brain family and the metaphysical reading of the principle; none reports a pre-specified test in which the free-energy principle itself failed, so how falsifiable it is in practice remains an open question. [[P40569419 Mangalam 2025 The myth of the Bayesian brain#^p40569419-critique|Mangalam 2025]] *(abstract-checked)*
- The precision example is a simulation consistent with known attentional effects; it has not been shown here that rival accounts fail to reproduce them. [[P21160551 Feldman 2010 Attention uncertainty and free-energy#^p21160551-limit|Feldman 2010]] *(abstract-checked)*
- Empirical discrimination between active-inference models and simpler reinforcement-learning accounts is often inconclusive. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Computational modelling rules]]

## Detailed lesson

- [[Lesson - Active inference and free energy]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 12 - Computational Neuroscience and Brain Theories|Computational Neuroscience and Brain Theories]]
