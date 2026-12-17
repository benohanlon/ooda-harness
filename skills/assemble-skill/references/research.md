# Design sources and decisions

[Assemble a Skill](../SKILL.md) · [Assembly guidance](../../../SKILLS.md#assembly) · [Worked example](../examples/revising-an-introduction.md)

Use these sources when revisiting a design choice. The tests below show how to challenge it.

## What informed the design?

| Question | Source | Application in OODA |
| --- | --- | --- |
| What should a worker see first? | [Agent Skills best practices](https://agentskills.io/skill-creation/best-practices) | Put the task and the most useful choices in the skill. Link occasional detail where someone will need it. Give a concrete template when the shape of the output matters. |
| How do we preserve wording someone has already settled? | [Assembly from supplied material](../../../examples/skill-materials-assembly.md) | Put the agreed passage beside its conditions for reuse. Separate exact wording, adaptable language and evidence. A summary of an approved passage leaves the next writer guessing. |
| What should we compare? | [Anthropic Skill Creator](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md) | Save the earlier version. Give independent workers the same request and evidence, then compare their actual choices and outputs. |
| What failure justifies a change? | [Superpowers, Writing Skills](https://github.com/obra/superpowers/blob/main/skills/writing-skills/SKILL.md) | Reproduce the failure before editing. Vary a consequential detail afterwards to see whether the skill works beyond the example that prompted the fix. |

## What did the trials reveal?

The [17 December 2026 review](https://github.com/benohanlon/ooda-harness/pull/117) records the following bounded trials.

- **Discovery.** Supplying the skill directly bypassed a question about how a worker would find it. A fresh reader starting at the harness map found the review method. A reader with an ordinary writing request selected Writing and Editing. Repeat [both checks](../SKILL.md#review-and-test) when a description, catalogue or dependency changes.
- **Section value.** Two readers saw the same workshop result. Both declined to infer paid adoption. Only the reader with the evidence row could name the register supporting the completions. Removing the row would have preserved the prose and lost the means to verify it. [Replay the comparison](../examples/revising-an-introduction.md#what-to-test).

These trials examined the proposed documents. Verify [selection and execution on the target host](../../../SKILLS.md#bind-and-verify-in-the-runtime) separately.
