<p align="center">
  <img src="croax-logo.png" alt="CROAX" width="280">
</p>

<p align="center">
  <strong>\[ 100% Browser-Based. No Uploads. No Tracking. ]</strong><br>
  Every tool runs entirely on your device.<br>
  <em>Proof: close your Wi-Fi mid-task — it still works.</em>
</p>

\---

## What is this?

**CROAX** is an installable web app (PWA) with 75+ everyday utilities — PDF tools, image editing, text/dev helpers, converters and a few just-for-fun extras — that all run **locally, in your browser**. No account, no server, no file ever leaves your device.

Once it has been opened online one time, the whole app (including the OCR engine and its English language pack) is stored on your device and works fully offline. The only exceptions are the two tools that fetch live data — **My IP** and **Currency Converter** — which need a connection every time and say so on their card.

## Tools

|Category|What's inside|
|-|-|
|📄 Documents|PDF merge/split/rotate, watermarking, page numbers, images → PDF, text/Word → PDF, PDF → text, PDF → Excel|
|🖼️ Images|Resize/convert/compress, add text, meme generator, background remover, remove-text, color tools, QR codes, barcodes|
|🧑‍💻 Text / Dev|JSON/Base64 tools, formatters, diff checker, and other dev-adjacent utilities|
|🔧 Utilities|Password generator \& strength checker, unit converter, currency converter, OCR, file encrypt/decrypt, and more|
|🎨 Fun \& Extras|A handful of lighter, just-for-fun tools|
|🗂️ Office Tools|Résumé/CV builder and other document helpers|

*(The full, current list is always in the app itself.)*

## Install \& host

1. Upload the contents of this folder to any **HTTPS** static host (Netlify, GitHub Pages, Cloudflare Pages, your own server…). No build step, nothing to install.
2. Open the site once while online. The service worker caches everything.
3. Use your browser's **Install** option (or "Add to Home Screen" on mobile).

Notes:

* Service workers only run on HTTPS or `localhost`. Opening `index.html` directly from disk (`file://`) works as a normal page, but without offline install.
* To test locally: run `python3 -m http.server` in this folder and open `http://localhost:8000`.
* After you change any file, update the `CACHE` name at the top of `sw.js` (e.g. `croax-v2`) so existing users receive the new version.

## How it's built

Plain **HTML, CSS and JavaScript** — no framework, no build step. The app is `index.html`, plus:

* `manifest.webmanifest`, `sw.js`, `icons/` — the PWA layer
* `vendor/` — all third-party libraries, fonts and the OCR engine/language data, bundled locally (no CDN calls)

### Built with AI, on purpose

This project was **vibe-coded** — built through an ongoing back-and-forth with an AI assistant (Claude). The direction, the design decisions, and the "does this actually make sense" calls are mine; the AI helped turn those calls into working code fast, catch bugs, and keep everything consistent as it grew.

## FAQ

**Does everything really work offline?**
Yes, after the first online visit — everything except live-data tools (My IP, Currency Converter), which need a connection each time.

**Does the page contact any third-party servers?**
Not when you load it: libraries and fonts are served from this app itself. Only My IP and Currency Converter make requests to public APIs, and only when you use them.

## License

© 2026 by Me, Myself and I. **All rights reserved.** This code is not open source — see [LICENSE](LICENSE). Bundled third-party libraries in `vendor/` keep their own licenses.

\---

<p align="center"><sub>No accounts. No servers. No uploads. Ever.</sub></p>

