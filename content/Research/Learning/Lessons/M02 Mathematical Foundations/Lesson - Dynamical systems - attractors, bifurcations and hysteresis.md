---
note_type: lesson
title: "Dynamical systems - attractors, bifurcations and hysteresis"
module: "m02"
module_title: "Mathematical, Statistical and Complex Systems Foundations"
lesson_order: 6
domain: [mathematical-foundations]
condition: []
prerequisites: ["Time series, autocorrelation and intensive longitudinal data"]
sources: ["P22722855", "P36329249", "P38568615", "P30627671", "P24324144", "P34990190", "P35397076", "P40738339", "P33784883", "P38284217"]
source_count: 10
question_count: 3
word_count: 770
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m02]
---

# Dynamical systems - attractors, bifurcations and hysteresis

> **Path:** [[Learning Path]] → [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]] → lesson 6 of 8
> **Prerequisites:** [[Lesson - Time series, autocorrelation and intensive longitudinal data|Time series, autocorrelation and intensive longitudinal data]]
> **Navigation:** ← [[Lesson - Information theory - entropy, mutual information and divergence|Information theory - entropy, mutual information and divergence]] · **Dynamical systems - attractors, bifurcations and hysteresis** · [[Lesson - Network and graph theory - small worlds, hubs and percolation|Network and graph theory - small worlds, hubs and percolation]] →

**Module.** M02 Mathematical, Statistical and Complex Systems Foundations · **Topic.** [[Dynamical systems - attractors, bifurcations and hysteresis]]

## Why this matters

Papers on mood use words such as tipping point, attractor and early warning. They come from a body of mathematics, and knowing what the words mean in that setting shows what evidence a claim needs.

## The core model

Picture a ball on a landscape. Its position is the state, and the set of possible positions is the state space; a population's activity can be treated the same way, as a point moving along a trajectory. [[P22722855 Churchland 2012 Neural population dynamics#^p22722855-population|Churchland 2012]] Valleys are attractors: in brain circuits, attractor dynamics help hold persistent activity for working memory and correct noisy cues. [[P36329249 Khona 2022 Attractor and integrator networks#^p36329249-models|Khona 2022]]

In a psychiatric reading, the healthy state sits in a basin whose extent represents resilience, and disorders are other basins that can capture the system. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-basin|Scheffer 2024]] A bifurcation is a threshold in a parameter at which behaviour changes qualitatively; in one mood model, passing a sensitivity threshold moves behaviour to a limit cycle. [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limitcycle|Chang 2018]]

Hysteresis means the state depends on history. The ecological idea is that a brief push may flip a system into another basin, where it then stays. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-indicators|Scheffer 2024]]

Near a tipping point, recovery from small knocks slows, so autocorrelation and variance should rise. In self-recorded emotion series, shifts between depressed and normal states were related to such rises. [[P24324144 van de Leemput 2014 Critical slowing down in depression#^p24324144-ews|van de Leemput 2014]] In bipolar patients sampled five times a day, rising lag-1 autocorrelation raised the chance of an impending transition from 32-36% to 46-48%. [[P35397076 Bos 2022 Early warning signals in bipolar EMA#^p35397076-ews|Bos 2022]]

## Worked example (hypothetical)

This scenario is invented for practice. A person records mood four times a day for six months. Over the weeks before a depressive episode, the lag-1 autocorrelation of the ratings rises and the variance grows. A clinic wonders whether to treat that rise as an alarm. Reasoning: in the dynamical picture the rise is expected near a tipping point, but simulations show that the signals depend strongly on the specific system and are sensitive to noise. [[P34990190 Dablander 2023 Early warning signals limits#^p34990190-specific|Dablander 2023]] Prospective bipolar studies find a small lift in probability and that missing signals do not mean safety. [[P35397076 Bos 2022 Early warning signals in bipolar EMA#^p35397076-limits|Bos 2022]] So the rise is a reason to look closer, not a forecast, and one rise in one person cannot test the model.

## Common confusions

- "Early-warning signals are generic and work in any system." Simulation says whether they occur depends on system specifics. [[P34990190 Dablander 2023 Early warning signals limits#^p34990190-specific|Dablander 2023]]
- "A good model of mood bistability shows mood is bistable." The model in one paper reports no fit to patient data. [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limit|Chang 2018]]
- "Attractors in the brain prove mood attractors." Rigorous identification covers specific circuit systems; mood use is looser. [[P36329249 Khona 2022 Attractor and integrator networks#^p36329249-caution-use|Appraisal: Khona 2022]]

## What the sources do not establish

They do not establish that mood has alternative stable states, that hysteresis occurs in mood or symptoms (none of the sources collected here tests it), or that indicators work as a clinical alert. A year-long e-diary cohort found no autocorrelation rise before depressive prodromes. [[P38284217 Ludwig 2024 Autocorrelation and upcoming affective episodes#^p38284217-autocorrelation|Ludwig 2024]] In 29 patients with smartphone data, the best predictors missed preset utility thresholds. [[P40738339 Ludwig 2025 Critical slowing down in smartphone data#^p40738339-utility|Ludwig 2025]] Detection also needs records long enough relative to the system's recovery rate. [[P33784883 van der Bolt 2021 No warning for slow transitions#^p33784883-length|van der Bolt 2021]]

## Check yourself

1. What does a basin of attraction represent in the psychiatric reading?
2. Why should autocorrelation and variance rise near a tipping point?
3. Why does a missing signal not exclude an upcoming transition?

## Answer notes

1. The resilience of the healthy state. [[P38568615 Scheffer 2024 Dynamical systems view of psychiatric disorders#^p38568615-basin|Scheffer 2024]]
2. Recovery from perturbation slows, which the authors read as critical slowing down; the founding study related these rises to shifts. [[P24324144 van de Leemput 2014 Critical slowing down in depression#^p24324144-tipping|van de Leemput 2014]]
3. In the bipolar sample, absence of signal could not be taken as sign that no transition would occur. [[P35397076 Bos 2022 Early warning signals in bipolar EMA#^p35397076-limits|Bos 2022]]

## Next steps

- [[Lesson - Dynamical systems models]] - how dynamical descriptions are used for neural recordings and what they do not identify.
- [[Lesson - Mood monitoring and early warning signs in bipolar disorder]] - the clinical monitoring evidence these indicators feed.
