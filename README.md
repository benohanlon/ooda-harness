<a name="ooda-harness--the-shared-foundation-for-sovereign-harness"></a>
<a name="sovereign-ooda-harness"></a>
<a name="own-your-intelligence"></a>

<a name="1-purpose"></a>
<a name="purpose"></a>

# OODA Harness

**The shared foundation for [Sovereign Harness](https://sovereignharness.io/) · Public alpha**

Build an AI team to help you find work, win clients and attract funding. The roles and skills are open source. You control where your team’s working memory lives, so you can switch models without starting over.

[Try a prompt](https://sovereignharness.io/#assignments) · [Set up](#set-up-your-harness) · [Purpose](docs/operating-reference.md#purpose) · [Pilot Handbook](docs/pilot-handbook.md) · [Newsletter](https://ecosystemoperator.substack.com/)

<a name="start-here-the-harness-at-a-glance"></a>
<a name="start-here--choose-your-first-profile-pack"></a>

## Try a role in your usual AI

- **[Find work](roles/client-side-search-consultant.md#try-harry-on-one-company).** Give Harry your CV, the work you want and the name of a company. He looks for work you could do before a vacancy appears.
- **[Win clients](roles/head-of-business-development.md#win-clients).** Show Blake a problem you’ve solved. He looks for evidence of the same problem at other organisations and ranks the leads.
- **[Find funding](roles/head-of-business-development.md#find-funding).** Give Blake a project brief. He checks eligibility and deadlines against published funding calls.

Paste the prompt for your task into your AI. If it can’t read GitHub, include the role profile. There’s nothing to install.

[![Turn through six role profiles in the Star Command pack.](assets/roles/profile-packs.gif)](https://sovereignharness.io/#role-cards)

[Explore all six cards](https://sovereignharness.io/#role-cards) · [Read the role profiles](ROLES.md) · [Open the skills pack](SKILLS.md)

<a name="shared-and-private-harnesses"></a>
<a name="how-the-two-harnesses-fit-together"></a>
<a name="how-the-shared-foundation-and-your-private-harness-fit-together"></a>

<a name="sovereign-sleeves-and-shared-revisions"></a>

## What’s yours to keep?

A harness connects a model to your instructions, memory, skills and tools. **Sovereign Harness has two parts.** This repository contains the shared one.

| [OODA Harness](HARNESS-MAP.md) · shared | [Your harness](https://github.com/benohanlon/sovereign-harness-template) · private |
| --- | --- |
| How a recruiter investigates a company | The companies you’re following and why |
| How a business development lead qualifies a prospect | Your relationships, commercial terms and conversations |
| How a team hands over a project | Your brief, decisions and next steps |

A [private sleeve](docs/operating-reference.md#sovereign-sleeves-and-shared-revisions) tells a role how to apply the shared method to your circumstances. You can improve Blake’s method with other people while keeping your client list to yourself. Each role keeps its chosen revision until you change it.

You decide what your team can do on your behalf and which decisions need your judgement. The more of the harness you control, the easier and less costly it is to change models, providers or tools. You can keep using your preferred interface wherever it supports the connections you need.

<a name="3-current-state-and-getting-started"></a>
<a name="current-state-and-getting-started"></a>
<a name="current-implementation"></a>
<a name="current-status"></a>
<a name="installation-and-configuration"></a>
<a name="first-useful-interaction"></a>

## Set up your harness

**Already using a harness?** You can use a [role](ROLES.md) or [skill](SKILLS.md) on its own. You can also work directly with your AI without appointing a team.

We use and recommend [Hermes Agent](https://hermesagent.com/) from Nous Research. For the [full GitHub setup](docs/getting-started.md#choose-your-path), your agent needs verified read access to both repositories and permission to configure your workspace.

1. **Choose where your private work lives.** Reuse your existing workspace or open the [private harness template](https://github.com/benohanlon/sovereign-harness-template) and choose **Use this template**. Select **Private** and verify the visibility before adding personal information. A personal profile is optional. Keep credentials outside Git.
2. **Connect the shared foundation.** Follow the [Codex](docs/runtimes/codex.md) or [Hermes](docs/runtimes/hermes.md) guide, or paste the instruction below into your agent.

```text
For a new installation, use the revision below and follow its guide
to set up OODA Harness for general use in this workspace.
https://github.com/benohanlon/ooda-harness/blob/91a11d0ef9b4157ae272046f6cc63823a1192a3a/docs/bootstrap.md

If already installed, check the existing setup instead. Keep my chosen
revisions, settings, private connections and profile choice. Ask where
to keep my private work and whether to connect a personal profile if
undecided. Ask before changing permissions. Verify repository access
before activation. Check what loads and report any gaps.
```

**[Check the handover](docs/pilot-handbook.md#pick-up-where-you-left-off).** Start a fresh chat in the same workspace. Check that your instructions and profile choice apply. If you’ve recorded a project decision, ask your AI to find it and show you the source.

[Current status](docs/operating-reference.md#current-status) · [Installation, updates and recovery](docs/getting-started.md) · [Using a fork or another revision](docs/bootstrap.md#copy-into-chat) · [Frequently asked questions](docs/pilot-handbook.md#faq)

<a name="4-operating-model"></a>
<a name="how-the-harness-operates"></a>
<a name="recursive-ooda"></a>
<a name="two-agents-within-each-role"></a>
<a name="work-in-the-field"></a>
<a name="operating-across-scales"></a>
<a name="theory-of-mind-in-role-work"></a>
<a name="review-and-learning"></a>

<a name="2-work-and-intended-outcomes"></a>
<a name="work-and-intended-outcomes"></a>

<a name="6-opportunity-loops"></a>
<a name="opportunity-loops"></a>

## How your team works

OODA stands for **Observe, Orient, Decide, Act**. The point of watching for change is to improve a decision you can still influence.

Harry can spot a company you hadn’t considered, check what’s changed since you last looked at one on your shortlist, or use contacts you share to find a route into a conversation. You decide who to approach and when. What you learn can change which companies Harry follows and what he looks for next.

[Open, closed and network loops](docs/operating-reference.md#opportunity-loops) · [Scheduling and triggers](docs/operating-reference.md#schedules-and-triggers)

[How decisions are made](docs/operating-reference.md#how-the-harness-operates) · [Theory of mind](docs/operating-reference.md#theory-of-mind-in-role-work) · [Review and learning](docs/operating-reference.md#review-and-learning)

<a name="build-your-agentic-team-with-fleet-management"></a>
<a name="team-and-accountability"></a>

<a name="7-schedules-and-triggers"></a>
<a name="schedules-and-triggers"></a>
<a name="copyable-scheduled-assignment"></a>

### Coordinating several projects

You can lead a project yourself or assign it to a role. Keep the brief, decisions and next action in a private record the lead can read. Link what you learn back to the original evidence so the next person or agent can check it.

In Ben’s setup, [Baldwin, the Chief of Staff](roles/chief-of-staff.md), runs **Star Command**. He coordinates projects across the team and brings back the decisions that need Ben’s judgement. You can see who owns each commitment, where work has stalled and what needs your attention.

A profile describes the job. For scheduled monitoring you also need a running agent, access to the sources and a schedule. You decide who it may contact and when.

[Team and accountability](docs/operating-reference.md#team-and-accountability) · [Schedule an assignment](docs/operating-reference.md#copyable-scheduled-assignment) · [Review a role’s work](docs/evaluating-role-groups.md)

<a name="5-system-design-and-components"></a>
<a name="system-design-and-components"></a>
<a name="design-considerations"></a>
<a name="selected-structure-and-current-state"></a>
<a name="evidence-and-further-development"></a>

## Inside the repository

| File | What it tells you |
| --- | --- |
| [SOUL.md](SOUL.md) | How your AI should work with you and exercise judgement |
| [AGENTS.md](AGENTS.md) | Which instructions and sources to use for an assignment |
| [ROLES.md](ROLES.md) | What each role owns and how to assemble it |
| [SKILLS.md](SKILLS.md) | Reusable methods you or your team can call |
| [Harness Map](HARNESS-MAP.md) | How the shared files connect to your private work |
| [Operating reference](docs/operating-reference.md) | The decision loops, team structure, implementation evidence and design history |

<a name="8-development-and-sharing"></a>
<a name="development-and-sharing"></a>
<a name="shared-design-and-knowledge-principles"></a>
<a name="versioning-and-releases"></a>
<a name="sharing"></a>

## Share the harness. Keep your edge.

If you improve a method, others can test it and build on what you learnt. Share the method and a reproducible example. Keep private records, client details and credentials out of public issues and pull requests.

[Report an issue or suggest an improvement](https://github.com/benohanlon/ooda-harness/issues) · [How changes are reviewed](docs/pull-request-review.md) · [Versioning and releases](docs/operating-reference.md#versioning-and-releases)

<a name="9-origins"></a>
<a name="origins"></a>
<a name="earlier-implementation-notes"></a>
<a name="10-credit-and-licence"></a>
<a name="credit-and-licence"></a>

## Origins and credits

Created by [Ben O’Hanlon](https://benohanlon.md/). [Inside my OODA](https://ecosystemoperator.substack.com/p/inside-my-ooda-a-bespoke-ai-harness) describes the original design and how it draws on John Boyd’s work.

*Thanks to [Tim Harrison](https://substack.com/@timbharrison) for his direct contributions to Sovereign Harness and the thinking behind it.*

The [MIT licence](LICENSE) covers the original harness material listed there. Artwork, fonts and third-party material have separate terms. When sharing [artwork](brand/README.md), credit Ben O’Hanlon and link to [OODA Harness](https://github.com/benohanlon/ooda-harness) alongside it. Keep third-party credits and licence notices.

[![A painted cyan and violet eye. There’s something in you that the world needs.](assets/sovereign-harness-painted-share-v3.jpg)](https://sovereignharness.io/)
