---
note_type: lesson
title: "Digital phenotyping, actigraphy and passive sensing"
module: "m17"
module_title: "Neuromodulation, Chronotherapy and Emerging Interventions"
lesson_order: 8
domain: [neuromodulation-chronotherapy]
condition: [bipolar-i, bipolar-ii]
prerequisites: ["Measurement validity and reliability"]
sources: ["P28185811", "P30789439", "P31778122", "P36939345", "P38149978", "P38583596", "P38794067", "P40408762", "P42594348"]
source_count: 9
question_count: 3
word_count: 626
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m17]
---

# Digital phenotyping, actigraphy and passive sensing

> **Path:** [[Learning Path]] → [[Module 17 - Neuromodulation, Chronotherapy and Emerging Interventions|Neuromodulation, Chronotherapy and Emerging Interventions]] → lesson 8 of 8
> **Prerequisites:** [[Lesson - Measurement validity and reliability|Measurement validity and reliability]]
> **Navigation:** ← [[Lesson - Neurofeedback and biofeedback|Neurofeedback and biofeedback]] · **Digital phenotyping, actigraphy and passive sensing** · [[Module 18 - Bipolar Disorders|Next module: Bipolar Disorders]] →

**Module.** M17 Neuromodulation, Chronotherapy and Emerging Interventions · **Topic.** [[Digital phenotyping, actigraphy and passive sensing]]

## Why this matters

Phones and wristbands record sleep, movement and behaviour all day without asking the person anything. That promises earlier detection of mood change, but a signal that looks informative in a research sample can fail for a new person or a new device. The lesson trains the habit of asking what was measured, against what, and for whom.

## The core model

Separate three layers: the sensor signal, the behavioural construct it is meant to stand for, and the clinical label it is used to predict. Each layer can be wrong.

At the first layer, movement-based sleep estimates are validated against polysomnography. Wristband models tend to detect sleep epochs well but wake poorly, overestimating sleep time and underestimating wake after sleep onset. [[P31778122 Haghayegh 2019 Fitbit sleep accuracy#^p31778122-bias|Haghayegh 2019]] [[P31778122 Haghayegh 2019 Fitbit sleep accuracy#^p31778122-epoch|Haghayegh 2019]] Newer devices improve on traditional actigraphy but still misclassify wake, and algorithms can change with firmware. [[P38149978 de Zambotti 2024 Wearables in sleep research#^p38149978-performance|de Zambotti 2024]] [[P38149978 de Zambotti 2024 Wearables in sleep research#^p38149978-limits|de Zambotti 2024]] [[P30789439 de Zambotti 2019 Wearable sleep technology#^p30789439-guidance|de Zambotti 2019]]

At the second layer, patterns repeat across studies. People with bipolar disorder have lower mean activity and altered sleep than healthy controls, and in passive-sensing reviews depression goes with reduced mobility and later or variable sleep while mania goes with more variable activity and shorter sleep. [[P28185811 De Crescenzo 2017 Actigraphic features of bipolar disorder#^p28185811-difference|De Crescenzo 2017]] [[P42594348 Kutcher 2026 Passive digital markers in bipolar disorder#^p42594348-patterns|Kutcher 2026]] Activity timing also differs between bipolar and unipolar depression. [[P40408762 Zhong 2025 Digital phenotyping of unipolar and bipolar depression#^p40408762-activity|Zhong 2025]]

At the third layer, prediction is fragile. Within-person models were moderately accurate but did not transfer to unseen patients, and very high depression accuracies came with inconsistent feature reporting and unclear validation. [[P36939345 Anmella 2023 Wearable digital biomarkers of mood episodes#^p36939345-generalization|Anmella 2023]] [[P38583596 Zierer 2024 Digital biomarkers in depression#^p38583596-behaviour|Zierer 2024]] [[P38583596 Zierer 2024 Digital biomarkers in depression#^p38583596-reporting|Zierer 2024]] External validation is usually absent. [[P42594348 Kutcher 2026 Passive digital markers in bipolar disorder#^p42594348-gaps|Kutcher 2026]]

## Worked example (hypothetical)

This scenario is invented for practice. A research team fits a model to wristband data from 30 people with bipolar disorder and reports 90% accuracy at classifying depressed weeks. They then ask three questions. Was accuracy measured on data the model had already seen? It was. Were the clinical labels recorded in the same weeks as the sensing? Only monthly, so many weeks were labelled by interpolation. Was the model tried on people outside the 30? It was not. The team reports the figure as an in-sample estimate and plans a second cohort. This follows the cautions about validation and sparse labels. [[P38583596 Zierer 2024 Digital biomarkers in depression#^p38583596-caution-accuracy|Appraisal: Zierer 2024]] [[P42594348 Kutcher 2026 Passive digital markers in bipolar disorder#^p42594348-caution-validation|Appraisal: Kutcher 2026]] [[P36939345 Anmella 2023 Wearable digital biomarkers of mood episodes#^p36939345-caution-sample|Appraisal: Anmella 2023]]

## Common confusions

- A device that tracks total sleep well tracks sleep stages and wake well. Sleep is detected better than wake. [[P31778122 Haghayegh 2019 Fitbit sleep accuracy#^p31778122-epoch|Haghayegh 2019]] [[P31778122 Haghayegh 2019 Fitbit sleep accuracy#^p31778122-staging|Haghayegh 2019]]
- A group difference in activity means activity can warn of an episode in one person. A difference present in all phases describes the condition, not an approaching change. [[P28185811 De Crescenzo 2017 Actigraphic features of bipolar disorder#^p28185811-caution-design|Appraisal: De Crescenzo 2017]]
- Passive data are neutral and free of cost. Collection raises privacy, bias and access problems. [[P38794067 O'Leary 2024 Ethics of wearable mental health screening#^p38794067-risk|O'Leary 2024]] [[P38149978 de Zambotti 2024 Wearables in sleep research#^p38149978-limits|de Zambotti 2024]]

## What the sources do not establish

They do not show that acting on a sensed warning improves outcomes; they test detection and association. [[P42594348 Kutcher 2026 Passive digital markers in bipolar disorder#^p42594348-gaps|Kutcher 2026]] They do not validate any single commercial device for all users, since device generations and populations differ. [[P31778122 Haghayegh 2019 Fitbit sleep accuracy#^p31778122-caution-device|Appraisal: Haghayegh 2019]] They give no evidence for sensing in ADHD, autism or complex PTSD, and the pooled depression accuracy cannot be compared across studies because features were defined differently. [[P38583596 Zierer 2024 Digital biomarkers in depression#^p38583596-reporting|Zierer 2024]]

## Check yourself

1. Why is high specificity for wake a separate question from high sensitivity for sleep?
2. What does poor transfer to unseen patients say about a model built on one person's signals?
3. Name two privacy or equity problems raised by wearable screening.

## Answer notes

1. Movement-only devices label most still periods as sleep, so sensitivity for sleep can be high while specificity for wake is low. [[P31778122 Haghayegh 2019 Fitbit sleep accuracy#^p31778122-epoch|Haghayegh 2019]] [[P31778122 Haghayegh 2019 Fitbit sleep accuracy#^p31778122-caution-device|Appraisal: Haghayegh 2019]]
2. It indicates a personal pattern rather than a rule applicable to a new person, which needs its own evidence. [[P36939345 Anmella 2023 Wearable digital biomarkers of mood episodes#^p36939345-generalization|Anmella 2023]] [[P36939345 Anmella 2023 Wearable digital biomarkers of mood episodes#^p36939345-caution-sample|Appraisal: Anmella 2023]]
3. Examples are bias against some skin tones or body sizes, and collecting more personal data than the question needs. [[P38149978 de Zambotti 2024 Wearables in sleep research#^p38149978-limits|de Zambotti 2024]] [[P38794067 O'Leary 2024 Ethics of wearable mental health screening#^p38794067-risk|O'Leary 2024]] [[P42594348 Kutcher 2026 Passive digital markers in bipolar disorder#^p42594348-priorities|Kutcher 2026]]

## Next steps

- [[Mood monitoring and early warning signs in bipolar disorder]] - the clinical use of these signals and the diary methods beside them.
- [[Association versus individual prediction]] - why group links do not become forecasts for individuals.
