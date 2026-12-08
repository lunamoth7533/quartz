---
note_type: lesson
title: "Single-cell transcriptomics and developmental timing"
module: "m05"
module_title: "Genetics and Neurodevelopment"
lesson_order: 14
domain: [genetics-neurodevelopment]
condition: [autism]
prerequisites: ["Neurogenesis and migration"]
sources: ["P24267886", "P37824647", "P40469813", "P39363111", "P38781372"]
source_count: 5
question_count: 3
word_count: 700
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m05]
---

# Single-cell transcriptomics and developmental timing

> **Path:** [[Learning Path]] → [[Module 05 - Genetics and Neurodevelopment|Genetics and Neurodevelopment]] → lesson 14 of 14
> **Prerequisites:** [[Lesson - Neurogenesis and migration|Neurogenesis and migration]]
> **Navigation:** ← [[Lesson - Cross-disorder genetic pleiotropy|Cross-disorder genetic pleiotropy]] · **Single-cell transcriptomics and developmental timing** · [[Module 06 - Neurobiology|Next module: Neurobiology]] →

**Module.** M05 Genetics and Neurodevelopment · **Topic.** [[Single-cell transcriptomics and developmental timing]]

## Why this matters

Genetic studies produce lists of risk genes, but a list does not say where in the brain, or when in life, those genes matter. Single-cell methods are the main way researchers try to answer that, and reading their claims well means knowing what "enriched in a cell type" does and does not mean.

## The core model

Single-nucleus RNA sequencing reads which genes are active in each nucleus. One atlas used more than 700,000 profiles from 106 prenatal and postnatal donors to describe programmes for excitatory neuron subtypes, interneurons, glia and vasculature. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-atlas|Velmeshev 2023]]

Researchers then overlay genetic risk genes on these programmes. For autism, this identified cortical cell types and lineages most vulnerable to genetic risk. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-risk|Velmeshev 2023]] A separate atlas of 393,060 developing brain cells found stage-specific expression of disorder risk genes across neuronal and glial lineages. [[P39363111 Kim 2024 Single-cell atlas of disorder genes#^p39363111-atlas|Kim 2024]]

The idea predates single-cell data. A 2013 network study used nine high-confidence autism genes as seeds and found that independent probable autism genes converged in layer 5/6 cortical projection neurons at midfetal stages. [[P24267886 Willsey 2013 Midfetal projection neurons in autism#^p24267886-converge|Willsey 2013]]

The approach also applies to rare structural variants. Genes in 127 neurodevelopmental CNVs sorted into groups expressed in early fetal developing neurons or in radial glia. [[P40469813 Malwade 2025 CNV cell types and developmental periods#^p40469813-groups|Malwade 2025]]

The adult brain can be profiled too. Postmortem autism cortex showed mostly cell-type-specific changes, including in callosal-projecting neurons and superficial interneurons. [[P38781372 Wamsley 2024 Single-cell genomics of autism cortex#^p38781372-celltype|Wamsley 2024]]

## Worked example (hypothetical)

This scenario is invented for practice. A team has a list of 50 genes tied to a developmental disorder. Using a fetal cortex atlas, it finds that 35 of them are more strongly expressed in one early neuron type than expected by chance. The team writes that the disorder begins in that cell type at that stage. A careful reader notes three steps are missing: that the list is representative, that the atlas samples that stage and cell type well, and that perturbing those cells produces relevant effects. What the result supports is a hypothesis about where to test next.

## Common confusions

- "Enriched in a cell type means the disease starts there." Enrichment shows preferential expression, not where disruption causes disease. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-caution-overlap|Appraisal: Velmeshev 2023]]
- "Postmortem cell changes show causes." They are snapshots at death. [[P38781372 Wamsley 2024 Single-cell genomics of autism cortex#^p38781372-caution-snapshot|Appraisal: Wamsley 2024]]
- "A larger merged atlas is always more reliable." Merging can introduce batch differences that look like development. [[P39363111 Kim 2024 Single-cell atlas of disorder genes#^p39363111-caution-integration|Appraisal: Kim 2024]]

## What the sources do not establish

They do not show that disruption in a given cell type at a given stage causes any disorder, and they cannot say anything about an individual. The 2013 network result was inferred from regional expression data, not single cells. [[P24267886 Willsey 2013 Midfetal projection neurons in autism#^p24267886-caution-inference|Appraisal: Willsey 2013]] The CNV timing result maps expression of whole intervals, not tested dosage effects. [[P40469813 Malwade 2025 CNV cell types and developmental periods#^p40469813-caution-dosage|Appraisal: Malwade 2025]]

## Check yourself

1. What does it mean to say that risk genes are enriched in midfetal projection neurons?
2. Why is a postmortem single-nucleus study poor evidence of cause?
3. Why might merging several single-cell datasets mislead about timing?

## Answer notes

1. The genes are expressed there more than expected from a background; it nominates a place and time to test, not a proven site of disease.
2. It captures one moment after death and cannot separate drivers of autism from consequences or from other factors.
3. Differences in sampling, region and processing between datasets can resemble change across development.

## Next steps

- Return to [[Lesson - Neurogenesis and migration]] for the developmental events that these atlases catalogue.
- See [[Lesson - Copy number variants and synaptic gene networks]] for the rare-variant genes mapped here.
