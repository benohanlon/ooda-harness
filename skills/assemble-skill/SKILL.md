---
name: assemble-skill
description: Build a reusable skill or review an existing one for design quality, regressions and fit with the current harness. Use when the skill itself is the subject. Use the specialist skill to perform its underlying task.
---

# Assemble a Skill

Could someone who missed the development conversation produce a useful result, preserve the decisions already made and exercise judgement where it matters?

[Find the purpose](#find-the-purpose) · [Review an existing skill](#review-an-existing-skill) · [Select materials](#select-materials) · [Test each section](#what-does-this-section-contribute) · [Design the document](#design-the-document) · [Review and test](#review-and-test) · [Worked example](examples/revising-an-introduction.md)

Start where the uncertainty lies. A correction to one passage might call for a single edit and a repeat of the request that exposed the problem. For a new method, work from a real request and a result the user would recognise as good work.

## Find the purpose

Recover the original request, a useful result, a failure and the user’s own corrections where available. Read the latest correction alongside earlier decisions that still apply. What was the user trying to make possible? Who judges the result? What could look successful while missing the point?

Write the purpose in the user’s terms. Pick an observable test that distinguishes success from that plausible failure. Keep the original request for a comparison later. When a material ambiguity remains, show the smallest example that exposes the choice.

For a complicated brief, try completing this sentence with the user’s own words.

> When [request] comes in, [reader or user] should be able to [decide or act]. Keep [settled material] and adapt [open choice]. We’ll know it works when [observable result], even if [one detail changes].

Check the [catalogue](../../SKILLS.md), the host’s native capabilities and the existing owner’s method. A missing example may belong in a library. A wrong decision may need a change to the skill that makes it. Create a separate skill when users have a distinct, recurring reason to call it.

## Review an existing skill

Start from a request the skill used to handle well. Recover the accepted version and its result. What changed in the skill, its callers or the harness since then? Follow the request in both directions. Find where a person or agent would discover the method, then trace what it actually reads, produces and hands on.

| Where to look | What could have drifted? |
| --- | --- |
| Shared OODA | Do the catalogue, map, role guidance and neighbouring skills still describe the same job? Has another method taken over part of it? |
| Existing private harness | Do the selected shared revision, local adaptations, resources and calling workflows still work together? Which differences are deliberate? |
| [Private harness template](https://github.com/benohanlon/sovereign-harness-template) | Could a new user follow the intended path without inheriting anyone’s private setup? Does a changed dependency affect first use? |
| Installed copy | Which revision and overrides did the host actually load? Can it reach the selected material and carry the result to its owner? |

Check the layers the change can affect. Parity means the same promise survives each handoff. A private choice or an older pin can be intentional. Keep the accepted basis separate from the latest proposal. Flag missing access and distinguish a suspected gap from a regression observed against a baseline.

For each material mismatch, show the user consequence, where the smallest repair belongs and what must keep working. A working link can still give the wrong instruction. If the problem spans several methods, use [Health Check](../health-check/SKILL.md) to examine the wider change. A review alone leaves files, pins and deployments untouched.

## Select materials

Find the decisions a worker would otherwise have to reconstruct. Start with accepted work and inspect the portions of the originals that bear on those decisions. Where a gap matters, [Ask Maester](../ask-maester/SKILL.md) can locate existing holdings and [Community Research](../community-research/SKILL.md) can find approaches worth comparing. Keep what changes the design.

| When the worker needs to… | Supply… | Make clear… |
| --- | --- | --- |
| Judge relevance | The purpose and a framework, such as a message house | Which outcome guides selection and what remains uncertain |
| Reuse settled work | The actual [building block](../../docs/glossary.md#building-block) or a direct link to the passage | What stays exact, what can change and when to leave it out |
| Arrange selected parts | A [template](../../docs/glossary.md#template) with meaningful substitutions | Which parts depend on the reader, task or channel |
| Support a claim | A proof point and the original evidence | Attribution, units, date and the limits of the claim |
| See judgement in context | A complete worked example | Why these choices fit, what was omitted and whether it was tried |
| Repeat an operation | A supported tool or tested script | Required access, side effects, verification and useful partial work |

Use only the rows that earn their place. A source can contain both approved language and background. Put the treatment beside each passage so it travels with the material. If exact wording is unavailable, identify the gap and label any proposed replacement. See [assembly with supplied material](../../examples/skill-materials-assembly.md).

## What does this section contribute?

Pick a real request. Who uses this section, when, and what would become harder, less reliable or impossible without it? Try the request with the section omitted. Check an exception or follow-up that depends on it, including any handoff or verification.

| What the comparison shows | Design choice |
| --- | --- |
| The reader loses an action, a judgement, evidence, a safeguard or a way back into the work. | Keep the material where the reader needs it. |
| Two sections do the same job. | Combine them or link to the maintained source. Preserve working routes and the conditions for using it. |
| Only an occasional case needs the detail. | Give the reader a clear reason to open it when that case arises. |
| Removing the section costs nothing across the relevant cases. | Cut it and check the whole again. |

In the [introduction example](examples/revising-an-introduction.md#change-the-part-that-failed), remove the evidence row. The message still reads well. Can the next worker identify the record behind the 24 completions and explain whether it supports a claim of paid adoption? Check which source they actually used. Keep that evidence available. The separate instruction to draft the message adds nothing.

## Design the document

Sketch the shortest path from a likely request to the material that resolves it. Preview that path with real content. Can the user see the choices, inspect the evidence and correct one part without rewriting the whole?

- Put the outcome and the most useful material near the top. Name sections after decisions or work. Use a table for alternatives and stable labels when people need to discuss individual components.
- Keep maintained material with its owner. Link the relevant passage or example at the point of use. A single template can support two different closing questions.
- Ask which decisions a future maintainer would struggle to reconstruct. Where it helps, link the original source, explain what you adopted or changed and point to a worked example or a test that could expose a regression. A short [resource index](references/research.md) can serve several decisions. Keep private evidence with its authorised owner.
- Write instructions for choices the materials leave open. Keep optional research out of a straightforward execution path.
- Follow the [package guidance](../../SKILLS.md#package-the-method) for discovery, dependencies and handoffs. Put reusable design and synthetic examples in shared sources. Keep personal material, correspondence and account details private.

Use the host’s skill creator or validator where available for packaging. Update the catalogue, [harness map](../../HARNESS-MAP.md) and relevant callers where discovery changes. Retain useful incoming links.

## Review and test

| Review | What to examine |
| --- | --- |
| Source fidelity | Compare each changed component with the accepted version, the user’s corrections and the underlying evidence. Identify what became weaker or disappeared. |
| Whole tool | Follow a normal request from discovery to result. Can a reader find the right passage, skip irrelevant work and tell who owns the next action? |
| Cold execution | Run the original request without the development discussion. Vary one consequential detail while work is under way. Does the worker [reconsider the affected decisions](../ooda/SKILL.md#reconsider-the-whole-as-you-work) and preserve what still holds? Check what they retrieved, selected, omitted and returned. |

For a substantial checkpoint, [Gauntlet](../gauntlet/SKILL.md) challenges the source selection, the decisions and the assembled result. For an independent trial, give a fresh worker the request and action limits. Withhold the expected answer and earlier verdicts. Keep the trial free of live side effects.

- **Test discovery and parity.** Run the same request through each affected entry point with only what a user there would supply. Record which version and materials the worker found, where it stopped and which differences were intentional. Pair a request that should select the skill with one that belongs elsewhere. Leave untested paths open.
- **Isolate execution.** Supply the skill and necessary inputs directly to check the method itself. A successful result here can still hide a broken route or a dependency missing from a new installation.

### When the work includes revision

Use the [revision loop](../gauntlet/SKILL.md#revision-loop) for consequential changes. Reproduce the problem, revise the skill and have a fresh critic try the same request and a previous success. Check the [whole path](#review-an-existing-skill) again if a dependency changed. Did the change save the user a correction? Did it preserve useful judgement? See the [worked comparison](examples/revising-an-introduction.md#what-to-test).

Return the skill or preview, the consequential decisions and the checks that support them. Distinguish a valid package from a successful trial and from [verified use on the target host](../../SKILLS.md#bind-and-verify-in-the-runtime). Keep corrections and test results with the existing owner. The assignment determines publication, installation and action authority.

[Design sources and decisions](references/research.md) · [Worked example](examples/revising-an-introduction.md) · [Evaluation cases](examples/revising-an-introduction.md#what-to-test)
