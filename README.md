# copee-site

The website for Copee, a clipboard history app for the Mac. It is served by GitHub
Pages at https://copee.adinugroho.app.

The site is plain HTML, CSS and one small script. It has no build step and no
dependencies. The only files it loads from other servers are its two fonts, Geist
and Geist Mono, from Google Fonts.

## Pages

| Path | File | Purpose |
| --- | --- | --- |
| `/` | `index.html` | The landing page, with the sample shelf |
| `/support/` | `support/index.html` | Common questions and the contact address |
| `/privacy/` | `privacy/index.html` | The privacy policy for the app and this site |
| any missing page | `404.html` | GitHub Pages serves it for unknown paths |

Other files:

- `styles.css`: the one stylesheet for every page.
- `js/shelf.js`: the sample shelf and the specimen above it. The clip data lives in
  the HTML of `index.html`, not in the script.
- `assets/`: the app icon, the favicons and the share image (`og.png`).
- `CNAME`: the custom domain for GitHub Pages.
- `.nojekyll`: tells GitHub Pages to serve the files as they are.
- `PRODUCT.md`, `DESIGN.md` and `.impeccable/`: the product facts and the design
  system, for the design tools. GitHub Pages serves them too, but no page links to them.

## Preview on your Mac

Run a local server from the repository folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser.

Root paths such as `/styles.css` load only through a server. If you open an HTML
file directly, the page shows without its styles.

The copy buttons on the sample shelf need a secure page. They work on
`localhost` and on the live HTTPS site.

## Publish

GitHub Pages publishes the `main` branch from the repository root. Every push to
`main` updates the site, usually within a minute or two.

## When Copee is on the App Store

1. In App Store Connect, find the app's Apple ID, a number such as `1234567890`.
2. Replace each "Coming soon" status with a link. Run this from the repository
   folder, with your ID in place of `1234567890`:

   ```bash
   ID=1234567890; grep -rl 'class="store-status"' --include='*.html' . | xargs sed -i '' -E "s#<span class=\"store-status\">([^<]*)</span>#<a class=\"store-status\" href=\"https://apps.apple.com/app/id$ID\">\1</a>#"
   ```

3. Change the link text. For example, "Coming soon to the Mac App Store" becomes
   "Download on the Mac App Store".
4. In the head of each page, add `<meta name="apple-itunes-app" content="app-id=1234567890">`.
   Add `"downloadUrl": "https://apps.apple.com/app/id1234567890"` to the JSON-LD block.
5. When prices are set, the site can name them. Until then, it must not.

## Links for App Store Connect and the app

- Privacy Policy URL: https://copee.adinugroho.app/privacy/
- Support URL: https://copee.adinugroho.app/support/
- Marketing URL: https://copee.adinugroho.app/

In the app repository, set `StoreConfig.privacyPolicy` to the privacy URL. Until that
value is set, the paywall leaves out the Privacy Policy link.

## Keep the facts true

The privacy page and the support page describe what the app does. When the app
changes what it stores, sends or asks for, update both pages and the date at the top
of the privacy page.
