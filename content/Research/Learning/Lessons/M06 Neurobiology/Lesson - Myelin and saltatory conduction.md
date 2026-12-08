---
note_type: lesson
title: "Myelin and saltatory conduction"
module: "m06"
module_title: "Neurobiology"
lesson_order: 10
domain: [neurobiology, neuroanatomy-systems]
condition: []
prerequisites: ["Nervous tissue and myelin", "Action potentials"]
sources: ["F02", "F03", "F75", "P30050403", "P28534438", "P31883793", "P26305015", "P38174817"]
source_count: 8
question_count: 3
word_count: 830
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m06]
---

# Myelin and saltatory conduction

> **Path:** [[Learning Path]] → [[Module 06 - Neurobiology|Neurobiology]] → lesson 10 of 21
> **Prerequisites:** [[Lesson - Nervous tissue and myelin|Nervous tissue and myelin]], [[Lesson - Action potentials|Action potentials]]
> **Navigation:** ← [[Lesson - Membrane transport and ion channels|Membrane transport and ion channels]] · **Myelin and saltatory conduction** · [[Lesson - Chemical and electrical synapses|Chemical and electrical synapses]] →

**Module.** M06 Neurobiology · **Topic.** [[Myelin and saltatory conduction]]

## Why this matters

Multiple sclerosis and other myelin-related conditions are common reference points, and imaging reports often
describe "reduced myelin signal." Reading such claims well means knowing what myelin does electrically, so a
change in conduction is not mistaken for a change in connection count. The earlier lesson on nervous tissue
covered how the sheath is built; this one covers the physics.

## The core model

A spike propagates at full strength because the membrane keeps rebuilding it as it travels.
[[F03 OpenStax The action potential#^f03-signals|The Action Potential]] Myelin changes where that rebuilding
happens. The sheath insulates each internode and lowers its membrane capacitance, so less charge is spent
charging the membrane and the local current from a spike spreads further along the axon.
[[F02 OpenStax Nervous tissue#^f02-myelin|Nervous Tissue]]
[[P30050403 Stassart 2018 The axon-myelin unit#^p30050403-capacitance|Stassart 2018]]

The spike is rebuilt only at the nodes of Ranvier, the gaps between myelinated segments, where voltage-gated
sodium channels are packed densely and help confine initiation to the node. The spike therefore appears to jump
from node to node - saltatory conduction.
[[P28534438 Ghosh 2018 Axonal cytoskeleton and node of Ranvier assembly#^p28534438-clustering|Ghosh 2018]]
[[P28534438 Ghosh 2018 Axonal cytoskeleton and node of Ranvier assembly#^p28534438-restricted|Ghosh 2018]]

The insulator is not perfectly sealed. Recordings from neocortical axons found a thin conductive space under the
myelin, so the axon behaves like two cables: fast nodal potentials run ahead of weaker waves along the internode.
[[P31883793 Cohen 2020 Saltatory conduction and the periaxonal nanocircuit#^p31883793-periaxonal|Cohen 2020]]
[[P31883793 Cohen 2020 Saltatory conduction and the periaxonal nanocircuit#^p31883793-nodal|Cohen 2020]]

Speed depends on geometry, not on myelin alone. In an auditory pathway, low-frequency axons were wider but had
shorter internodes than high-frequency axons, and they conducted faster; near the terminal, internodes shortened
and nodes widened in a way simulations showed was needed for precise timing.
[[P26305015 Ford 2015 Node and internode tuning of action potential timing#^p26305015-geometry|Ford 2015]]
[[P26305015 Ford 2015 Node and internode tuning of action potential timing#^p26305015-distal|Ford 2015]] So myelin
sets relative arrival times, not just raw speed. That geometry is built in stages: nodes mature after hearing
begins, and a late thickening of some axons shifts the internode-to-calibre ratio from about 100 to about 60.
[[P38174817 Nabel 2024 Development of myelination and axon diameter#^p38174817-ratio|Nabel 2024]]

Multiple sclerosis shows the mechanism failing: an autoimmune process damages central myelin and signalling is
disrupted, and diagnosis combines history, examination, imaging and laboratory findings because imaging changes
resembling the disease can occur without it.
[[F75 MedlinePlus Multiple sclerosis#^f75-mechanism|Multiple Sclerosis]]
[[F75 MedlinePlus Multiple sclerosis#^f75-diagnosis|Multiple Sclerosis]]

The reading rule: conduction velocity and "connectivity" are different quantities. A myelinated pathway can be
fast and sparse; a slow, unmyelinated one can carry precise timing over short distances.
[[F75 MedlinePlus Multiple sclerosis#^f75-limit|Multiple Sclerosis]]

## Worked example (hypothetical)

This scenario is invented for practice. A fictional imaging report states: "Reduced myelin signal was found in
tract X, indicating fewer connections in this pathway." Myelin loss changes conduction speed and reliability
along existing axons; it does not, by itself, mean axons are missing. A tract could have the same number of
fibres as before, each conducting more slowly because its internodes leak more charge and its spikes must be
rebuilt less efficiently.

The defensible rewrite: "reduced myelin signal in tract X is consistent with slower or less reliable conduction;
it does not by itself indicate fewer connections, which would need a separate measure of axon count."

## Common confusions

- "Losing myelin means losing connections." Demyelination changes conduction speed and reliability, not axon
  count.
- "Saltatory conduction happens continuously along the membrane." The spike is rebuilt at the nodes, where sodium
  channels cluster.
- "Wider axons and longer internodes are always faster." Auditory axons show velocity tuned by the combination of
  diameter, internode length and node size.

## What the sources do not establish

The circuit model of saltation and the evidence for tuned geometry come from animal and laboratory axons,
especially specialised auditory pathways; the sources do not show that cortical or association tracts in people
follow the same rules, or how much energy myelin saves per spike.
[[P26305015 Ford 2015 Node and internode tuning of action potential timing#^p26305015-caution-pathway|Appraisal: Ford 2015]]
[[P31883793 Cohen 2020 Saltatory conduction and the periaxonal nanocircuit#^p31883793-caution-preclinical|Appraisal: Cohen 2020]]

## Check yourself

1. Where does an action potential actually get rebuilt along a myelinated axon, and why there?
2. What does lowering internodal capacitance do to conduction?
3. Why is "reduced myelin" not the same claim as "fewer connections"?

## Answer notes

1. At the nodes of Ranvier, where dense voltage-gated sodium channels help confine initiation; the internodes
   carry the current between them.
2. Less charge is spent charging the internodal membrane, so local current spreads further and the spike travels
   faster.
3. Myelin changes conduction speed and reliability along existing axons, not how many axons are present.

## Next steps

- Continue to [[Lesson - Chemical and electrical synapses]] for what happens once a spike reaches a terminal.
- Revisit [[Demyelination and multiple sclerosis]] for the clinical picture in more depth.
