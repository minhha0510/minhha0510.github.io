---
title: "An AI agent for rare disease diagnosis you can inspect: how liteOdyssey works"
seoTitle: "AI agent for rare disease diagnosis: liteOdyssey (HPO)"
description: "liteOdyssey is an open-source AI agent for rare disease diagnosis using HPO phenotypes, ranking the right disease first on 59.3% vs 26.5% of 1,243 cases."
date: 2026-12-06
updated: 2026-12-06
topic: "AI for rare diseases"
order: 5
answer: "liteOdyssey is an open-source AI agent for rare disease diagnosis that turns a patient's Human Phenotype Ontology (HPO) features into a ranked differential of diseases and genes, showing every tool call and piece of evidence behind each rank. Across 1,243 public benchmark cases spanning 722 rare diseases, it ranked the correct disease first in 59.3% of cases versus 26.5% for the same model alone."
paper:
  citation: "Teaching agentic AI to generalize expert diagnostic reasoning in rare diseases. Preprint, arXiv:2606.16149."
  url: "https://arxiv.org/abs/2606.16149"
replaces: ""
related: ["does-finasteride-cause-depression", "finasteride-warnings-explained", "does-finasteride-cause-diabetes"]
---

## Can AI diagnose rare diseases, and why do standalone models fall short?

liteOdyssey shows both the promise and the bottleneck of AI for rare diseases: a frontier language model working alone ranked the right diagnosis first on only 26.5% of 1,243 public rare-disease cases, whereas the exact same model reached 59.3% when guided by an explicit diagnostic workflow and genetics tools. Having read the medical literature is not the same thing as knowing how to work up a patient.

Families living with an undiagnosed condition often spend years moving from clinic to clinic because thousands of rare diseases exist and no single physician has seen more than a fraction of them. On paper, a large language model looks like the obvious remedy because every syndrome in [OMIM](https://www.omim.org/) sits somewhere in its training text. Watch an unguided model tackle a hard case, though, and a familiar failure appears: it latches onto the flashiest symptom, skips systematic gene-to-phenotype checks, and stops searching too early. What scarce subspecialists carry in their heads is not just recall; it is disciplined investigative craft.

## How liteOdyssey investigates HPO phenotypes under a readable policy

Instead of retraining neural weights behind closed doors, we wrote that investigative craft down as an open, readable natural-language policy and paired it with five biomedical tools, detailed in [our 2026 agentic rare disease diagnosis preprint on arXiv](https://arxiv.org/abs/2606.16149).

Given a patient's observed and absent clinical features coded in the [Human Phenotype Ontology (HPO)](https://hpo.jax.org/), with or without sequencing data, the agentic workflow walks through eight explicit stages: pattern recognition, pulling candidate genes from the phenotype, triaging evidence, investigating disease families, assessing confidence, running corrective searches when early hypotheses clash with absent features, adjudicating trade-offs, and outputting a traceable ranked differential. Five tools supply live or curated evidence along the way: Monarch maps phenotype patterns to candidate genes, OMIM anchors disease-family descriptions, and ClinGen, gene constraint metrics, and targeted [PubMed](https://pubmed.ncbi.nlm.nih.gov/) lookups act as tiebreakers when a check could genuinely flip the ranking.

Equally important is how that policy was refined. Rather than fine-tuning model weights on thousands of examples, we ran the policy on a 50-case development set, traced recurring diagnostic mistakes to the exact stage of reasoning where they broke, drafted plain-English edits to the policy, and had a clinician gate every proposed rule for clinical soundness before keeping it. Because this loop (Policy Iteration with Human Feedback) stores every lesson in a Markdown document rather than opaque parameters, a geneticist can read the rules in plain text, challenge a specific step, fix it, and hand the improved policy to a newer language model tomorrow.

## Benchmarks vs real clinics: LIRICAL, Phenopacket Store, and the Undiagnosed Diseases Network

With GPT-5.4 executing the frozen policy, first-rank disease recall more than doubled across public benchmarks and produced a smaller, physician-corroborated gain in tough real-world clinical referrals.

| Evaluation cohort | Underlying model alone | With liteOdyssey |
|---|---|---|
| All public benchmarks (1,243 cases, 722 diseases) | 26.5% | 59.3% |
| LIRICAL benchmark | 35.1% | 58.6% |
| Phenopacket Store | 22.9% | 59.6% |
| Undiagnosed Diseases Network (515 patients) | 16.7% | 20.4% |

Three checks separate genuine generalization from benchmark theater. First, 1,193 of the 1,243 public cases (covering 679 diseases) were held out completely from the 50-case development loop, and the accuracy jump on those unseen diseases matched the overall result. Second, when we handed the exact same text policy unchanged to four different reasoning models (whose standalone baselines ranged from 18.7% to 26.5%), every model improved substantially over its own baseline.

Third, look at the bottom row of the table rather than just the top one. Patients referred to the [Undiagnosed Diseases Network](https://undiagnosed.hms.harvard.edu/) are the hardest cases in clinical genetics: people who remain undiagnosed after years of specialist workups. Moving first-rank accuracy from 16.7% to 20.4% across 515 such patients, corroborated by blinded physician review, is a meaningful clinical gain and a humbling reminder that real medical charts are noisier than curated benchmark vignettes.

## How do you install liteOdyssey in Claude Code or Codex?

liteOdyssey is open source on [GitHub (`minhha0510/liteOdyssey-public`)](https://github.com/minhha0510/liteOdyssey-public) and installs locally in one command as either a Claude Code plugin (`bash install.sh claude`) or a Codex plugin (`bash install.sh codex`), using your existing model login with no separate API key required for setup.

Once installed, you pass observed and absent HPO phenotype findings into a chat and ask liteOdyssey to review the case, or inspect the standalone clinical-reasoning and tool-selection policy files directly in the repository. You can also watch recorded case walkthroughs and explore the full benchmark breakdown at [liteodyssey.org](https://liteodyssey.org).

## What this does not tell you

- **Research decision support, not self-diagnosis.** liteOdyssey is built for clinicians and genetics researchers; its ranked differential requires qualified clinical interpretation and is never a substitute for medical care.
- **Clean phenotypes vs. raw clinical notes.** Public benchmarks such as LIRICAL and Phenopacket Store supply tidy HPO feature lists, whereas real clinic referrals carry incomplete histories and uncoded findings, explaining much of the gap on Undiagnosed Diseases Network cases.
- **Benchmark scoring and peer review.** Public-benchmark matches were scored by a language model from a different model family alongside strict exact-match sensitivity checks reported in [arXiv:2606.16149](https://arxiv.org/abs/2606.16149), which is currently a preprint awaiting peer review. (For our published epidemiological work on how study design shapes clinical evidence, see [whether finasteride causes depression](/writing/does-finasteride-cause-depression/), [what the finasteride warnings rest on](/writing/finasteride-warnings-explained/), and [whether finasteride causes diabetes](/writing/does-finasteride-cause-diabetes/).)
