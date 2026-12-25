# Git workflow

- **Branch flow:** feature branch -> `dev` (the default branch: staging, flags on) -> `main`, which gets `dev` through its own PR.
- **Commits:** follow the `commit` skill (`.claude/skills/commit`): conventional format `type(scope): subject` (imperative, no period, about 50 characters), body only when the subject isn't enough. Small, logical commits; separate unrelated changes (e.g. content edits vs code fixes). Stage specific paths rather than everything (see below). End with the `Co-Authored-By` trailer for the assisting model when one is configured.
- **Hooks:** no Husky/lint-staged hooks are installed, so the verification gate in `testing.md` is the check, and CI (`.github/workflows/ci.yml`) runs it on every pull request and on pushes to `dev` and `main`. A red `audit` job means a new advisory: fix it in its own PR. Don't use `--no-verify` to hide a failing gate.
- **Check `git status` before committing.** The user edits files (notably `src/data/resume.tsx`) outside of Claude sessions. Stage specific paths (`git add <path>`), not `git add -A`, and never fold their uncommitted edits into an unrelated commit without asking.
- `AGENTS.md` is rewritten by `next dev`; commit it with related work so the tree stays clean.
- PR descriptions: summary, what was verified, anything not verified or left unresolved. Keep pinned dependencies and their reason in the PR.
- **`gh` commands must name the repo:** this clone has `upstream` (leerob/next-mdx-blog) and `magicui` remotes, so bare `gh pr ...` can resolve to the wrong repository. Always pass `-R frvncisco/frvncisco-dot-me-portfolio`.
- **PR review:** use the `pr-review` skill (`/pr-review <n>`). It reports findings locally and doesn't post to GitHub unless asked.
