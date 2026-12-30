---
name: perception-check
description: Run a Perception Check to refresh situational awareness from current priorities, accessible evidence, scheduled results and unfinished work. Use for requests such as what needs my attention, roll perception check or check the schedule.
---

# Perception Check

Refresh the sovereign's situational awareness. Bring relevant evidence and unfinished work into view so the sovereign can reorient and choose the next useful move. Chief of Staff normally coordinates the wider picture; other roles can use the method within their remit.

**MVP method for manual testing.** Prepared instructions do not establish installation, source access or useful live performance.

## Invocation and scope

Use for “Run a Perception Check”, “Roll Perception Check” or an equivalent situational review. “Run a 360” is an alias when the context clearly refers to this check. Use the requested focus and timeframe. If these are unstated, recover them from the current brief where possible and state the scope chosen. First-use example: “Run a Perception Check for the past 72 hours. What needs my attention?”

The method covers relevant work across the harness, including projects, relationships and personal commitments. Established opportunity loops are sources of evidence, not the limits of the check. Carry forward relevant unresolved work from before the review window. A first check needs no previous baseline.

## Working method

### 1. Establish the horizon

Recover the sovereign's current aims, priorities, commitments and material decisions from the relevant brief and maintained records. Load the applicable role and source instructions. State the review's focus, period and important limits. If the brief is unavailable, use the context and evidence actually available; identify the resulting uncertainty and continue useful work.

### 2. Establish the field of vision

Identify relevant sources and actual access through connection metadata and permitted read checks. Distinguish an expected source, a configured connection, successful access and evidence actually examined. Identify accounts separately where observable; access to bookmarks does not establish access to DMs. Report the accounts you can identify without inventing additional accounts or exposing credentials.

Respect the assigned identity and access boundaries. A dedicated harness mailbox does not imply access to personal inboxes. Deliberately excluded sources are boundaries, not faults or automatic recommendations to connect them. One unavailable source reduces coverage rather than preventing a useful check.

### 3. Make actual observations

Review relevant permitted sources and recent source-task results for the declared scope. Follow their maintained procedures. Reuse completed work when its coverage, freshness and assessment support the present question; inspect a missing delta rather than repeating the whole collection. Select fresh reading or investigation where it can materially improve the picture within the existing authority. Let findings revise what to investigate next.

Review current projects, decisions and unfinished work as well as fresh intake. Keep original evidence dates and account for later decisions. Preserve Applied, Pass, Rejected and completed states. Collected material awaiting assessment remains unfinished even if collection succeeded.

#### Schedule Check

Use “Check the schedule” or “Run a Schedule Check” to run this bounded check on its own, or use it within Perception Check. Establish the requested review period and any upcoming horizon from the request or current brief. A schedule-only request does not require the wider source review.

Compare what was due with the results in the private Report Log and the scheduler’s definitions and run history. Use the [Report Log convention](../../docs/operating-contract.md#report-log) to distinguish missing results from quiet checks. Account for cadence, timezone, due work and Live, Paused, Draft or Archived state. Configuration, invocation, successful execution, coverage, delivery and useful assessment are distinct. Surface material missed work, conflicting assignments or apparent duplication with supporting evidence. Missing run evidence is unknown; it does not prove either success or failure. If runtime controls are unavailable, state which directory or reports you relied on.

Where a calendar view is available, compare its entries with the runtime configuration and report material mismatches. The calendar shows planned starts; use execution records to establish what is underway or completed. Identify the responsible role where defined and the work areas each assignment supports. A task may serve several loops or sit outside them; count each run once.

Lead with what needs attention, then show relevant due work and observed run status with links to results and unresolved gaps. Checking the schedule does not authorise starting missed work or changing schedules.

### 4. Identify useful findings

Prioritise what matters to the sovereign's aims. For each material finding, explain why it matters, cite the source and relevant date, distinguish observation from inference, and identify a decision or next useful move. Include significant unfinished assessment and commitments, not just new opportunities. With no prior baseline, describe the current picture without inventing what changed.

No findings, not checked, collection failed and collected but unassessed are different results. Report only the conclusion supported by the evidence. Do not treat retrieval volume as useful progress.

### 5. Explain gaps and preserve continuity

State material limits and exact unchecked or unfinished scope. Suggest an additional connection or next investigation when it would address a relevant blind spot, subject to the sovereign's choice and existing authority. Keep intentional exclusions distinct from unavailable intended sources.

Retain the report, material decisions and exact next action in the existing authorised record owner when that route is available. Keep proposed next moves distinct from agreed decisions. In an explicitly read-only check, return them in chat without persistent writes. If a permitted persistence route is missing, give a resumable continuation in the response and identify that limit. Do not create a second queue or overwrite other owners' decisions.

## Report

Lead with what needs attention and why, with source references and proposed next moves. Follow with a concise coverage statement: the review window, evidence actually checked or reused, relevant schedule results and material gaps. Use a small table only when it improves clarity.

On first use, include a concise roll call of the relevant connections and capabilities. On subsequent checks, state actual coverage and material changes or gaps without repeating an unchanged full inventory. Include enough context for the sovereign to decide what to do, rather than reproducing the method as a checklist.

Before returning, check each material claim against the examined evidence, reconcile later decisions and expose unfinished scope. Repair reporting errors without rerunning successful collection. A useful result with partial coverage must not claim complete harness visibility.

For a maintained role briefing, historical editions or report feedback, use [Briefing](../briefing/SKILL.md) and the connected private workflow. Perception Check owns the situational review; Briefing owns report assembly, retrieval and review continuity.

## Authority and handoffs

Use authority already given for the assignment. Source access alone does not authorise outreach, account connections, schedule changes, paid collection or other external actions. Report a technical fault and its effect on coverage; route diagnosis or repair to the relevant owner. Use [Health Check](../health-check/SKILL.md) when the question concerns the harness's coherence or working methods.

This method creates no recurring task and imposes no quotas, compulsory source-wide sweep or new schedule. Keep private connection details, live briefs and runtime state outside the reusable skill. The MVP must work with the sovereign's available setup without requiring a particular private Notion workspace.

