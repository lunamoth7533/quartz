---
note_type: lesson
title: "Polygenic scores - methods, prediction and limits"
module: "m05"
module_title: "Genetics and Neurodevelopment"
lesson_order: 6
domain: [genetics-neurodevelopment, research-methods]
condition: []
prerequisites: ["Genome-wide association studies"]
sources: ["F07", "F67", "F68", "P28686856", "P29844615", "P39843750", "P31981491", "P37198491", "P33052393"]
source_count: 9
question_count: 3
word_count: 900
cssclasses: [research-lesson]
tags: [research/lesson, research/module/m05]
---
# Polygenic scores - methods, prediction and limits

> **Path:** [[Learning Path]] → [[Module 05 - Genetics and Neurodevelopment|Genetics and Neurodevelopment]] → lesson 6 of 14
> **Prerequisites:** [[Lesson - Genome-wide association studies|Genome-wide association studies]]
> **Navigation:** ← [[Lesson - Genome-wide association studies|Genome-wide association studies]] · **Polygenic scores - methods, prediction and limits** · [[Lesson - Gene-environment interplay and epigenetics|Gene-environment interplay and epigenetics]] →

**Module.** M05 Genetics and Neurodevelopment · **Topic.** [[Polygenic scores - methods, prediction and limits]]

## Why this matters

Genetics is where population statistics are most easily mistaken for personal destiny, and also where real biology is dismissed as "just statistics". Polygenic scores sit at the centre of both errors. This lesson walks the chain from heritability to associated variants to a score, and asks at each link what kind of statement the evidence can support.

## The core model

Start with heritability. It describes how much of the variation in a trait, in a studied population, is associated with genetic differences; it is not the share of one person's trait that is genetic. [[F07 OpenStax Human genetics#^f07-heritability|Human genetics]] Genes are expressed in interaction with environment and experience, so a genotype is read differently in different conditions. [[F07 OpenStax Human genetics#^f07-expression|Human genetics]]

Next, association. A genome-wide association study tests variants across a large sample for association with a trait, without assuming which gene is involved. [[F67 NHGRI GWAS fact sheet#^f67-design|GWAS fact sheet]] Its first decade produced about ten thousand robust associations and a highly polygenic picture, with common-disease odds ratios often near 1.01. [[P28686856 Visscher 2017 10 years of GWAS discovery#^p28686856-discovery|10 years of GWAS discovery]] [[P28686856 Visscher 2017 10 years of GWAS discovery#^p28686856-polygenic|10 years of GWAS discovery]] Bipolar disorder shows the scale: 298 loci and 36 credible genes in one multi-ancestry analysis. [[P39843750 O'Connell 2025 Genomics of bipolar disorder#^p39843750-loci|O'Connell 2025]] Rare variants are the contrast, with larger single effects: autism exome sequencing found 102 risk genes. [[P31981491 Satterstrom 2020 Autism exome sequencing#^p31981491-genes|Satterstrom 2020]]

An association marks a region, not a mechanism. Finding the causal variant needs fine-mapping and functional work, and fine-mapping narrows candidates without showing what a variant does. [[P29844615 Schaid 2018 Fine-mapping#^p29844615-problem|Fine-mapping]] [[P29844615 Schaid 2018 Fine-mapping#^p29844615-limits|Fine-mapping]]

Now the score. Because single common effects are tiny, a polygenic score pools many of them into one weighted sum. Weights come from a discovery sample and are applied to genotypes in an independent sample, and accuracy depends mainly on how large the discovery sample was. [[F68 NHGRI Polygenic risk scores#^f68-definition|Polygenic risk scores]] [[P28686856 Visscher 2017 10 years of GWAS discovery#^p28686856-prs|10 years of GWAS discovery]]

The score carries its birthplace with it. Scores are population statistics whose meaning can shift across ancestry groups and study designs. [[F68 NHGRI Polygenic risk scores#^f68-limits|Polygenic risk scores]] The shift is a dial, not a switch: across 84 traits, accuracy fell with genetic distance from the training data even within one labelled ancestry. [[P37198491 Ding 2023 Polygenic score accuracy across ancestry#^p37198491-continuum|Ding 2023]]

Finally, the person. A score alone cannot establish or firmly predict a mental health diagnosis, because genes supply only part of the risk and the score captures only part of that. [[P33052393 Murray 2021 Polygenic risk scores in psychiatry#^p33052393-ceiling|Murray 2021]] Using it for one person needs calibration in a comparable population, evidence of decision benefit and a clinical pathway, which most conditions here lack. [[P28686856 Visscher 2017 10 years of GWAS discovery#^p28686856-caution-individual|Appraisal: 10 years of GWAS discovery]] Possible uses such as screening remain under investigation. [[F68 NHGRI Polygenic risk scores#^f68-use|Polygenic risk scores]]

## Worked example (hypothetical)

This scenario is invented for practice. A consumer genetics report tells someone they are in the "top 5%" for a polygenic score for a psychiatric condition. The score was built from 400,000 people of mainly one ancestry, and the customer's ancestry differs.

Trace the chain. Heritability in the discovery population says nothing about this person's share of genetic determination. The score's weights come from association results, which mark regions rather than mechanisms. Was it validated in people resembling this customer? If not, its accuracy is unknown and, given the distance effect, probably lower than advertised. What base rate does "top 5%" refer to, and was the score calibrated against it? Finally, what decision would change, and is there evidence that changing it helps?

The accurate statement: the number locates the person within a distribution built from other people, with accuracy that depends on how closely they resemble the discovery sample; it is not a personal probability or a clinical instruction. That is a claim about what a score supports, not about whether genetics matters.

## Common confusions

- "Heritability tells me how genetic my condition is." It decomposes variation in a population under particular conditions; it is not a personal measure.
- "A high score means high personal risk." Without calibration in a comparable population, rank in a distribution is not a probability, and a score captures only part of the genetic share.
- "Matching broad ancestry solves portability." Accuracy can fall continuously with genetic distance even inside one labelled ancestry group.

## What the sources do not establish

The sources establish how scores are built, why single common effects are small, and that accuracy is lost across and within ancestry groups. They do not establish a clinically validated individual-level psychiatric score, a decision threshold, or that acting on a score improves outcomes; the psychiatric review offers prospects rather than measured accuracy, and the ancestry study does not name psychiatric traits among its 84.

## Check yourself

1. Why does a polygenic score aggregate many variants rather than relying on the strongest single one?
2. Why can accuracy differ between two people who share the same broad ancestry label?
3. What three things, beyond a large discovery sample, does turning a score into individual guidance require?

## Answer notes

1. Single common variants have very small effects, often odds ratios near 1.01; pooling many gives a more informative summary, without making any one variant meaningful alone.
2. Portability tracks genetic distance from the discovery sample on a continuum, so a shared label does not guarantee similar accuracy.
3. Calibration and validation in a comparable population, evidence that acting on the score improves a decision, and a clinical pathway that can act on it.

## Next steps

- Continue to [[Lesson - Gene-environment interplay and epigenetics]], where scores reappear inside designs that separate genetic and family-environment effects.
- See [[Lesson - Association versus individual prediction]] for the general principle behind the group-versus-individual distinction.
