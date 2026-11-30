---
note_type: argument
title: "Are polygenic risk scores clinically actionable in psychiatry?"
status: open
confidence: low
condition: []
domain: [genetics-neurodevelopment, research-methods, clinical-psychiatry, neurology]
cssclasses: [research-argument]
tags: [research/argument]
---

# Are polygenic risk scores clinically actionable in psychiatry?

**Question.** Do polygenic risk scores carry enough individual-level information, in enough populations, to change a psychiatric decision, or is their value still confined to research and to hoped-for future stratification?

**Origin.** Starter question written for this library. It does not represent anyone's beliefs or history.

## Competing explanations

**Not actionable now.** A score is a weighted count of thousands of common risk variants, and because genes supply only part of the risk and the score captures only part of that share, it cannot on its own establish or firmly predict a diagnosis. [[P33052393 Murray 2021 Polygenic risk scores in psychiatry#^p33052393-definition|Murray 2021]] [[P33052393 Murray 2021 Polygenic risk scores in psychiatry#^p33052393-ceiling|Murray 2021]] Scores reliably track disease status in research, but their clinical usefulness is not established. [[P32423490 Lewis 2020 Polygenic risk scores from research to clinic#^p32423490-utility|Lewis 2020]]

**Actionable in the right setting.** Scores may add information where the prior probability is already high, such as early illness or clinical high risk, when combined with other predictors. [[P32423490 Lewis 2020 Polygenic risk scores from research to clinic#^p32423490-high-prior|Lewis 2020]] [[P33052393 Murray 2021 Polygenic risk scores in psychiatry#^p33052393-combined|Murray 2021]]

**Not actionable until equitable.** Even where scores add something, they work several times better in European-ancestry people, so clinical use would favour the best-studied group. [[P30926966 Martin 2019 Polygenic scores and health disparities#^p30926966-accuracy|Martin 2019]] [[P30926966 Martin 2019 Polygenic scores and health disparities#^p30926966-disparity|Martin 2019]]

## Steelmanned positions and strongest evidence for each

**The not-actionable position at its strongest.** In the general population, current scores discriminate poorly for lifetime risk. [[P32423490 Lewis 2020 Polygenic risk scores from research to clinic#^p32423490-discrimination|Lewis 2020]] In a clinical high-risk cohort of 344 individuals and 67 controls, the schizophrenia score alone separated groups weakly (C = 0.60, 95% CI 0.52-0.67), adding it to an environmental score did not improve discrimination (C = 0.89 versus 0.91), and no model predicted transition well (C at or below 0.65). [[P42636465 Oliver 2026 Polyrisk and polygenic scores at clinical high risk#^p42636465-prs-alone|Oliver 2026]] [[P42636465 Oliver 2026 Polyrisk and polygenic scores at clinical high risk#^p42636465-detection|Oliver 2026]] [[P42636465 Oliver 2026 Polyrisk and polygenic scores at clinical high risk#^p42636465-prognosis|Oliver 2026]] Across roughly 4 million machine-learning models combining imaging with a polygenic score, mean accuracy for classifying depression ranged from 48.1% to 62.0%. [[P38198165 Winter 2024 Machine learning biomarkers for depression#^p38198165-accuracy|Winter 2024]] In an 852-person bipolar cohort, no polygenic score was significantly associated with onset, course or comorbidity after correction for multiple testing. [[P40715078 Etain 2025 Polygenic scores and bipolar dimensions#^p40715078-prs|Etain 2025]]

**The right-setting position at its strongest.** In 764 people at clinical high risk followed for up to 2 years, the score was higher in those who developed psychosis than in non-converters, explained 9.2-12.3% of liability-scale variance in Europeans, and modestly improved a validated risk calculator. [[P31711302 Perkins 2020 Polygenic risk and psychosis prediction at clinical high risk#^p31711302-europeans|Perkins 2020]] [[P31711302 Perkins 2020 Polygenic risk and psychosis prediction at clinical high risk#^p31711302-variance|Perkins 2020]] [[P31711302 Perkins 2020 Polygenic risk and psychosis prediction at clinical high risk#^p31711302-calculator|Perkins 2020]] Its contribution there matched or exceeded that of several established clinical variables. [[P31711302 Perkins 2020 Polygenic risk and psychosis prediction at clinical high risk#^p31711302-calculator|Perkins 2020]]

**The equity position at its strongest.** In the same high-risk cohort, variance explained fell to 3.5-4.8% in non-European participants, whose converters did not differ significantly from non-converters. [[P31711302 Perkins 2020 Polygenic risk and psychosis prediction at clinical high risk#^p31711302-variance|Perkins 2020]] [[P31711302 Perkins 2020 Polygenic risk and psychosis prediction at clinical high risk#^p31711302-non-europeans|Perkins 2020]] Across 84 traits in two biobanks, accuracy fell person by person with genetic distance from the training data (correlation about -0.95), even within one labelled ancestry group, where the most distant tenth lost 14%. [[P37198491 Ding 2023 Polygenic score accuracy across ancestry#^p37198491-continuum|Ding 2023]] [[P37198491 Ding 2023 Polygenic score accuracy across ancestry#^p37198491-decile|Ding 2023]]

## Key moderators and boundary conditions

- **Base rate.** Liability-scale variance depends on the assumed population risk, and a percentile is hard to convert into one person's lifetime risk. [[P31711302 Perkins 2020 Polygenic risk and psychosis prediction at clinical high risk#^p31711302-caution-liability|Appraisal: Perkins 2020]] [[P32423490 Lewis 2020 Polygenic risk scores from research to clinic#^p32423490-obstacles|Lewis 2020]]
- **Incremental value.** The question is what a score adds to predictors already in use; in the 2026 cohort it added nothing to an environmental score. [[P42636465 Oliver 2026 Polyrisk and polygenic scores at clinical high risk#^p42636465-caution-validation|Appraisal: Oliver 2026]]
- **Calibration.** Every model in the 2026 cohort over-estimated risk in people at low observed risk. [[P42636465 Oliver 2026 Polyrisk and polygenic scores at clinical high risk#^p42636465-calibration|Oliver 2026]]
- **Ancestry.** Accuracy is a continuous function of distance from training samples, not a property of discrete groups. [[P37198491 Ding 2023 Polygenic score accuracy across ancestry#^p37198491-scores|Ding 2023]]
- **Outcome.** Treatment response and physical health outcomes need larger samples than diagnosis. [[P33052393 Murray 2021 Polygenic risk scores in psychiatry#^p33052393-combined|Murray 2021]]

## Evidence that would decide

- Externally validated models in real referral streams, reporting discrimination, calibration and decision-curve net benefit with and without the score.
- Randomised or staged-implementation studies testing whether disclosing a score changes decisions or outcomes compared with usual assessment.
- Psychiatric scores trained in large, ancestrally diverse samples, with accuracy reported along a continuous ancestry measure.
- Prospective treatment-response cohorts large enough to estimate the score's added value.

## Practical implications for interpretation

[[Polygenic scores - methods, prediction and limits]] describes association statistics, which here answer a population question rather than an individual one. [[P33052393 Murray 2021 Polygenic risk scores in psychiatry#^p33052393-caution-prospect|Appraisal: Murray 2021]] In [[Lesson - Polygenic scores - methods, prediction and limits]], an elevated score in a high-risk sample is best read as a modest increment over clinical predictors. [[P31711302 Perkins 2020 Polygenic risk and psychosis prediction at clinical high risk#^p31711302-calculator|Perkins 2020]] [[Bipolar genetics and polygenic risk]] describes locus discovery, and scores built from it relate to bipolar dimensions at the population level rather than predicting one person's course. [[P40715078 Etain 2025 Polygenic scores and bipolar dimensions#^p40715078-caution-mediation|Appraisal: Etain 2025]] [[Interpreting group brain differences]] applies the same logic: group differences of this size need not separate individuals. [[P38198165 Winter 2024 Machine learning biomarkers for depression#^p38198165-caution-null|Appraisal: Winter 2024]]

## Cautions

Weak individual prediction now does not show that genetics is irrelevant to psychiatric conditions, and a promising research association does not show clinical benefit. No study here tests whether acting on a score improves anyone's outcome, so claims in either direction about personal genetic testing are overreach.
