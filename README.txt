CROAX
=====

100% Browser-Based. No Uploads. No Tracking.
Every tool runs entirely on your device — close your Wi-Fi mid-task and it still works.

What is this?
--------------
CROAX is an installable web app (PWA) with 75+ everyday tools (PDF, images, text/dev, converters, and more) that all run locally in your browser. No account, no server, nothing uploaded.

After the first online visit, the whole app — including OCR and its language pack — is stored on your device and works offline. The only exceptions are My IP and Currency Converter, which fetch live data and need a connection every time (they say so on their card).

Tools include
--------------
- Documents: PDF merge/split/rotate, watermarking, images/text to PDF, PDF to text/Excel
- Images: resize/convert/compress, add text, meme generator, background remover, QR codes, barcodes
- Text / Dev: JSON, Base64, formatters, diff checker
- Utilities: password generator, unit converter, currency converter, OCR, file encrypt/decrypt
- Fun & Extras, Office Tools: résumé builder and more

Install & host
--------------
1. Upload this folder's contents to any HTTPS static host (Netlify, GitHub Pages, Cloudflare Pages...).
2. Open the site once while online.
3. Use your browser's "Install" / "Add to Home Screen".
Service workers need HTTPS or localhost; opening index.html from disk works as a normal page without offline install.
After changing any file, bump the CACHE name at the top of sw.js so users get the update.

Built with AI
--------------
This project was built through vibe coding — working back and forth with an AI assistant (Claude). The ideas, direction, and decisions are mine; the AI helped turn them into working code faster.

License
--------------
Copyright (c) 2026 by Me, Myself and I. All rights reserved. This code is not open source.
Bundled third-party libraries in vendor/ keep their own licenses.
