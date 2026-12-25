@AGENTS.md

# Where to find things

| You need                                                                             | Read                                                                                   |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| Who the site is for, what it claims, what is ruled out                               | `PRODUCT.md`, before writing copy or designing a page                                  |
| What owns what, rendering, outside services, security, how to add a page or tile     | `ARCHITECTURE.md`                                                                      |
| Setup, commands, feature flags, launch lock, site URL, editing content, version pins | `README.md`                                                                            |
| Rules and traps                                                                      | `AGENTS.md` (imported above)                                                           |
| How to use coded components and patterns                                             | Storybook (`pnpm storybook`): `*.mdx` beside components, `src/docs/`                   |
| Tokens, component and page specs, brand and voice                                    | [Nightframe](https://claude.ai/artifact/EG68fzVPsfUoRGoX8RUnGf) (private to Francisco) |
| What was put off, and placeholder content                                            | `BACKLOG.md`                                                                           |
| TypeScript and style                                                                 | `.claude/rules/code-style.md`                                                          |
| Posts and MDX                                                                        | `.claude/rules/content-blog.md`                                                        |
| Tests and verification                                                               | `.claude/rules/testing.md`                                                             |
| Branches, commits, pull requests                                                     | `.claude/rules/git-workflow.md`                                                        |
| Docs and comments                                                                    | `.claude/rules/documentation.md`                                                       |
| How to plan, ask and report                                                          | `.claude/rules/agents.md`                                                              |

## Claude Code only

- Review diffs with the `code-reviewer` agent.
- `.claude/launch.json` starts the dev server via `./node_modules/.bin/next dev`.
