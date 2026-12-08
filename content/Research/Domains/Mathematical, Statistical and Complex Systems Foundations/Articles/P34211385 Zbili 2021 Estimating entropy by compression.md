---
note_type: source
source_kind: paper
title: "A Quick and Easy Way to Estimate Entropy and Mutual Information for Neuroscience."
authors: "Zbili M, Rama S"
year: 2021
journal: "Frontiers in neuroinformatics"
publisher: ""
condition: []
domain: [mathematical-foundations, computational-brain-theories, neurobiology]
study_type: "Methods paper"
population: "No participants; white-noise-like signals, patch-clamp recordings, place-cell detection and histological data."
doi: "10.3389/fninf.2021.596443"
pmid: "34211385"
pmcid: "PMC8239197"
source_url: "https://doi.org/10.3389/fninf.2021.596443"
first_online: "2021-06-15"
access_level: abstract-only
verification: abstract_checked
verified_on: 2026-11-30
reading_status: queued
queue_tier: core
pdf: ""
cssclasses: [research-source]
tags: [research/source, research/domain/mathematical-foundations, research/domain/computational-brain-theories, research/domain/neurobiology]
---

# A Quick and Easy Way to Estimate Entropy and Mutual Information for Neuroscience.

**Authors.** Zbili M, Rama S · [PubMed record](https://pubmed.ncbi.nlm.nih.gov/34211385/)

**Published.** 2021 in Frontiers in neuroinformatics (volume 15, article 596443).

**Identifiers.** DOI [10.3389/fninf.2021.596443](https://doi.org/10.3389/fninf.2021.596443) · PMID [34211385](https://pubmed.ncbi.nlm.nih.gov/34211385/) · PMCID [PMC8239197](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8239197/)

**Verification.** Abstract-level check via PubMed on 2026-11-30 (metadata matched by PMID). Full text was not read; read status is queued.

## Reported findings (checked abstract)

Entropy and mutual information calculated from limited recordings are highly prone to sampling bias, which the authors call the sampling disaster.
^p34211385-sampling

They propose saving a signal in a lossless compressed image format and using file size to track entropy changes, and mutual information between stimulus and response, across conditions; the result is relative, not absolute.
^p34211385-compression

## Scope as reported

Demonstrated on white-noise-like signals and then on patch-clamp recordings, place-cell detection and histological data.
^p34211385-limit

## Library appraisal

These paragraphs are this library's own methodological appraisal, not statements from the paper.

A relative measure can rank conditions but cannot give bits in absolute terms, so it cannot be compared across labs or set against theoretical limits. The method trades interpretability for convenience and needs validation against established bias-corrected estimators.
^p34211385-caution-relative

## Used by

- [[Information theory - entropy, mutual information and divergence]]

## Working notes

- Reading status: `queued` (queued, not read). Access: `abstract-only`. Queue tier: `core`.
