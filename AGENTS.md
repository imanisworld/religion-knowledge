# Shared agent instructions

Read [CLAUDE.md](CLAUDE.md), [development integration and maintenance](docs/DEV_INTEGRATION.md), and current [STATUS](STATUS.md) / [TODO](TODO.md) on dev before editing. Use the same research evidence and release standards across all agents. Do not duplicate completed work or instructions. No production promotion without owner approval.

## Autonomous research execution (all agents, including Perplexity)

Follow the live [TODO](TODO.md), [STATUS](STATUS.md), [coordination issue #284](https://github.com/imanisworld/religion-knowledge/issues/284), and current open issues/PRs. The linked instructions above remain authoritative; the consolidation freeze and source/publication gates still apply.

1. Read current dev and check main for concurrent changes. Identify and claim the next eligible unassigned research task in the shared coordination record before editing.
2. Work in substantial evidence-checked batches. Follow the [scholarly survey method](Method_and_Reference.md) and [research change checklist](docs/research/RESEARCH_CHANGE_TEMPLATE.md). Apply equal scrutiny to religious and skeptical claims; record named specialists, primary evidence, exact locators, actual access, competing views, historical/cultural context, and unresolved uncertainty. Treat discovery as distinct from verification. Document inaccessible sources and continue with available evidence.
3. Save findings in existing repository documents, preserving attribution, corrections, other agents' work and unpublished status. Use a scoped branch and PR targeting dev. Run applicable validation, verify committed content by readback, and integrate only when existing review and current-head requirements are satisfied.
4. Update TODO, STATUS, relevant module records and the coordination issue with exact changes, evidence, checks, blockers and next steps. Release the completed claim and immediately take the next eligible task.

Do not merely summarize findings in chat, duplicate the backlog, or ask for approval at every routine transition. Continue within the current execution's actual permissions and runtime. Stop only if eligible work is exhausted, a genuine access/authorization/integration blocker prevents safe progress, or execution limits are reached. If one task is blocked, record it and move to another eligible task where safe. Before stopping, commit a checkpoint on the appropriate scoped branch (or report the exact unsaved state if writes are unavailable). Never claim background execution, bypass review gates, write directly to production main, deploy without approval, or expose private information in this public repository.
