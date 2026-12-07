# Hermes commissioning guidance

Read the relevant current [Scheduled Tasks reference](https://hermes-agent.nousresearch.com/docs/user-guide/features/cron) and inspect the deployed tool/CLI schema. This reference records decisions from the [canonical review](canonical-materials.md), not a portable command script.

## Definition and context

Use the native scheduler. Inspect the owning profile/home, gateway and existing jobs before writing. Select an agent, script-only execution, or deterministic preflight plus agent according to the work. Preserve existing model choices; a per-job model, cron default and main model can differ.

The profile stores the cron definition; a project working directory supplies project context. The commissioning chat does not become a persistent worker context or automatically pass its conversation history into the job. Record the operational role separately. An engineer can commission a job for another role without moving the engineer's chat or creating a new runtime profile.

Attach task skills in dependency order. An absolute existing `workdir` deliberately loads project instructions and scopes file/terminal tools; a default detached run may not have them. Verify the job's effective toolsets and credential routes. Desktop-only tools and interactive clarification are not a cron browser route. Leave recursive scheduling disabled unless separately commissioned.

Use explicit schedule expressions such as `in 30m` or `every 2h`, then read back their saved meaning and next run. Set an IANA timezone for wall-clock schedules. Inspect the installed missed-run policy rather than guessing whether downtime replays every missed interval.

Where available, paused-at-create supports a controlled canary without a create/pause race. Manual Run can still execute a paused definition. Preserve a job's stable ID and history on edits rather than deleting and recreating it.

## State, resources and delivery

Native continuity supplies previous substantive output and may include errors. It does not replace verified domain checkpoints. `context_from` can read the latest completed upstream output without waiting for a same-tick run. A briefing must therefore inspect receipt timestamps and coverage, mark stale or missing inputs, and retain late outputs for the next edition.

Scheduler tick and same-job protections do not serialize different jobs sharing a browser. Prefer one coordinator for one shared resource; verify exclusion against other users of that resource before adding a lock or changing global concurrency. Bound retry and runtime policy from observed work. Avoid blanket process kills and permission changes as diagnosis.

Choose delivery explicitly. Local output is suitable for collection consumed by a later briefing. Inbox can notify; Bot Chat starts another agent turn and can interrupt or add cost. Check the actual receiving behaviour. Inspect execution and delivery separately, and resolve an unknown send before retrying it. A report about a blocker is not a completed search.

Where supported, `[CRON_FAILURE]` alone on the first line marks a completed agent turn whose task failed. Script-only failures use a nonzero exit. Emit only `[SILENT]` for successful work with nothing reportable, while preserving its coverage receipt. Check support in the deployed version rather than relying on a marker universally.

## Stateful browser jobs

For Camofox, verify both the plugin and separate server; installing the plugin does not launch the server. Establish whether the host supports a persistent process or a bounded start/use/checkpoint/stop lifecycle. Do not assume a process left by an interactive chat survives into a scheduled run.

Choose the identity the worker will actually use. Profile persistence and per-job durable identity are different: enabling job identities can start that job signed out, and a child does not automatically inherit its parent's identity. Authenticate the selected identity through a supported human login route and prove access to the intended account and source. Cookie presence alone does not establish a working X search or Following scope. Use an explicit operator bridge if children cannot control the authenticated context.

Carry useful login and source-access evidence from an engineering trial into commissioning. Preserve its tested identity where the intended operating arrangement supports that; otherwise verify the new identity explicitly. Do not promise an existing login transfers. Verify each required surface separately: for example, ordinary X search access does not establish X Pro deck access, and public results do not establish the Following scope.

Session end is not proof that cookies reached disk. Follow the server's documented graceful checkpoint/shutdown path, then verify login reuse after restart when restart survival matters. Keep control endpoints local or authenticated through supported secure transport. Read current vault guidance rather than typing credentials into tool snapshots.

Preserve stable job IDs when editing durable browser jobs. Removing a job does not automatically close its Camofox session or erase its persisted cookies. The documented `hermes camofox identity <job_id>` command closes a live session; it is not an identity-inspection command. Treat cleanup as a separate scoped operation.

## Acceptance and diagnosis

Check: saved definition → actual timed trigger → worker tools and task result → durable output → delivery/receiving consumption → next-run recovery where relevant. Manual dispatch establishes neither automatic triggering nor terminal completion. Keep the runtime's success label separate from useful-task evidence.

If it fails, identify the layer first: job/profile, timing/gateway, skills/tools/authentication, source coverage, or delivery. Preserve completed units. Unknown/interrupted execution may have side effects; inspect its receipt before retrying. Record only the level tested in the operational overview.

## Known documentation discrepancies

The reviewed troubleshooting page calls bare durations one-shot and jobs sequential, while the current feature reference describes recurring bare durations and a worker pool. It also contains older delivery and silence descriptions. The patterns guide understates natural-language scheduling support. The main feature reference itself contains conflicting catch-up and recursive-scheduling wording. Use explicit intent, installed schema and observed behaviour; do not turn one paragraph into an assumed universal default.
