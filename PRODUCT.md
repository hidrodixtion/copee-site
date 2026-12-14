# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML and CSS, with no build step and no framework, served by GitHub Pages
from the `main` branch at the custom domain `copee.adinugroho.app`. Stated by the
user. Small scripts are allowed where a page needs behavior.

## Users

Two audiences.

- **Mac users deciding whether to try Copee.** Mainstream Mac users who copy and
  paste often, not only keyboard power users. They arrive from a link, a search or
  the App Store listing. In seconds, they must learn what Copee does and how it
  differs from the clipboard they already have.
- **People who need a page Apple or the app links to.** App Review and App Store
  Connect need a Support URL and a Privacy Policy URL. The app's paywall links to the
  privacy policy (`StoreConfig.privacyPolicy` in the app repo waits for its URL).
  When something does not work, existing users land on Support.

## Product Purpose

The site explains Copee, a macOS menu bar clipboard manager, and gives Apple and
users the support and privacy pages the App Store requires. The site succeeds in two cases. A visitor understands the shelf, the
kinds and Paste As within one screen. The privacy page states exactly what leaves
the Mac.

Copee itself records the clipboard and gives it back on demand. A global shortcut
(⇧⌘V by default) opens a floating shelf over the app in front. Picking a clip puts
it on the clipboard and pastes it into that app.

## Positioning

A clip in Copee is not a stored string. It is a thing that knows what it is and what
forms it can take. On copy, detection gives each clip a kind: text, postal address,
link, hex color, code, image or file. The kind decides how the card reads and what
Paste As offers. A link pastes as Markdown, HTML anchor, title, domain or the
original URL. A color pastes as HEX, RGB or OKLCH. A file pastes as path, filename
or file URL. Three things follow from that and belong to Copee:

- **The paste queue.** ⇧↵ lines clips up, and each ⌘V in the target app takes the
  next one. It needs no Input Monitoring permission.
- **Privacy as a default.** Local store, tracking parameters stripped on copy, the
  transient-clipboard marker respected both ways.
- **A shelf fully operable from the keyboard,** and equally from the pointer with
  visible labels.

## Operating Context

- Copee is a menu bar accessory with no Dock icon and no main window.
- The shelf is a floating glass panel along the bottom of the screen (or the left or
  right edge), over the app the user is working in.
- Auto-paste needs Privacy & Security → Accessibility. Without it, ↵ copies and the
  user presses ⌘V. The site must present the copy-only path honestly, not as an error.
- Minimum macOS 26.5. Distribution target is the Mac App Store.
- Visitors read the site in any browser, on desktop and phone, in light or dark.

## Capabilities and Constraints

- Full product facts live in the app repo: `../../macos/Copee/PRODUCT.md` and
  `DESIGN.md` (paths from this repo on the maker's machine). Describe only what they
  confirm as shipped.
- **Status:** Copee has not shipped. Version 1.0 is unreleased. The main action reads
  "Coming soon" with no link until there is an App Store listing. Confirmed by the user.
- **Business model:** free to download. Copee Pro is a paid upgrade, yearly or
  lifetime, and unlocks Paste As and the paste queue. Everything else stays free,
  history size included. Prices are undecided and must not appear.
- **Network, for the privacy page:** clips stay in a local store on the Mac. Link
  previews are on by default and fetch the linked page, so that site sees a visit.
  Settings → Privacy turns them off. RevenueCat handles purchases under an anonymous
  ID and never sees clips. A build without a RevenueCat key never contacts it. The app has
  no analytics.
- Undecided, not to be invented: prices, release date, update mechanism,
  localization, App Store ID.

## Brand Commitments

- Name: **Copee**. Maker: **Adi Nugroho**. Contact: **hello@adinugroho.app**.
  Confirmed by the user.
- App icon: three overlapping rounded slabs. The two back slabs are warm charcoal
  (#423E3D and #29221F). The front slab is the app's Ember gradient, #FF8A72 to
  #EC3013. It replaced the cream, sage and deep green icon on 14 December 2026.
- The app's shelf has its own visual language ("Slabs on a Lit Shelf": warm Charcoal
  glass, Lit White text, one Ember accent). Any rendering of the shelf on the site
  must match the shipped shelf.
- No logo, wordmark or approved voice guide exists. The in-app copy is plain,
  concrete and in sentence case.

## Evidence on Hand

- App icon artwork: the Affinity file `icon.af`. The site's icon PNGs are drawn from
  its SVG export. The app repo keeps its own PNGs in
  `Copee/Assets.xcassets/AppIcon.appiconset/`.
- Development captures of the real shelf, with sample clips:
  `reports/01-onboarding/images/shelf-sample.png` and the images under
  `reports/02-*/images/` and `reports/03-*/images/` in the app repo.
- Not on hand, and not to be fabricated: users, testimonials, reviews, press,
  awards, download or usage numbers, benchmarks, prices, release dates.

## Product Principles

1. **Show the shelf doing its job.** The product is one surface. Let the visitor see
   it at true scale, with clips that read like real ones.
2. **Say only what ships.** Every claim on the site is a shipped capability. Open
   questions stay off the page.
3. **Privacy stated plainly.** The privacy page names each thing that leaves the Mac
   and how to stop it.
4. **Keyboard is the fast path, not the only path.** Copy names the pointer route
   beside the shortcut.

## Accessibility & Inclusion

No formal standard set. The site must work with a keyboard and a screen reader,
respect reduced motion, and keep text contrast at 4.5:1 or better.
