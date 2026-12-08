# Pilot handbook

Use a Master chat to steer a role or project. Keep priorities, decisions and handoffs there so you can see where the work stands and decide what happens next.

## Keep the decisions in Master

Agree on the outcome, what good looks like and which decisions need your judgement. When you give feedback, have the Master carry it across the affected work and record the decisions the next worker will need. [Decision and action rights](operating-contract.md#decision-and-action-rights)

## Narrow the job before you delegate

A language model generates a response one token at a time from the context it has. A broad brief with gaps in the evidence gives it room to fill those gaps with plausible assumptions. Turn the broad aim into a question the worker can answer from specific sources, and say what a useful answer would show.

When an assignment has several parts that can be judged on their own, give each worker one part and the material relevant to it. Keep dependent steps in order. For example, in a documentation review, one worker can trace how a new reader gets started while another traces how someone resumes a project. Have the Master reconcile the findings and check that the proposed changes still work together.

## Give a fresh worker a bounded job

Once the next piece of work is clear, a fresh chat or subagent can take it from the latest checkpoint. This is especially useful when the Master has accumulated a long history or you want an independent review. Give the worker the current brief, relevant feedback, source links and access, what it may change, what it must preserve, and the evidence you expect back. Give one worker responsibility for each set of shared changes. When resuming an interrupted write, have that worker inspect the live state before retrying. [Bounded workers and prior-work retrieval](operating-contract.md#bounded-workers-and-prior-work-retrieval)

> Assign this to a fresh worker. Give it the latest checkpoint, the relevant instructions and feedback, the sources it needs, and what it may change. Ask it to report back here with what it verified and any decision still open.

## Build a tool when the same mistake keeps happening

If you keep giving the same instruction, ask what would make the right action easier to take or the error easier to see. For example, if schedule changes keep leaving duplicate jobs, build a check that compares the approved schedule with the live jobs and reports missing or extra entries. The pilot still decides which changes to authorise.

## Make the work resumable

Keep a short checkpoint with the work. Record the current decision, why it matters, what changed, what is still uncertain, where the evidence lives and who moves next. Link to the original discussion when its wording or reasoning matters. A fresh worker can start from the checkpoint and retrieve the relevant part of the conversation on demand. [Work, checkpoints and restoration](operating-contract.md#work-checkpoints-and-restoration)

Have the worker return its result and evidence to Master. Reconcile it against the brief and update the work record so the next worker starts from the latest verified state. Use [Freshness Check](../skills/freshness-check/SKILL.md) when returning to work that has moved on. Use [Gauntlet](../skills/gauntlet/SKILL.md) when a multi-part deliverable needs an independent review against the original brief and feedback.
