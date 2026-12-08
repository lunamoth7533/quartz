---
note_type: topic
title: "Single-cell transcriptomics and developmental timing"
description: "How single-cell and single-nucleus RNA sequencing of developing and adult human brain is used to map risk genes to cell types and developmental windows, and where the method stops."
content_layer: reference
concept_kind: method
domain: [genetics-neurodevelopment]
secondary_domain: [neurobiology]
condition: [autism]
source_count: 5
reviewed: 2026-11-30
up: "[[Genetics and Neurodevelopment Map]]"
cssclasses: [research-topic]
tags: [research/topic, research/reference, research/domain/genetics, research/condition/autism]
---
# Single-cell transcriptomics and developmental timing

## Definition

Single-cell and single-nucleus RNA sequencing measure gene expression in individual cells or nuclei, allowing catalogues of cell types across brain regions and ages. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-atlas|Velmeshev 2023]] *(abstract-checked)* Intersected with lists of genetic risk genes, such catalogues are used to ask in which cell types and at which developmental stages risk genes are most active. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-risk|Velmeshev 2023]] *(abstract-checked)*

## How it works

**Building the reference.** One atlas combined more than 700,000 single-nucleus RNA profiles from 106 prenatal and postnatal donors and described lineage-specific programmes for excitatory neuron subtypes, interneurons, glia and vasculature. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-atlas|Velmeshev 2023]] *(abstract-checked)* Chromatin accessibility data from nuclei added enhancer networks and the transcription factors controlling lineage commitment. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-atlas|Velmeshev 2023]] *(abstract-checked)* A separate integration of several datasets reached 393,060 developing human brain cells. [[P39363111 Kim 2024 Single-cell atlas of disorder genes#^p39363111-atlas|Kim 2024]] *(abstract-checked)*

**Mapping risk genes to cell types and stages.** The atlas intersection identified the cortical cell types and lineages most vulnerable to genetic risk, especially in autism. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-risk|Velmeshev 2023]] *(abstract-checked)* In the integrated atlas, disorder risk genes, autism genes among them, showed distinct temporal expression patterns across neuronal and glial lineages. [[P39363111 Kim 2024 Single-cell atlas of disorder genes#^p39363111-atlas|Kim 2024]] *(abstract-checked)* Fetal cell types were enriched for neuronal-disorder associations, which the authors read as a prenatal influence. [[P39363111 Kim 2024 Single-cell atlas of disorder genes#^p39363111-lineages|Kim 2024]] *(abstract-checked)*

**The mid-fetal autism result.** Before single-cell data, coexpression networks built around nine high-confidence autism genes in regional brain expression data showed that an independent probable-autism gene set converged in layer 5/6 cortical projection neurons at midfetal stages. [[P24267886 Willsey 2013 Midfetal projection neurons in autism#^p24267886-method|Willsey 2013]] [[P24267886 Willsey 2013 Midfetal projection neurons in autism#^p24267886-converge|Willsey 2013]] *(abstract-checked)* The authors offered it as guidance on when, where and in which cell types to study the genes. [[P24267886 Willsey 2013 Midfetal projection neurons in autism#^p24267886-use|Willsey 2013]] *(abstract-checked)*

**Copy number variants and developmental windows.** Applying the approach to genes in 127 neurodevelopmental CNVs gave groups expressed in early fetal developing neurons (synaptic signalling) and radial glia (cell cycle). [[P40469813 Malwade 2025 CNV cell types and developmental periods#^p40469813-groups|Malwade 2025]] *(abstract-checked)* After birth, expression of both groups was enriched in intratelencephalic neurons. [[P40469813 Malwade 2025 CNV cell types and developmental periods#^p40469813-postnatal|Malwade 2025]] *(abstract-checked)*

**Cell types in the autistic adult brain.** Single-nucleus sequencing of postmortem autism cortex found changes mostly specific to cell types, most prominently callosal-projecting neurons, superficial-layer interneurons and reactive glial states. [[P38781372 Wamsley 2024 Single-cell genomics of autism cortex#^p38781372-celltype|Wamsley 2024]] [[P38781372 Wamsley 2024 Single-cell genomics of autism cortex#^p38781372-glia|Wamsley 2024]] *(abstract-checked)* Gene regulatory network drivers altered in autism, and their targets, were enriched for rare and common risk variants. [[P38781372 Wamsley 2024 Single-cell genomics of autism cortex#^p38781372-risk|Wamsley 2024]] *(abstract-checked)*

**Sex-related programmes.** Lineage-specific programmes up-regulated in female cells were especially enriched for autism risk genes. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-sex|Velmeshev 2023]] *(abstract-checked)*

**Limits of the method.** Enrichment of risk genes in a lineage shows preferential expression there, not that disease arises in that lineage. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-caution-overlap|Appraisal: Velmeshev 2023]] Merging datasets can introduce batch and sampling differences that mimic developmental change. [[P39363111 Kim 2024 Single-cell atlas of disorder genes#^p39363111-caution-integration|Appraisal: Kim 2024]] Postmortem transcriptomes are snapshots at death and cannot show cause. [[P38781372 Wamsley 2024 Single-cell genomics of autism cortex#^p38781372-caution-snapshot|Appraisal: Wamsley 2024]]

**Reading rule.** Treat a cell-type or stage assignment as a hypothesis about where to look, and check which risk gene list, which atlas and which ages were used. [[P24267886 Willsey 2013 Midfetal projection neurons in autism#^p24267886-caution-inference|Appraisal: Willsey 2013]]

## Evidence and status

The convergence of autism risk genes on developing excitatory neurons is supported across a 2013 network study and 2023-2024 single-cell atlases, with differing methods. [[P24267886 Willsey 2013 Midfetal projection neurons in autism#^p24267886-converge|Willsey 2013]] [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-risk|Velmeshev 2023]] *(abstract-checked)* Atlas sizes are large (hundreds of thousands of nuclei), but the donor counts, ages and ancestry vary and are not always given in the abstracts. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-limit|Velmeshev 2023]] [[P39363111 Kim 2024 Single-cell atlas of disorder genes#^p39363111-limit|Kim 2024]] *(abstract-checked)*

## Uncertainties

- Early fetal human tissue is scarce, so earliest windows are sparsely sampled.
- Expression of a gene in a cell type does not equal functional dosage sensitivity there. [[P40469813 Malwade 2025 CNV cell types and developmental periods#^p40469813-caution-dosage|Appraisal: Malwade 2025]]
- Cell-type results for autism may differ by risk gene list, such as rare-variant versus common-variant sets. [[P38781372 Wamsley 2024 Single-cell genomics of autism cortex#^p38781372-risk|Wamsley 2024]] *(abstract-checked)*

## Recent research

- **2023 · Single-nucleus atlas (Science).** Links prenatal and postnatal cortical lineages to autism risk, including female-biased programmes. [[P37824647 Velmeshev 2023 Single-cell prenatal and postnatal cortex#^p37824647-sex|Velmeshev 2023]] *(abstract-checked)*
- **2024 · Integrated single-cell atlas (Experimental & molecular medicine).** Shows stage-specific expression of disorder risk genes across lineages. [[P39363111 Kim 2024 Single-cell atlas of disorder genes#^p39363111-lineages|Kim 2024]] *(abstract-checked)*
- **2024 · Postmortem single-nucleus study (Science).** Finds cell-type-specific regulatory changes in autism cortex. [[P38781372 Wamsley 2024 Single-cell genomics of autism cortex#^p38781372-celltype|Wamsley 2024]] *(abstract-checked)*
- **2025 · Integrative analysis (Biological psychiatry global open science).** Assigns CNV genes to early fetal cell types. [[P40469813 Malwade 2025 CNV cell types and developmental periods#^p40469813-groups|Malwade 2025]] *(abstract-checked)*

## Connections

- [[Neurogenesis and migration]] - the developmental process that generates the progenitors and neurons these atlases catalogue.
- [[Sensitive periods]] - timing frame: expression windows are candidate periods of sensitivity, not proof of them.
- [[Copy number variants and synaptic gene networks]] - tested in this method: CNV genes placed in fetal cell types.
- [[Autism genetics and rare variants]] - supplies the risk gene lists that are mapped onto cell types.
- [[Cross-disorder genetic pleiotropy]] - pleiotropic genes show brain expression from the second trimester, a timing claim this method refines.

**Cross-domain connection (curation).** The method joins human genetics to developmental neurobiology: risk lists from sequencing are read against cell-type maps from the neuroscience of the cortex. [[Axon guidance and synaptogenesis]] [[Common and rare variants]]

## Detailed lesson

- [[Lesson - Single-cell transcriptomics and developmental timing]] - full lesson with a plain-language model, worked example, common confusions, source boundaries and practice questions.
- Module: [[Module 05 - Genetics and Neurodevelopment|Genetics and Neurodevelopment]]
