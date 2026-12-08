---
note_type: source
source_kind: paper
title: "Consequences of ignoring clustering in linear regression."
authors: "Ntani G, Inskip H, Osmond C, Coggon D"
year: 2021
journal: "BMC Medical Research Methodology"
publisher: ""
condition: []
domain: [mathematical-foundations, research-methods]
study_type: "Simulation study"
population: "Simulated clustered data under a random-intercept specification (no human participants)."
doi: "10.1186/s12874-021-01333-7"
pmid: "34233609"
pmcid: "PMC8265092"
source_url: "https://doi.org/10.1186/s12874-021-01333-7"
first_online: "2021-07-07"
access_level: abstract-only
verification: abstract_checked
verified_on: 2026-11-30
reading_status: queued
queue_tier: core
pdf: ""
cssclasses: [research-source]
tags: [research/source, research/domain/mathematical-foundations, research/domain/research-methods]
---

# Consequences of ignoring clustering in linear regression.

**Authors.** Ntani G, Inskip H, et al. (4 authors) · [PubMed record](https://pubmed.ncbi.nlm.nih.gov/34233609/)

**Published.** 2021 in BMC Medical Research Methodology (volume 21, issue 1, article 139).

**Identifiers.** DOI [10.1186/s12874-021-01333-7](https://doi.org/10.1186/s12874-021-01333-7) · PMID [34233609](https://pubmed.ncbi.nlm.nih.gov/34233609/) · PMCID [PMC8265092](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8265092/)

**Verification.** Abstract-level check via PubMed on 2026-11-30 (metadata matched by PMID). Full text was not read; read status is queued.

## Reported findings (checked abstract)

Effect estimates from ordinary least squares and random-intercept models were on average unbiased, but they strayed further from the true value when the outcome was more clustered.
^p34233609-unbiased

Ordinary least squares overstated precision when the explanatory variable varied more between clusters than within them, and the unadjusted model gave poor confidence-interval coverage and high Type I error rates for a continuous explanatory variable.
^p34233609-precision

The risk of misleading inference was greatest with a continuous explanatory variable and a more clustered outcome, at an intraclass correlation of 0.01 or more.
^p34233609-icc

## Scope as reported

Simulations of a continuous outcome with one continuous or binary explanatory variable, comparing the two models against the simulated true value.
^p34233609-limit

## Library appraisal

These paragraphs are this library's own methodological appraisal, not statements from the paper.

A simulation shows what happens under the assumed random-intercept structure and says nothing about how common clustering of a given size is in a real dataset. It supports the narrower claim that clustering damages the standard errors more than the point estimates.
^p34233609-caution-simulation

## Used by

- [[Linear models, mixed effects and latent variables]]

## Working notes

- Reading status: `queued` (queued, not read). Access: `abstract-only`. Queue tier: `core`.
