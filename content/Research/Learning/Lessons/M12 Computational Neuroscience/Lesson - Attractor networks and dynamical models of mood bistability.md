---
note_type: lesson
title: "Attractor networks and dynamical models of mood bistability"
module: "m12"
module_title: "Computational Neuroscience and Brain Theories"
lesson_order: 17
domain: [computational-brain-theories]
condition: [bipolar-i, bipolar-ii]
prerequisites: ["Dynamical systems models"]
sources: ["P26577592", "P30627671", "P29114071", "P36171199", "P39712089", "P33846293", "P23691030", "P24487232", "P31769410"]
source_count: 9
question_count: 3
word_count: 667
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m12]
---

# Attractor networks and dynamical models of mood bistability

> **Path:** [[Learning Path]] → [[Module 12 - Computational Neuroscience and Brain Theories|Computational Neuroscience and Brain Theories]] → lesson 17 of 17
> **Prerequisites:** [[Lesson - Dynamical systems models|Dynamical systems models]]
> **Navigation:** ← [[Lesson - Hierarchical Bayesian belief updating|Hierarchical Bayesian belief updating]] · **Attractor networks and dynamical models of mood bistability** · [[Module 13 - Lifespan Development, Attachment and Family Systems|Next module: Lifespan Development, Attachment and Family Systems]] →

**Module.** M12 Computational Neuroscience and Brain Theories · **Topic.** [[Attractor networks and dynamical models of mood bistability]]

## Why this matters

Mood episodes can look like a system that settles into one state, stays there and sometimes jumps to another. Attractor networks give that picture a mathematical form, first built for working memory and decision. Mood models borrow the form, so it matters to know which parts rest on data and which are only possibilities.

## The core model

An attractor network is a recurrently connected population whose activity settles into stable states, which cortical models use to explain memory, attention and decision-making. [[P33846293 Rolls 2021 Attractor neurodynamics#^p33846293-attractor|Rolls 2021]] In working memory, a bump attractor model was tested against monkey recordings, and variability in delay activity predicted the imprecision of recalled location on single trials. [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-test|Wimmer 2014]] A model of linked parietal and prefrontal modules reproduces both memory and decision features, with the prefrontal module filtering distractors. [[P29114071 Murray 2017 Frontoparietal circuit model#^p29114071-model|Murray 2017]] [[P29114071 Murray 2017 Frontoparietal circuit model#^p29114071-wm|Murray 2017]]

Noise and instability matter in these models. In one psychiatric extension, reduced NMDA receptor function or reduced inhibition is proposed to destabilise high-rate states or allow noise-driven jumps into them. [[P33846293 Rolls 2021 Attractor neurodynamics#^p33846293-schizophrenia|Rolls 2021]]

For bipolar disorder, three model types stand out. A behavioural activation model proposes that bipolar status is a switch from monostability to multistability, with noise triggering longer episodes as nonlinearity grows. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-multistability|Steinacher 2013]] [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-noise|Steinacher 2013]] A relaxation oscillator model fitted mood time series with two independent oscillators plus noise. [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-oscillator|Bonsall 2015]] [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-two|Bonsall 2015]] A mood-and-expectation model shifts to a limit cycle when mood sensitivity passes a threshold. [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limitcycle|Chang 2018]]

What constrains them? A critical review of 26 models found three groups, and recommends combining empirical description with models whose components match real physiological or psychological systems. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-corpus|Nunes 2022]] [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-advice|Nunes 2022]]

**Reading rule.** A model that reproduces a mood pattern shows the pattern is possible under its assumptions. It does not show that the brain holds the attractor or oscillator in the equations. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-clusters|Nunes 2022]]

## Worked example (hypothetical)

This scenario is invented for practice. A person records mood daily for a year, and the series shows long stretches near one level with abrupt moves to another. A writer says this "proves mood is bistable." Test the claim. A multistable model with noise-driven jumps can produce such a series. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-noise|Steinacher 2013]] So can oscillators with endogenous variability, since a fitted oscillator-plus-noise model describes variable mood series. [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-two|Bonsall 2015]] The two models predict different structures, and the data pattern alone does not choose between them, so the series is consistent with both until a discriminating test exists. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-caution-underdetermined|Appraisal: Steinacher 2013]] [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-caution-fit|Appraisal: Bonsall 2015]]

## Common confusions

- "Attractor networks are a model of bipolar disorder." They were built for memory and decision, and only some mood models use similar mathematics. [[P33846293 Rolls 2021 Attractor neurodynamics#^p33846293-attractor|Rolls 2021]] [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-multistability|Steinacher 2013]]
- "Bistability and oscillation mean the same thing." Bistability is switching between stable states under noise, whereas limit cycles are self-sustained cycling. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-multistability|Steinacher 2013]] [[P30627671 Chang 2018 Bifurcation model of bipolar disorder#^p30627671-limitcycle|Chang 2018]]
- "A mathematically rich model is a well-supported one." One analysis explains mixed mode oscillations in a two-network model but does not test it on patient mood data. [[P39712089 Pavlidis 2024 Mixed mode oscillations in bipolar disorder#^p39712089-mmo|Pavlidis 2024]] [[P39712089 Pavlidis 2024 Mixed mode oscillations in bipolar disorder#^p39712089-caution-tools|Appraisal: Pavlidis 2024]]

## What the sources do not establish

No source here links a specific neural attractor to mood episodes. The working-memory evidence is from monkey recordings, and the mood models are theoretical or fitted to self-rated mood. [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-test|Wimmer 2014]] [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-caution-fit|Appraisal: Bonsall 2015]] Few published models are tied to physiological components or tested prospectively. [[P36171199 Nunes 2022 Dynamical models of bipolar disorder#^p36171199-clusters|Nunes 2022]] The oscillator fit used mood time series from a set of individuals, and the abstract gives neither sample size nor a comparison with other model classes. [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-limit|Bonsall 2015]] Even the strongest working-memory test constrains one task and one region, and it cannot show that other network architectures would fail to produce the same variability. [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-caution-constraint|Appraisal: Wimmer 2014]]

## Check yourself

1. What evidence supports bump attractor dynamics in working memory?
2. How does a bistable mood model differ from an oscillator model?
3. Why is a good fit of a mood model not proof of its mechanism?

## Answer notes

1. Variability in delay-period prefrontal activity predicted trial-to-trial imprecision of the recalled location in monkeys. [[P24487232 Wimmer 2014 Bump attractor in prefrontal cortex#^p24487232-test|Wimmer 2014]]
2. A bistable model has noise-driven switches between stable states, and an oscillator model has self-sustained cycling. [[P23691030 Steinacher 2013 Behavioural activation dynamics#^p23691030-multistability|Steinacher 2013]] [[P26577592 Bonsall 2015 Relaxation oscillations in bipolar disorder#^p26577592-oscillator|Bonsall 2015]]
3. Different models can produce similar behaviour, so fit alone cannot identify the mechanism. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Wilson 2019]]

## Next steps

- Review [[Lesson - Dynamical systems models]] for the state-space framework behind this lesson.
- Read [[Lesson - Model comparison and identifiability]] for why competing mood models cannot be separated by fit alone.
