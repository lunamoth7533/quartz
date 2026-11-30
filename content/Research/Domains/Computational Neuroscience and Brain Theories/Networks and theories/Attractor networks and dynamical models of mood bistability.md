---
note_type: topic
title: "Attractor networks and dynamical models of mood bistability"
description: "Attractor-network models of working memory and decision, dynamical models of mood in bipolar disorder, and what data constrain them."
content_layer: reference
concept_kind: theory
domain: [computational-brain-theories]
secondary_domain: [bipolar-disorders]
condition: [bipolar-i, bipolar-ii]
source_count: 10
reviewed: 2026-11-30
up: "[[Computational Neuroscience and Brain Theories Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/computational, research/condition/bipolar-i, research/condition/bipolar-ii]
---
# Attractor networks and dynamical models of mood bistability

## Definition

An attractor network is a recurrently connected population whose activity settles into stable states, and cortical versions have been used to model memory, attention and decision-making. [[P33846293 Rolls 2021 Attractor neurodynamics#^p33846293-attractor|Rolls 2021]] *(abstract-checked)* Dynamical models of mood in bipolar disorder borrow the same vocabulary, describing mood as a system that can sit in stable states, switch between them, or cycle. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-corpus|Nunes 2022]] *(abstract-checked)* This note builds on [[Dynamical systems models]], which describes population activity as trajectories in a state space. [[P22722855 Churchland 2012 Neural population dynamics#^p22722855-population|Churchland 2012]]

## How it works

**Attractors in working memory.** A bump attractor model accounts for persistent prefrontal activity during a memory delay, although direct evidence linking firing parameters to single-trial memory reports had been lacking. [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-model|Wimmer 2014]] *(abstract-checked)* Analysis of monkey recordings found model-derived relations between the variability of delay activity and the imprecision of the recalled location on individual trials. [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-test|Wimmer 2014]] *(abstract-checked)* The authors read this as support for a diffusing bump representation of space. [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-claim|Wimmer 2014]] [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-caution-constraint|Appraisal: Wimmer 2014]] *(abstract-checked)*

**Attractors in decision and distributed circuits.** A model of two reciprocally connected modules, standing for parietal and prefrontal circuits with different local recurrent structure, reproduces features of several memory and decision paradigms. [[P29114071 Murray 2017 Frontoparietal circuit model#^p29114071-model|Murray 2017]] *(abstract-checked)* In working memory both modules show persistent activity, and with distractors the parietal module encodes them briefly while the prefrontal module filters them. [[P29114071 Murray 2017 Frontoparietal circuit model#^p29114071-wm|Murray 2017]] *(abstract-checked)* In decision tasks the parietal module forms graded accumulated-evidence signals and the prefrontal module forms more categorical choice-related responses. [[P29114071 Murray 2017 Frontoparietal circuit model#^p29114071-dm|Murray 2017]] *(abstract-checked)* This is the link to [[Working memory]] and [[Drift diffusion models]].

**Instability and noise in psychiatric extensions.** In schizophrenia, reduced NMDA receptor function or reduced cortical inhibition is proposed to destabilise high-rate attractor states or allow noise-driven jumps into them, linked to cognitive and positive symptoms. [[P33846293 Rolls 2021 Attractor neurodynamics#^p33846293-schizophrenia|Rolls 2021]] *(abstract-checked)* The mapping from receptor-level change to attractor stability is a model-based inference, not a measurement in patients. [[P33846293 Rolls 2021 Attractor neurodynamics#^p33846293-caution-theory|Appraisal: Rolls 2021]]

**Mood as bistability.** A dynamical model of behavioural activation, with self-activating and self-inhibiting feedback, proposes that the move from non-bipolar to bipolar status is a switch from monostability to multistability, and not just more oscillation. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-multistability|Steinacher 2013]] *(abstract-checked)* Stochastic simulation indicated that stronger nonlinearity lets noise trigger jumps from small fluctuations to longer, less variable episodes. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-noise|Steinacher 2013]] *(abstract-checked)* The model reproduced features of the bipolar spectrum in comparison with observational data, and its parameters have yet to be tied to behavioural or biological variables. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-comparison|Steinacher 2013]] [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-caution-underdetermined|Appraisal: Steinacher 2013]] *(abstract-checked)*

**Mood as oscillation.** Mood fluctuations were modelled as relaxation oscillators combined with noise and tested against individual mood time series. [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-oscillator|Bonsall 2015]] *(abstract-checked)* Likelihood-based comparison suggested that mood dynamics are generally described by two independent oscillators, with endogenous variability differing between individuals. [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-two|Bonsall 2015]] [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-caution-fit|Appraisal: Bonsall 2015]] *(abstract-checked)* A different model coupling mood with learned expectation shifts to limit-cycle behaviour when a mood-sensitivity parameter passes a threshold, which the authors take to signal a bipolar state. [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limitcycle|Chang 2018]] *(abstract-checked)* Unequal sensitivity to positive and negative events can produce unipolar depression or mania in that model. [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-asymmetry|Chang 2018]] [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-caution-theory|Appraisal: Chang 2018]] *(abstract-checked)*

**Competing networks and mixed states.** Another model treats manic and depressive symptoms as produced by two competing, self-inhibiting neural networks, and can produce complex rhythms that might correspond to mixed affective states. [[P39712089 Pavlidis 2024 Mixed mode oscillations in bipolar disorder#^p39712089-model|Pavlidis 2024]] *(abstract-checked)* Analysis showed these are mixed mode oscillations arising from a folded-node singularity, and the regime survives stochastic noise. [[P39712089 Pavlidis 2024 Mixed mode oscillations in bipolar disorder#^p39712089-mmo|Pavlidis 2024]] [[P39712089 Pavlidis 2024 Mixed mode oscillations in bipolar disorder#^p39712089-noise|Pavlidis 2024]] *(abstract-checked)* The contribution is mathematical, and it does not test the model against patient mood data. [[P39712089 Pavlidis 2024 Mixed mode oscillations in bipolar disorder#^p39712089-caution-tools|Appraisal: Pavlidis 2024]]

**What data constrain these models.** A critical review of 26 dynamical models of bipolar disorder rated them for face, predictive and construct validity, with moderate agreement between raters. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-corpus|Nunes 2022]] *(abstract-checked)* The ratings sorted the models into empirically driven ones that looked plausible on their face, theory-led ones that made testable predictions, and theory-led ones that met none of the criteria. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-clusters|Nunes 2022]] *(abstract-checked)* The authors urge a two-step hybrid: describe the clinical features empirically, then explain them with models whose parts correspond to real physiological or psychological systems. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-advice|Nunes 2022]] [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-caution-appraisal|Appraisal: Nunes 2022]] *(abstract-checked)*

**Reading rule.** A model that reproduces a bistable, oscillating or noise-driven mood pattern shows that the pattern is possible under the stated assumptions, and it does not show that the brain contains the attractor or oscillator the equations describe. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-clusters|Nunes 2022]] [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Wilson 2019]]

## Evidence and status

Attractor accounts of working memory have the strongest empirical constraint, in the form of single-trial links between delay activity and memory error in monkeys. [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-test|Wimmer 2014]] *(abstract-checked)* The psychiatric extensions to schizophrenia and depression rest on theory-led inference about receptors and connectivity. [[P33846293 Rolls 2021 Attractor neurodynamics#^p33846293-schizophrenia|Rolls 2021]] [[P33846293 Rolls 2021 Attractor neurodynamics#^p33846293-caution-theory|Appraisal: Rolls 2021]] *(abstract-checked)* For bipolar disorder, the bistability, oscillator and limit-cycle models make different structural claims, and only one of them was tested against mood time series. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-multistability|Steinacher 2013]] [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limitcycle|Chang 2018]] [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-two|Bonsall 2015]] *(abstract-checked)*

## Uncertainties

- Whether bipolar mood is better described by switching between stable states or by cycling remains unsettled, because the compared models predict different regimes. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-multistability|Steinacher 2013]] [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limitcycle|Chang 2018]] *(abstract-checked)*
- Few of the published models are tied to physiological components or tested prospectively. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-clusters|Nunes 2022]] *(abstract-checked)*
- Models that explain clinical observations after the fact are weaker than ones that predict new data. [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-caution-theory|Appraisal: Chang 2018]]
- No source here links a specific neural attractor to mood episodes. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-advice|Nunes 2022]] *(abstract-checked)*

## Recent research

- **2024 · Mathematical analysis (Cognitive Neurodynamics).** Shows that mixed-state-like rhythms in a two-network model are mixed mode oscillations and are robust to noise. [[P39712089 Pavlidis 2024 Mixed mode oscillations in bipolar disorder#^p39712089-mmo|Pavlidis 2024]] [[P39712089 Pavlidis 2024 Mixed mode oscillations in bipolar disorder#^p39712089-noise|Pavlidis 2024]] *(abstract-checked)*

## Connections

- [[Dynamical systems models]] - the general state-space framework that these attractor and mood models specialise.
- [[Working memory]] - the cognitive function whose delay-period dynamics attractor models were built to explain.
- [[Rapid cycling]] - a clinical pattern of repeated switching that oscillator and instability models aim to capture.
- [[Model comparison and identifiability]] - why a good fit of a mood model does not identify its mechanism.
- [[Network and connectome models]] - a structural counterpart to the dynamical description used here.
- [[Dynamical systems - attractors, bifurcations and hysteresis]] - defines the attractor and bifurcation vocabulary these mood models use and reviews early-warning evidence.

**Cross-domain connection (curation).** The note links cortical circuit theory to clinical course: the same ideas of stable states and noise-driven switching are used for working memory and for mood episodes. [[Prefrontal cortex]] [[Mood monitoring and early warning signs in bipolar disorder]] [[Circadian and social rhythm hypotheses]]

## Detailed lesson

- [[Lesson - Attractor networks and dynamical models of mood bistability]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 12 - Computational Neuroscience and Brain Theories|Computational Neuroscience and Brain Theories]]
