---
note_type: lesson
title: "Hierarchical Bayesian belief updating"
module: "m12"
module_title: "Computational Neuroscience and Brain Theories"
lesson_order: 16
domain: [computational-brain-theories]
condition: [autism]
prerequisites: ["Bayesian inference and predictive processing"]
sources: ["P36581168", "P39255007", "P38774429", "P35492702", "P28758996", "P25477800", "P41166402", "P31769410"]
source_count: 8
question_count: 3
word_count: 672
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m12]
---

# Hierarchical Bayesian belief updating

> **Path:** [[Learning Path]] → [[Module 12 - Computational Neuroscience and Brain Theories|Computational Neuroscience and Brain Theories]] → lesson 16 of 17
> **Prerequisites:** [[Lesson - Bayesian inference and predictive processing|Bayesian inference and predictive processing]]
> **Navigation:** ← [[Lesson - Precision-weighting and aberrant salience models|Precision-weighting and aberrant salience models]] · **Hierarchical Bayesian belief updating** · [[Lesson - Attractor networks and dynamical models of mood bistability|Attractor networks and dynamical models of mood bistability]] →

**Module.** M12 Computational Neuroscience and Brain Theories · **Topic.** [[Hierarchical Bayesian belief updating]]

## Why this matters

People learn from a changing world, and how much a surprise should move a belief depends on whether the world is currently stable or volatile. Hierarchical Bayesian models make that dependence explicit. They have been applied to autism, psychosis and anxiety, and they are a good case for learning how a fitted parameter can mislead.

## The core model

The Hierarchical Gaussian Filter is a set of efficient update equations derived from Bayesian principles for a layered model of the environment and its stability. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-hgf|Mathys 2014]] The layers can be extended, the updates are tied to minimising variational free energy, and the filter can be combined with decision models so that choices help fix the parameters. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-extension|Mathys 2014]]

The key consequence is an adaptive learning rate. Beliefs about stability decide whether a surprising event is read as noise or as change, so the effective learning rate moves with estimated volatility. [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-rate|Katthagen 2022]] Noise matters as well: in experiments varying both, learning rates rose with volatility only when noise was low. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-volatility|McCoy 2025]]

Applications follow. In autistic adults, a hierarchical model suggested over-learning about volatility, which reduced learning from unexpected events. [[P28758996 Lawson 2017 Autistic adults overestimate environmental volatility#^p28758996-volatility|Lawson 2017]] In psychosis, reviews report more updating and overestimated volatility, and a small study found a mean-reverting version of the filter fitted both patient groups better than the standard one. [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-volatility|Katthagen 2022]] [[P38774429 Hauke 2024 Volatility in emerging psychosis#^p38774429-model|Hauke 2024]] In anxiety, trait effects on learning-rate parameters differed between two experiments. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-anxiety|McCoy 2025]]

The limit is identifiability. A strategy-mixture model reproduced classic learning-rate findings in anxiety and depression without any difference in learning rate. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-mixture|Fang 2024]] Fitting needs recovery checks and honest model comparison before any parameter is interpreted. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-fitting|Wilson 2019]]

**Reading rule.** A fitted volatility or learning-rate parameter belongs to a model and a task. Before reading it as a belief about the world, ask which rival model would give the same behaviour. [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Wilson 2019]]

## Worked example (hypothetical)

This scenario is invented for practice. A study reports that a group of anxious participants has a lower fitted learning rate in a reversal task than a control group, and concludes that anxiety reduces how much people learn from feedback. Check the claim step by step. The fitted rate came from one model, and a strategy-mixture model can reproduce the same group difference without any learning-rate change. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-mixture|Fang 2024]] Volatility and noise were not varied separately, and learning rates have been shown to depend on both. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-volatility|McCoy 2025]] The result may still be real, but the supported statement is narrower: under this model and task, the fitted rate differed.

## Common confusions

- "A higher fitted volatility means the person believes the world is unstable." It means the model needed higher volatility to fit the behaviour, which a different model might explain by strategy. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-mixture|Fang 2024]] [[P31769410 Wilson 2019 Computational modelling rules#^p31769410-identifiability|Wilson 2019]]
- "Volatility and noise are the same uncertainty." They are different sources, and manipulating them together can hide an interaction. [[P41166402 McCoy 2025 Anxious traits stochasticity and volatility#^p41166402-design|McCoy 2025]]
- "Simulation shows the model is reliable in patients." Recovery in simulated data does not show reliable estimates from real participants. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-caution-simulation|Appraisal: Mathys 2014]]

## What the sources do not establish

The autism result comes from one paradigm in adults, and the wider Bayesian-autism literature is mixed and often underpowered. [[P28758996 Lawson 2017 Autistic adults overestimate environmental volatility#^p28758996-limit|Lawson 2017]] [[P36581168 Angeletos Chrysaitis 2023 Bayesian theories of autism review#^p36581168-mixed|Angeletos Chrysaitis 2023]] [[P36581168 Angeletos Chrysaitis 2023 Bayesian theories of autism review#^p36581168-methods|Angeletos Chrysaitis 2023]] Psychosis studies are heterogeneous and the link between computational measures and positive symptoms is sparse. [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-heterogeneity|Katthagen 2022]] The clinical groups in the model-comparison studies are small. [[P38774429 Hauke 2024 Volatility in emerging psychosis#^p38774429-caution-smallsample|Appraisal: Hauke 2024]]

## Check yourself

1. Why does a hierarchical filter have an adaptive learning rate?
2. What did the strategy-mixture model show about interpreting learning-rate differences?
3. Why is recovery in simulation not enough to trust parameters from patients?

## Answer notes

1. Because beliefs about stability decide whether a surprise is read as noise or as change, so the rate moves with estimated volatility. [[P35492702 Katthagen 2022 Belief updating models in psychosis#^p35492702-rate|Katthagen 2022]]
2. That reduced or less adaptive learning rates can arise from mixtures of decision strategies, so a learning-rate difference is not unique evidence of changed belief updating. [[P39255007 Fang 2024 Mixed strategies in anxiety and depression#^p39255007-mixture|Fang 2024]]
3. Simulation shows the algorithm works when the data truly come from the model, and real data are shorter and not exactly model-shaped. [[P25477800 Mathys 2014 Hierarchical Gaussian Filter#^p25477800-caution-simulation|Appraisal: Mathys 2014]]

## Next steps

- Return to [[Lesson - Model comparison and identifiability]] for the general discipline of comparing models before reading parameters.
- See also [[Lesson - Precision-weighting and aberrant salience models]] to see the same precision logic applied to psychosis and dopamine.
