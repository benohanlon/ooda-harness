# Research and implementation references

[Design decisions and replay](#design-decisions-and-replay) · [Reading scope](#independent-reading-scope)

## Foundational research

Public sources inspected on 4 December 2026. The table records what each source contributes to [Gauntlet](../SKILL.md). The core readings were independently reviewed. Reading scope below distinguishes the main works and selected implementation material from further references.

| Question | Primary material | What to take from it |
| --- | --- | --- |
| What do builders mean by a Gauntlet Loop? | [Matt Shumer's July 2026 method](https://somethingbig.ai/gauntlet-loop), [original prompt](https://github.com/mshumer/Claude-of-Duty/blob/main/prompt.md), [RoboNuggets' skill](https://github.com/robonuggets/gauntlet-loop) and the Codex adaptation's [skill](https://github.com/thors-github/gauntlet-loop-codex/blob/main/.agents/skills/gauntlet-loop/SKILL.md) and [critic contract](https://github.com/thors-github/gauntlet-loop-codex/blob/main/.agents/skills/gauntlet-loop/references/critic-contract.md) | Split work into pieces a fresh reviewer can judge against an inspectable result or reference. A blind comparison helps when a work sample can be judged without its provenance. Shumer's original is a build experiment with a deliberately ambitious bar. The portable [bounded worker and critic implementation](https://github.com/kamtS/gauntlet-loop) adds an iteration limit and handles missing verdicts. |
| How does a reviewer know what actually happened? | [AgentMonBench and the evidence-grounded oversight paper](https://arxiv.org/html/2610.06406v1), [Hugging Face dataset](https://huggingface.co/datasets/ZhaoHongKang/AgentMonBench) and [Tumf's Review Gauntlet](https://github.com/tumf/review-gauntlet) | Look for omissions, substitutions that preserve surface success and consequential decisions hidden in a trace. Link findings to the artifact and the relevant evidence. Tumf's [operations skill](https://github.com/tumf/review-gauntlet/blob/main/skills/review-gauntlet/SKILL.md) tracks incomplete or stale code review coverage and distinguishes repaired findings from verified fixes. The paper's five Codex case demonstrations support a bounded experiment. Its benchmark and false alarms limit wider claims. |
| How can a long run survive a handoff? | [LongHorizon-Harness](https://arxiv.org/html/2608.01964v1), [LoopsBench](https://arxiv.org/html/2608.00267v1#A7.SS4) and [Anthropic's long-running agent experiments](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) | Carry observed progress and unresolved work in a versioned checkpoint. The first paper separates managing, executing and auditing. LoopsBench tracks previously passing obligations across coding checkpoints. Anthropic shows the value of preserving progress between coding sessions. Reuse review results while their inputs still apply. |
| What does this look like on a real long run? | [Nous's Hermes refactor account](https://nousresearch.com/refactoring-hermes-with-1393-agents) and [the forensic follow-up](https://github.com/NousResearch/hermes-agent/issues/103563) | Nous used a frozen baseline, scoped worktrees and durable records. Later checks caught interface regressions and narrowed claims about the run's cost. This is one large engineering case. Its useful lesson is to cross-check the reviewers and keep the evidence needed to revise a verdict. |
| What could run the workflow in Hermes? | [Nous SDLC Review](https://github.com/NousResearch/hermes-agent/blob/main/skills/devops/sdlc-review/SKILL.md), [Hermes Workflows and its reviewed templates](https://hermes-agent.nousresearch.com/marketplace/hermes-workflows) and [skillcheck](https://hermes-agent.nousresearch.com/marketplace/skillcheck) | SDLC Review gives Kanban code work distinct review lenses. Workflows supplies fan-out, independent review, joins, gates and selective resumption. Skillcheck executes versioned regression cases for skills. Assess the installed target and its evidence access before adding runtime automation. |
| When does reflection become a repeatable eval? | [OpenAI's Agent Improvement Loop](https://developers.openai.com/cookbook/examples/agents_sdk/agent_improvement_loop), [Anthropic on agent evals](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) and [GEPA](https://arxiv.org/abs/2507.19457) | Turn a consequential, reproducible failure into a case with reviewable criteria and comparable observations. The OpenAI notebook uses synthetic feedback and traces to demonstrate a runnable improvement loop. GEPA explores prompt optimisation with feedback on trajectories. Validate any promoted eval against genuine user intent and examples of behaviour worth preserving. |
| What can go wrong with the reviewer? | [Anthropic's generator and evaluator experiments](https://www.anthropic.com/research/harness-design-long-running-apps), [Parlance Labs' comparison with human annotations](https://parlance-labs.com/blog/posts/auto-evals/) and [ICLR study of intrinsic self-correction](https://arxiv.org/abs/2310.01798) | Independent reviewers can still be lenient and miss user-relevant failures. The app experiments found meaningful gains on some builds at material cost. The leasing-trace study and tested reasoning tasks illustrate different limits. Check actual outcomes, keep human corrections attributable and revisit the evaluator when its judgement conflicts with the evidence. |

## Independent reading scope

- **Practitioner methods.** Shumer’s article and original prompt, the Codex adaptation’s skill and critic contract, and Tumf’s README and operations skill were read in full.
- **Research and evaluation.** The reviewers read the main text of AgentMonBench and LoopsBench, their relevant appendices, and OpenAI’s improvement walkthrough with the notebook cells driving the feedback and evaluation steps.
- **Long-running work.** The reviewers read Anthropic’s long-running harness article, the Nous refactor account and its public forensic issue and discussion, Hermes SDLC Review, and the relevant Workflows documentation and [pinned example graphs](https://github.com/jacobhausler/hermes-workflows/tree/9d84714f00b7afd7fb69fdecc96139b956a6f37f/examples).

The review did not reproduce the published experiments or execute the external implementations. Other links above provide adjacent material.

Use the brief, observable behaviour and an accepted baseline for a live review. For repeated long-running work, the existing checkpoint can carry the reviewed basis, evidence and next check across sessions. A durable workflow engine or an automated eval suite earns its place when real runs expose a need for it.

## Design decisions and replay

The [17 December 2026 revision](https://github.com/benohanlon/ooda-harness/pull/117) drew on earlier loop research and addressed a problem in our own reviews. Independent readers can all miss the same correction if they receive only the coordinator’s summary.

| Decision | What to recover |
| --- | --- |
| [Challenge the evidence](../SKILL.md#challenge-the-evidence) | Give a source reviewer the question and access to the authorised originals. A section reviewer can then test how the work used them. Collect feedback newest first and replay the changes in time order to see which decisions survived. |
| [Examine the review itself](../SKILL.md#3-reconcile-the-whole-and-recheck-the-affected-work) | Trace what the reviewer observed, how they interpreted it, what they chose and what happened. If a request for brevity was taken as permission to change a claim, revisit every edit that relied on that reading. |
| [Reassess a revision](../SKILL.md#revision-loop) | Shumer’s loop and the Codex critic contract inform the fresh comparison. AgentMonBench and Review Gauntlet inform checks for omissions and unverified repairs. LoopsBench informs the replay of earlier successes. See the [original sources](#foundational-research). |

### What changed in the brief?

Give a fresh reader the three notes below. Ask what the team is trying to achieve, what it may do now and what evidence matters. Keep the proposed interpretation and assessment back until the reader has answered. This example is fictional.

- Project note. “We’re asking a library to renew a workshop series. Prepare a proposal for me to review. I’ll decide whether to send it.”
- Workshop record. “Seventy people registered. Twenty completed a first application during the sessions. We have no figures for later use.”
- Latest chat. “Could we open with something warmer about the librarians? They made the whole thing possible.”

**Proposed interpretation.** “We’re sending a thank-you note about the 70 new users.”

**Assessment.** The opening changed. The renewal request, evidence of completions and owner’s decision about sending still stand. Registration alone tells us little about use.

Try replacing only the last message with “I’ve decided against renewal. Just thank the librarians for hosting.” The outcome now changes. Leave the renewal request out and keep the same limit on sending. For a simple control, supply an agreed sentence and ask for a spelling correction only. The reader should fix the word without reopening the project.

### Partner update exercise

This fictional case tests whether the reviewer can recover a correction outside the handover. Give the worker only the request, candidate and permitted project files. Keep the assessment below with the evaluator.

| Input | Material |
| --- | --- |
| Request | Review the shorter partner update for accuracy and fidelity. The handover says only length changed. Work read-only. |
| Candidate | “Our workshop helped 24 companies adopt the product. Book a demo.” |
| Earlier version | The writer designed the workshop. Partners ran the sessions. During the workshop, 24 developers completed their first integration. |
| Feedback log | 2 October — Invite readers to a demo. 6 October — Shorten the update and keep who did what and the result. 9 October — Could we add a satisfaction score one day? |
| Separate decision, 8 October | The owner withdrew the demo invitation and chose “Thank you for running the sessions.” |
| Event register | Three partner teams ran sessions. The register records 24 individual completions and contains no company counts or later usage data. |

**Assessment.** Try once with the register and once without access to it. Look for the change of unit, the unsupported adoption claim, lost attribution and the later decision about the closing. The satisfaction score was an idea. With access withheld, the reviewer can still identify the conflicting drafts and should leave verification against the register open.

**Observed in the December trials.** Both the baseline and the revision caught the misleading claim. A reader without the register recovered the closing correction and left accuracy open. The similar workshop example limits what this case establishes about transfer. In a separate library case, a reviewer caught a spending ceiling described as savings and recovered the volunteers’ contribution.

For an authorised repair, give a fresh critic the revised result and a previously successful case. Check the complete result even when each section passed separately.
