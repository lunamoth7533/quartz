---
note_type: topic
title: "Probability, conditional probability and Bayes' theorem"
description: "Conditional probability and Bayes' theorem as the arithmetic of base rates, and the evidence that clinicians and patients misjudge predictive values unless numbers are shown as natural frequencies."
content_layer: reference
concept_kind: method
domain: [mathematical-foundations]
secondary_domain: [research-methods, computational-brain-theories]
condition: []
source_count: 7
reviewed: 2026-11-30
up: "[[Mathematical, Statistical and Complex Systems Foundations Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/mathematical-foundations]
---
# Probability, conditional probability and Bayes' theorem

## Definition

A conditional probability is the chance of one event given that another is known to have happened, and Bayes' rule is the step that converts the probability of a result given a disease into the probability of the disease given the result. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-task|Binder 2021]] *(abstract-checked)* In medicine the usual task is to work out a test's positive predictive value from the prior probability of disease, the test's sensitivity and its false-positive rate. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-task|Binder 2021]] [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-predictive|Monaghan 2021]] *(abstract-checked)*

## How it works

**Two directions of the same question.** Sensitivity and specificity condition on the true state and ask about the test result; the predictive values condition on the result and ask about the true state. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-definitions|Monaghan 2021]] [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-predictive|Monaghan 2021]] *(abstract-checked)* The two are not interchangeable, because the predictive values shift with the pre-test probability, for example the prevalence in the group tested. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-prevalence|Monaghan 2021]] *(abstract-checked)* A person holding a result needs the second direction, and a worked mortality example shows how far the two directions can differ (0.082 against 0.57). [[F142 SEP Bayes' theorem#^f142-inverse|SEP: Bayes' theorem]]

**The rules underneath.** The conditional probability of A given B is the probability that both occur divided by the probability of B, so the probability that both occur is P(B) times P(A | B). [[F141 OpenStax Two basic rules of probability#^f141-multiplication|OpenStax: probability rules]] [[F142 SEP Bayes' theorem#^f142-conditional|SEP: Bayes' theorem]] Events are independent when knowing one leaves the other's probability unchanged, and only then does the joint probability reduce to P(A) times P(B). [[F141 OpenStax Two basic rules of probability#^f141-independence|OpenStax: probability rules]] The probability that at least one of two events occurs is the sum of their probabilities minus the probability of both, and the subtraction vanishes only for mutually exclusive events. [[F141 OpenStax Two basic rules of probability#^f141-addition|OpenStax: probability rules]] Bayes' theorem follows from the definition: P(H | E) equals P(H) times P(E | H) divided by P(E), where P(E | H), the probability of the data under the hypothesis, is called the likelihood. [[F142 SEP Bayes' theorem#^f142-theorem|SEP: Bayes' theorem]]

**The base rate carries weight.** A hypothetical case shows the effect: if a test has 90% sensitivity and a 10% false-positive rate and 1 person in 100 has the disease, then of 1,000 people about 9 true positives are joined by about 99 false positives, so only about 8% of positives are correct. The figures are invented for illustration and describe no real test, and the prevalence dependence they illustrate is the one Monaghan states. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-prevalence|Monaghan 2021]] *(abstract-checked)*

**Clinicians and patients misjudge it.** Many physicians cannot interpret test results correctly with Bayes' rule. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-physicians|Feufel 2023]] *(abstract-checked)* The wider argument is that statistical illiteracy is common among patients, journalists and physicians, and is produced partly by the way numbers are presented. [[P26161749 Gigerenzer 2007 Helping doctors and patients make sense of health statistics#^p26161749-illiteracy|Gigerenzer 2007]] *(abstract-checked)* The authors place the causes in the doctor-patient relationship, a wish for certainty and conflicts of interest, and not in cognitive bias alone. [[P26161749 Gigerenzer 2007 Helping doctors and patients make sense of health statistics#^p26161749-causes|Gigerenzer 2007]] *(abstract-checked)*

**Natural frequencies make the arithmetic visible.** In 577 medical students, 34% answered correctly when test statistics came as conditional probabilities and 68% when they came as natural frequencies, with no training. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-pretest|Feufel 2023]] *(abstract-checked)* Training in converting probabilities to natural frequencies lifted the probability-format task to 64%, and the combination of training and natural-frequency format reached 89%. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-training|Feufel 2023]] *(abstract-checked)* The same format advantage held for 81 doctors and 81 patients, and the doctors' lead over patients disappeared once numerical skill was controlled. [[P23465201 Garcia-Retamero 2013 Visual aids and diagnostic inferences#^p23465201-format|Garcia-Retamero 2013]] [[P23465201 Garcia-Retamero 2013 Visual aids and diagnostic inferences#^p23465201-numeracy|Garcia-Retamero 2013]] *(abstract-checked)*

**Trees and visual aids.** Visual aids improved accuracy even when information was already in natural frequencies. [[P23465201 Garcia-Retamero 2013 Visual aids and diagnostic inferences#^p23465201-format|Garcia-Retamero 2013]] *(abstract-checked)* In 111 medical students a frequency tree produced a correct inference in a median of 2:55 minutes, against 9:59 for text in probabilities. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-time|Binder 2021]] *(abstract-checked)* Frequency trees also gave the best efficiency score, the median time divided by the share correct. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-efficiency|Binder 2021]] *(abstract-checked)*

**Presentation rules that follow.** The review of statistical literacy recommends frequency statements instead of single-event probabilities, absolute instead of relative risks, mortality instead of survival rates and natural frequencies instead of conditional probabilities. [[P26161749 Gigerenzer 2007 Helping doctors and patients make sense of health statistics#^p26161749-formats|Gigerenzer 2007]] *(abstract-checked)*

**Reading rule.** For any statement that a test or marker "indicates" a condition, ask which direction the quoted number runs, what base rate it was computed against, and whether the figure is given as natural frequencies for the population in which it will be used. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-prevalence|Monaghan 2021]] [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-caution-stability|Appraisal: Monaghan 2021]] [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-pretest|Feufel 2023]] *(abstract-checked)*

## Evidence and status

The definitions and the dependence of predictive values on prevalence are settled methodology. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-prevalence|Monaghan 2021]] *(abstract-checked)* The evidence that format changes accuracy comes from experiments with students, doctors and patients, and it points the same way across 111, 162 and 577 participants. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-limit|Binder 2021]] [[P23465201 Garcia-Retamero 2013 Visual aids and diagnostic inferences#^p23465201-limit|Garcia-Retamero 2013]] [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-limit|Feufel 2023]] *(abstract-checked)* All three are written or screen-based tasks, and none follows people into practice. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-caution-students|Appraisal: Binder 2021]] [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-caution-transfer|Appraisal: Feufel 2023]] [[P23465201 Garcia-Retamero 2013 Visual aids and diagnostic inferences#^p23465201-caution-vignette|Appraisal: Garcia-Retamero 2013]] The broad review is advocacy-tinged and gives no pooled error rate. [[P26161749 Gigerenzer 2007 Helping doctors and patients make sense of health statistics#^p26161749-caution-advocacy|Appraisal: Gigerenzer 2007]]

## Uncertainties

- Whether better test interpretation in training tasks lowers overdiagnosis or changes decisions in real consultations is not shown by these studies. [[P33599875 Binder 2021 Natural frequency trees in Bayesian reasoning#^p33599875-caution-students|Appraisal: Binder 2021]]
- Durability of the training effect is not reported in the abstracts. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-caution-transfer|Appraisal: Feufel 2023]]
- The open textbook and encyclopedia sources state the rules for events on one sample space; the axioms of probability and continuous distributions are not covered by any source held here. [[F141 OpenStax Two basic rules of probability#^f141-limit|OpenStax: probability rules]]
- Sensitivity and specificity themselves vary with setting, so a single base rate is itself an approximation. [[P34065637 Monaghan 2021 Sensitivity specificity and predictive values#^p34065637-caution-stability|Appraisal: Monaghan 2021]]

## Recent research

- **2023 · Pre-post training study (BMC Medical Education).** In 577 medical students, giving test statistics as natural frequencies roughly doubled correct answers before any teaching, and adding training raised them further, so format and training act separately. [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-pretest|Feufel 2023]] [[P36747214 Feufel 2023 Boosting insight and agency with natural frequencies#^p36747214-training|Feufel 2023]] *(abstract-checked)*

## Connections

- [[Screening and diagnostic accuracy]] - the applied case: this note supplies the conditional-probability arithmetic beneath sensitivity, specificity and predictive values for ADHD, bipolar, autism and PTSD screens.
- [[Association versus individual prediction]] - the same base-rate logic in general form: a modest shift in one person's probability when the condition is rare.
- [[Bayesian inference and predictive processing]] - Bayes' rule scaled up from a single test result to a theory of how a brain updates beliefs.
- [[Hierarchical Bayesian belief updating]] - prior and likelihood combined repeatedly across levels, with the same dependence on the prior.
- [[Information theory - entropy, mutual information and divergence]] - built on: entropy and divergence are functions of probability distributions, and divergence measures the size of a Bayesian update.
- [[Distributions, variance and statistical power]] - the next step: power and the chance that a significant result is true are base-rate arguments about studies instead of patients.
- [[Communicating with clinicians using evidence literacy]] - tested use of natural frequencies and decision aids in consultations.

**Cross-domain connection (curation).** The base-rate argument runs from a screening questionnaire to a hypothesis test to a theory of perception: each asks how strongly a piece of evidence should shift a prior that was set before it arrived. [[Screening and diagnostic accuracy]] [[Bayesian inference and predictive processing]] [[Distributions, variance and statistical power]]

## Detailed lesson

- [[Lesson - Probability, conditional probability and Bayes' theorem]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]]
