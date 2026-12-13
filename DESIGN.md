---
name: Copee site
description: A specimen sheet in three inks for Copee, the clipboard history whose clips know what they are.
colors:
  sage: "#8BA68D"
  ink: "#1D2F25"
  deep: "#3C5848"
  cream: "#EFE9D4"
  rule-soft: "rgb(29 47 37 / 0.34)"
  tint: "rgb(29 47 37 / 0.08)"
  band-rule: "rgb(239 233 212 / 0.4)"
  ember: "#FF563C"
  ember-run-mid: "#D93214"
  ember-run-deep: "#B01F08"
  kind-on-selected: "#FFE0D8"
  ember-core: "#EC3013"
  ember-flare: "#FF8A72"
  shelf-white: "#FBF7F6"
  shelf-soft: "rgb(251 247 246 / 0.76)"
  shelf-soft-contrast: "rgb(251 247 246 / 0.92)"
  shelf-faint: "rgb(251 247 246 / 0.52)"
  shelf-faint-contrast: "rgb(251 247 246 / 0.74)"
  shelf-edge: "rgb(255 255 255 / 0.14)"
  shelf-blush: "#FFC4B8"
  shelf-coral: "#FF9783"
  shelf-charcoal: "#14100F"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "clamp(3rem, min(7.2vw, 10.6svh), 6rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.038em"
  read-display:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "clamp(48px, 6.4vw, 88px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.038em"
  numeral:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "clamp(72px, 9vw, 128px)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\""
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "clamp(30px, 3.1vw, 44px)"
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: "-0.028em"
  read-headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "30px"
    fontWeight: 700
    lineHeight: "36px"
    letterSpacing: "-0.022em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: "32px"
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 650
    lineHeight: "28px"
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "24px"
  read-body:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "28px"
  small:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "24px"
  nav:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, system-ui, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: "20px"
    fontFeature: "\"tnum\""
  mono-specimen:
    fontFamily: "ui-monospace, \"SF Mono\", SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "clamp(15px, 1.6vw, 24px)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  mono-data:
    fontFamily: "ui-monospace, \"SF Mono\", SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "28px"
rounded:
  focus: "3px"
  key: "5px"
  skip: "6px"
  store-link: "10px"
  pill: "999px"
  shelf: "30px"
  slab: "20px"
spacing:
  margin: "clamp(20px, 3.4vw, 48px)"
  gutter: "clamp(16px, 1.7vw, 24px)"
  baseline: "4px"
  row: "12px"
  stack: "16px"
  head-gap: "24px"
  block: "40px"
  sub-section: "56px"
  sub-section-wide: "64px"
  section: "clamp(72px, 9vw, 136px)"
  max-width: "1600px"
components:
  specimen-row:
    textColor: "{colors.ink}"
    typography: "{typography.mono-specimen}"
    height: "clamp(40px, 5.2svh, 50px)"
    padding: "0 8px 0 0"
  specimen-row-hover:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
  label-grid:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "8px 0"
  key-cap:
    textColor: "{colors.ink}"
    rounded: "{rounded.key}"
    padding: "0 0.3em"
  copied-status:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "3px 10px 3px 8px"
  store-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.store-link}"
    padding: "10px 18px"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    rounded: "{rounded.skip}"
    padding: "8px 14px"
  masthead:
    textColor: "{colors.ink}"
    typography: "{typography.nav}"
    height: "56px"
  privacy-band:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.cream}"
    padding: "clamp(64px, 8vw, 112px) 0"
  reading-paper:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.read-body}"
    width: "32em"
  shelf:
    textColor: "#FBF7F6"
    rounded: "{rounded.shelf}"
    height: "364px"
  shelf-slab:
    textColor: "#FBF7F6"
    rounded: "{rounded.slab}"
    width: "224px"
    height: "240px"
  shelf-filter-active:
    backgroundColor: "{colors.ember-run-deep}"
    textColor: "#FFFFFF"
    rounded: "{rounded.pill}"
    padding: "6px 15px"
---

# Design System: Copee site

## Overview

**Creative North Star: "The Specimen Sheet"**

The site is a printed type-specimen sheet in three inks from the app icon. Each clip is set the way a foundry sets a typeface: one thing, shown in every form it can paste as, each form on its own ruled line. The ground is sage paper with deep green ink. Deep green bands reverse to cream type, and reading pages are cream paper. Hairline ink rules, a twelve-column grid, tabular figures and a label grid over every entry give the structure. Boxes, cards and shadows do not.

One object is not printed: the Copee shelf, set into the sheet at the app's true scale. It keeps the app's own warm glass and its one Ember accent, so the visitor sees the shipped product and not a drawing of it. The sheet is flat and quiet, and the shelf is the only lit thing on the page.

Type is the system face only (SF Pro and SF Mono on a Mac). This is the user's decision. They declined a web font download, and the site makes no third-party request. Heavy display weight, tight tracking and a mono waterfall do the work of a custom face.

**Key Characteristics:**
- Three inks on sage: deep green ink text, deep green bands, cream paper and cream type on bands.
- Hairline ink rules carry all structure. A 2px ink rule over a 1px ink rule opens every label grid and table.
- A twelve-column grid inside a 1600px sheet, with fluid margins and gutters.
- Tabular figures on every label, count, key and date.
- Sentence case everywhere. Nothing is in capitals or letter-spaced open.
- Ember exists only inside the shelf.

## Colors

A three-ink print palette from the app icon, plus the shelf's Ember, which never leaves the shelf.

### Primary
- **Specimen Ink** (`{colors.ink}`): all text on sage and cream, every rule, focus rings, and the fill of the copied status and the skip link. It holds about 5.3:1 on sage and 11.6:1 on cream.

### Secondary
- **Band Green** (`{colors.deep}`): the fill of full-width bands (the privacy band). Type on it is cream, at about 6.4:1.

### Neutral
- **Sage Ground** (`{colors.sage}`): the page ground on the landing page, and the masthead and footer of every page.
- **Cream Paper** (`{colors.cream}`): the ground of reading pages (support, privacy, 404) under ink. It is also the type and rules on deep green bands, and the text on ink fills.
- **Soft Rule** (`{colors.rule-soft}`): the hairline between rows inside a ruled list or table.
- **Ink Tint** (`{colors.tint}`): the hover wash on a specimen row. A stronger 13% ink wash marks the pressed row.
- **Band Rule** (`{colors.band-rule}`): the hairline between rows on a deep green band.

### Tertiary (shelf only)
- **Ember** (`{colors.ember}`): the 2px ring and glow of the selected slab, inside the shelf and nowhere else.
- **Ember Run, mid and deep** (`{colors.ember-run-mid}`, `{colors.ember-run-deep}`): the site's solid Ember fill. It is a 150° gradient from the app's Flare (#FF8A72), through the mid stop at 15%, to the deep stop. The app runs Flare to Core (#EC3013). The site darkens the run so that white text on the active filter pill and the pinned slot clears 4.5:1. Flare stays in the lit corner only.
- **Selected Kind Blush** (`{colors.kind-on-selected}`): the kind label on the selected slab. It is a step lighter than the app's Blush (#FFC4B8), so it holds 4.5:1 on the brighter fill of the selected slab.
- **The app's shelf tokens** (`{colors.ember-core}`, `{colors.ember-flare}`, `{colors.shelf-white}`, `{colors.shelf-soft}`, `{colors.shelf-faint}`, `{colors.shelf-edge}`, `{colors.shelf-blush}`, `{colors.shelf-coral}`, `{colors.shelf-charcoal}`): copies of the app's values, declared on `.shelf` in styles.css. The app's DESIGN.md gives their roles. The two `-contrast` tokens are the Soft and Faint White values with increased contrast. This file lists them so that the design checker knows them.

### Named Rules
**The Three Inks Rule.** The sheet is sage, ink, deep green and cream, and nothing else. Ink goes on sage or cream. Cream goes on deep green. No fourth hue, and no tints of the inks beyond the rule and wash opacities above.

**The Ember Stays on the Shelf Rule.** Ember and its gradient appear only inside the shelf. A color value shown as data on the sheet is ink text, never an Ember swatch.

## Typography

**Display Font:** the system sans (`-apple-system, BlinkMacSystemFont, system-ui`), with Segoe UI, Roboto, Helvetica Neue and Arial as fallbacks.
**Body Font:** the same system sans.
**Label/Mono Font:** the system mono (`ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace`).

**Character:** SF Pro in heavy, tightly tracked display sizes against SF Mono set as specimen. The sans speaks. The mono shows the actual forms of the clip, as a specimen sheet shows the face itself.

### Hierarchy
- **Display** (700, `{typography.display}`): the single display line of the landing page, balanced.
- **Read display** (700, `{typography.read-display}`): the H1 of reading pages.
- **Numeral** (700, `{typography.numeral}`): oversized tabular numerals in the paste queue section.
- **Headline** (700, `{typography.headline}`): section headings, balanced. The closing heading runs larger, at clamp(36px, 4.6vw, 64px).
- **Read headline** (700, 30px/36px): H2 on reading pages. A 2px ink rule opens each one.
- **Title** (700, 26px/32px): kind names in the kinds table, and plan names.
- **Subtitle** (650, 20px/28px): H3 on reading pages. Example data and reading-page link lists also use 20px.
- **Body** (400, 17px/24px): the base. The lede steps to clamp(17px, 1.3vw, 19px) at 1.5 and holds 33em. Section copy holds 34em.
- **Read body** (400, 18px/28px): reading pages, at a 32em measure.
- **Small** (400, 15px/24px): notes, system needs, key descriptions and plan terms.
- **Nav** (500, 14px/20px): masthead links and the footer.
- **Label** (600, 13px/20px, tabular): label grids, table heads and figure captions. Specimen form names use the same size at 500.
- **Mono specimen** (400, `{typography.mono-specimen}`, -0.01em): the forms of the selected clip.
- **Mono data** (400, 17px/28px): copied examples in the kinds table. The sample text in the queue runs clamp(15px, 1.35vw, 19px).

Weights in use: 400, 500, 600, 650 and 700. Line heights sit on a 4px baseline (20, 24, 28, 32, 36).

### Named Rules
**The Waterfall Rule.** In a specimen, the first form is at the full specimen size. Each next form steps down by a fixed ratio: 1, 0.86, 0.76, 0.68, 0.62, 0.56. The fourth form floors at 13px, and the fifth and sixth at 12px.

**The Tabular Figures Rule.** Every label grid, count, key, date, numeral and list marker uses tabular figures.

**The Sentence Case Rule.** Nothing is uppercase or letter-spaced open. Tracking only gets tighter, from -0.01em on labels to -0.04em on the numeral.

## Layout

A twelve-column grid (`repeat(12, minmax(0, 1fr))`) sits inside a sheet of 1600px at most. It has a fluid outer margin (`{spacing.margin}`) and gutter (`{spacing.gutter}`). On the landing page, the first viewport fills the screen below a 56px masthead. Copy is in columns 1-6, the specimen in 7-12, and the shelf docks along the bottom edge. Below the fold, each section puts its head in columns 1-5 and its matter in 7-12 or across all twelve. Reading pages set one column in columns 3-10.

The rhythm runs on 4px:
- 12px row padding inside ruled lists.
- 16px between stacked paragraphs.
- 24px from a section rule to its head.
- 40px between blocks.
- 56px or 64px to the main matter of a section.
- clamp(72px, 9vw, 136px) between sections.

Responsive behavior:
- Below 1000px, every column spans the full grid, and the first viewport no longer fills the screen.
- Below 760px, the nav goes to its own line and the kinds table becomes stacked rows. The queue and the key list go to one column, and the specimen label columns get narrower.
- Below 700px, the shelf keeps a readable scale and its bar scrolls sideways.

### Named Rules
**The Ruled Sheet Rule.** Rules draw the structure, never boxes. A 1px ink rule opens every section and the footer. A 2px ink rule over a 1px ink rule opens every label grid and table head. Soft rules divide the rows.

## Elevation & Depth

The sheet is flat. It has no shadows, no raised cards and no layered surfaces. The only depth on the sheet is the change of ground between sage, deep green bands and cream paper. All elevation in the system belongs to the shelf, which follows the depth model of the app (see the Shelf component).

### Named Rules
**The Flat Sheet Rule.** Nothing printed on the sheet casts a shadow. The shelf is the only object with depth, so it reads as the only lit object.

## Shapes

The sheet has square corners. Rules, tables and bands have no radius. Small radii appear only on small controls:
- Key caps (`{rounded.key}`).
- The skip link (`{rounded.skip}`).
- The future App Store link (`{rounded.store-link}`).
- Focus rings (`{rounded.focus}`).
- The copied-status capsule (`{rounded.pill}`).

Inside the shelf, the form language of the app holds. Capsules are for things you toggle or type into. Rounded rectangles are for slabs and wells, and an inner radius is always smaller than its container's.

## Components

### Specimen
The forms of one clip, set as a waterfall under a label grid.
- **Label grid:** kind, form count and shortcut in Label. A 2px ink rule over a 1px ink rule frames it. Columns are 2.25rem, 8.5rem, the rest, and auto.
- **Rows:** each form is a full-width button at the row height, with a soft rule below. The ⌥ key and the form name sit in the left columns. The form itself is in Mono specimen.
- **Hover, press and focus:** ink tint on hover, a 13% ink wash on press, and an inset 2px ink outline on focus.
- **Copied:** an ink capsule with a cream label shows at the right end of the row.
- **Motion:** each time the specimen resets, a clip-path wipe sets each row again from the baseline. It runs 520ms on `cubic-bezier(0.16, 1, 0.3, 1)`, with a 40ms stagger. With reduced motion, the change is instant.

### Label tables
The kinds table and similar matter. The head is in Label, on a 2px ink rule over a 1px ink rule. Soft rules divide the rows. The row name is in Title, counts and keys are in Small, and data is in Mono data. Below 760px, the rows stack.

### Key caps
Shortcuts are `kbd` at weight 600 with tabular figures. In running prose, a key cap adds a 1px ink border at 50% and a 5px radius. On deep green, the border is cream at 60%.

### Links and navigation
- **Inline links:** the text color, with a 1px underline at 55% ink and a 0.22em offset. On hover, the underline is 2px at full ink. On bands, the underline is cream at 60%.
- **Masthead:** the icon and wordmark (18px, 700) at left, Nav links, and the store status at right, all on a 1px ink rule. Nav links show no underline at rest. On hover or for the current page, they show a 2px underline.
- **Footer:** the same row on a 1px ink rule, at 14px/20px.

### Store status
Plain text ("Coming soon"). In the masthead it is weight 600. In the first viewport it is 19px/28px at 650, next to the system needs in Small. When an App Store link exists, it becomes an ink button with cream type (`{components.store-link}`).

### Privacy band
A full-bleed deep green band with cream type and cream band rules. Focus rings and selection turn cream on deep green. Its facts are a definition list on a 13rem grid.

### Reading paper
Support, privacy and 404 are on cream paper in Read body, at 32em. A 2px ink rule opens each H2. Soft rules frame link lists above and below.

### Edge diagrams
Ink line drawings (1.5px strokes, 8-unit corners) that show where the shelf can sit. Captions are in Label.

### Shelf (signature)
The Copee shelf, from the app's design system in `../../macos/Copee/DESIGN.md` ("Slabs on a Lit Shelf"). That file is normative for the shelf: its colors, type, radii, glass layers, the Lift Rule and the One Ember Rule. This file does not repeat them. On the site:
- **Scale:** every length is the app's point value times a `--px` unit. The unit is `min(1px, 100svh / 860, (100vw - 24px) / 700)`, so the shelf is at true scale on desktop and gets smaller to fit. On a phone, the unit floors at 0.93px.
- **Glass over sage:** the app's glass layers sit over a backdrop of `blur(30px) saturate(0.35) brightness(0.36)`. This darker backdrop is a site adaptation. Over sage, lighter glass puts Lit White and Soft White below 4.5:1.
- **Fallbacks:** with reduced transparency, the shelf uses the app's solid glass (#29221F). With increased contrast, Soft White goes to 92% and Faint White to 74%.
- **Solid Ember fills:** the active filter pill and the pinned slot use the darkened Ember run under white text.
- **Selected slab:** follows the Lift Rule (up 6pt, brighter fill, 2pt Ember ring, Ember glow over a deeper drop). Its kind label is Selected Kind Blush.
- **Focus:** inside the shelf, the focus ring is Blush (#FFC4B8), not ink.
- **Motion:** the app's own. The slab lift runs 0.2s on `cubic-bezier(0.2, 0.9, 0.25, 1)`. The filter pill slides in 0.25s on `cubic-bezier(0.25, 1, 0.5, 1)`. Reduced motion removes both.

## Do's and Don'ts

### Do:
- **Do** set text in ink on sage or cream, and in cream on deep green.
- **Do** draw structure with rules: 1px ink to open a section, 2px over 1px ink to open a label grid or table, and soft rules between rows.
- **Do** put matter on the twelve-column grid, with heads in columns 1-5 and matter in 7-12 or full width.
- **Do** use tabular figures for every label, count, key and date.
- **Do** show the forms of a clip in the system mono as a waterfall, with the steps 1, 0.86, 0.76, 0.68, 0.62 and 0.56.
- **Do** draw the shelf from the app's DESIGN.md at true scale. Keep the site adaptations: the darkened Ember run, the #FFE0D8 selected kind and the darker backdrop over sage.
- **Do** give every motion an instant path for reduced motion.

### Don't:
- **Do not** use Ember, or any Ember tint, outside the shelf.
- **Do not** load a web font or make a third-party request. The system faces are the user's decision.
- **Do not** set text in capitals or with open letter-spacing.
- **Do not** put sheet content in cards or give sheet elements shadows. Only the shelf has depth.
- **Do not** add a hue to the sheet beyond sage, ink, deep green and cream.
- **Do not** change the shelf away from the app's system. Change it only where contrast on sage requires it, and record the change here.
