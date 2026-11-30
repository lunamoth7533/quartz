---
note_type: topic
title: "Target binding and dose-response"
description: "Affinity, efficacy and potency: what binding measurements establish and what they leave open."
content_layer: reference
concept_kind: mechanism
domain: [pharmacology]
secondary_domain: []
condition: []
source_count: 12
reviewed: 2026-11-30
up: "[[Pharmacology Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/pharmacology]
---
# Target binding and dose-response

## Definition

Affinity describes how tightly a drug binds its target; efficacy describes the response it produces once bound; potency describes how much drug is needed for a given effect. They are separate properties.

## How it works

**The target layer.** Pharmacodynamics acts through receptors, enzymes, transporters or ion channels; agonists mimic or enhance a signal while antagonists block it, and the same target appears in many tissues, which is why a drug's effects are rarely single. [[F13 NIGMS How do medicines work#^f13-targets|How do medicines work]] [[F13 NIGMS How do medicines work#^f13-agonism|How do medicines work]]

**Binding is not effect.** Binding assays measure affinity, often as a dissociation constant, and selectivity compares affinity across targets. [[F13 NIGMS How do medicines work#^f13-targets|How do medicines work]] Affinity and efficacy vary independently, so occupancy is not effect and a molecule that binds tightly may still produce a small response. [[F13 NIGMS How do medicines work#^f13-agonism|How do medicines work]] Receptor families also carry different transduction machinery: ionotropic receptors open channels directly, while metabotropic receptors act through second messengers that can modify channels and gene transcription on slower timescales. [[F04 OpenStax Communication between neurons#^f04-receptor|Communication Between Neurons]] [[F04 OpenStax Communication between neurons#^f04-metabotropic|Communication Between Neurons]]

**Dose-response.** Response increases with concentration up to a plateau, and the shape of the curve depends on efficacy and on the system's amplification. A drug with high affinity but low efficacy can act as an antagonist in the presence of an agonist.

**Partial agonism.** Partial agonists produce less than a full response at full occupancy. A partial agonist can act as an agonist when endogenous signalling is low and as an antagonist when it is high, which is how one molecule can move a system in both directions and stabilise signalling rather than maximally drive it; this profile is used deliberately in some psychotropics. [[F13 NIGMS How do medicines work#^f13-agonism|How do medicines work]] [[P31299229 Kaar 2020 Antipsychotics mechanisms#^p31299229-d2|Antipsychotics mechanisms]]

**The clinical version of the curve.** Benefit and side effects can share one target, as they do for striatal D2 blockade: D2 blockade produces both antipsychotic response and the endocrine and motor side effects that bound the usable range. That is what a therapeutic window means here - the range separating benefit from harm is bounded on both sides, and the mechanism is shared while the pathways behind each effect are not. [[P31299229 Kaar 2020 Antipsychotics mechanisms#^p31299229-d2|Antipsychotics mechanisms]] [[P31299229 Kaar 2020 Antipsychotics mechanisms#^p31299229-offtarget|Antipsychotics mechanisms]] *(abstract-checked)* The structure is documented for antipsychotics and appears in the receptor-adaptation literature for opioids and benzodiazepines, where tolerance and withdrawal shape the usable range and tolerance develops unevenly across a drug's actions. [[P25566076 Allouche 2014 Opioid receptor desensitization and tolerance#^p25566076-tolerance|Opioid receptor desensitization and tolerance]] [[P23789008 Griffin 2013 Benzodiazepine pharmacology#^p23789008-risks|Benzodiazepine pharmacology]]

**Three quantities, not one.** Receptor theory treats observed affinity (Kd, how tightly a ligand binds), intrinsic efficacy (how much stimulus a bound ligand produces, which sets the maximal response, Emax) and potency (the concentration needed for a given response, read as EC50) as related but separable quantities. [[P18253722 Ehlert 2008 Ligand-directed signalling and receptor theory#^p18253722-theory|Ehlert 2008]] *(abstract-checked)* Potency and maximal response are two disparate parameters, and the product of observed affinity and intrinsic efficacy relative to another agonist can be estimated from concentration-response curves alone. [[P18253722 Ehlert 2008 Ligand-directed signalling and receptor theory#^p18253722-parameters|Ehlert 2008]] *(abstract-checked)*

**Why partial agonism is a property of the cell as well as the drug.** One theoretical account argues that GTP strongly inhibits formation of the active receptor-G protein complex, so even the most efficacious agonists probably produce only partial activation in an intact cell, and that the maximum stimulus is proportional to the ratio of the agonist's affinity for the ground and active receptor states. [[P18253722 Ehlert 2008 Ligand-directed signalling and receptor theory#^p18253722-partial|Ehlert 2008]] *(abstract-checked)* Partial agonists, in the general framework, produce less than a full response even at full occupancy. [[F13 NIGMS How do medicines work#^f13-agonism|How do medicines work]]

**Occupancy curves: the D2 worked case.** Positron emission tomography (PET) measures the fraction of D2 receptors a drug occupies in vivo, which turns the abstract occupancy curve into a measured quantity. An early proposal placed the antipsychotic therapeutic window at 65%-80% D2 occupancy, but it rested on PET studies with fewer than 20 participants. [[P21694629 Uchida 2011 D2 occupancy and clinical effects#^p21694629-window|Uchida 2011]] *(abstract-checked)* A pooled analysis of 12 studies and 82 subjects found best-accuracy cutoffs of 77% to 78% for extrapyramidal side effects, 60% for a 25% or greater symptom reduction and 72% for a 50% or greater reduction, which the authors read as a window of 60% to 78% with a possible continuum of benefit across it. [[P21694629 Uchida 2011 D2 occupancy and clinical effects#^p21694629-cutoffs|Uchida 2011]] [[P21694629 Uchida 2011 D2 occupancy and clinical effects#^p21694629-conclusion|Uchida 2011]] *(abstract-checked)* Benefit and harm therefore share one curve on one receptor, with the harm threshold sitting above the benefit thresholds.

**Where occupancy stops predicting effect.** A dose-response meta-analysis of 110 fixed-dose studies (37,193 participants) found that extrapyramidal side-effect risk rose substantially above 75-85% D2 occupancy, except for D2 partial agonists, which had smaller odds ratios despite high occupancy. [[P37537284 Siafis 2023 Antipsychotic dose D2 occupancy and EPS#^p37537284-occupancy|Siafis 2023]] *(abstract-checked)* A PET study in 11 healthy volunteers found striatal occupancy of 70.1% and 74.1% with aripiprazole and no preferential extrastriatal binding, and its authors suggest partial agonism as the most likely reason for the low liability. [[P22237854 Takahata 2012 Aripiprazole D2 occupancy PET#^p22237854-occupancy|Takahata 2012]] [[P22237854 Takahata 2012 Aripiprazole D2 occupancy PET#^p22237854-partial|Takahata 2012]] *(abstract-checked)* Aripiprazole, brexpiprazole and cariprazine are set apart from other second-generation antipsychotics by partial agonism at D2 and D3 receptors, with brexpiprazole having weaker intrinsic D2 activity. [[P32246399 Keks 2020 Tolerability of dopamine partial agonists#^p32246399-pharmacology|Keks 2020]] *(abstract-checked)* So the same occupancy figure can carry a different clinical meaning depending on the drug's intrinsic efficacy.

**Time course matters as much as concentration.** Antidepressant effects emerge over weeks even though monoamine changes occur within hours, which is why dose-response reasoning about the acute target does not predict the clinical timeline; the field explains the delay with downstream processing and plasticity changes. [[P28153641 Harmer 2017 How do antidepressants work#^p28153641-monoamine|How do antidepressants work]] [[P28153641 Harmer 2017 How do antidepressants work#^p28153641-plasticity|How do antidepressants work]]

**Reading rule.** Separate affinity, occupancy, functional effect, dose and outcome. This library reproduces no dosing, titration or monitoring guidance; the reference point here is the shape of the relationship rather than any number. [[F13 NIGMS How do medicines work#^f13-limit|How do medicines work]] [[P25687772 Alda 2015 Lithium pharmacology and pharmacogenetics#^p25687772-caution-monitoring|Appraisal: Lithium pharmacology and pharmacogenetics]]

## Evidence and status

Affinity and potency are among the most precise measurements in pharmacology; the mapping from these to clinical benefit is where most uncertainty lies. Binding and functional assays are in vitro or animal measurements, and clinical effect depends on exposure, target engagement in tissue, downstream adaptation and the outcome measured. [[P28153641 Harmer 2017 How do antidepressants work#^p28153641-monoamine|How do antidepressants work?]]

The D2 occupancy evidence is the best-measured link between target engagement and outcome in this note, yet the pooled PET analysis is small and limited to non-partial agonists, and the cutoffs are estimates. [[P21694629 Uchida 2011 D2 occupancy and clinical effects#^p21694629-limit|Uchida 2011]] [[P21694629 Uchida 2011 D2 occupancy and clinical effects#^p21694629-caution-cutoffs|Appraisal: Uchida 2011]] *(abstract-checked)* The Ehlert source is a theoretical review, so its account of partial activation is a model-based argument. [[P18253722 Ehlert 2008 Ligand-directed signalling and receptor theory#^p18253722-caution-model|Appraisal: Ehlert 2008]]

## Recent research

- **2023 · Systematic review and dose-response meta-analysis (Molecular psychiatry).** Extends the occupancy window from PET studies to 110 fixed-dose trials, showing extrapyramidal risk rising above 75-85% D2 occupancy with D2 partial agonists as the exception. [[P37537284 Siafis 2023 Antipsychotic dose D2 occupancy and EPS#^p37537284-occupancy|Siafis 2023]] *(abstract-checked)*

## Connections

This note extends [[Pharmacodynamics and receptors]] and is used in [[Antipsychotic mechanisms]] and [[Antidepressant mechanisms]].

## Uncertainties

- Two drugs with similar binding profiles can differ clinically because of metabolites, kinetics and off-target actions.
- Occupancy in the dose-response meta-analysis was estimated from dose rather than measured, and the abstract does not test partial agonism as the cause of the smaller risk. [[P37537284 Siafis 2023 Antipsychotic dose D2 occupancy and EPS#^p37537284-caution-estimated|Appraisal: Siafis 2023]]
- Whether occupancy bands apply beyond young adults with schizophrenia, or to partial agonists, is not settled by the sources here. [[P21694629 Uchida 2011 D2 occupancy and clinical effects#^p21694629-limit|Uchida 2011]] *(abstract-checked)*

## Detailed lesson

- [[Lesson - Target binding and dose-response]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 16 - Pharmacology|Pharmacology]]
