---
note_type: lesson
title: "Probability, conditional probability and Bayes' theorem"
module: "m02"
module_title: "Mathematical, Statistical and Complex Systems Foundations"
lesson_order: 1
domain: [mathematical-foundations]
condition: []
prerequisites: []
sources: ["P33599875", "P34065637", "P36747214", "P23465201", "P26161749", "F141", "F142"]
source_count: 7
question_count: 3
word_count: 700
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m02]
---

# Probability, conditional probability and Bayes' theorem

> **Path:** [[Learning Path]] → [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]] → lesson 1 of 8
> **Prerequisites:** none
> **Navigation:** ← [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Module overview]] · **Probability, conditional probability and Bayes' theorem** · [[Lesson - Distributions, variance and statistical power|Distributions, variance and statistical power]] →

**Module.** M02 Mathematical, Statistical and Complex Systems Foundations · **Topic.** [[Probability, conditional probability and Bayes' theorem]]

## Why this matters

Almost every number in this library arrives as "if you have X, the test is positive Y% of the time". The reader needs the opposite: "if the test is positive, how likely is X?". Mixing up the two directions is the commonest quantitative error in clinical reading, and the library's screening notes depend on getting it right.

## The core model

Conditional probability asks how likely one thing is once another is known. Bayes' rule is the step that reverses the direction, using the starting (prior) probability of the condition. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-task|Binder 2021]]

Sensitivity and specificity condition on the true state; predictive values condition on the result. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-definitions|Monaghan 2021]] [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-predictive|Monaghan 2021]] Only the first pair is roughly a property of the test. The second pair moves with prevalence. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-prevalence|Monaghan 2021]]

People find this arithmetic hard. Many physicians cannot interpret results correctly with Bayes' rule. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-physicians|Feufel 2023]] Statistical illiteracy is common among patients, journalists and physicians and is partly produced by how numbers are shown. [[P26161749 Gigerenzer 2007 Helping doctors and patients make sense of health statistics#^p26161749-illiteracy|Gigerenzer 2007]]

The fix with the best evidence is a change of format. With no training, 34% of 577 medical students answered correctly from conditional probabilities and 68% from natural frequencies. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-pretest|Feufel 2023]] Doctors and patients showed the same format advantage, and visual aids added more. [[P23465201 Garcia-Retamero 2013 Visual aids and diagnostic inferences#^p23465201-format|Garcia-Retamero 2013]] A frequency tree gave the fastest correct answers. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-time|Binder 2021]]

The rules behind this are short. The probability of A given B is the probability of both divided by the probability of B. [[F142 SEP Bayes' theorem#^f142-conditional|SEP: Bayes' theorem]] Turned round, the probability of both is P(B) times P(A | B), and it equals P(A) times P(B) only when the events are independent. [[F141 OpenStax Two basic rules of probability#^f141-multiplication|OpenStax: probability rules]] [[F141 OpenStax Two basic rules of probability#^f141-independence|OpenStax: probability rules]] Bayes' theorem then gives P(H | E) as P(H) times P(E | H) divided by P(E); the term P(E | H) is called the likelihood. [[F142 SEP Bayes' theorem#^f142-theorem|SEP: Bayes' theorem]] The two directions can be far apart: in one worked example they are 0.082 and 0.57. [[F142 SEP Bayes' theorem#^f142-inverse|SEP: Bayes' theorem]]

The recipe: imagine 1,000 people, split them by the base rate, then split each group by the test's hit and false-alarm rates, and count.

## Worked example (hypothetical)

This scenario is invented for practice. A screening questionnaire catches 90 in 100 people who have a condition and wrongly flags 10 in 100 who do not. In one setting 1 person in 100 has the condition.

Take 1,000 people. Ten have the condition and 9 of them screen positive. Of the 990 without it, 99 screen positive. So 108 are positive and 9 are correct: about 8%. In a specialist setting where 30 in 100 have the condition, 300 of 1,000 have it, 270 screen positive, and 70 of the 700 others do too: 270 of 340, about 79%. The questionnaire is the same; the base rate changed what a positive means.

## Common confusions

- Treating "90% sensitive" as "90% of positives are right". The first starts from the condition, the second from the result. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-predictive|Monaghan 2021]]
- Assuming a clinician's training protects against the error. Doctors did better than patients, but the gap vanished once numerical skill was controlled. [[P23465201 Garcia-Retamero 2013 Visual aids and diagnostic inferences#^p23465201-numeracy|Garcia-Retamero 2013]]
- Blaming the reader alone. The review attributes part of the problem to how information is framed and to conflicts of interest. [[P26161749 Gigerenzer 2007 Helping doctors and patients make sense of health statistics#^p26161749-causes|Gigerenzer 2007]]

## What the sources do not establish

The experiments use students, doctors and patients on written or screen tasks, so they show that format changes accuracy under test conditions, not that it changes decisions or reduces overdiagnosis in practice. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-caution-students|Appraisal: Binder 2021]] Durability of training is not reported. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-caution-transfer|Appraisal: Feufel 2023]] The textbook and encyclopedia sources state the rules for simple events only, not the axioms of probability, and the numbers in the worked example are the library's own illustration. [[F141 OpenStax Two basic rules of probability#^f141-limit|OpenStax: probability rules]] Sensitivity and specificity also vary with setting. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-caution-stability|Appraisal: Monaghan 2021]]

## Check yourself

1. A test has 80% sensitivity and 80% specificity. In 1,000 people with a prevalence of 10%, how many positives are true and how many false?
2. Why can the same test have a high predictive value in a clinic and a low one in the community?
3. Name two presentation choices that make risk information easier to use correctly.

## Answer notes

1. 100 have the condition and 80 screen positive; of 900 without it, 180 screen positive. So 80 true and 180 false positives, a predictive value of about 31%.
2. Predictive values depend on prevalence, which differs between a referral clinic and the community. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-prevalence|Monaghan 2021]]
3. Natural frequencies instead of conditional probabilities, and a frequency tree or other visual aid. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-pretest|Feufel 2023]] [[P23465201 Garcia-Retamero 2013 Visual aids and diagnostic inferences#^p23465201-format|Garcia-Retamero 2013]]

## Next steps

- [[Lesson - Screening and diagnostic accuracy]] - applies the same arithmetic to real ADHD, bipolar, autism and PTSD screens.
- [[Lesson - Distributions, variance and statistical power]] - extends the base-rate argument from patients to studies.
- Later in the path, [[Lesson - Effect sizes and uncertainty]] covers a concept this lesson draws on.
