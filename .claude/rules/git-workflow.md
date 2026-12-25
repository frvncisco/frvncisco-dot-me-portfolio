# Git workflow

- **Branch flow:** feature branch -> `dev` (staging, flags on) -> `main`. Open PRs against `dev`; promote `dev` to `main` with its own PR. Don't push directly to `dev` or `main`.
- **Dependabot:** version-update PRs target `dev` (`target-branch` in `.github/dependabot.yml`), like any other change. Dependabot reads that file from `main`, so a change to it applies after the next promotion. Security-update PRs always target the default branch (`main`); merge those into `dev` first or promote promptly.
- **Merge method:** use "Create a merge commit", not squash or rebase. `.git-blame-ignore-revs` lists formatting commits by SHA, and squash or rebase merges rewrite those SHAs, so blame would stop skipping them. Merge commits also keep the small per-change commits this workflow asks for.
- **Old history:** the pre-reset `main` is tagged `archive/pre-reset`. Don't delete the tag.
- **Commits:** follow the `commit` skill (`.claude/skills/commit`): conventional format `type(scope): subject` (imperative, no period, about 50 characters), body only when the subject isn't enough. Small, logical commits; separate unrelated changes (e.g. content edits vs code fixes). Stage specific paths rather than everything (see below). End with the `Co-Authored-By` trailer for the assisting model when one is configured.
- **Hooks:** no Husky/lint-staged hooks are installed, so the verification gate in `testing.md` is the check, and CI (`.github/workflows/ci.yml`) runs it on every pull request and on pushes to `dev` and `main`. The "Require CI" ruleset makes the `check` job required to merge into `dev` or `main`. The `audit` job is not required, so a new advisory never blocks a deploy; a red audit job means a new advisory, so fix it in its own PR, as with any advisory. Don't use `--no-verify` to hide a failing gate.
- **Check `git status` before committing.** The user edits files (notably `src/data/resume.tsx`) outside of Claude sessions. Stage specific paths (`git add <path>`), not `git add -A`, and never fold their uncommitted edits into an unrelated commit without asking.
- `AGENTS.md` is rewritten by `next dev`; commit it with related work so the tree stays clean.
- Never force-push, reset or delete shared branches without explicit approval.
- PR descriptions: summary, what was verified, anything not verified or left unresolved. Keep pinned dependencies and their reason in the PR.
- **`gh` commands must name the repo:** this clone has `upstream` (leerob/next-mdx-blog) and `magicui` remotes, so bare `gh pr ...` can resolve to the wrong repository. Always pass `-R frvncisco/frvncisco-dot-me-portfolio`.
- **PR review:** use the `pr-review` skill (`/pr-review <n>`). It reports findings locally and doesn't post to GitHub unless asked.
