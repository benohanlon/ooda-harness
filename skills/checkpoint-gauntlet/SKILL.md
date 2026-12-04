---
name: checkpoint-gauntlet
description: Use at a work checkpoint to test how well a multi-part deliverable applied its brief, feedback and source material. Run bounded independent subagent reviews, then reconcile regressions and repairs across the whole.
---

# Checkpoint Gauntlet

Review a defined checkpoint in a build or a completed run. Find where the work followed, missed or misapplied the brief, feedback and evidence. Protect what worked before improving the next iteration. Choose review sections from the actual work and its dependencies.

Use [Sense of Taste](../sense-of-taste/SKILL.md) for the judgement in each review. [Freshness Check](../freshness-check/SKILL.md) can recover an assignment's current state when needed. Use the applicable harness guidance, selected role and domain methods. For prose, reviewers and parent use [Writing and Editing](../writing-and-editing/SKILL.md) and read the [Writing and Editorial Standards](../writing-and-editing/references/EDITORIAL-STANDARDS.md).

## 1. Establish the record before delegating

- Identify the work, checkpoint and version under review. Recover the original brief, required materials, expected access, constraints and prior accepted version or observed baseline. Open the originals and the actual result. Check the relevant chats, decisions, attachments and work records that can change the judgement. Preserve a revision or a before-state record if a repair would overwrite material evidence.
- Collect **all in-scope user feedback verbatim, newest to oldest**. Preserve dates, source locators and context needed to understand each instruction. Read this record before assigning reviewers. Mark accepted directions, explicit supersessions, unresolved questions and ideas the user was exploring. Apply later corrections within their intended scope and preserve earlier decisions that still govern. Record archive or retrieval gaps explicitly.
- Verify the source and access routes the assignment called for. Record what the original run actually used, what the reviewing context can now read or execute, and which checks remain blocked. A documented permission, available connector or source link is a route to check. Assess whether the original run's evidence shows that it retrieved and applied the material. Keep transcripts and protected evidence within their authorised scope.

## 2. Give every material section an independent reviewer

Give each module or section a narrow, bounded assignment and a dedicated subagent. A module can be a stage of a workflow, a deliverable or a dependency such as access. Track which sections are assigned, returned or blocked. Run in batches when the work exceeds available slots. Give cross-module seams an explicit owner. For each section, set a few observable checks from the brief for the intended result, constraints and behaviour that should survive. Use a named, accessible comparison when it would make a qualitative judgement clearer. Keep that basis stable for the review pass. Record changes to it and revisit the affected findings.

Supply each reviewer with the overall purpose, its module and deliverable version, the original brief and relevant sources, the full wording of applicable feedback in order, the baseline and the governing standards. Give direct source locators, permitted access, return format and an effort bound. Keep the parent's diagnosis and the producer's verdict out of the first pass. If a source bundles a verdict with the evidence, give the reviewer exact evidence ranges and mark where the verdict begins. Reviewers record an initial judgement from the originals and actual work before opening that verdict. Report earlier exposure when it limits independence. Review assignments are read-only unless explicitly commissioned to repair.

Ask each reviewer to return the following for consequential findings:

- The applicable instruction or feedback, the exact place in the current work and how it was applied. Cite the observed outcome separately from the source or execution trace. For consequential actions, check the resulting state and any unintended material effects using the intended access.
- What to preserve, what was omitted or misapplied, what regressed against an identified baseline and what could only be partly verified. Say whether a source was unavailable, available and overlooked, read but misapplied, or its use could not be established. Cite observations for these distinctions.
- The consequence and the smallest repair that restores the intended outcome. Say what check would show the repair worked when behaviour changes. Name any access, authority or material gap that prevents a sound finding.

If subagents are unavailable, complete useful direct checks and state which independent reviews are outstanding. Report the checkpoint as partial.

## 3. Reconcile the whole and recheck the affected work

The parent reads every return, opens the decisive original evidence and traces material feedback to its disposition in the assembled work. Check for steering that arrived during the review. Resolve contradictions, retain material uncertainty and check dependencies between sections against the original outcome. Reuse an earlier review when its work, evidence and acceptance basis still apply. Reopen an affected section or seam when a changed dependency can alter its finding.

Judge your own process. Where did the agent lose the brief, overlook an available source, misread a correction, fail to execute or fail to verify? Distinguish observed failures from inferred causes. Assess impact and identify the repair, including whether earlier good work would be lost by changing it. Preserve sound parts and choose between a local fix, reassembly or a deeper change based on the observed failure.

Apply repairs within the current assignment's authority. For review-only work, return the proposed repair with its owner. Verify consequential repairs against the same acceptance checks where conditions allow. Check that affected behaviour which previously passed still works. Keep a repair awaiting verification when the evidence is missing. Reuse valid checks and stop when the remaining issues need a decision, the agreed effort is spent or further review would add no material evidence.

Return what was applied well, what was missed or regressed, what was repaired and checked, what remains uncertain, and the decision or next move. Name any unreviewed module and what that means for the verdict. For work that continues, leave the reviewed version, verified repairs, unresolved findings and the next check in the existing work record when authorised. For a consequential, reproducible regression, consider keeping a small replayable case there with the original input, relevant access, expected behaviour and evidence. Test that lesson on a later comparable run before treating it as a reliable improvement.

See [Research and implementation references](references/research.md) when choosing an evaluator, a replayable check or a runtime for longer review work.

For a consequential failure likely to recur, retain a small replayable case with the input, required access, expected outcome and what should still work. Carry forward verified lessons and user-confirmed corrections. See [research and implementation references](references/research.md) when choosing an eval or workflow runner.
