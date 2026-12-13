---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["support/index.html","privacy/index.html","404.html"]
---

## Scope

The landing page of copee.adinugroho.app (`index.html`). Visitor mode: Persuade. The
same world dresses `/support/`, `/privacy/` and `404.html`, which are Read pages.

## Audience, job, action

- Audience: Mac users who copy and paste often, deciding whether Copee is for them.
- Job: understand in seconds that Copee is a clipboard history whose clips know what
  they are, and paste in the form the app in front needs.
- Action: Copee is not on the App Store yet. The status reads "Coming soon to the Mac
  App Store", with no link. The working action on the page is the live shelf: the
  visitor picks a clip and copies any of its forms to their real clipboard.
- Proof: the shelf itself, drawn to match the shipped app, with sample clips labeled
  as samples. No testimonials, numbers, awards or prices exist. None are invented.

## Constraints

- Type: system fonts only. This is the user's decision: no web font is downloaded or
  requested. SF Pro on a Mac (`-apple-system, BlinkMacSystemFont, system-ui`), the
  platform sans elsewhere. Forms and code in `ui-monospace, "SF Mono", Menlo`.
- No third-party requests of any kind: no fonts, analytics, CDNs or embeds.
- Static HTML, CSS and one small script. The page must read fully with no script.

## Direction contract

THESIS: Each clip is set like a typeface in a specimen sheet: one thing, shown in
every form it can paste as. The page refuses the category default, a white page with
a centered headline over a MacBook mockup and a feature carousel.

OWN-WORLD: A printed specimen sheet in three inks from the app icon. The ground is
sage (#8BA68D). Text is deep green ink at full density (about #1D2F25). Deep green
(#3C5848) fills bands. Cream (#EFE9D4) is the paper of reading pages and the type on
deep green bands. Hairline ink rules, a measured 12-column grid, one baseline unit,
tabular figures, and a label grid (kind, number of forms, key) on every entry. Ember
(#FF563C) appears only inside the shelf, which keeps the app's own warm glass.

STORY: The visitor sees one link set in its six Paste As forms and the real shelf
under it. They click another clip and the specimen resets in that clip's forms. They
click a form and it lands on their own clipboard. Below, they learn the kinds, the
keys, the paste queue, what stays on the Mac, and what Copee Pro adds.

FIRST VIEWPORT: A header strip on an ink rule: icon and wordmark at left, section
links, and the "Coming soon" status at right. Left half: "One copy. Every form." as
the display line at 6rem, a three-sentence lede, and the status with system needs.
Right half: the specimen waterfall of the selected clip, with a label grid on top.
Each form gets one row. The ⌥ key and form name sit in a left column, and the form is
set in mono at stepping sizes. Docked along the bottom edge, at the app's true scale, the shelf.

FORM: Kind Specimen, number 4 on my ordered list of seven. seed:dfe852cc4091c676

Signature interaction: selecting a clip on the shelf (click, or ← → while the shelf
has focus) lifts it under the Lift Rule and resets the specimen. Each specimen row is
a button that copies that form, and ⌥1 to ⌥6 do the same.

Motion grammar: one authored moment. When the specimen resets, its rows are set again
from the baseline. A clip-path wipe reveals each row, with a 40 ms stagger and an
exponential ease-out. Everything else is the app's own: the lift, and the filter pill
sliding. Reduced motion swaps both for an instant change.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- The App Store link and app ID, once Copee is live.
- Prices, which must not appear until set in App Store Connect.
