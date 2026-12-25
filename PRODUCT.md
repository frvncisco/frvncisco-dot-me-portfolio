# Product

Why this site exists, who it is for and what is ruled out. How it looks and sounds is decided in Nightframe, the design system; where the two disagree on that, Nightframe wins. Lines marked **Proposed** are not decided yet.

## Register

brand

## Platform

web

## Users

**Proposed.** In order of priority:

| Reader                                    | Arrives to find out                           | Needs                                                           |
| ----------------------------------------- | --------------------------------------------- | --------------------------------------------------------------- |
| Hiring manager or design engineering lead | Can this person design and ship an interface? | The site working well, then the job history                     |
| Recruiter                                 | Title, years, stack, how to reach out         | All four on About, without digging                              |
| Design engineers and other peers          | How was this built?                           | Source on GitHub, motion and details that hold up to inspection |

When they conflict, clarity for the first reader beats cleverness for the third.

## Product purpose

The portfolio of Francisco Santana, a frontend design engineer in Atlanta. It is a business card, not a case study archive: it doesn't argue that the work is careful, it shows it in how the site is made.

**Proposed measure of success:** a conversation about a frontend or design engineering role that starts from the site. Page views are not the goal.

## Positioning

> I'm Francisco Santana, a frontend design engineer. I take interfaces from first sketch to shipped code.

A visitor leaves Home knowing three things: the name, that Francisco is a frontend engineer who can work across the stack, and that design is part of the job.

| Claim          | Rule                                                                          |
| -------------- | ----------------------------------------------------------------------------- |
| Seniority      | No "senior" in headlines or page titles. Real job titles appear in Experience |
| Range          | "Works across the stack", not "full-stack engineer"                           |
| Design systems | "Contributed to" for an employer's system. "Built" only for Nightframe        |
| Accessibility  | "Focus on", never "expert"                                                    |
| Metrics        | None in v1. Say the result in words                                           |
| AI             | Not in the headline. The bio may mention prototyping with Claude, once        |
| Employers      | Named in Experience, never in a headline                                      |

## Conversion and proof

- **One action:** "Work with me", which leads to About and its email, résumé, LinkedIn and GitHub links. There is no Contact page or form.
- **Proposed belief ladder:** this is a real person. They can ship. They have taste, and the site is the evidence. They are worth an email.

Proof on hand:

- **The site and its public source.** Colors and type are generated from the design system's tokens, and a check fails on values typed by hand. Component stories run accessibility checks in CI. The Lighthouse job fails below 100 for accessibility. The grain art is drawn in code.
- **Work history.** About 7 years building web applications, at Niche and Blackhawk Network.
- **Training in both halves.** A computer science degree, and UX design study after it.

Not on hand, so never implied: case studies, testimonials, usage numbers.

## Pages

| Page     | Job                                                                                                                          | State                                                                |
| -------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Home     | Name, role, one sentence                                                                                                     | Built                                                                |
| About    | Bio, experience, skills, tools, then "Out of office" for the person                                                          | Built. Some photos, places and links are placeholders (`BACKLOG.md`) |
| Work     | Product and design system work                                                                                               | "Coming soon". Contents undecided, so promise nothing                |
| Play     | **Proposed:** things made for their own sake, such as the grain patterns and small interactive pieces. Hobbies stay on About | In v1 scope, not started                                             |
| Writings | Posts                                                                                                                        | Built, off behind `FEATURE_BLOG`                                     |

## Brand personality

Professional and personal together: careful, warm, direct and a little playful. Quirky is welcome when it stays approachable.

- **First person, plain verbs, short sentences.** Contractions. Sentence case. No exclamation marks or emoji.
- **The art carries the personality.** Grainy patterns and shapes with hard edges, in Fraunces, Geist and Geist Mono on a dark ground.
- **Proposed:** dry humor in body copy and small asides, never in navigation, page titles or errors, and never where it costs a fact.

References, and what to take from each (not layouts to copy):

| Site                                        | Take                                 |
| ------------------------------------------- | ------------------------------------ |
| [chester.how](https://chester.how/)         | Personality, voice, type, simplicity |
| [andreas.vision](https://andreas.vision/)   | Branding, color, animation, voice    |
| [wonder.design](https://wonder.design/)     | Overall look, side lines             |
| [piccalil.li](https://piccalil.li/)         | Navigation                           |
| [danielsun.space](https://danielsun.space/) | Hero text alignment and size         |

## Anti-references

Whole genres that are out:

- The template developer portfolio. This repo started from one, so the drift risk is real.
- A wall of case studies and metrics.
- The generated SaaS landing page: gradient hero, three feature cards, testimonial wall.
- Scroll theatre.

Also out, each one tried or considered and rejected:

- A light theme.
- Texture in the side gutters, hatching, corner squares, fine grids, cells that share lines.
- A nav that changes shape or moves content between pages.
- Page transition animations, and textures on nav hover.
- Copy that repeats what is already on screen.
- Jagged edges on art, fast or endlessly looping hero motion, flat drawings beside grain art.
- Pages that feel busy.

Words to avoid: passionate, love building things, craft (as a verb), leverage, seamless, delightful, pixel-perfect, ninja, solutions.

## Design principles

1. **Show it.** A claim the site can demonstrate is demonstrated, not described.
2. **Real or absent.** No invented content. A link with no destination is left out. No placeholder ships at launch.
3. **Say it once.** One idea per sentence, one place per fact.
4. **Predictable frame, expressive content.** The nav and the column stay put. Art and tiles can play.
5. **Motion earns its place.** It settles or answers the visitor, and everything looks finished when still.
6. **Design system first.** Change Nightframe, then the code, then Penpot.
7. **Judge one screen against one reference** before building more. **Proposed** as a standing rule.

## Accessibility and inclusion

**Proposed target:** WCAG 2.2 AA.

- Reduced motion shows a still.
- Color is never the only signal, and every control has a visible focus state.
- Controls are at least 44px on phones, and hold up in forced colors mode.
- Text on art keeps at least 4.5:1 contrast.
- One accepted exception: the Home art moves for about 15 seconds with no pause control.

## Open questions

- Which title leads? Home says "frontend design engineer", the résumé says "Senior Frontend Engineer", the link preview says "software engineer", and Nightframe's voice draft says "frontend engineer".
- What goes on Work, and does v1 launch without it?
- What is Play, and does launch wait for it?
- How much humor? Nightframe's voice draft keeps jokes out of the copy, but the About page already has some.

## Related files

- [Nightframe](https://claude.ai/artifact/EG68fzVPsfUoRGoX8RUnGf) (private): tokens, components, page specs, brand and voice.
- [`design/nightframe/tokens.json`](./design/nightframe/tokens.json): the token copy the code builds from.
- [`AGENTS.md`](./AGENTS.md): how to work in the code. [`BACKLOG.md`](./BACKLOG.md): what was put off.
