---
note_type: coverage
title: "Learning Coverage Matrix"
cssclasses: [research-hub]
tags: [research/learning, research/coverage]
---

# Learning Coverage Matrix

Which concepts have lessons, which module teaches them, and how deep the evidence goes. Every table below is computed live from note properties and links, so it stays current as notes are added.

## Coverage at a glance

```dataviewjs
// atlas-view: coverage-glance
const topics = dv.pages('#research/topic').where(p => p.note_type === "topic" && !p.file.path.includes("/Templates/"));
const lessons = dv.pages('#research/lesson').where(p => p.note_type === "lesson");
const sources = dv.pages('#research/source').where(p => p.note_type === "source" && !p.file.path.includes("/Templates/"));
const taught = topics.where(t => t.file.outlinks.some(l => l.path.includes("/Lessons/")));
const words = lessons.map(l => Number(l.word_count) || 0).array().sort((a, b) => a - b);
dv.table(["Measure", "Count"], [
  ["Concepts", topics.length],
  ["Concepts with a lesson", taught.length],
  ["Lessons", lessons.length],
  ["Modules", dv.pages('#research/module').where(p => p.note_type === "module").length],
  ["Practice questions", lessons.map(l => Number(l.question_count) || 0).array().reduce((a, b) => a + b, 0)],
  ["Median lesson length (words)", words.length ? words[Math.floor(words.length / 2)] : 0],
  ["Source records", sources.length],
  ["Sources checked in full text", sources.where(s => s.verification === "full_text_checked").length],
  ["Sources checked at abstract level", sources.where(s => s.verification === "abstract_checked").length],
  ["Recent research (2023 onward)", sources.where(s => (s.file.tags || []).includes("#research/recent")).length],
]);
```

## Modules

```dataview
TABLE WITHOUT ID file.link AS Module, lesson_count AS Lessons, source_count AS Sources
FROM #research/module
WHERE note_type = "module"
SORT module_order ASC
```

## Concepts and their lessons

```dataview
TABLE WITHOUT ID file.link AS Concept, filter(file.outlinks, (l) => contains(l.path, "/Lessons/")) AS Lesson, source_count AS Sources
FROM #research/topic
WHERE note_type = "topic" AND !contains(file.path, "Templates")
SORT file.folder ASC, file.name ASC
```

## Concepts still without a lesson

```dataview
LIST
FROM #research/topic
WHERE note_type = "topic" AND !contains(file.path, "Templates") AND length(filter(file.outlinks, (l) => contains(l.path, "/Lessons/"))) = 0
SORT file.name ASC
```

## Maps, modules and learning maps

Modules are listed in the order of [[Learning Path]]; every module has a learning map.

| Domain map | Module | Learning map |
| --- | --- | --- |
| [[Philosophy of Science and Mind Map]] | [[Module 01 - Philosophy of Science and Mind]] | [[Learning Map - Philosophy of Science and Mind.canvas]] |
| [[Mathematical, Statistical and Complex Systems Foundations Map]] | [[Module 02 - Mathematical, Statistical and Complex Systems Foundations]] | [[Learning Map - Mathematical, Statistical and Complex Systems Foundations.canvas]] |
| [[Research Methods and Measurement Map]] | [[Module 03 - Research Methods and Evidence Literacy]] | [[Learning Map - Research Methods.canvas]] |
| [[Evolutionary Biology and Psychiatry Map]] | [[Module 04 - Evolutionary Biology and Psychiatry]] | [[Learning Map - Evolutionary Biology and Psychiatry.canvas]] |
| [[Genetics and Neurodevelopment Map]] | [[Module 05 - Genetics and Neurodevelopment]] | [[Learning Map - Genetics and Neurodevelopment.canvas]] |
| [[Neurobiology Map]] | [[Module 06 - Neurobiology]] | [[Learning Map - Neurobiology.canvas]] |
| [[Neurochemistry Map]] | [[Module 07 - Neurochemistry]] | [[Learning Map - Neurochemistry.canvas]] |
| [[Neuroanatomy and Systems Neuroscience Map]] | [[Module 08 - Neuroanatomy and Systems Neuroscience]] | [[Learning Map - Neuroanatomy and Systems Neuroscience.canvas]] |
| [[Neuroendocrinology and Neuroimmunology Map]] | [[Module 09 - Neuroendocrinology and Neuroimmunology]] | [[Learning Map - Neuroendocrinology and Neuroimmunology.canvas]] |
| [[Physiology, Metabolism and Lifestyle Neuroscience Map]] | [[Module 10 - Physiology, Metabolism and Lifestyle Neuroscience]] | [[Learning Map - Physiology, Metabolism and Lifestyle Neuroscience.canvas]] |
| [[Psychology Map]] | [[Module 11 - Psychology]] | [[Learning Map - Psychology.canvas]] |
| [[Computational Neuroscience and Brain Theories Map]] | [[Module 12 - Computational Neuroscience and Brain Theories]] | [[Learning Map - Computational Neuroscience and Brain Theories.canvas]] |
| [[Lifespan Development, Attachment and Family Systems Map]] | [[Module 13 - Lifespan Development, Attachment and Family Systems]] | [[Learning Map - Lifespan Development, Attachment and Family Systems.canvas]] |
| [[Neurology Map]] | [[Module 14 - Neurology]] | [[Learning Map - Neurology.canvas]] |
| [[Clinical Psychiatry and Psychopathology Map]] | [[Module 15 - Clinical Psychiatry and Psychopathology]] | [[Learning Map - Clinical Psychiatry and Psychopathology.canvas]] |
| [[Pharmacology Map]] | [[Module 16 - Pharmacology]] | [[Learning Map - Pharmacology.canvas]] |
| [[Neuromodulation, Chronotherapy and Emerging Interventions Map]] | [[Module 17 - Neuromodulation, Chronotherapy and Emerging Interventions]] | [[Learning Map - Neuromodulation, Chronotherapy and Emerging Interventions.canvas]] |
| [[Bipolar Disorders Map]] | [[Module 18 - Bipolar Disorders]] | [[Learning Map - Bipolar Disorders.canvas]] |
| [[ADHD Map]] | [[Module 19 - ADHD]] | [[Learning Map - ADHD.canvas]] |
| [[Autism Map]] | [[Module 20 - Autism]] | [[Learning Map - Autism.canvas]] |
| [[CPTSD Map]] | [[Module 21 - CPTSD]] | [[Learning Map - CPTSD.canvas]] |
| (the five cross-condition concepts, filed under their own domains) | [[Module 22 - Transdiagnostic Synthesis and Cross-Condition Mechanisms]] | [[Learning Map - Transdiagnostic Synthesis.canvas]] |
| [[Social, Cultural and Environmental Systems Map]] | [[Module 23 - Social, Cultural and Environmental Systems]] | [[Learning Map - Social, Cultural and Environmental Systems.canvas]] |
| [[Applied Metacognition, Learning Science and N-of-1 Self-Science Map]] | [[Module 24 - Applied Metacognition, Learning Science and N-of-1 Self-Science]] | [[Learning Map - Applied Metacognition, Learning Science and N-of-1 Self-Science.canvas]] |

## Arguments and argument maps

The open questions, each beside its argument map; [[Module 22 - Transdiagnostic Synthesis and Cross-Condition Mechanisms|the capstone module]] groups them by theme.

| Argument | Argument map |
| --- | --- |
| [[Argument - Are polygenic risk scores clinically actionable in psychiatry]] | [[Argument Map - Are polygenic risk scores clinically actionable in psychiatry.canvas]] |
| [[Argument - Can neuroimaging biomarkers predict individual psychiatric treatment response]] | [[Argument Map - Can neuroimaging biomarkers predict individual psychiatric treatment response.canvas]] |
| [[Argument - Do antidepressants cause affective switching or rapid cycling in bipolar II]] | [[Argument Map - Do antidepressants cause affective switching or rapid cycling in bipolar II.canvas]] |
| [[Argument - Do psychedelic-assisted therapies produce durable benefits beyond expectancy]] | [[Argument Map - Do psychedelic-assisted therapies produce durable benefits beyond expectancy.canvas]] |
| [[Argument - Does ADHD medication change long-term outcomes]] | [[Argument Map - ADHD medication long-term outcomes.canvas]] |
| [[Argument - Does masking cause autistic burnout or reflect cumulative overload]] | [[Argument Map - Does masking cause autistic burnout or reflect cumulative overload.canvas]] |
| [[Argument - Does neuroinflammation drive mood episodes or follow stress and sleep loss]] | [[Argument Map - Does neuroinflammation drive mood episodes or follow stress and sleep loss.canvas]] |
| [[Argument - Does trauma therapy need a stabilization phase]] | [[Argument Map - Trauma therapy stabilization phase.canvas]] |
| [[Argument - How distinct is ICD-11 CPTSD from borderline personality disorder]] | [[Argument Map - How distinct is ICD-11 CPTSD from borderline personality disorder.canvas]] |
| [[Argument - Is adult-onset ADHD a distinct trajectory or missed childhood ADHD]] | [[Argument Map - Is adult-onset ADHD a distinct trajectory or missed childhood ADHD.canvas]] |
| [[Argument - Is bipolar disorder a discrete category or a spectrum]] | [[Argument Map - Is bipolar disorder a discrete category or a spectrum.canvas]] |
| [[Argument - Is chemical imbalance a useful explanation]] | [[Argument Map - Chemical imbalance explanation.canvas]] |
| [[Argument - Is predictive processing falsifiable as a unifying brain theory]] | [[Argument Map - Is predictive processing falsifiable as a unifying brain theory.canvas]] |
| [[Argument - Is the neurodiversity paradigm compatible with medical and pharmacological support]] | [[Argument Map - Is the neurodiversity paradigm compatible with medical and pharmacological support.canvas]] |
| [[Argument - Should stimulants be used in co-occurring bipolar disorder and ADHD]] | [[Argument Map - Should stimulants be used in co-occurring bipolar disorder and ADHD.canvas]] |

## Open questions

These are real evidence limits, not unfilled placeholders. Each names the module where the question is currently taught and what would change the answer.

- **Does measured LTP/LTD-like plasticity in humans track specific memories?** (M06 Neurobiology) - Converging human studies linking plasticity measures to specific learning outcomes and showing longevity, input specificity and associativity.
- **How should functional impairment be defined and measured in adult ADHD?** (M19 ADHD) - Validated functional instruments plus longitudinal data that link scores to real outcomes.
- **Do ADHD medication gains in core symptoms translate into long-term function, quality of life and safety?** (M19 ADHD) - Long-term randomised evidence where feasible and prospective cohorts with pre-specified confounding control.
- **Does sequencing trauma-therapy components inside one protocol matter?** (M21 CPTSD) - Trials that randomise sequence within the same components, with moderator and dropout analyses.
- **What is the biological signature of ICD-11 complex PTSD specifically?** (M21 CPTSD) - Studies that recruit ICD-11 complex PTSD samples, contrast them with PTSD and controls, and replicate with convergent measures.
- **How well do polygenic scores transfer across ancestries, environments and case definitions?** (M05 Genetics and Neurodevelopment) - Multi-ancestry discovery and calibration studies with external validation and decision-impact analysis.
- **Are autism interventions effective and acceptable for adults?** (M20 Autism) - Adult trials with outcomes chosen with autistic participants, and long-term follow-up.
- **How much of the group imaging difference in bipolar disorder is medication exposure versus illness?** (M14 Neurology / M18 Bipolar Disorders) - Longitudinal first-episode cohorts with prospective treatment-exposure measurement.
- **What spacing schedule works best for this material?** (M03 Research Methods / M24 Learning Science and Self-Science) - Direct studies of spacing intervals for this kind of material; the current review supports spacing over massing and does not identify an optimum.
- **Do simple explanatory models help engagement without misstating mechanism?** (M07 Neurochemistry / M18 Bipolar Disorders) - Studies of explanation comprehension and its effects on engagement, alongside careful mechanism language.

## Coverage limits

- Not every claim in the vault is taught: the coverage unit is the topic note, and topics whose claims are abstract-only keep that limit in the lesson.
- The curriculum is finite. It is not an exhaustive review of any of these fields, and empty searches in the connectors used for this build were not treated as evidence of absence.
- Lessons teach the sources that exist here. Where the vault has no source, the topic and the coverage matrix name the gap instead of filling it.
