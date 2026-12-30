# Xgo Backup Planner — v1000.0

© 2026 Joel Garland / Xgo — All Rights Reserved.

A 3-2-1 backup planner for your files, photos and projects: list what you
can't replace, tick off **3 copies / 2 media types / 1 offsite**, estimate
the storage you need, pick a schedule, and prove a restore works.

## Honest limits
- **Planner/checklist only.** It does not back up, copy, sync or scan
  anything, and there is no cloud, no account and no reminders.
- You do the backups yourself, with your own drives or services.
- All sizes, totals and drive suggestions are estimates only.
- Ticking a box does not make a backup exist — only copying your files does.

## Features
- Add items (name, category: files / photos / projects / other, size in GB,
  importance) with per-category totals and an example plan to start from
- 3-2-1 checklist (3 copies, 2 media types, 1 offsite) plus a test-restore
  reminder checklist, with overall progress %
- Storage total calculator: copies × size, spare headroom %, and a suggested
  single drive size per copy (estimates only)
- Schedule picker (daily / weekly / monthly) with runs-per-year, to put in
  your own calendar
- Copyable plain-text plan summary, print, export/import JSON, delete/reset
- Dark terminal, left-hand scrolling icon rail, phone-first, all buttons work
- Local/offline-first: no external scripts, links or network; your plan is
  saved only in your browser's localStorage on this device

## Run
Open `index.html` in any browser. No build, no dependencies.

## Test
`node test.js` — 96 checks (needs jsdom: `npm install jsdom`, or `NODE_PATH`
pointing at a jsdom install).

## Contributing
Ask first — see `CONTRIBUTING.md`. Pull request only, at least one approval
from Joel (@xgo-dotcom), Joel (moelzy) merges. See `CODEOWNERS`.

Subscription: A$20/month.

## New specifications v1000.0

Built to the Xgo new specifications (28 Dec 2026): v1000.0 label visible
in-app, left-hand scrolling icon rail with every button working (active
section marked for assistive tech), phone-first layout with everything in
line and no horizontal overflow, dark terminal design, honest limits in-app
and above, and local/offline-first privacy — no network calls, your data
stays on this device.

### How to use

1. Open `index.html` in any browser (phone-first; use the left-hand scrolling icon rail to move between sections).
2. List your files, photos and projects with rough sizes.
3. Check the storage calculator, then set your copies up yourself, ticking the 3-2-1 checklist as you go.
4. Pick a schedule, put it in your own calendar, and test a restore every few months.

### Honest limits

Planner only — it does not back up, copy, sync or scan anything, there is
no cloud and it sends no reminders. You do the backups yourself; every size
and total is an estimate only.

### Guide and promo

In the GitHub package, see the step-by-step guide picture
`guide.png` and the short promo video `promo.mp4` — they show what
this package does before you open it.

### Permission rules and licence

Ask first: open an issue and get permission before coding on this
project. Pull request only — no direct pushes — with at least one
approval, and moelzy merges. All Rights Reserved © 2026 Joel
Garland / Xgo — do not copy, redistribute or use commercially
without permission (see `LICENSE`).

## Icon and picture guide

- Realistic icon: `icon.webp` (AI-generated illustration), embedded in
  `index.html` as the favicon and a large transparent 3D watermark behind
  the header writing — no external image requests.
- A labelled "How it works — picture guide" diagram in the app shows the
  4 main steps with numbered boxes and arrows.
- SpaceX-Watch style pass: spacey nebula 3D rail buttons and a smaller,
  clearer font (15.5px / 15px on small screens), with reduced-motion support.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Files (18 top-level entries)

`.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODE_OF_CONDUCT.md` · `CODEOWNERS` · `CONTRIBUTING.md` · `icon.webp` · `index.html` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js`

The app/demo files are the starting point; the support, privacy, security, licence, changelog and GitHub permission files explain the honest demo/starter limits and how to get help. Ask first / pull request only / only moelzy merges; never send passwords, card details or one-time codes. Where a subscription is shown, pay only through the official Stripe checkout link in this README (PayPal only once the owner confirms it is live).

## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Backup Planner uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Honest limits - Planner/checklist only.
