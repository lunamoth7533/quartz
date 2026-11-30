---
note_type: topic
title: "Distributions, variance and statistical power"
description: "How sample means behave under the central limit theorem, how variability and effect size set the sample a study needs, and why low power inflates published effects."
content_layer: reference
concept_kind: method
domain: [mathematical-foundations]
secondary_domain: [research-methods]
condition: []
source_count: 7
reviewed: 2026-11-30
up: "[[Mathematical, Statistical and Complex Systems Foundations Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/mathematical-foundations]
---
# Distributions, variance and statistical power

## Definition

Statistical power is the probability that a study detects a true effect when one exists, and a type II error is the failure to do so. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-power-def|Mascha 2018]] *(abstract-checked)* Power depends on the variability of the outcome, which is why the distribution of sample estimates, not only of raw data, governs what a study can show. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-inputs|Mascha 2018]] [[P28367284 Kwak 2017 Central limit theorem#^p28367284-clt|Kwak 2017]] *(abstract-checked)*

## How it works

**Spread and the standard error.** The variance is the average squared deviation from the mean, and the standard deviation is its square root, which returns spread to the units of the data. [[F143 OpenStax Measures of the spread of the data#^f143-variance|OpenStax: measures of spread]] A population variance divides the squared deviations by N, whereas a sample variance divides them by n - 1. [[F143 OpenStax Measures of the spread of the data#^f143-sample|OpenStax: measures of spread]] The standard error is a different quantity: it describes how much a statistic, such as a mean, varies from sample to sample, and the standard error of the mean is the standard deviation of the sampling distribution of the mean. [[F143 OpenStax Measures of the spread of the data#^f143-standard-error|OpenStax: measures of spread]]

**Sample means have their own distribution.** According to the central limit theorem, the averages of random samples of a given size drawn from a population follow a normal distribution centred on the population mean. [[P28367284 Kwak 2017 Central limit theorem#^p28367284-clt|Kwak 2017]] *(abstract-checked)* Parametric tests rest on this result and, compared with non-parametric tests, give more precise estimates and higher power, yet many medical researchers use them without knowing the theorem's role. [[P28367284 Kwak 2017 Central limit theorem#^p28367284-parametric|Kwak 2017]] *(abstract-checked)*

**What the theorem does not say.** In a survey of social-science researchers, the commonest misconception was that the theorem concerns sample data converging to a normal distribution. [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-misconception|Zhang 2023]] *(abstract-checked)* Most respondents also did not know that it applies to sample sums as well as means, or that it bears on many common techniques. [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-sums|Zhang 2023]] *(abstract-checked)* The approximation also needs a large enough sample, which the tutorial literature often summarises as about 30 or more. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-caution-rules|Appraisal: Mascha 2018]]

**Four inputs set the sample size.** Sample-size calculation for comparing groups needs the significance level, the type II error rate, the effect of interest and the expected variability of the outcome. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-inputs|Mascha 2018]] *(abstract-checked)* The required sample rises with greater variability and higher power, and falls as the difference to be detected grows. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-direction|Mascha 2018]] *(abstract-checked)* Underpowered or poorly planned studies raise ethical concerns, and clinical significance matters more than statistical significance. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-ethics|Mascha 2018]] *(abstract-checked)*

**Low power also corrupts what is significant.** A low-powered study is less likely to detect a true effect, and it also makes a significant result less likely to reflect a true effect. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-two-costs|Button 2013]] *(abstract-checked)* The same logic appears in the argument that the probability a claimed finding is true depends on prior odds, study power, the number of relationships tested and bias, not on the p value alone. [[P16060722 Ioannidis 2005 Why most findings are false#^p16060722-probability|Ioannidis 2005]] Small studies, small effects, many tested hypotheses and flexible designs are the settings in which false positives are likeliest. [[P16060722 Ioannidis 2005 Why most findings are false#^p16060722-conditions|Ioannidis 2005]]

**Consequences for published effect sizes.** Button and colleagues report that average power in neuroscience is very low, with overestimated effect sizes and poor reproducibility as consequences. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-neuro|Button 2013]] *(abstract-checked)* A registered report across 87 meta-analyses in ecology and evolutionary biology found average power of 15% and effects exaggerated about four-fold (Type M error rate 4.4). [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-power|Yang 2023]] *(abstract-checked)* Publication bias overestimated meta-analytic means by at least 0.12 standard deviations, and 66% of initially significant means became non-significant after correction. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-bias|Yang 2023]] *(abstract-checked)* It also lowered power from 23% to 15% and raised the sign-error rate from 5% to 8%. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-errors|Yang 2023]] *(abstract-checked)*

**Reading rule.** For any significant effect, ask how large the sample was relative to the variability and the effect expected, what power that implies, and how likely it is that a significant result from such a design is exaggerated; treat a small study's large effect as likely inflated. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-two-costs|Button 2013]] [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-power|Yang 2023]] [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-caution-field|Appraisal: Yang 2023]] *(abstract-checked)*

## Evidence and status

The relationships among variability, effect size, power and sample size are standard methodology and are stated consistently in the teaching sources. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-direction|Mascha 2018]] [[P28367284 Kwak 2017 Central limit theorem#^p28367284-limit|Kwak 2017]] *(abstract-checked)* The empirical evidence on low power is meta-research from neuroscience and from ecology, with model-based estimates. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-limit|Button 2013]] [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-limit|Yang 2023]] *(abstract-checked)* Both depend on assumptions about true effects and about bias, so they support the direction of the problem better than its exact size. [[P23571845 Button 2013 Power failure in neuroscience#^p23571845-caution-assumed-effects|Appraisal: Button 2013]] [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-caution-field|Appraisal: Yang 2023]]

## Uncertainties

- The power of typical psychiatric and neuroimaging studies is not estimated by the sources held here, so transfer from neuroscience and ecology is by analogy. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-caution-field|Appraisal: Yang 2023]]
- The survey of misconceptions gives no sample size in its abstract, so how common each error is remains unknown. [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-caution-survey|Appraisal: Zhang 2023]]
- The common named distributions beyond the normal, and the derivation and use of the standard error of the mean (the textbook gives only its notation and defers the rest), are not covered by the sources held here. [[F143 OpenStax Measures of the spread of the data#^f143-limit|OpenStax: measures of spread]]
- The "about 30" rule of thumb is a convention and depends on how skewed the data are. [[P29346210 Mascha 2018 Significance errors power and sample size#^p29346210-caution-rules|Appraisal: Mascha 2018]]

## Recent research

- **2023 · Registered report of meta-analyses (BMC Biology).** Publication bias and low power together produced exaggerated effects across 87 meta-analyses in ecology and evolution, quantifying Type M and Type S errors. [[P37013585 Yang 2023 Publication bias power and Type M errors#^p37013585-errors|Yang 2023]] *(abstract-checked)*
- **2023 · Survey and tutorial (Psychological Methods).** Researchers commonly misread the central limit theorem as a statement about raw data. [[P35286105 Zhang 2023 Thinking clearly about the central limit theorem#^p35286105-misconception|Zhang 2023]] *(abstract-checked)*

## Connections

- [[Effect sizes and uncertainty]] - the magnitude that power analysis asks about, and the reason significance alone is not size.
- [[P-values and statistical significance]] - the threshold whose meaning changes with power and prior odds.
- [[Replication and publication bias]] - low power plus selective publication is the route by which inflated effects enter the literature.
- [[Probability, conditional probability and Bayes' theorem]] - the base-rate logic that turns power into the chance that a significant finding is true.
- [[Linear models, mixed effects and latent variables]] - models whose standard errors, and therefore power, depend on how variance is partitioned.

**Cross-domain connection (curation).** Power links statistics to the credibility of every other domain in the library: a pharmacology effect, a neuroimaging correlation and a screening validity study each inherit the same arithmetic of variability, sample size and selection. [[Effect sizes and uncertainty]] [[Replication and publication bias]] [[P-values and statistical significance]]

## Detailed lesson

- [[Lesson - Distributions, variance and statistical power]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]]
