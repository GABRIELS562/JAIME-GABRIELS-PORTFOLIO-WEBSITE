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

**No animation library.** Every movement is CSS: transform, opacity or
clip-path. Motion would have added about 30 KB gzipped for the same result.

**No code splitting.** All sections below the fold add about 10 KB gzipped.
Splitting them would cost more requests than it saves.

**No inline styles or scripts.** Positions come from data attributes and
`public/theme.js` is a file, so the Content-Security-Policy has no exceptions.
The local preview sends the production headers, so the tests run under it.

**The hash is the identity.** A DNA analyst decides whether two profiles match.
Each record's hash is drawn as a row of peaks, so a changed record is something
you can see. The colours and the typeface (made to keep similar characters
apart) follow from that. It is a drawing of a hash, not genetic data, and says so.

**One step at a time.** After a release the page offers one main button: change a
record, check the records, run again. Offered all at once, most people would
stop at "Released" and never see the mismatch.

**Light first.** The page is drawn for the light theme, and starts in it
whatever the system setting. Dark is there for those who choose it.

**Amber means one thing.** A gate, or something waiting for a person.

**The page does not repeat the CV.** Most visitors arrive from it. The site
shows what a CV cannot: how Jaime thinks, and what went wrong. Duties, skills,
certifications and job history are left to the CV.

**A rejected release is stopped, not rolled back.** The gate sits before
Deploy, so there is nothing in production to undo.

**Only published work is described.** Each story links to the exact file on the
project's public branch, so a reader can check it.

**The CV is requested, not downloaded.** It carries a phone number, and this
repository and site are public. The button opens an email with the subject
filled in.

**No preview deploys.** A Cloudflare token that can upload a preview can also
deploy to production, and any branch could use it. That would be a way around
the approval gate, so the token exists only inside the `production`
environment. Pull requests keep the built site as an artifact instead.

**The deploy job is off by default.** GitHub creates a missing environment with
no protection. `DEPLOY_ENABLED` stays unset until the reviewer is in place, so
nothing can go live ungated.

**Small logos beside the certifications, at Jaime's request.** They are one
colour, come from Devicon (MIT) and are part of the page, so nothing loads from
another site. They are vendor logos, not the official certification badges.

**Cloudflare may not alter the page.** Web Analytics is on for the whole
domain and adds its script to every site under it. The `no-transform` header
opts this one out, and the content security policy blocks the script anyway.

**TypeScript 6.0, not 7.** typescript-eslint does not support 7 yet.
