<!-- BEGIN FYURAA WORKSPACE v2 -->
Read `.agents/context.md` first; start with at most 1–3 relevant documents. Global source: `C:/knowledge/Obsidian-Vault/01-global/agent-context/bootstrap.md`.
HARD DENY: never inspect `.env*`, auth.json, credentials/token stores, private keys, .npmrc/.pypirc/.netrc; never traverse node_modules, target, dist, build, .next/.nuxt, coverage, cache, vendor, logs or .git contents. Native credential managers may authenticate without exposing secrets. Use ordinary git status/diff metadata commands when relevant, not manual .git browsing.
PRD/SRS/design/ADR/roadmap/state stay INTERNAL project. Contract/test before feature code; targeted cheap RED/GREEN per slice; heavy gates at checkpoints, not each edit. These latest user constraints supersede conflicting vendor boilerplate; retain all compatible project-specific design/scope rules. No automatic install/push/deploy.
<!-- END FYURAA WORKSPACE v2 -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
