# Repository working rules

Read [development integration and maintenance](docs/DEV_INTEGRATION.md), [STATUS](STATUS.md), [TODO](TODO.md) and the affected module's existing audit/source records before editing.

- Work from current dev; preserve concurrent changes. Main is production and requires explicit owner-approved promotion. Do not deploy dev publicly or add private material to this public repository.
- Keep code and UI simple, modern, accessible and consistent. Prefer existing native components, supported runtimes, pinned dependencies and scoped changes over a rewrite. Reuse automated checks and regenerate derived files from canonical sources.
- For research, verify exact source identity and passages, current scholarship, corrections/retractions and dated evidence; distinguish quotations, source-backed claims, inference, user observations and unresolved questions. Do not use boilerplate contrast rhetoric where direct prose suffices. Preserve audit history.
- Check relevant changed behavior, run integration gates and record a concise exact-revision checkpoint. Do not redo accepted work without a changed input. Use the QA review register and the existing review queues rather than parallel systems.
- Final acceptance and production approval are separate from dev integration. See the detailed integration document for standards, recurring controls and release requirements.
