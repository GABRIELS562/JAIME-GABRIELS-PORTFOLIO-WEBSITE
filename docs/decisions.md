# Decisions

**Prerendered React, no server.** The build writes the finished HTML into
`dist/`, and React takes over from there. The text shows before JavaScript
loads, and still shows if it never does.

**The release is a pure state machine.** `src/chain/machine.ts` has no timers,
DOM or hashing. One test walks every state that can be reached without an
approval and proves Deploy is not among them.

**The approval is recorded when it is given.** The gate's own row says
"approved by visitor", before Deploy and Monitor. A record written after the
fact would be the thing this animation argues against.

**No animation library.** Every movement is a CSS transition of transform or
opacity. Motion would have added about 30 KB gzipped for the same result.

**No code splitting.** All sections below the fold add about 10 KB gzipped.
Splitting them would cost more requests than it saves.

**No inline styles or scripts.** Positions come from data attributes and
`public/theme.js` is a file, so the Content-Security-Policy has no exceptions.
The local preview sends the production headers, so the tests run under it.

**Separate text shades.** The base cyan, amber, green and red are too weak to
read as small text on a light background. Each has a `-text` shade that passes
WCAG AA, and `tokens.test.ts` fails if one stops passing.

**Amber means one thing.** A gate, or something waiting for a person.

**The page does not repeat the CV.** Most visitors arrive from it. A fact stays
only if a CV cannot show it, or if it helps someone decide or make contact.
Full skills, the bootcamp and smaller engagements are left to the CV.

**A rejected release is stopped, not rolled back.** The gate sits before
Deploy, so there is nothing in production to undo.

**A project's decisions appear only with its public source.** They are claims
about code, so a reader must be able to check them.

**Missing content is typed.** A `todo(...)` in `src/content.ts`
shows as a dashed marker in development and never reaches a build.

**No preview deploys.** A Cloudflare token that can upload a preview can also
deploy to production, and any branch could use it. That would be a way around
the approval gate, so the token exists only inside the `production`
environment. Pull requests keep the built site as an artifact instead.

**The deploy job is off by default.** GitHub creates a missing environment with
no protection. `DEPLOY_ENABLED` stays unset until the reviewer is in place, so
nothing can go live ungated.

**TypeScript 6.0, not 7.** typescript-eslint does not support 7 yet.
