---
note_type: topic
title: "Reinforcement learning"
description: "Learning from reward: value functions, policies, the exploration-exploitation trade-off, and why the framework fits neural data."
content_layer: reference
concept_kind: theory
domain: [computational-brain-theories, psychology]
secondary_domain: []
condition: []
source_count: 6
reviewed: 2026-09-27
up: "[[Computational Neuroscience and Brain Theories Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/computational, research/domain/psychology]
---
# Reinforcement learning

## Definition

Reinforcement learning formalises how a learner comes to choose actions from reward signals. Value functions estimate future reward, policies select actions, and learning updates both. [[F123 Sutton and Barto Reinforcement Learning#^f123-framework|Reinforcement Learning]]

## How it works

**A formal model, not an implementation.** Value functions and policies are the framework's central objects, and it is a formal model of adaptive behaviour rather than a claim about any particular neural implementation. [[F123 Sutton and Barto Reinforcement Learning#^f123-framework|Reinforcement Learning]] [[F123 Sutton and Barto Reinforcement Learning#^f123-limit|Reinforcement Learning]]

**The temporal-difference insight is the theory's engine.** Temporal-difference learning does not wait for the final outcome: each step updates value estimates from the difference between predicted and observed outcomes, so a chain of small corrections builds value knowledge online. [[F123 Sutton and Barto Reinforcement Learning#^f123-td|Reinforcement Learning]]

**Exploration.** The framework treats exploration and exploitation as an explicit trade-off, which is why it is used to model adaptive behaviour under uncertainty. [[F123 Sutton and Barto Reinforcement Learning#^f123-exploration|Reinforcement Learning]]

**Model-based and model-free versions.** A learner can cache values (model-free) or build an internal model of the environment and evaluate options at decision time (model-based); the two dissociate behaviourally, producing different behavioural signatures, and have different computational costs, which is why the distinction is used to interpret choice experiments in several domains in this library. [[F123 Sutton and Barto Reinforcement Learning#^f123-framework|Reinforcement Learning]] [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-fitting|Computational modelling rules]]

**The biological anchor.** The formal quantity - the prediction error - is what made the framework neuroscientifically productive, because midbrain dopamine responses track exactly that difference: activation when an outcome is better than predicted (unexpected reward excites), depression when it is worse (omitted reward suppresses), and no response when a reward is fully predicted. That signal maps onto the teaching signal the formalism uses, which is why the framework links cellular recording to a computational language. [[F123 Sutton and Barto Reinforcement Learning#^f123-td|Reinforcement Learning]] [[P27069377 Schultz 2016 Reward prediction error#^p27069377-rpe|Reward prediction error]] [[P27069377 Schultz 2016 Reward prediction error#^p27069377-learning|Reward prediction error]]

**The anchor is not the whole story.** Prefrontal and striatal circuits are also implicated in value-based choice, and the mapping is richer than a single signal: dopamine neurons carry additional signals including salience and movement-related information, different populations project to different targets and can carry different signals, and the critical review of the field warns against inferring what dopamine does for an individual from group-level reward experiments. A one-to-one mapping between the model's error term and a neuron type is therefore an approximation. [[P27069377 Schultz 2016 Reward prediction error#^p27069377-scope|Reward prediction error]] [[P29760524 Berke 2018 What does dopamine mean#^p29760524-heterogeneity|What does dopamine mean?]] [[P29760524 Berke 2018 What does dopamine mean#^p29760524-complexity|What does dopamine mean?]] [[P29760524 Berke 2018 What does dopamine mean#^p29760524-caution|What does dopamine mean?]]

**Fitting is where claims are won or lost.** Model-based analysis requires fitting candidate models to data, checking parameter recovery before interpreting parameters, simulating data from the candidates and reporting model-comparison uncertainty; different models can produce similar behaviour, so a good fit is not evidence that the hypothesised mechanism is the true one. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-validation|Computational modelling rules]] [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Computational modelling rules]]

**What the framework does not claim.** A fitted reinforcement-learning model is a description of choice behaviour under a model class; parameters are interpretable only after recovery checks, and dopamine's heterogeneity means the mapping from signal to learning is partial rather than one-to-one. Psychiatric applications that quote model parameters as trait markers inherit exactly these limits. [[P29760524 Berke 2018 What does dopamine mean#^p29760524-complexity|What does dopamine mean?]] [[Model comparison and identifiability]]

## Evidence and status

The formal framework is standard in machine learning and well supported as a description of some neural signals; using it as a complete account of human motivation is an extrapolation.

## Recent research

- **2023 · Case-control computational modelling study (Journal of Affective Disorders).** In people with bipolar I or II in remission, both subtypes learned less from rewards than controls, which modelling captured as lower sensitivity to rewards relative to punishments - the authors' support for the reward-hyposensitivity account. [[P37591352 Pouchon 2023 Reward and punishment learning in bipolar subtypes#^p37591352-reward|Pouchon 2023]] [[P37591352 Pouchon 2023 Reward and punishment learning in bipolar subtypes#^p37591352-subtypes|Pouchon 2023]] *(abstract-checked)* Medication and residual symptoms are not separable in one modest sample, and one task's parameter is not yet a trait marker. [[P37591352 Pouchon 2023 Reward and punishment learning in bipolar subtypes#^p37591352-caution-medication|Appraisal: Pouchon 2023]]
- **2023 · Test-retest reliability study (Computational Psychiatry).** Over two weeks, bandit-task learning rates were reliable and sensitivity parameters only fairly so, and a person's own parameters predicted their later choices better than other people's - a partial answer to the stability question under Uncertainties. [[P38774643 Mkrtchian 2023 Reliability of reinforcement learning parameters#^p38774643-reliability|Mkrtchian 2023]] [[P38774643 Mkrtchian 2023 Reliability of reinforcement learning parameters#^p38774643-prediction|Mkrtchian 2023]] *(abstract-checked)* Healthy volunteers over one interval do not establish stability in clinical groups or across tasks. [[P38774643 Mkrtchian 2023 Reliability of reinforcement learning parameters#^p38774643-caution-generalise|Appraisal: Mkrtchian 2023]]

## Connections

This note is developed further in [[Reward prediction error]] and [[Model-based and model-free control]], and it links to the psychology material on [[Motivation and reward]].

- [[Computational psychiatry]] - uses learning rates and sensitivities from these models as candidate clinical measures in bipolar disorder and ADHD, with the reliability limits that brings.

**Cross-domain connection (curation).** This formalism is the computational home of the conditioning article and the habit article in psychology: classical and operant paradigms, habit formation and the model-based/model-free distinction are all expressible inside it, which is why those three articles cross-link here rather than restating the maths. [[Learning and conditioning]] [[Procedural memory and habit]]

## Uncertainties

- Individual differences in model-based control are measurable but their stability across tasks is debated.

## Detailed lesson

- [[Lesson - Reinforcement learning]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 12 - Computational Neuroscience and Brain Theories|Computational Neuroscience and Brain Theories]]
