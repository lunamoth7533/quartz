---
note_type: argument
title: "Can neuroimaging biomarkers predict individual psychiatric treatment response?"
status: open
confidence: low
condition: [cptsd]
domain: [research-methods, neurology, clinical-psychiatry, cptsd]
cssclasses: [research-argument]
tags: [research/argument]
---

# Can neuroimaging biomarkers predict individual psychiatric treatment response?

**Question.** Do brain scans taken before treatment predict whether a particular person will respond, accurately enough and reliably enough out of sample to matter, or do imaging findings remain group-level differences?

**Origin.** Starter question written for this library. It does not represent anyone's beliefs or history.

## Competing explanations

**Imaging already carries predictive signal.** Machine-learning studies report good accuracy for classifying responders, and imaging predictors outperform clinical and demographic ones in pooled analyses. [[P40493989 Curtiss 2025 Machine learning prediction of treatment response in emotional disorders#^p40493989-moderators|Curtiss 2025]]

**Reported accuracy is mostly small-sample inflation.** Brain-phenotype associations between people are small, so typical studies overestimate effects and fail to replicate until samples reach the thousands. [[P35296861 Marek 2022 Brain-wide association studies require thousands#^p35296861-size|Marek 2022]] [[P35296861 Marek 2022 Brain-wide association studies require thousands#^p35296861-thousands|Marek 2022]]

**Signal exists but current designs cannot capture it.** Longer scans, within-person designs and interventions give larger or more reliable effects than cross-sectional comparisons, so prediction may improve with design rather than with bigger case-control samples alone. [[P40670782 Ooi 2025 Longer scans boost BWAS prediction#^p40670782-model|Ooi 2025]] [[P35296861 Marek 2022 Brain-wide association studies require thousands#^p35296861-contrast|Marek 2022]]

## Steelmanned positions and strongest evidence for each

**The predictive-signal position at its strongest.** Across 155 studies of depression and anxiety disorders, machine-learning prediction of responder status reached a pooled accuracy of 0.76 and an area under the curve of 0.80, and neuroimaging predictors did better than clinical or demographic data. [[P40493989 Curtiss 2025 Machine learning prediction of treatment response in emotional disorders#^p40493989-pooled|Curtiss 2025]] [[P40493989 Curtiss 2025 Machine learning prediction of treatment response in emotional disorders#^p40493989-moderators|Curtiss 2025]] In 13 resting-state connectivity studies of internalising disorders, mean balanced accuracy was 77%, with dorsolateral prefrontal connectivity repeatedly among the strongest features. [[P38548002 Meinke 2024 Resting-state connectivity prediction of treatment outcome#^p38548002-accuracy|Meinke 2024]] Imaging research in PTSD has made progress on markers that predict or track treatment response. [[P38632413 Hinojosa 2024 PTSD neuroimaging progress#^p38632413-questions|Hinojosa 2024]] [[P38632413 Hinojosa 2024 PTSD neuroimaging progress#^p38632413-status|Hinojosa 2024]]

**The inflation position at its strongest.** In three datasets totalling about 50,000 people, between-person brain-phenotype associations were small enough that studies of median size (about 25) were underpowered and inflated. [[P35296861 Marek 2022 Brain-wide association studies require thousands#^p35296861-size|Marek 2022]] In a review of depression treatment prediction, the eight studies with at least 100 participants and adequate validation averaged 0.63 accuracy against 0.75 in the rest, with 0.56 for response itself and no independent replication. [[P35575607 Sajjadian 2021 Machine learning prediction of depression treatment outcomes#^p35575607-quality|Sajjadian 2021]] [[P35575607 Sajjadian 2021 Machine learning prediction of depression treatment outcomes#^p35575607-outcome|Sajjadian 2021]] [[P35575607 Sajjadian 2021 Machine learning prediction of depression treatment outcomes#^p35575607-replication|Sajjadian 2021]] Every resting-state prediction study was at high risk of bias. [[P38548002 Meinke 2024 Resting-state connectivity prediction of treatment outcome#^p38548002-bias|Meinke 2024]] Even for diagnosis, about 4 million models across MRI modalities and a polygenic score classified patients against controls at 48.1% to 62.0% accuracy. [[P38198165 Winter 2024 Machine learning biomarkers for depression#^p38198165-accuracy|Winter 2024]] [[P38198165 Winter 2024 Machine learning biomarkers for depression#^p38198165-conclusion|Winter 2024]]

**The design position at its strongest.** Individual-level prediction accuracy rose with total scan duration, a model that fitted 76 phenotypes in nine datasets (r = 0.89), and 30-minute scans were the most cost-effective on average. [[P40670782 Ooi 2025 Longer scans boost BWAS prediction#^p40670782-model|Ooi 2025]] [[P40670782 Ooi 2025 Longer scans boost BWAS prediction#^p40670782-tradeoff|Ooi 2025]] Effects were more robust for functional than structural MRI and for multivariate methods. [[P35296861 Marek 2022 Brain-wide association studies require thousands#^p35296861-thousands|Marek 2022]] PTSD imaging researchers call for repeated scans around treatment and replication of proposed biotypes. [[P38632413 Hinojosa 2024 PTSD neuroimaging progress#^p38632413-designs|Hinojosa 2024]]

## Key moderators and boundary conditions

- **Validation rigour.** Pooled accuracy depends on which studies count as adequate: one review found accuracy fell with quality, another that it rose with stronger cross-validation. [[P35575607 Sajjadian 2021 Machine learning prediction of depression treatment outcomes#^p35575607-quality|Sajjadian 2021]] [[P40493989 Curtiss 2025 Machine learning prediction of treatment response in emotional disorders#^p40493989-moderators|Curtiss 2025]]
- **Base rates.** Higher responder rates and uncorrected class imbalance went with higher reported accuracy. [[P40493989 Curtiss 2025 Machine learning prediction of treatment response in emotional disorders#^p40493989-moderators|Curtiss 2025]]
- **Outcome definition.** Treatment resistance was predicted better than remission or response. [[P35575607 Sajjadian 2021 Machine learning prediction of depression treatment outcomes#^p35575607-outcome|Sajjadian 2021]]
- **Modality and phenotype.** Functional MRI and cognitive measures gave more robust associations than structural MRI and questionnaires. [[P35296861 Marek 2022 Brain-wide association studies require thousands#^p35296861-thousands|Marek 2022]]
- **Scan length.** Sample size and scan time were roughly interchangeable up to about 20 minutes. [[P40670782 Ooi 2025 Longer scans boost BWAS prediction#^p40670782-tradeoff|Ooi 2025]]

## Evidence that would decide

- Preregistered models trained in one sample and tested on an independent, externally recruited sample, reporting balanced accuracy against a clinical-data-only model.
- Randomised comparisons of two treatments in which imaging predicts differential response, so that a scan could inform a choice rather than only overall prognosis.
- Trials that assign treatment by an imaging prediction against usual assignment and measure outcomes.
- Test-retest studies of candidate features with long scans, establishing reliability before prediction.

## Practical implications for interpretation

[[Association versus individual prediction]] and [[Lesson - Association versus individual prediction|its lesson]] apply directly: high reported accuracy in small samples is the pattern that between-person effect sizes predict will shrink. [[P35296861 Marek 2022 Brain-wide association studies require thousands#^p35296861-caution-scope|Appraisal: Marek 2022]] In [[Neuroimaging methods]], better study efficiency from longer scans is not the same as accuracy for an individual decision. [[P40670782 Ooi 2025 Longer scans boost BWAS prediction#^p40670782-caution-prediction|Appraisal: Ooi 2025]] [[Bipolar MRI findings and their limits]] describes group differences that, by the depression evidence here, need not separate individuals. [[P38198165 Winter 2024 Machine learning biomarkers for depression#^p38198165-caution-null|Appraisal: Winter 2024]] For [[Post-traumatic stress disorder]], proposed biotypes remain research findings until they replicate. [[P38632413 Hinojosa 2024 PTSD neuroimaging progress#^p38632413-caution-clinical|Appraisal: Hinojosa 2024]] [[Replication and publication bias]] explains why accuracy reported with universal high risk of bias is an upper estimate. [[P38548002 Meinke 2024 Resting-state connectivity prediction of treatment outcome#^p38548002-caution-bias|Appraisal: Meinke 2024]]

## Cautions

Near-chance individual prediction does not mean brain differences are absent or that imaging is useless for mechanism research. Equally, a pooled accuracy above 0.75 is not evidence that any scan can currently choose a treatment for one person; the sources reviewed here report no externally validated tool of that kind.
