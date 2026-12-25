# Documentation

- Keep `README.md` accurate: stack, commands, feature flags, project structure. Update it in the same change that alters any of those.
- Update `AGENTS.md` and the relevant `.claude/rules/*.md` when a convention, command, pin or gotcha changes. Keep `AGENTS.md` to rules and traps, under about 100 lines: descriptions go in `ARCHITECTURE.md` or `README.md`, and the map of docs is in `CLAUDE.md`.
- Code comments explain non-obvious reasons (build-time env, browser quirks, library pins). Don't narrate what the code does, and don't leave TODO comments without an owner or reason.
- Record pinned dependencies and why in the commit message and PR (e.g. eslint 9, typescript 6.0).
- Don't write new standalone docs files unless asked. Component and pattern docs are the exception: they are Storybook `.mdx` pages, which follow Nightframe. Link to them instead of repeating them elsewhere.
