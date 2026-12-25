@AGENTS.md

# Claude Code

Shared instructions live in `AGENTS.md`, imported above. Only Claude Code specifics go here.

- Skills: `/commit` (conventional commits) and `/pr-review`.
- Review diffs with the `code-reviewer` agent.
- `.claude/launch.json` starts the dev server via `./node_modules/.bin/next dev`.
