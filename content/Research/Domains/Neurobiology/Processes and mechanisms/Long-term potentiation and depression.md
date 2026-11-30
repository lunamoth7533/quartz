---
note_type: topic
title: "Long-term potentiation and depression"
domain: [neurobiology]
condition: []
source_count: 2
up: "[[Neurobiology Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/domain/neurobiology]
content_layer: reference
concept_kind: mechanism
description: "LTP and LTD as the cellular model of lasting synaptic change: induction rules, timing dependence, metaplasticity and the translation boundary."
secondary_domain: [computational-brain-theories]
reviewed: 2026-09-27
---

# Long-term potentiation and depression

**Definition.** Long-term potentiation (LTP) and long-term depression (LTD) are activity-dependent changes in synaptic strength that persist beyond the stimulation that induced them. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-definition|Long-term potentiation and long-term depression]]

## Supported claims

- LTP is defined as a persistent increase in synaptic strength and LTD as the complementary decrease; both are treated as cellular models of learning-related change. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-definition|P21779718]]
- The properties that matter for a memory mechanism are longevity, input specificity and associativity, so one synapse can change without its neighbours changing. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-properties|P21779718]]
- Induction polarity depends on calcium entry and on the balance of kinases and phosphatases; persistent activation recruits gene expression and new protein synthesis. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-mechanism|P21779718]]
- Spike timing within roughly 50 milliseconds sets the direction: presynaptic-then-postsynaptic favours LTP and the reverse order favours LTD. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-timing|P21779718]]
- Metaplasticity means previous activity changes how a synapse responds to later plasticity protocols. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-metaplasticity|P21779718]]
- Human non-invasive stimulation produces LTP-like or LTD-like changes, but the review says their defining features still need to be shown, so human learning claims outrun the evidence. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-translation|P21779718]]
- The most detailed mechanisms come from reduced animal preparations, so a synaptic change is evidence about a mechanism rather than proof about a person's learning. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-caution-inference|Appraisal: P21779718]]

## How it works

**The definitions and their properties.** Long-term potentiation (LTP) is an activity-dependent, persistent increase in synaptic strength, and long-term depression (LTD) is its complementary decrease. Three properties are treated as defining, and LTP shows them in the classical hippocampal preparations: it is long-lasting, outlasting the inducing stimulus; it is input-specific, confined to inputs that were active rather than spread to the whole cell; and it is associative, requiring coincident activity in the relevant presynaptic and postsynaptic elements. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-definition|Long-term potentiation and depression]] [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-properties|Long-term potentiation and depression]]

**The induction switch.** Whether a synapse potentiates or depresses follows from postsynaptic calcium entry and the resulting balance of kinase and phosphatase activity: modest, brief calcium favours depression while larger, sustained calcium favours potentiation. Enduring forms require gene expression and protein synthesis as well, which is what distinguishes a persistent change from a transient facilitation; the review therefore treats early and late phases as mechanistically different, not as one process at two intensities. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-mechanism|Long-term potentiation and depression]]

**The timing rule.** Presynaptic spiking followed by postsynaptic spiking within roughly fifty milliseconds favours potentiation, while the reverse order favours depression. That ordering rule is why spike-timing protocols are used as a laboratory tool for writing changes into specific pathways, and it is also the cleanest evidence that the direction of change is information about coincidence timing rather than about activity quantity. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-timing|Long-term potentiation and depression]]

**Metaplasticity.** Previous activity changes how a synapse responds to later plasticity, so the same stimulation protocol can produce different outcomes depending on history - it can potentiate a naive synapse and depress one that has recently been activated. Metaplasticity is the reason a plasticity result is meaningless without its history, it complicates any attempt to read 'how much plasticity' off a single measurement, and it is one reason a simple 'strengthening = learning' reading fails. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-metaplasticity|Long-term potentiation and depression]]

**Systems context.** Neuromodulators reconfigure which synapses are plastic at a given moment, so plasticity rules established in a slice may not predict behaviour in an intact, modulated circuit. [[P23040802 Marder 2012 Neuromodulation#^p23040802-state|Neuromodulation]]

**What the model is and is not.** Mechanisms come mainly from reduced animal preparations - slices and animals - and human non-invasive protocols produce changes described as LTP-like that have not demonstrated the defining features of the cellular phenomenon, so they are not measurements of LTP in a person. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-translation|Long-term potentiation and depression]] The review's own caution is the important one: LTP and LTD are the dominant cellular model of learning-related change, not a measurement of learning, and a synaptic change in a slice constrains but does not determine what a behaving animal or person learns. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-caution-inference|Appraisal: Long-term potentiation and depression]]

**Reading rule.** Ask three questions of any plasticity claim: which preparation, which protocol, and which timescale. Answers that specify only 'plasticity' hide all three. [[P21779718 Bliss 2011 Long-term potentiation and depression#^p21779718-limit|Long-term potentiation and depression]]

**Cross-domain connection (curation).** LTP and LTD are the synaptic-plasticity substrate the computational-brain-theories domain refers to when it describes learning rules; a formal model's update rule is an abstraction of what this article describes biologically, and reading them together makes both limits explicit. [[Reinforcement learning]] [[Synapses and plasticity]]

## Limitation or common misconception

The evidence base for mechanisms is largely animal tissue; LTP and LTD are models of learning-related change, not measurements of memory in a person.

## Connections

- [[Synapses and plasticity]] - the broader frame: this note covers the lasting end of the three timescales of synaptic change set out there, where protein synthesis is required.
- [[Synaptic signalling model]] - the baseline transmission steps whose strength LTP and LTD change, and a reminder that the stepwise model omits neuromodulation, which reshapes plasticity here.
- [[Memory processes]] - the behavioural target of the analogy: LTP and LTD are the dominant cellular model of lasting change, but encoding and recall are measured at a different level.
- [[Learning and conditioning]] - the behavioural paradigms plasticity is invoked to explain; the inference from a synaptic change to a learned behaviour is the translation boundary described here.
- [[Short-term synaptic plasticity]] - the contrasting timescale: residual calcium and vesicle availability change release for milliseconds to seconds, whereas persistence and protein synthesis mark the changes here.
- [[Epigenetic chromatin remodelling in neurons]] - mechanism behind: activity-dependent transcription and chromatin change that support long-lasting synaptic modification.
- [[Receptor trafficking, desensitisation and biased agonism]] - AMPA receptor trafficking as the postsynaptic expression of LTP and LTD.
- [[Repetitive transcranial magnetic stimulation and theta-burst protocols]] - stimulation effects are proposed to act through synaptic plasticity of this kind, though the evidence is indirect.

## Study question

What would it take to show that an LTP-like change measured in a human brain is actually the mechanism of a specific memory?

## Detailed lesson

- [[Lesson - Long-term potentiation and depression]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 06 - Neurobiology|Neurobiology]]
