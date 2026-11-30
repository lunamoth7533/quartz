---
note_type: topic
title: "Evidence types and causal inference"
domain: [research-literacy]
condition: []
source_count: 6
up: "[[Research Methods and Measurement Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/domain/research-literacy]
content_layer: reference
concept_kind: framework
description: "Design-claim matching: what randomised, observational and qualitative designs can support, and the reporting standards that make appraisal possible."
secondary_domain: []
reviewed: 2026-09-25
---

# Evidence types and causal inference

**Definition.** Research designs differ in what they can support: description of what co-occurs, prediction, or a causal claim. [[F09 Noba Research designs#^f09-designs|Research Designs]]

## Supported claims

- Observational designs describe what co-occurs; experiments that manipulate a variable can support causal inference. [[F09 Noba Research designs#^f09-designs|Research Designs]]
- Correlation does not establish direction or rule out a third explanation. [[F09 Noba Research designs#^f09-correlation|Research Designs]]
- Component analyses add detail to average effects across trials but do not establish what will help one person. [[P39701638 Ostinelli 2025 Comparative interventions for ADHD#^p39701638-caution-absence|Appraisal: Comparative efficacy of ADHD interventions in adults]]

## How it works

**Description, association, prediction, causation, mechanism.** The same dataset can support different claims, and the vocabulary is what keeps them apart. An association describes co-occurrence in a sample; a prediction claim is about how well a quantity can be forecast in a new sample; a causal claim is about what would change if the exposure changed; and a mechanistic claim is about the process connecting them. Each requires different evidence, and most reporting collapses them. [[F09 Noba Research designs#^f09-designs|Research Designs]] [[P29844615 Schaid 2018 Fine-mapping#^p29844615-problem|Fine-mapping]]

**Why randomisation matters.** Randomised experiments support causal inference about the intervention because assignment breaks the link between treatment and confounders, provided assignment and control are sound: confounding and selection effects distort comparisons, and random assignment addresses the confounders that are measured and unmeasured alike. [[F09 Noba Research designs#^f09-designs|Research designs]] [[F09 Noba Research designs#^f09-confounds|Research designs]]

**Randomisation is one route, not the only one.** Observational designs describe what co-occurs - associations whose causal status must be argued separately - and they can still constrain causal claims when the design approximates an experiment: a natural experiment, an instrumental variable, or a well-specified longitudinal model. [[F09 Noba Research designs#^f09-designs|Research Designs]] Reporting standards exist so that readers can judge whether the approximation holds: STROBE specifies what a cohort, case-control or cross-sectional study should report so readers can judge selection and analysis, with the explicit caveat that reporting quality is not study quality - a fully reported study can still be biased. [[P17941715 Vandenbroucke 2007 STROBE#^p17941715-purpose|STROBE]] [[P17941715 Vandenbroucke 2007 STROBE#^p17941715-limits|STROBE]] *(abstract-checked)*

**Association is not causation.** Correlation between two variables does not establish direction, and a third variable can produce the association. That is a statement about inference, not about the strength of the correlation. [[F09 Noba Research designs#^f09-correlation|Research designs]]

**The probability that a claim is true depends on the whole field.** The p-value is not the probability that a hypothesis is true: the probability a finding is real depends additionally on prior odds, power, the number of tested relationships and bias, which together determine how much a single significant result should move a reader's belief. Small studies with flexible designs in fields with many tested hypotheses are the least informative. That is a claim about inference in aggregate, not an accusation about any one paper. [[P16060722 Ioannidis 2005 Why most findings are false#^p16060722-probability|Why most published research findings are false]]

**Absence of evidence is not evidence of absence.** When a component analysis finds no effect on an outcome, the correct reading is that the average effect on that outcome was not detectable in those trials - as the ADHD intervention review states when it notes that missing evidence for an outcome is not evidence of no benefit. The reverse error, treating a null subgroup contrast as proof of equivalence, is equally common. [[P39701638 Ostinelli 2025 Comparative interventions for ADHD#^p39701638-caution-absence|Appraisal: Comparative interventions for ADHD]] [[P29566425 Lopez 2018 Cognitive behavioural interventions for ADHD#^p29566425-certainty|Cognitive behavioural interventions for ADHD]]

**Reading rule.** For any claim, identify the type of claim first, then the design that could support it, then whether that design was used. The same sentence can be defensible as description and indefensible as causation. [[F09 Noba Research designs#^f09-correlation|Research Designs]] [[F09 Noba Research designs#^f09-confounds|Research Designs]]

**Cross-domain connection (curation).** Every condition-domain evidence review in this library inherits this article's vocabulary - a statement about "association" versus "causation" versus "mechanism" in a bipolar, ADHD or autism article only carries the force that this domain's rules assign to it. [[Bipolar I episodes and course]] [[ADHD medication evidence]]

## Limitation or common misconception

A design hierarchy is a starting point rather than a verdict: a well-run cohort can beat a small flawed trial.

## Connections

- [[Bias and confounding]] - names the specific threats (confounding, selection, reporting) that decide whether a given design can support the claim made from it.
- [[Reading a study and matching populations]] - the practical checklist that follows design: who was enrolled, what the comparator was and whether the sample matches the question.
- [[Reviews, guidelines and preprints]] - the synthesis layer; reviews and guidelines grade bodies of evidence by the same design-claim logic, adding certainty ratings and value judgements.
- [[Causality and counterfactuals]] - states what a causal claim asserts; this note then asks which designs can approximate the counterfactual comparison it requires.
- [[Observational designs]] - cohort, case-control and cross-sectional designs in detail, with the characteristic biases that limit how far each can support a causal reading.
- [[Structural causal models and do-calculus]] - formal statement of what interventions and identification require.
- [[Tinbergen's four questions]] - sorts mechanism, function and history claims by the evidence each needs.
- [[Limits of evolutionary just-so stories]] - tested in: which kinds of evidence can and cannot support a claim about evolved function.

## Study question

Take a headline claim about a condition and write down which design produced it and what causal step is still missing.

## Detailed lesson

- [[Lesson - Evidence types and causal inference]] - full lesson with a plain-language model, worked example, misconceptions, source boundaries and practice questions.
- Module: [[Module 03 - Research Methods and Evidence Literacy|Research Methods and Evidence Literacy]]
