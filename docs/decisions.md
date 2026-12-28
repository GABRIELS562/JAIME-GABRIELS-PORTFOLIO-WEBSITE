# Decisions

**Prerendered React, no server.** The build writes the finished HTML into
`dist/index.html`, and React takes over from there. The text shows before
JavaScript loads, and still shows if it never does.

**Separate text shades.** The base cyan, amber, green and red are too weak to
read as small text on a light background. Each has a `-text` shade that passes
WCAG AA, and `tokens.test.ts` fails if one stops passing.

**Amber means one thing.** A gate, or something waiting for a person.

**The theme script is a file.** `public/theme.js` runs before first paint, which
avoids a flash and lets the Content-Security-Policy forbid inline scripts.

**Missing content is typed.** A `todo(...)` in `src/content.ts` is a dashed
marker in development and absent in production. It cannot ship by accident.

**TypeScript 6.0, not 7.** typescript-eslint does not support 7 yet.
