---
name: gauntlet
description: Run Gauntlet at a work checkpoint to check how a multi-part deliverable applied its brief, feedback and source material. Use independent subagents, then reconcile findings, repair regressions and verify the whole.
---

# Gauntlet

[Browse the latest OODA skills on GitHub](https://github.com/benohanlon/ooda-harness/blob/main/SKILLS.md)

Review a defined checkpoint in a build or a completed run. Find where the work followed, missed or misapplied the brief, feedback and evidence. Protect what worked before improving the next iteration. Choose review sections from the actual work and its dependencies. For designing a standalone challenge, see [Gauntlets](../../docs/gauntlets.md).

Use [Sense of Taste](../sense-of-taste/SKILL.md) for the judgement in each review. [Freshness Check](../freshness-check/SKILL.md) can recover an assignment's current state when needed. Use the applicable harness guidance, selected role and domain methods. For prose, reviewers and parent use [Writing and Editing](../writing-and-editing/SKILL.md) and read the [Writing and Editorial Standards](../writing-and-editing/references/EDITORIAL-STANDARDS.md).

## 1. Establish the record before delegating

- Identify the work, checkpoint and version under review. Recover the original brief, required materials, expected access, constraints and prior accepted version or observed baseline. Open the originals and the actual result. Check the relevant chats, decisions, attachments and work records that can change the judgement. Preserve a revision or a before-state record if a repair would overwrite material evidence.
- Collect **all in-scope user feedback verbatim, newest to oldest**. Preserve dates, source locators and context needed to understand each instruction. Read this record before assigning reviewers. Mark accepted directions, explicit supersessions, unresolved questions and ideas the user was exploring. Apply later corrections within their intended scope and preserve earlier decisions that still govern. Distinguish guidance and evidence available when the original agent acted from what later feedback requires now. Record archive or retrieval gaps explicitly.
- Verify the source and access routes the assignment called for. Record what the original run actually used, what the reviewing context can now read or execute, and which checks remain blocked. A documented permission, available connector or source link is a route to check. Assess whether the original run's evidence shows that it retrieved and applied the material. Give each reviewer only the relevant evidence it is authorised to receive.

## 2. Give every material section an independent reviewer

Give each module or section a narrow, bounded assignment and a dedicated subagent. A module can be a stage of a workflow, a deliverable or a dependency such as access. Track which sections are assigned, returned or blocked. Run in batches when the work exceeds available slots. Give cross-module seams an explicit owner. For each section, derive a few observable checks from the brief and accepted feedback. Include the intended result, constraints and behaviour that should survive. Use a named, accessible comparison when it would make a qualitative judgement clearer. Keep that basis stable for the review pass. Record changes to it and revisit the affected findings.

Supply each reviewer with the overall purpose, its module and deliverable version, the original brief and relevant sources, the full wording of applicable feedback in order, the baseline and the governing standards. Give direct source locators, permitted access, return format and an effort bound. Start in a fresh context with the review brief and sources, withholding inherited builder discussion and prior verdicts where the runtime allows. If a source bundles a verdict with the evidence, give the reviewer exact evidence ranges and mark where the verdict begins. Reviewers record an initial judgement from the originals and actual work before opening that verdict. Report earlier exposure when it limits independence. Review assignments are read-only unless explicitly commissioned to repair.

Each reviewer accounts for every material check, with evidence for the observed result, including passes. For an unverified check, state what is missing. Check coverage before drawing a verdict.

For consequential findings, ask for:

- The applicable instruction or feedback, the exact place in the current work and how it was applied. Cite the observed outcome separately from the source or execution trace. For consequential actions, inspect the resulting state and any unintended material effects in the intended account or environment. Use existing evidence or a safe authorised check when repeating the original action would change live state.
- What to preserve, what was omitted or misapplied, what regressed against an identified baseline and what could only be partly verified. Say whether a source was unavailable, available and overlooked, read but misapplied, or its use could not be established. Cite observations for these distinctions.
- Examine additions as well as omissions: has the work, or this review, introduced unnecessary work, restrictions or commitments? Ground material obligations in the governing requirements, the user's actual choices or a justified necessity for a truthful, useful result. Remove unsupported additions, preserve chosen commitments and distinguish optional improvements from acceptance requirements.
- The consequence and the smallest change that delivers the intended outcome at the required quality. If the work technically meets the brief but would still fail its intended reader or user, show where and how. Say what check would show the repair worked when behaviour changes. Name any access or authority gap and, for consequential uncertainty, what evidence would change the judgement.

If subagents are unavailable, complete useful direct checks and state which independent reviews are outstanding. Report the checkpoint as partial.

## 3. Reconcile the whole and recheck the affected work

The parent reads every return, opens the decisive original evidence and traces material feedback to its disposition in the assembled work. Check for steering that arrived during the review. Resolve contradictions against the evidence and retain material uncertainty. Review the assembled result against the original brief, including behaviour that depends on more than one section. Reuse an earlier review when its work, evidence and acceptance basis still apply. Reopen an affected section or seam when a changed dependency can alter its finding.

Judge your own process. Where did the agent lose the brief, overlook an available source, misread a correction, fail to execute or fail to verify? Distinguish observed failures from inferred causes. Assess impact and identify the repair, including whether earlier good work would be lost by changing it. Preserve sound parts and choose between a local edit, reassembly, a rewrite or a refactor based on the observed failure.

Apply repairs within the current assignment's authority. Recheck the affected result in the intended environment and any previously passing behaviour the change could disturb. End the pass when the material findings are resolved or further work needs new evidence, access or a decision. Keep the review within the agreed effort.

If work continues across sessions, leave the exact revision in the existing work record when authorised, together with verified findings, unresolved issues and the next check. Verify that the route opens the reviewed result and identifies the next decision without relying on chat history. For a consequential, reproducible regression, consider keeping a small case with the original input, required access, expected outcome and what should still work. Confirm the lesson on a comparable run before promoting it into standing guidance.

See [Research and implementation references](references/research.md) when choosing an evaluator, a replayable check or a runtime for longer review work.

## 4. Return a verdict and one next action

Lead with the verdict for the reviewed version. Use **Ready to submit** when submission is the next step and material acceptance conditions are verified. For an intermediate checkpoint, name what the work is ready for. Use **Needs rework** when further changes are needed. Name the appropriate repair, such as reassembly, refactoring, rewriting or refinement, and what must survive it. Use **Blocked** when missing evidence, access or a decision prevents the next material step. Say who can unblock it. A partial review cannot clear an unverified material condition.

Give the decisive evidence, any repairs you verified and one concrete next action. Name the artifact and destination when recommending submission. Name the changes and how to verify them when recommending rework. For a direct review, a reply of **begin** takes up that single stated action when the destination and authority are clear. Follow any existing approval requirements and resolve material ambiguity before acting.

When commissioned by another agent in a loop, return the same verdict, evidence, open checks and recommended action through the agreed handover route. The commissioning agent decides whether to proceed, commission a revision or seek the decision owner's approval, according to its authority.
