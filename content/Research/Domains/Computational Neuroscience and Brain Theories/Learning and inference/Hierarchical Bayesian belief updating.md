---
note_type: topic
title: "Hierarchical Bayesian belief updating"
description: "Hierarchical Bayesian models of learning under volatility, learning-rate adaptation, findings in autism, psychosis and anxiety, and the limits of identifiability."
content_layer: reference
concept_kind: theory
domain: [computational-brain-theories]
secondary_domain: [autism]
condition: [autism]
source_count: 8
reviewed: 2026-11-30
up: "[[Computational Neuroscience and Brain Theories Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/computational, research/condition/autism]
---
# Hierarchical Bayesian belief updating

## Definition

Hierarchical Bayesian belief updating describes learning as inference about a hidden environment whose rate of change is itself inferred, so that how far a new observation shifts a belief depends on estimated volatility. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-hgf|Mathys 2014]] *(abstract-checked)* The Hierarchical Gaussian Filter is the best-known member of this family in psychiatry, and the learning rate it reports expresses how far beliefs move with new evidence. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-hgf|Mathys 2014]] [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-rate|Katthagen 2022]] *(abstract-checked)*

## How it works

**The generative model and its update equations.** The Hierarchical Gaussian Filter derives efficient one-step update equations from Bayesian principles for a hierarchical model of the environment and its stability, and it gives online estimates of hidden states. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-hgf|Mathys 2014]] *(abstract-checked)* The hierarchy can be extended to any number of levels, the updates are linked to minimising variational free energy, and the filter can be combined with decision models so that choices constrain the parameters. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-extension|Mathys 2014]] *(abstract-checked)* This connects the scheme to [[Active inference and free energy]] and to the precision language of [[Bayesian inference and predictive processing]].

**Why the learning rate adapts.** Beliefs about how stable the environment is decide whether a surprising event is read as noise or as true change, so the effective learning rate is not a fixed constant in this family. [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-rate|Katthagen 2022]] *(abstract-checked)* In an experiment that varied volatility and noise independently, learning rates rose with volatility only when noise was low, and volatility and noise interacted in behaviour. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-volatility|McCoy 2025]] *(abstract-checked)* Adaptation to volatility is therefore conditional on the other source of uncertainty, stochasticity, which earlier designs often left uncontrolled. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-design|McCoy 2025]] [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-caution-confound|Appraisal: McCoy 2025]] *(abstract-checked)*

**Fitting the model.** A simulation compared four methods for inverting the filter combined with a decision model, and all performed well under considerable noise, with variational Bayes giving the best mix of efficiency and informativeness. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-inversion|Mathys 2014]] *(abstract-checked)* That result concerns recovery from simulated data, and it leaves open whether parameters from real participants are reliable. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-caution-simulation|Appraisal: Mathys 2014]]

**Autism.** In a learning task combining behaviour, pupillometry and a hierarchical Bayesian model, autistic adults were less surprised than neurotypical adults when expectations were violated, and lower surprise went with greater symptom severity. [[P28758996 Lawson 2017 Autistic adults overestimate environmental volatility#^p28758996-surprise|Lawson 2017]] *(abstract-checked)* The model suggested that autistic adults over-learned about volatility when the environment changed, which reduced learning from probabilistically unexpected events. [[P28758996 Lawson 2017 Autistic adults overestimate environmental volatility#^p28758996-volatility|Lawson 2017]] *(abstract-checked)* Modelled surprise tracked pupil size in the autistic group, which the authors read as heightened noradrenergic responsivity. [[P28758996 Lawson 2017 Autistic adults overestimate environmental volatility#^p28758996-pupil|Lawson 2017]] *(abstract-checked)* A systematic review of Bayesian accounts of autism found highly mixed results, with priors learned within an experiment showing reduced influence more often than priors acquired beforehand. [[P36581168 Angeletos Chrysaitis 2023 Bayesian theories of autism review#^p36581168-mixed|Angeletos Chrysaitis 2023]] [[P36581168 Angeletos Chrysaitis 2023 Bayesian theories of autism review#^p36581168-learned|Angeletos Chrysaitis 2023]] *(abstract-checked)*

**Psychosis.** Reviews of belief updating in psychosis note that across the Hierarchical Gaussian Filter and change-point models, people with schizophrenia or delusion-proneness performed worse, showing more updating and overestimated volatility. [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-volatility|Katthagen 2022]] *(abstract-checked)* In a small advice-taking study, first-episode and clinical high-risk groups adapted less to changing volatility, and model comparison favoured a mean-reverting variant of the filter in both patient groups. [[P38774429 Hauke 2024 Volatility in emerging psychosis#^p38774429-adapt|Hauke 2024]] [[P38774429 Hauke 2024 Volatility in emerging psychosis#^p38774429-model|Hauke 2024]] *(abstract-checked)* Greater perceived volatility correlated with positive symptoms and with how often paranoid delusions occurred. [[P38774429 Hauke 2024 Volatility in emerging psychosis#^p38774429-symptoms|Hauke 2024]] *(abstract-checked)*

**Anxiety.** In two online reversal-learning experiments, anxious traits related to lose-shift or win-stay behaviour in different ways across the experiments, which showed up in negative and positive learning-rate parameters. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-anxiety|McCoy 2025]] *(abstract-checked)*

**Identifiability limits.** A mixture-of-strategies model with a single set of strategy preferences reproduced reduced learning rate in anxiety and depression, learning-rate adaptation to volatility, and reduced adaptation in disorders, without any learning-rate differences. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-mixture|Fang 2024]] *(abstract-checked)* It also explained further patterns that a flexible learning-rate model could not, and strategy preferences tracked symptom severity. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-data|Fang 2024]] *(abstract-checked)* Different models can produce similar behaviour, so a good fit is not evidence that the hypothesised mechanism is the true one. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Wilson 2019]] Parameter recovery checks and uncertainty in model comparison are the minimum discipline. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-fitting|Wilson 2019]] [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-caution-identifiability|Appraisal: Fang 2024]]

**Reading rule.** Treat a fitted volatility or learning-rate parameter as a property of one model applied to one task, and ask which rival models, such as strategy mixtures, would give the same behaviour before reading it as a belief about the world. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-mixture|Fang 2024]] [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Wilson 2019]]

## Evidence and status

The framework is well specified and inversion works in simulation, but empirical findings in clinical groups rest on small samples and single tasks. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-inversion|Mathys 2014]] [[P38774429 Hauke 2024 Volatility in emerging psychosis#^p38774429-adapt|Hauke 2024]] *(abstract-checked)* The autism finding comes from one associative-learning paradigm, and the broader Bayesian-autism literature is mixed and often underpowered. [[P28758996 Lawson 2017 Autistic adults overestimate environmental volatility#^p28758996-limit|Lawson 2017]] [[P36581168 Angeletos Chrysaitis 2023 Bayesian theories of autism review#^p36581168-methods|Angeletos Chrysaitis 2023]] *(abstract-checked)* For psychosis, strong heterogeneity of tasks and samples limits comparison across studies, and links to positive symptoms are correlational and sparse. [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-heterogeneity|Katthagen 2022]] *(abstract-checked)*

## Uncertainties

- Whether a volatility parameter reflects a belief about change or a decision strategy is not settled. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-mixture|Fang 2024]] *(abstract-checked)*
- Whether anxiety-related learning-rate differences replicate across tasks is unclear. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-anxiety|McCoy 2025]] *(abstract-checked)*
- How findings from different modelling approaches to psychosis map onto each other is unresolved. [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-heterogeneity|Katthagen 2022]] *(abstract-checked)*
- The reliability of individual parameter estimates from real data is not established by simulation. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-caution-simulation|Appraisal: Mathys 2014]]

## Recent research

- **2023 · Systematic review (Neuroscience and Biobehavioral Reviews).** Finds mixed support for weak priors in autism and more frequent reduced influence of priors learned during the task. [[P36581168 Angeletos Chrysaitis 2023 Bayesian theories of autism review#^p36581168-mixed|Angeletos Chrysaitis 2023]] [[P36581168 Angeletos Chrysaitis 2023 Bayesian theories of autism review#^p36581168-learned|Angeletos Chrysaitis 2023]] *(abstract-checked)*
- **2024 · Behavioural study with model comparison (Computational Psychiatry).** A mean-reverting filter fits first-episode and high-risk groups better than the standard filter. [[P38774429 Hauke 2024 Volatility in emerging psychosis#^p38774429-model|Hauke 2024]] *(abstract-checked)*
- **2024 · Behavioural study with competing models (eLife).** A strategy-mixture model reproduces classic learning-rate findings in anxiety and depression without learning-rate differences. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-mixture|Fang 2024]] *(abstract-checked)*
- **2025 · Pre-registered replication (PLoS Computational Biology).** Learning-rate adaptation to volatility depends on noise level, and anxiety effects differ between experiments. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-volatility|McCoy 2025]] [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-anxiety|McCoy 2025]] *(abstract-checked)*

## Connections

- [[Bayesian inference and predictive processing]] - the general framework of which the filter is a trial-by-trial learning scheme.
- [[Predictive processing accounts of autism]] - tested by the volatility findings in autistic adults.
- [[Reinforcement learning]] - contrasts with fixed learning-rate models that cannot adjust to changing volatility.
- [[Model comparison and identifiability]] - the constraint that decides whether a fitted volatility parameter can be interpreted.
- [[Precision-weighting and aberrant salience models]] - applies the same precision logic to psychosis and dopamine.

**Cross-domain connection (curation).** This note joins a learning theory to three clinical literatures, autism, psychosis and anxiety, and to the neuromodulator claims that attach to volatility and uncertainty. [[Noradrenaline signalling]] [[Computational psychiatry]] [[Anxiety and fear constructs]]

## Detailed lesson

- [[Lesson - Hierarchical Bayesian belief updating]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 12 - Computational Neuroscience and Brain Theories|Computational Neuroscience and Brain Theories]]
