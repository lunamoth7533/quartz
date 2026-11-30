---
note_type: topic
title: "Information theory - entropy, mutual information and divergence"
description: "Shannon entropy, mutual information and Kullback-Leibler divergence, how neuroscience uses them for neural coding, surprise and free energy, and why estimating them is hard."
content_layer: reference
concept_kind: framework
domain: [mathematical-foundations]
secondary_domain: [computational-brain-theories, neurobiology]
condition: []
source_count: 8
reviewed: 2026-11-30
up: "[[Mathematical, Statistical and Complex Systems Foundations Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/mathematical-foundations]
---
# Information theory - entropy, mutual information and divergence

## Definition

Information theory supplies model-independent measures of uncertainty and dependence that apply to multivariate, non-linear data without assuming how the data are structured. [[P30211307 Timme 2018 Information theory tutorial#^p30211307-properties|Timme 2018]] *(abstract-checked)* Entropy measures information that stays hidden because of an observer's limitations, mutual information measures how much a response tells about a stimulus, and Kullback-Leibler divergence measures how far one belief distribution lies from another. [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-observer|Fagerholm 2023]] [[P34211385 Zbili 2021 Estimating entropy by compression#^p34211385-compression|Zbili 2021]] [[P31530143 Zenon 2019 Pupil and information gain#^p31530143-kl|Zénon 2019]] *(abstract-checked)*

## How it works

**The formal quantity.** Shannon entropy is H = -Σ p log2 p over the probabilities of the possible messages or states, measured in bits, and has the same form as Gibbs entropy in physics. [[F144 SEP Information#^f144-entropy|SEP: Information]] It is largest when every outcome is equally probable. [[F144 SEP Information#^f144-maximum|SEP: Information]] The information carried by one outcome is -log p, so a certain outcome carries none, a rarer one carries more, and the amounts for unrelated outcomes add; entropy is the probability-weighted average of this quantity. [[F144 SEP Information#^f144-surprisal|SEP: Information]] [[F144 SEP Information#^f144-entropy|SEP: Information]]

**Entropy depends on the observer.** Entropy is not only a property of a system but of a system together with an observer, because it counts what the observer cannot distinguish; toy models of binary-state neurons show this through the difference between micro- and macrostates. [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-observer|Fagerholm 2023]] *(abstract-checked)* When imaging resolution acts as coarse graining, entropy in these models rises over time in line with the second law of thermodynamics. [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-coarse|Fagerholm 2023]] *(abstract-checked)* The practical consequence is that a value from one method, sampling rate or binning scheme is not directly comparable with one from another. [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-caution-observer|Appraisal: Fagerholm 2023]]

**Entropy in neural coding.** For spike patterns, entropy quantifies variability and information content: stereotypy within coordinated multi-neuron patterns lowers entropy by improving reliability, while variability raises entropy and capacity, so cortical signalling balances robustness against flexibility. [[P39593911 Luczak 2024 Entropy of spike patterns#^p39593911-balance|Luczak 2024]] *(abstract-checked)* Mutual information extends the idea to dependence between variables, for example between a stimulus and the responses it evokes. [[P34211385 Zbili 2021 Estimating entropy by compression#^p34211385-compression|Zbili 2021]] *(abstract-checked)*

**Divergence and surprise.** One proposal reads pupil dilation across many cognitive processes as the brain updating its internal model, with the size of the update quantified as the Kullback-Leibler divergence between prior and posterior beliefs. [[P31530143 Zenon 2019 Pupil and information gain#^p31530143-kl|Zénon 2019]] *(abstract-checked)* The free-energy principle uses a related quantity, proposing that action, perception and learning minimise a single measure related to surprise and prediction error. [[P20068583 Friston 2010 Free-energy principle#^p20068583-claim|Friston 2010]] *(abstract-checked)*

**Entropy as a brain-state index.** The entropic brain hypothesis states that, between limits beyond which consciousness may be lost, how entropic spontaneous activity is tracks the informational richness of conscious states, and its author reports increasing support for raised entropy under psychedelics. [[P29548884 Carhart-Harris 2018 Entropic brain revisited#^p29548884-claim|Carhart-Harris 2018]] *(abstract-checked)*

**Estimation is the hard part.** Entropy and mutual information calculated from limited recordings are highly prone to sampling bias, which the authors of one methods paper call a sampling disaster. [[P34211385 Zbili 2021 Estimating entropy by compression#^p34211385-sampling|Zbili 2021]] *(abstract-checked)* For high-dimensional spike data the curse of dimensionality makes it worse, and remedies include dimensionality reduction, better estimators, sparse codes and machine learning. [[P39593911 Luczak 2024 Entropy of spike patterns#^p39593911-estimation|Luczak 2024]] *(abstract-checked)* A tutorial treats binning, data quantity, bias and significance testing as part of the method, not as afterthoughts. [[P30211307 Timme 2018 Information theory tutorial#^p30211307-practical|Timme 2018]] *(abstract-checked)*

**Reading rule.** A number of bits is meaningful only with its estimator, binning, bias correction and sample size, and says that two things are dependent, not why. [[P30211307 Timme 2018 Information theory tutorial#^p30211307-practical|Timme 2018]] [[P30211307 Timme 2018 Information theory tutorial#^p30211307-caution-binning|Appraisal: Timme 2018]] *(abstract-checked)*

## Evidence and status

The mathematics is settled; the evidence concerns its application. Tutorials and primers establish how the measures behave and what they need. [[P30211307 Timme 2018 Information theory tutorial#^p30211307-limit|Timme 2018]] [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-limit|Fagerholm 2023]] *(abstract-checked)* The library's reading is that model independence is both a strength and a cost, because the returned value depends on binning and gives no mechanism. [[P30211307 Timme 2018 Information theory tutorial#^p30211307-caution-binning|Appraisal: Timme 2018]]

Theories built on the measures are weaker. The pupil proposal is matched to earlier data by simulation, not tested against rivals, and a framework able to fit many findings is hard to falsify. [[P31530143 Zenon 2019 Pupil and information gain#^p31530143-fit|Zénon 2019]] [[P31530143 Zenon 2019 Pupil and information gain#^p31530143-caution-fit|Appraisal: Zénon 2019]] *(abstract-checked)* The free-energy principle faces a similar criticism for its breadth. [[P20068583 Friston 2010 Free-energy principle#^p20068583-status|Friston 2010]] *(abstract-checked)* The entropic brain review comes from the hypothesis's originator, so its summary of support is not independent. [[P29548884 Carhart-Harris 2018 Entropic brain revisited#^p29548884-caution-measure|Appraisal: Carhart-Harris 2018]]

## Uncertainties

- Whether signal entropy computed from imaging maps onto the richness of experience is interpretive; the sources give measures, not a validated bridge. [[P29548884 Carhart-Harris 2018 Entropic brain revisited#^p29548884-caution-measure|Appraisal: Carhart-Harris 2018]]
- A compression-based estimate ranks conditions but gives no absolute bits, so it cannot be compared across laboratories. [[P34211385 Zbili 2021 Estimating entropy by compression#^p34211385-caution-relative|Appraisal: Zbili 2021]]
- How far entropy of population spike patterns can be estimated reliably remains open. [[P39593911 Luczak 2024 Entropy of spike patterns#^p39593911-caution-estimation|Appraisal: Luczak 2024]]
- The formal definitions of mutual information and Kullback-Leibler divergence are not stated by any source held here, including the encyclopedia entry used for entropy. [[F144 SEP Information#^f144-limit|SEP: Information]]
- No source collected here tests information-theoretic measures in a clinical sample of any of the library's conditions.

## Recent research

- **2023 · Primer (Neuroscience and Biobehavioral Reviews).** Frames entropy as relative to the observer and shows how coarse graining by imaging raises it, a caution for any entropy-based brain-state claim. [[P36736445 Fagerholm 2023 Primer on entropy in neuroscience#^p36736445-coarse|Fagerholm 2023]] *(abstract-checked)*
- **2024 · Review (Entropy).** Brings spike-pattern entropy together with critical dynamics and predictive coding, and sets out estimation remedies. [[P39593911 Luczak 2024 Entropy of spike patterns#^p39593911-estimation|Luczak 2024]] *(abstract-checked)*

## Connections

- [[Probability, conditional probability and Bayes' theorem]] - part of: entropy and divergence are defined on probability distributions, and divergence compares prior with posterior.
- [[Neural coding and population codes]] - measured by: mutual information and entropy quantify how much a population response carries about a stimulus.
- [[Active inference and free energy]] - tested in: the free-energy principle builds on divergence and surprise, with the status problems noted above.
- [[Bayesian inference and predictive processing]] - mechanism behind: belief updating is the quantity divergence measures.
- [[Neural oscillations]] - measured by: entropy and information measures are applied to oscillatory and imaging time series.
- [[Time series, autocorrelation and intensive longitudinal data]] - contrasts with: autocorrelation captures linear dependence in order, whereas information measures also capture non-linear dependence.

**Cross-domain connection (curation).** Information theory links the probability foundations of this domain to computational neuroscience and to psychopharmacology's brain-state ideas: the same three quantities describe a code, an update and a state, and each carries its own estimation problem. [[Neural coding and population codes]] [[Active inference and free energy]] [[Bayesian inference and predictive processing]]

## Detailed lesson

- [[Lesson - Information theory - entropy, mutual information and divergence]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 02 - Mathematical, Statistical and Complex Systems Foundations|Mathematical, Statistical and Complex Systems Foundations]]
