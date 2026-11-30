---
note_type: topic
title: "Time series, autocorrelation and intensive longitudinal data"
description: "Autocorrelation, stationarity and trends in repeated measures, how momentary-assessment studies are designed, and what a within-person series can and cannot show."
content_layer: reference
concept_kind: method
domain: [mathematical-foundations]
secondary_domain: [research-methods, psychology]
condition: []
source_count: 10
reviewed: 2026-11-30
up: "[[Mathematical, Statistical and Complex Systems Foundations Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/mathematical-foundations]
---
# Time series, autocorrelation and intensive longitudinal data

## Definition

A time series is a set of measurements of one thing taken in time order, and intensive longitudinal data are such series collected densely, often many times a day from the same person. Ecological momentary assessment is the usual way to collect them in psychology: current states are sampled repeatedly in real time and in natural settings, by diary, phone or sensor. [[P18509902 Shiffman 2008 Ecological momentary assessment#^p18509902-method|Shiffman 2008]] *(abstract-checked)*

## How it works

**Neighbouring values resemble each other.** In a daily-life series, what a person reports now is informative about what they will report next, and this carry-over is one of several dynamics that researchers quantify alongside reactivity, variability and instability. [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-dynamics|Sperry 2019]] [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-inertia|Sperry 2019]] *(abstract-checked)* The statistic that expresses carry-over is autocorrelation, often at lag 1, which relates each observation to the one before; in affect research the same property is called inertia. [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-inertia|Sperry 2019]] [[P35397076 Bos 2022 Early warning signals in bipolar EMA#^p35397076-ews|Bos 2022]] *(abstract-checked)*

**Stationarity is the assumption most analyses lean on.** A series is stationary when its statistical properties stay stable over time, and ignoring non-stationarity can produce misleading substantive conclusions. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-stationarity|Ryan 2025]] *(abstract-checked)* Trends are the common source of non-stationarity, and they are handled by differencing or by detrending; simulations show that choosing the wrong treatment has consequences, and that telling trend types apart in real data is itself uncertain. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-stationarity|Ryan 2025]] [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-simulation|Ryan 2025]] *(abstract-checked)* The library's own reading is that differencing and detrending encode different beliefs about what produced the trend, so the choice should be reported with the result. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-caution-trend|Appraisal: Ryan 2025]]

**Design sets what can be estimated.** Momentary sampling avoids the recall bias of global retrospective reports but carries costs in participant burden and adherence, and a choice between sampling at intervals and sampling around events. [[P18509902 Shiffman 2008 Ecological momentary assessment#^p18509902-rationale|Shiffman 2008]] [[P18509902 Shiffman 2008 Ecological momentary assessment#^p18509902-tradeoffs|Shiffman 2008]] *(abstract-checked)* Across 477 articles the typical study scheduled six prompts a day for seven days and obtained 79% compliance, studies with more prompts a day ran fewer days, and incentives went with better compliance. [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-design|Wrzus 2023]] [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-compliance|Wrzus 2023]] *(abstract-checked)* A seven-day window is short for slow processes, which is a limit the authors of one affect study name explicitly. [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-limit|Sperry 2019]] *(abstract-checked)*

**One person's series can be modelled directly.** A person-specific symptom network needs time-series data from that person, and the vector autoregressive model has been by far the most common estimator. [[P33862345 Bringmann 2021 Person-specific networks#^p33862345-var|Bringmann 2021]] *(abstract-checked)* A simulation of such models found low sensitivity at 75 and 100 time points, recovery of the overall shape but not the full network, and particular difficulty with temporal edges; with that much data the authors advise about six variables. [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-sensitivity|Mansueto 2023]] [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-advice|Mansueto 2023]] *(abstract-checked)* Simulated series favour recovery, so these figures read as a best case. [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-caution-simulation|Appraisal: Mansueto 2023]]

**A within-person result is not a group result.** Inference in this field often assumes ergodicity, that the average response of a sample licenses predictions about its individual members, and one review reports systematic violations of that assumption. [[P33621638 Mangalam 2021 Nonergodicity in biological sciences#^p33621638-assumption|Mangalam 2021]] *(abstract-checked)* Where it fails, a group estimate does not stand in for a person's own dynamics, and a person's series does not transfer to others. [[P33621638 Mangalam 2021 Nonergodicity in biological sciences#^p33621638-caution-position|Appraisal: Mangalam 2021]]

**Reading rule.** For any claim from a series, ask how long it was, how often it was sampled, what trend treatment was applied, how much was missing, and whether the claim is about this person over time or about people in general. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-stationarity|Ryan 2025]] [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-caution-compliance|Appraisal: Wrzus 2023]] [[P33621638 Mangalam 2021 Nonergodicity in biological sciences#^p33621638-caution-position|Appraisal: Mangalam 2021]] *(abstract-checked)*

## Evidence and status

The statistical foundations are well described in tutorials and simulations, but they are evidence about methods, not about mood. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-limit|Ryan 2025]] [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-limit|Mansueto 2023]] *(abstract-checked)* Empirical use is widespread: the design meta-analysis pooled 677,536 participants, and compliance is the main index of data quality it can report. [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-limit|Wrzus 2023]] *(abstract-checked)* Compliance does not show whether missed prompts are missing at random. [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-caution-compliance|Appraisal: Wrzus 2023]]

In bipolar research, dense series have shown that states switch quickly: in one four-month study patients stayed in a mood state for less than a day on average, and almost half showed instability. [[P38829323 Mildiner Moraga 2024 Mood instability in intensive EMA data#^p38829323-instability|Mildiner Moraga 2024]] *(abstract-checked)* The same series also show what autocorrelation cannot yet do: in a year-long e-diary cohort, rising autocorrelation did not anticipate depressive prodromes. [[P38284217 Ludwig 2024 Autocorrelation and upcoming affective episodes#^p38284217-autocorrelation|Ludwig 2024]] *(abstract-checked)* In a student sample selected on hypomanic personality score, the trait was unrelated to inertia, though it went with reactivity, variability and instability. [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-dynamics|Sperry 2019]] [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-inertia|Sperry 2019]] *(abstract-checked)* That finding is a between-person trait difference, a different question from change within one person. [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-caution-inertia|Appraisal: Sperry 2019]]

## Uncertainties

- Which trend treatment is right for short mood series is not settled by the sources collected here, which establish the consequences of a wrong choice, not a rule for choosing. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-caution-trend|Appraisal: Ryan 2025]]
- How often ergodicity fails for specific psychological constructs is an empirical question that the cited review argues rather than measures. [[P33621638 Mangalam 2021 Nonergodicity in biological sciences#^p33621638-limit|Mangalam 2021]] *(abstract-checked)*
- The abstract-level sources do not say which mismatches between network theory and VAR models matter most. [[P33862345 Bringmann 2021 Person-specific networks#^p33862345-caution-mapping|Appraisal: Bringmann 2021]]
- No source collected here gives a sample-size rule for the number of time points per person across designs; the nearest is a simulation for network models only.

## Recent research

- **2023 · Meta-analysis (Assessment).** Across 477 articles, design features other than incentives had little effect on compliance, so planning a study around prompt number alone is not supported. [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-compliance|Wrzus 2023]] *(abstract-checked)*
- **2023 · Simulation (Psychological Methods).** Personalised networks from 75 to 100 observations recover global structure but not the full network, which sets a practical ceiling for clinical use. [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-sensitivity|Mansueto 2023]] *(abstract-checked)*
- **2025 · Tutorial with simulation (Multivariate Behavioral Research).** Stationarity and trend handling are set out for applied researchers, with the consequences of getting them wrong. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-simulation|Ryan 2025]] *(abstract-checked)*

## Connections

- [[Longitudinal and within-person inference]] - the study-design context: the same repeated-measures logic, with this note supplying the time-series statistics underneath.
- [[Mood monitoring and early warning signs in bipolar disorder]] - tested in: dense mood and sensor series applied to relapse, where autocorrelation is the proposed signal.
- [[Association versus individual prediction]] - contrasts with: why a pattern in a group, or in one person's past, is not yet a forecast for a new person.
- [[Linear models, mixed effects and latent variables]] - the model family that separates within-person from between-person variance and handles repeated measures; the VAR model here is its time-series cousin.
- [[Dynamical systems - attractors, bifurcations and hysteresis]] - uses autocorrelation and variance of a series as indicators of an approaching transition.
- [[Rapid cycling]] - a clinical pattern in which fast switching of states makes sampling frequency decisive.
- [[Self-monitoring and measurement reactivity]] - how missing prompts and reactivity shape the intensive longitudinal data analysed here.

**Cross-domain connection (curation).** Time series is where the statistics of this domain meet the measurement and clinical questions elsewhere: the design decides what the data can show, the statistic must respect order and trend, and the clinical claim must say whether it concerns one person or many. [[Longitudinal and within-person inference]] [[Mood monitoring and early warning signs in bipolar disorder]] [[Association versus individual prediction]]

## Detailed lesson

- [[Lesson - Time series, autocorrelation and intensive longitudinal data]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]]
