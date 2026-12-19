# Why these choices?

[OODA](../SKILL.md) · [Role lookup](#role-lookup)

## What the design must preserve

[Boyd’s opening statement](https://slightlyeastofnew.com/wp-content/uploads/2010/03/essence_of_winning_losing.pdf#page=2) concerns our capacity to understand and influence a changing world, adapt to it and let it change us. [His sketch](https://slightlyeastofnew.com/wp-content/uploads/2010/03/essence_of_winning_losing.pdf#page=4) shows orientation guiding observation and action. Decisions express hypotheses. Action tests them.

The [purpose of this harness](../../../docs/operating-reference.md#purpose) is to extend the sovereign’s freedom to act and express their intentions. The [shared axis](../../../docs/ecology-of-mind.md#shared-purpose-and-axis) helps people judge how their work contributes to that purpose. The [eight concepts](../SKILL.md#definitions) bring Boyd’s account together with ideas from the harness, including the [ecology of mind](../../../docs/ecology-of-mind.md). The [gauntlet of skills](../SKILL.md#choose-the-next-skill) is one way to put this understanding to work.

**A useful test for a future edit.** When the same method remains appropriate, can a reader still see how each side changed the other’s options, which result matters and what remains unknown?

## Where the method fits

| Design question | Source | What to preserve when revising |
|---|---|---|
| Which part belongs to a role? | [Combined role basis](../../../docs/ecology-of-mind.md#combined-role-basis), [role contract](../../../ROLES.md#what-a-role-contract-defines) and [packaging a method](../../../SKILLS.md#package-the-method) | Keep the shared method in one place. Let the role interpret the finding and the assignment set the scope. No separate form is needed. |
| What makes this a gauntlet? | [Gauntlets](../../../docs/gauntlets.md), [loops](../../../docs/loops.md) and the [revision loop](../../../docs/gauntlet-loop.md) | A question has a standard, evidence and a verdict. Each verdict informs the next choice. A revised attempt earns a new assessment. |
| Where does orientation belong? | [Shared judgement](../../../SOUL.md#judgement) and [loops within loops](../../../docs/ecology-of-mind.md#loops-within-loops-across-overlapping-relationships) | Each person or agent can revise the approach when a finding changes the whole. The skill gives them a way to do that on demand. |
| Who controls the next action? | [Decision and action rights](../../../docs/operating-contract.md#decision-and-action-rights) | Carry the original scope through every handoff. Discovering an opportunity does not authorise a commitment. |
| When does another method pay for itself? | [Anthropic, Building effective agents](https://www.anthropic.com/research/building-effective-agents) | Use the simplest approach that can resolve the uncertainty. Independent review and delegated work have different purposes and costs. |
| How much belongs in the first read? | [Agent Skills specification](https://agentskills.io/specification) and [Assemble a Skill](../../assemble-skill/SKILL.md#what-does-this-section-contribute) | Lead with purpose, definitions and the shared axis. Keep examples and design notes optional. |

## What informs the method?

These sources answer different questions. The design choices are applications to the harness. The underlying work on humans and organisations has limits as evidence about agents.

| Question | Source and scope | Implication to test here |
|---|---|---|
| What might we miss as we observe? | [Most et al., 2001, experiments 1–3](https://perception.yale.edu/papers/01-Most-EtAl-PsychSci.pdf). What participants were attending to affected which unexpected events they noticed. | Look for the observation that the first interpretation might cause you to ignore. Check the artifact the other person actually saw. |
| How does orientation shape the work? | [Boyd, The Essence of Winning and Losing, sketch on slide 3](https://slightlyeastofnew.com/wp-content/uploads/2010/03/essence_of_winning_losing.pdf#page=4) and [Organic Design for Command and Control, p. 233](https://www.airuniversity.af.edu/Portals/10/AUPress/Books/B_0151_Boyd_Discourse_Winning_Losing.pdf#page=240). Orientation guides attention and action directly. Both decisions and actions feed back. | Let a changed understanding redirect the search during execution. Keep familiar, authorised work simple. |
| How accurate is our reading of someone else? | [Eyal, Steffel and Epley, 2018](https://pubmed.ncbi.nlm.nih.gov/29620401/), especially [experiment 25](https://s3.amazonaws.com/nicabm-stealthseminar/Next_Level_Practitioner/references/Kelly/Eyal-Steffel-Epley-Perspective-Mistaking-2018.pdf#page=19). Discussing opinions improved prediction on the issues discussed. | Use their own words and observed responses where available. Treat our reading of other priorities as open to correction. |
| When is another enquiry worth it? | [Bastardi and Shafir, 1998](https://bear.warrington.ufl.edu/brenner/mar7588/Papers/bastardi-jpsp1998.pdf), studies of the weight given to sought information. [Russek et al., 2025](https://pubmed.ncbi.nlm.nih.gov/41137861/), time spent on decisions in online chess. | Ask which plausible answers would change the choice. Allow for the cost of delay and the risk of overvaluing information just because it was expensive to obtain. |
| How much preparation fits the situation? | US Marine Corps [Warfighting, chapter 4, Decisionmaking and Commander’s Intent](https://www.marines.mil/portals/1/Publications/MCDP%201%20Warfighting%20GN.pdf?ver=2019-01-31-110543-300.#page=89) and [Planning, chapter 3, pp. 3-16–3-17](https://www.marines.mil/portals/1/Publications/MCDP%205.pdf). | Recover the purpose when the task changes. Match preparation to uncertainty, deadlines and time others need to act. The axe image and 80% are a reminder from practice, without a prescribed time split. |
| What might action reveal? | [Kirsh and Maglio, 1994, pp. 513–515 and 530–532](https://adrenaline.ucsd.edu/kirsh/Articles/CogsciJournal/DistinguishingEpi_prag.pdf), experiments and observations of people playing Tetris. Moving an object can simplify a judgement. | Try a reversible example when it can expose something that further deliberation may miss. Check the actual effect before relying on it. |
| How far should we follow the feedback? | [Bateson, Steps to an Ecology of Mind](https://ejcj.orfaleacenter.ucsb.edu/wp-content/uploads/2017/06/1972.-Gregory-Bateson-Steps-to-an-Ecology-of-Mind.pdf), especially “Form, Substance, and Difference”. The relevant circuit depends on the behaviour under study. | Follow the evidence through the reader, record or tool needed to explain the outcome. Preserve the [action owner](../../../docs/operating-contract.md#decision-and-action-rights). |

[OODA in the harness](../../../docs/operating-reference.md#recursive-ooda) · [Theory of mind](../../../docs/operating-reference.md#theory-of-mind-in-role-work) · [Metacognition](../../../docs/ecology-of-mind.md#place-in-the-harness) · [When a loop closes](../../../docs/loops.md)

## Role lookup

In a connected workspace, [resolve.py](../scripts/resolve.py) reads the chosen team, selected shared revisions and current work. It uses Python 3.10 or later and the standard library. Checking the work repository also requires Git. From the OODA skill folder run `python scripts/resolve.py ROLE --binding FILE --work DIRECTORY`. Use the configured role name, the existing profile binding and the authorised work checkout. Add `--case TEXT` to locate a particular case. Use `--help` for options.

The lookup uses local data. The profile owns the full selection. The lookup follows the role definition under either reference label, the selected SOUL and common contract, and any separately pinned working arrangement. With `--case`, `cases` and `sections` point to material linked from the working checkpoint. `records` gives text matches in the checkpoint and decision log. A line can cover several cases. A `matched_id` identifies a further file containing the identifier alone, even if other search terms differ. Check identity, dates and receipts at the source.

A file path identifies a working copy. A revision and path identify the locally tracked main branch. The lookup never fetches updates. Even when both revisions match, local edits to the checkpoint or decision log can change the judgement. An untracked case may be missing on another machine. An identifier prefix can suggest where to look but cannot confirm a match.

A numeric ID, mixed case code or full UUID must appear at the destination. A matching UUID prefix in a link is only a lead. For a linked table row, the lookup checks for a unique explicit anchor and the complete identifier on that row. A match elsewhere supplies a lead. If an identifier appears only in a source document, the lookup can return its Markdown path on tracked main. Use the name there to find the decision. An empty result leaves the question open.

If the binding or a local source is unavailable, follow the chosen team’s own links and identify any material gap. A visitor can use the public role with their supplied material.

For a deployment check, compare the returned locations with those opened through the role and its catalogue. [Runtime acceptance](../../../docs/operating-contract.md#runtime-acceptance) distinguishes locating a file from demonstrating that the host used it.
