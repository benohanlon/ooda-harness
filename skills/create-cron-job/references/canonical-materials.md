# Canonical materials

Reviewed 7 December 2026. These are upstream sources for commissioning decisions, not proof of deployment. Recheck the relevant current documentation and installed schema when using a feature. Independent source reviews informed this assembly; no upstream scripts are vendored.

The reviewed collection currently covers Hermes, with Camofox as a conditional dependency. The skill's general method applies elsewhere, but this collection does not establish tested support for other schedulers. Use the selected runtime's tools and retrieve its authoritative guidance when needed. Simple tasks need not load these Hermes manuals.

| Source | Use and reading scope | Reviewed source |
| --- | --- | --- |
| [Hermes Scheduled Tasks](https://hermes-agent.nousresearch.com/docs/user-guide/features/cron) | Primary feature reference. Full review of scheduling, worker context, delivery, continuity, execution receipts and recovery. Resolve its internal inconsistencies against the installed version. | `website/docs/user-guide/features/cron.md`, blob `ed467e9e57f1a746510f521cfc8245f6195d64bc`, NousResearch/hermes-agent |
| [Automate Anything with Cron](https://hermes-agent.nousresearch.com/docs/guides/automate-with-cron) | Practical recipes. Full review; use its separation of collection, assessment and output. Tutorial defaults and sample result limits do not establish current runtime behaviour or complete coverage. | `website/docs/guides/automate-with-cron.md`, blob `71ab8ca441002695252c1cf9746e4e3339ce5ad5` |
| [Cron Troubleshooting](https://hermes-agent.nousresearch.com/docs/guides/cron-troubleshooting) | Full diagnostic review, with current feature-reference and targeted scheduler cross-checks. Useful for finding the failed layer; several timing, concurrency and delivery statements are stale. | `website/docs/guides/cron-troubleshooting.md`, blob `b90b3be17312260523a9b7de8f5454a23d68148d` |
| [Official Camofox plugin](https://hermes-agent.nousresearch.com/marketplace/camofox) | Full marketplace and pinned README review, with targeted CLI/client identity and lifecycle inspection. Conditional browser guidance, not a universal cron requirement. | NousResearch/hermes-official-plugins, commit `f814c83`; `camofox/README.md`, blob `7a79a9609f68f1fdbf4c40f0b400e45bacf83661` |

Supporting cross-checks: [Daily Briefing tutorial](https://github.com/NousResearch/hermes-agent/blob/main/website/docs/guides/daily-briefing-bot.md), full read, blob `88193ec8f8e94b4895091d6cc3d34beae869c6af`; [scheduler implementation](https://github.com/NousResearch/hermes-agent/blob/main/cron/scheduler.py), targeted inspection of concurrency, silence and restrictions, blob `89fea574e235c1863e0720abe44672c41c4dccf5`. These are not an audit of the deployed build.

## How to use the sources

Use official feature references and installed command/tool schemas for supported behaviour. Use tutorials for patterns and practitioner reports for bounded hypotheses. If they conflict, inspect the relevant implementation at the deployed revision or run a harmless probe; keep the unresolved difference visible. A newer website does not upgrade the host.

Retain links, the reading/revision receipt and the specific lesson that changes a decision. Add a practitioner source when it addresses a real unresolved problem, tracing it to original evidence. Do not expand this into a copied manual or treat popularity as authority. Source research and runtime acceptance remain separate.
