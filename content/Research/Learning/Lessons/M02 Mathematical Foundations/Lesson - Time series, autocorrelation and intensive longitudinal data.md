---
note_type: lesson
title: "Time series, autocorrelation and intensive longitudinal data"
module: "m02"
module_title: "Mathematical, Statistical and Complex Systems Foundations"
lesson_order: 4
domain: [mathematical-foundations]
condition: []
prerequisites: ["Linear models, mixed effects and latent variables"]
sources: ["P18509902", "P35016567", "P39815636", "P33621638", "P34990189", "P30927580", "P33862345", "P38284217"]
source_count: 8
question_count: 3
word_count: 760
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m02]
---

# Time series, autocorrelation and intensive longitudinal data

> **Path:** [[Learning Path]] → [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]] → lesson 4 of 8
> **Prerequisites:** [[Lesson - Linear models, mixed effects and latent variables|Linear models, mixed effects and latent variables]]
> **Navigation:** ← [[Lesson - Linear models, mixed effects and latent variables|Linear models, mixed effects and latent variables]] · **Time series, autocorrelation and intensive longitudinal data** · [[Lesson - Information theory - entropy, mutual information and divergence|Information theory - entropy, mutual information and divergence]] →

**Module.** M02 Mathematical, Statistical and Complex Systems Foundations · **Topic.** [[Time series, autocorrelation and intensive longitudinal data]]

## Why this matters

Much of the library's bipolar and ADHD material rests on measuring a person many times: mood diaries, phone prompts, sleep logs. Measurements taken in order behave differently from a sample of unrelated people, and the statistics that suit one do not automatically suit the other. This lesson gives the vocabulary needed to judge such studies.

## The core model

Start with the design. Ecological momentary assessment samples current states repeatedly in natural settings, which avoids relying on recall of past weeks. [[P18509902 Shiffman 2008 Ecological momentary assessment#^p18509902-rationale|Shiffman 2008]] [[P18509902 Shiffman 2008 Ecological momentary assessment#^p18509902-method|Shiffman 2008]] It costs burden and adherence, and a pooled analysis of 477 articles found a typical schedule of six prompts a day for seven days, with 79% of prompts answered. [[P18509902 Shiffman 2008 Ecological momentary assessment#^p18509902-tradeoffs|Shiffman 2008]] [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-design|Wrzus 2023]]

Next, the data. Adjacent readings resemble each other: how strongly a feeling carries over from one moment to the next is called inertia, and its statistical form is autocorrelation. [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-inertia|Sperry 2019]] Because of this, ordinary methods that treat each reading as independent do not apply without care.

Then stationarity. A series is stationary when its statistical properties stay stable; when they do not, for example because of a trend, conclusions can mislead, and the usual remedies are differencing or detrending. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-stationarity|Ryan 2025]] Simulations show that a wrong remedy has consequences, and telling trend types apart in real data is itself difficult. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-simulation|Ryan 2025]]

Finally, the question of whom the result is about. A person-specific network is built from that person's own series, usually with a vector autoregressive model. [[P33862345 Bringmann 2021 Person-specific networks#^p33862345-var|Bringmann 2021]] With 75 to 100 time points, simulations recovered the global shape but not the full network, and the authors suggest about six variables. [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-sensitivity|Mansueto 2023]] [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-advice|Mansueto 2023]] And if ergodicity fails, the mean of a group does not describe individual members. [[P33621638 Mangalam 2021 Nonergodicity in biological sciences#^p33621638-assumption|Mangalam 2021]]

## Worked example (hypothetical)

This scenario is invented for practice. A researcher collects mood ratings from 30 people, five times a day for ten days. Ratings drift upward for most participants over the study, perhaps as they get used to the prompts. Computing autocorrelation on the raw series would mix the drift with genuine carry-over, so the first step is to decide how to treat the trend and to report it. The researcher then finds that people with higher average mood show higher autocorrelation. That is a between-person finding. It does not say that a rise in autocorrelation within one person signals a mood change, which would need that person's series before and after a change. Finally, one participant misses most evening prompts when feeling low; a compliance figure of 79% across the sample would not reveal that this person's low moods are largely unobserved.

## Common confusions

- "More prompts per day always means better data." Across 477 articles, the number of prompts did not predict compliance or dropout, and more prompts went with fewer days. [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-compliance|Wrzus 2023]]
- "A group-level link applies to each person." A trait difference between people, such as in inertia, is a different question from change within a person. [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-caution-inertia|Appraisal: Sperry 2019]]
- "A fitted network shows what causes what in one person." The estimator describes lagged association, and the abstract-level source documents a gap between theory and model. [[P33862345 Bringmann 2021 Person-specific networks#^p33862345-gaps|Bringmann 2021]]

## What the sources do not establish

The sources describe methods and their limits. They do not give a rule for the number of time points needed across designs, a way to choose between trend treatments for short mood series, or evidence that autocorrelation anticipates episodes: in one year-long bipolar e-diary cohort, rising autocorrelation did not precede depressive prodromes. [[P38284217 Ludwig 2024 Autocorrelation and upcoming affective episodes#^p38284217-autocorrelation|Ludwig 2024]] The ergodicity source is a position paper, and the network-recovery figures come from simulation. [[P33621638 Mangalam 2021 Nonergodicity in biological sciences#^p33621638-limit|Mangalam 2021]] [[P34990189 Mansueto 2023 Feasibility of idiographic networks#^p34990189-limit|Mansueto 2023]]

## Check yourself

1. Why can autocorrelation make an ordinary test of mean difference misleading for a daily-life series?
2. What is the difference between differencing and detrending, and why should the choice be reported?
3. Why does a high overall compliance figure not guarantee that missing prompts are harmless?

## Answer notes

1. Successive readings are not independent, so the effective information is smaller than the number of readings suggests. This follows from carry-over between adjacent values. [[P30927580 Sperry 2019 Affective dynamics in bipolar spectrum#^p30927580-inertia|Sperry 2019]]
2. Both are ways of removing a trend, and they rest on different beliefs about what produced it; the library's appraisal is that the choice should be stated alongside results. [[P39815636 Ryan 2025 Non-stationarity in time series#^p39815636-caution-trend|Appraisal: Ryan 2025]]
3. Compliance counts answered prompts but not whether the missing ones are missing at random. [[P35016567 Wrzus 2023 EMA designs and compliance meta-analysis#^p35016567-caution-compliance|Appraisal: Wrzus 2023]]

## Next steps

- [[Lesson - Longitudinal and within-person inference]] - the design-level view of between-person and within-person effects that this lesson makes quantitative.
- [[Lesson - Mood monitoring and early warning signs in bipolar disorder]] - how these series are applied to relapse prediction, and why the evidence stays limited.
