# Pilot handbook

## Axioms

- **“Build a tool, not a rule.”** If the same mistake keeps coming back, give the agent a way to catch it. If schedule changes keep leaving duplicate jobs, build a check that compares the approved schedule with what’s live. Ryan Lopopolo describes the same move in OpenAI’s Codex harness. “When documentation falls short, we promote the rule into code.” [Harness engineering](https://openai.com/index/harness-engineering/#enforcing-architecture-and-taste)
- **Stay at altitude in Master.** Keep the whole assignment in view. Use Master to set priorities, make decisions and send defined work to fresh workers. Bring their findings back to update your orientation and decide what to do next. [Boyd’s OODA loop](https://media.defense.gov/2018/May/22/2001920668/-1/-1/0/B_0151_Boyd_Discourse_Winning_Losing.pdf#page=391) · [Bounded workers and prior-work retrieval](operating-contract.md#bounded-workers-and-prior-work-retrieval)
- **Practise metacognition through controlled divergence and convergence.** Give fresh workers bounded questions or reviews that can challenge your assumptions. In Master, weigh their evidence against the brief and ask what you missed. Explore remedies if the next move is still open, then decide, act and check what changed. [Controlled convergence](https://ocw.mit.edu/courses/esd-33-systems-engineering-summer-2004/3438c6f71585230ea8653d4512931620_s10_dsgn_xprntv5.pdf#page=53)
- **Focus is a superpower in a distracted world.** Put attention where it’s needed. Give each subagent a narrower field of vision and the time and context to investigate it properly before reporting back. Run independent assignments in batches you can review. For an X scan, that might mean one search or list per worker, followed by a check for gaps and duplicates. [Anthropic on delegating and scaling effort](https://www.anthropic.com/research/multi-agent-research-system#prompt-engineering-and-evaluations-for-research-agents)
- **Scan for recency and relevance, regularly.** Pick up each source from its last confirmed point of coverage. Check fast-moving sources often enough to spot relevant changes while there’s time to act. Daily checks can keep each pass small.

## Brief a fresh worker

Give the worker the current brief, latest checkpoint, relevant feedback, source links and access. Say what it may change, what it must preserve and what evidence to return. Give one worker responsibility for each set of shared changes. When resuming an interrupted write, have that worker inspect the live state before retrying. [Decision and action rights](operating-contract.md#decision-and-action-rights)

> Assign this to a fresh worker. Give it the latest checkpoint, the relevant instructions and feedback, the sources it needs, and what it may change. Ask it to report back here with what it verified and any decision still open.

## Make the work resumable

Keep a short checkpoint with the work. Record the current decision, why it matters, what changed, what is still uncertain, where the evidence lives and who moves next. Link to the original discussion when its wording or reasoning matters. A fresh worker can start from the checkpoint and retrieve the relevant part of the conversation on demand. [Work, checkpoints and restoration](operating-contract.md#work-checkpoints-and-restoration)

Have the worker return its result and evidence to Master. Reconcile it against the brief and update the work record so the next worker starts from the latest verified state. Use [Freshness Check](../skills/freshness-check/SKILL.md) when returning to work that has moved on. Use [Gauntlet](../skills/gauntlet/SKILL.md) when a multi-part deliverable needs an independent review against the original brief and feedback.
