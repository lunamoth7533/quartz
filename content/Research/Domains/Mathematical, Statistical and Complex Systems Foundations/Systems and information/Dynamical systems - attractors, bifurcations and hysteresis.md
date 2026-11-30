---
note_type: topic
title: "Dynamical systems - attractors, bifurcations and hysteresis"
description: "State space, attractors, bifurcations, hysteresis and critical slowing down as an early-warning signal, with the evidence for such signals in mood data."
content_layer: reference
concept_kind: framework
domain: [mathematical-foundations]
secondary_domain: [computational-brain-theories, bipolar-disorders, clinical-psychiatry]
condition: []
source_count: 11
reviewed: 2026-11-30
up: "[[Mathematical, Statistical and Complex Systems Foundations Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/mathematical-foundations]
---
# Dynamical systems - attractors, bifurcations and hysteresis

## Definition

A dynamical system is described by a state that moves through a state space according to rules of change, so the object of study becomes trajectories and their structure. [[P22722855 Churchland 2012 Neural population dynamics#^p22722855-population|Churchland 2012]] An attractor is a region of that space that holds the system, a bifurcation is a qualitative change in behaviour as a parameter crosses a threshold, and hysteresis is dependence of the state on history. [[P36329249 Khona 2022 Attractor and integrator networks#^p36329249-models|Khona 2022]] [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limitcycle|Chang 2018]] [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-caution-hysteresis|Appraisal: Scheffer 2024]] *(abstract-checked)*

## How it works

**Attractors hold states.** Attractor network models describe how simple, forgetful units organise into collective dynamics that maintain persistent activity for working memory, correct errors and integrate noisy cues. [[P36329249 Khona 2022 Attractor and integrator networks#^p36329249-models|Khona 2022]] *(abstract-checked)* The authors state that low-dimensional continuous-attractor dynamics have been concretely identified in several brain systems. [[P36329249 Khona 2022 Attractor and integrator networks#^p36329249-evidence|Khona 2022]] *(abstract-checked)* That claim is limited to systems where this was rigorously shown. [[P36329249 Khona 2022 Attractor and integrator networks#^p36329249-caution-use|Appraisal: Khona 2022]]

**Psychiatry borrows the picture.** In the dynamical systems view, a healthy state has a basin of attraction whose extent represents resilience, and disorders are other attractors that can capture the system, so resilience is a dynamical property, not an unchangeable trait. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-basin|Scheffer 2024]] *(abstract-checked)* The ecological experience cited is that a short intervention can flip a system into an alternative basin with lasting effect. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-indicators|Scheffer 2024]] *(abstract-checked)* That lasting effect of a brief push is the behaviour usually called hysteresis; the evidence given is ecological and climatic, so for mood it is a proposal. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-caution-hysteresis|Appraisal: Scheffer 2024]]

**Bifurcations change the repertoire.** In one model that couples mood with learned expectation, behaviour shifts to a limit cycle when a mood-sensitivity parameter passes a threshold, which the authors read as a bipolar state. [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limitcycle|Chang 2018]] *(abstract-checked)* The abstract reports no fit to patient data. [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limit|Chang 2018]] *(abstract-checked)* A review of 26 generative models of bipolar disorder rated them for validity and sorted them into three groups, from empirically driven models to theory-led ones that met none of the criteria. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-clusters|Nunes 2022]] *(abstract-checked)*

**Critical slowing down as warning.** Near a tipping point a system is expected to recover from perturbation more slowly, which should appear as rising autocorrelation and variance. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-indicators|Scheffer 2024]] *(abstract-checked)* Self-recorded emotion series from healthy people and patients showed that the probability of a shift between depressed and normal states tracked higher autocorrelation, higher variance and stronger correlation among emotions. [[P24324144 van de Leemput 2014 Critical slowing down in depression#^p24324144-ews|van de Leemput 2014]] *(abstract-checked)* The authors read this as support for mood having alternative stable states separated by tipping points. [[P24324144 van de Leemput 2014 Critical slowing down in depression#^p24324144-tipping|van de Leemput 2014]] *(abstract-checked)*

**Reading rule.** Treat an attractor, tipping point or hysteresis claim about mood as a model-dependent hypothesis, and ask which prospective data would distinguish it from a simpler account. [[P34990190 Dablander 2023 Early warning signals limits#^p34990190-specific|Dablander 2023]] [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-caution-hysteresis|Appraisal: Scheffer 2024]] *(abstract-checked)*

## Evidence and status

The dynamical-systems vocabulary is secure in mathematics and in neural circuit modelling; its application to symptoms is a research programme. Prospective bipolar studies give modest results. In 20 patients with repeated mood-state sampling, rising lag-1 autocorrelation raised the probability of an impending transition from 32-36% to 46-48%, standard deviation gave 29-41%, and absent signals did not rule out a transition. [[P35397076 Bos 2022 Early warning signals in bipolar EMA#^p35397076-ews|Bos 2022]] [[P35397076 Bos 2022 Early warning signals in bipolar EMA#^p35397076-limits|Bos 2022]] *(abstract-checked)* A year-long e-diary cohort found that rising autocorrelation did not anticipate depressive prodromes. [[P38284217 Ludwig 2024 Autocorrelation and upcoming affective episodes#^p38284217-autocorrelation|Ludwig 2024]] *(abstract-checked)* In smartphone data from 29 patients, no single predictor was robust and none met the preset clinical-utility thresholds. [[P40738339 Ludwig 2025 Critical slowing down in smartphone data#^p40738339-prediction|Ludwig 2025]] [[P40738339 Ludwig 2025 Critical slowing down in smartphone data#^p40738339-utility|Ludwig 2025]] *(abstract-checked)* The founding depression study reports an association, with no sample size or false-alarm rate in its abstract. [[P24324144 van de Leemput 2014 Critical slowing down in depression#^p24324144-caution-group|Appraisal: van de Leemput 2014]]

Theory explains some of the weakness. In simulations of a bistable system, whether signals appeared depended strongly on system specifics, contrary to their generic reputation, and they were very sensitive to noise. [[P34990190 Dablander 2023 Early warning signals limits#^p34990190-specific|Dablander 2023]] *(abstract-checked)* Detection also needs records long enough to capture the system's recovery rate. [[P33784883 van der Bolt 2021 No warning for slow transitions#^p33784883-length|van der Bolt 2021]] *(abstract-checked)*

## Uncertainties

- Whether mood has alternative stable states at all is a premise, not a finding; the sources show association of indicators with shifts, not bistability. [[P24324144 van de Leemput 2014 Critical slowing down in depression#^p24324144-tipping|van de Leemput 2014]] *(abstract-checked)*
- No PubMed record located for this note tests hysteresis in mood or symptom data, so hysteresis here rests on the alternative-basin proposal alone. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-caution-hysteresis|Appraisal: Scheffer 2024]]
- The time constants of mood are unknown, so the usable window for indicators is unclear. [[P33784883 van der Bolt 2021 No warning for slow transitions#^p33784883-caution-timescale|Appraisal: van der Bolt 2021]]
- Overlapping cohorts may inflate the apparent weight of two bipolar studies. [[P40738339 Ludwig 2025 Critical slowing down in smartphone data#^p40738339-caution-utility|Appraisal: Ludwig 2025]]

## Recent research

- **2023 · Theory and simulation (Psychological Methods).** Early-warning indicators are model-dependent and noise-sensitive, which tempers their reputation as generic. [[P34990190 Dablander 2023 Early warning signals limits#^p34990190-specific|Dablander 2023]] *(abstract-checked)*
- **2024 · Review (JAMA Psychiatry).** Sets out the basin-of-attraction view of disorders and resilience as dynamical properties. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-basin|Scheffer 2024]] *(abstract-checked)*
- **2025 · Prospective cohort (Journal of Affective Disorders).** Smartphone-based indicators predicted some pre-episode weeks in bipolar disorder but missed clinical thresholds. [[P40738339 Ludwig 2025 Critical slowing down in smartphone data#^p40738339-utility|Ludwig 2025]] *(abstract-checked)*

## Connections

- [[Dynamical systems models]] - part of: that note covers dynamical modelling of neural activity, and this one supplies the underlying mathematics.
- [[Attractor networks and dynamical models of mood bistability]] - tested in: the bipolar-specific models that use attractors and bifurcations.
- [[Mood monitoring and early warning signs in bipolar disorder]] - tested in: where early-warning indicators meet relapse data.
- [[Time series, autocorrelation and intensive longitudinal data]] - measured by: autocorrelation and variance of a series are the indicators.
- [[Rapid cycling]] - contrasts with: fast alternation of states is a limit-cycle-like pattern that tests whether episodes are tipping events.
- [[Network and graph theory - small worlds, hubs and percolation]] - part of: network models of symptoms also carry alternative stable states.

**Cross-domain connection (curation).** Dynamical systems link a mathematical vocabulary to circuit models in neuroscience and to clinical questions about relapse: the same words describe a memory state, a mood state and a warning signal, and each use needs its own evidence. [[Dynamical systems models]] [[Attractor networks and dynamical models of mood bistability]] [[Mood monitoring and early warning signs in bipolar disorder]]

## Detailed lesson

- [[Lesson - Dynamical systems - attractors, bifurcations and hysteresis]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]]
