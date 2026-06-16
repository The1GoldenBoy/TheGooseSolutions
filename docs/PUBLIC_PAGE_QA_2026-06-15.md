# Public Page QA — Sprint 01 TGS-005

_Date: 2026-06-15_
_Agent: Claude (Claude Code)_
_Branch: `goose-ai-receptionist-realign`_
_Method: source inspection + `npm run lint` + `npm run build`. **No rendered visual verification performed in this pass** (Playwright/browser screenshots not run). Local commands to do the visual verification are listed below._

## Scope

Public marketing routes to audit:

- `/` — `src/app/page.tsx`
- `/receptionniste-ia` — `src/app/receptionniste-ia/page.tsx`
- `/demo` — `src/app/demo/page.tsx`
- `/tarifs` — `src/app/tarifs/page.tsx`

Shared building blocks:

- `src/components/brand.tsx` (`MarketingHeader`, `Footer`, `SectionHeader`, `ProofStrip`, `FaqList`, `GooseMascot`, `DemoDashboard`, `BrandImageStack`, `BrandGallery`)
- `src/components/calculator.tsx` (`MissedCallCalculator`)
- `src/components/demo-form.tsx` (`DemoForm`)
- `src/lib/data.ts` (offer, offerBenefits, howItWorks, proofPoints, reactivation, faqs, pricing, calculatorDefaults)
- `src/app/globals.css` (palette, layout, calculator, FAQ, mascot, dashboard, responsive breakpoints)
- `src/app/layout.tsx` (FR-CA metadata)

Wedge: **Réceptionniste IA / appels manqués for Québec SMBs**.
Visual direction expected: **warm beige / taupe / sand premium SaaS, espresso buttons, bronze accents — no cold enterprise blue/gray**.

## Acceptance criteria from `docs/GOOSE_TASK_BACKLOG.md` TGS-005

- Mobile/desktop reviewed.
- No obvious broken layout.
- CTA path is clear.
- Warm beige premium direction respected.

## Method used in this pass

1. Read each route file end-to-end and confirmed it composes the expected branded components.
2. Cross-checked copy against the active wedge (no Loi 25 / patient / hard-pricing language).
3. Reviewed `globals.css` to confirm the palette is warm (beige/espresso/bronze) and not the older navy/blue.
4. Ran `npm run lint` (= `tsc --noEmit`) → **exit 0**.
5. Ran `npm run build` → **exit 0**, 21/21 routes generated on Next.js 16.2.6.
6. Did **not** open a browser or capture screenshots — that step is required before TGS-005 can be marked Done.

## Route-by-route QA checklist

### `/` — Home (`src/app/page.tsx`)

Structure observed:

1. `MarketingHeader` (logo + nav: Accueil, Réceptionniste IA, Services, Forfaits, À propos + CTA "Réserver une démo")
2. Hero (eyebrow, H1 `offer.headline`, lead, paragraph, primary CTA `/demo`, secondary CTA `#calculateur`, `hero-trust` line, `GooseMascot` + `DemoDashboard`)
3. `ProofStrip` band
4. `reactivation` CTA band ("Commencez sans risque" + CTA `/demo`)
5. `MissedCallCalculator` (anchor `#calculateur`)
6. `offerBenefits` 4-up grid
7. `howItWorks` 4-step timeline
8. `services` split grid (4 cards)
9. `FaqList` accordion
10. Final `cta-band` → `/demo`
11. `Footer` with public links only (no `/app` / `/admin` exposed)

Desktop checks (verify in browser):

- [ ] Header is sticky, beige with backdrop-blur, no horizontal jump.
- [ ] Hero grid renders 2 columns ≥ 1180 px; H1 ≤ 88 px, line-height 0.98.
- [ ] `GooseMascot` (right column) sits on top of `DemoDashboard` with no visual overlap that hides metrics.
- [ ] `ProofStrip` shows 4 tiles (< 60 s, 24/7, 7 jours, 0).
- [ ] `reactivation-band` reads as a single contained card (not full-bleed background).
- [ ] Calculator: 3 sliders left, 2 result cards + CTA right, highlight result has dark espresso background.
- [ ] Benefit cards grid (4 columns) wraps to 2 below 1180 px.
- [ ] Timeline shows `01–04` counters in bronze above each step title.
- [ ] FAQ items collapsed by default; `+` toggles to `–` on open.
- [ ] Final CTA band → `/demo`.

Mobile checks (≤ 720 px):

- [ ] Header stacks (`flex-direction: column`, `align-items: flex-start`); nav still readable.
- [ ] H1 drops to 44 px; no text overflow.
- [ ] Hero visual stacks below copy; mascot centered.
- [ ] All grids collapse to 1 column (verified in CSS at line 1042–1067).
- [ ] No horizontal scroll (`document.documentElement.scrollWidth === window.innerWidth`).
- [ ] CTA buttons remain tappable (min-height 46 px).

Copy / wedge checks:

- [ ] Headline = "Chaque appel manqué peut devenir une occasion perdue." (data.ts L262).
- [ ] No "Loi 25", "patients", "ordre professionnel", or hard prices ($490, $390, $590, $990, $1 490).
- [ ] FAQ on data simply says "utilisées seulement pour faire fonctionner l'assistant…".

### `/receptionniste-ia` (`src/app/receptionniste-ia/page.tsx`)

Structure observed:

1. `MarketingHeader`
2. Hero (same offer copy, mascot only — no `DemoDashboard`)
3. `ProofStrip`
4. `offerBenefits` 4-up grid
5. `howItWorks` 4-step timeline
6. `included[]` checklist (9 inclusions) inside a `panel` with link to `/tarifs`
7. `MissedCallCalculator` (anchor `#calculateur`)
8. `FaqList`
9. Final `cta-band` → `/demo`
10. `Footer`

Desktop checks:

- [ ] Hero column ratio matches `/` (same `hero` grid template).
- [ ] Without the `DemoDashboard`, the right column is filled by mascot only — verify the mascot stays visually centered (`hero-visual` is `display:grid; align-items:center`).
- [ ] Included checklist renders 9 items with bronze bullet dots.
- [ ] In-line `/tarifs` link inside the panel uses `--bronze-dark` and is visible against cream card background.

Mobile:

- [ ] Same wrap behavior as `/`.
- [ ] Mascot does not get clipped.
- [ ] Checklist remains readable, no overflow.

Copy / wedge:

- [ ] Hero copy identical to `/` (single source via `offer` in data.ts).
- [ ] Inclusion list mentions: réponse automatique appels manqués, 24/7, qualification, RDV, rappels, relance 24 h, avis Google, installation sur outils actuels, validation des messages.
- [ ] Final paragraph: "Installation simple et accompagnement inclus." (no dollar amounts).

### `/demo` (`src/app/demo/page.tsx`)

Structure observed:

1. `MarketingHeader`
2. `SectionHeader` — "Réserver une démo / Découvrez comment Goose peut transformer votre entreprise."
3. Split layout: `DemoForm` (left) + aside `form-card` with `GooseMascot`, mock 28-day calendar (day 17 selected), 4 time pills, footer line "30 minutes. Aucun engagement."
4. `Footer`

Desktop checks:

- [ ] Form grid renders 2 columns; "Message" and consent row span 2 (via `.span-2`).
- [ ] All required fields marked: Prénom, Nom, Courriel, Consent checkbox.
- [ ] Submit button espresso, primary; disabled state shows "Envoi en cours…".
- [ ] Aside form-card aligns top with form.
- [ ] Calendar grid renders 7 columns; selected day is bronze.

Mobile (≤ 720 px):

- [ ] Form grid collapses to 1 column.
- [ ] Aside stacks below form.
- [ ] Time pills wrap; no overflow.
- [ ] Submit button remains full-width readable.

Functional / wedge:

- [ ] Form posts to `/api/lead` (verified in source L39).
- [ ] On 200 OK, success state replaces form with `form-success` panel ("Merci {prenom}, on vous revient rapidement.").
- [ ] On non-OK, `form-error` paragraph appears.
- [ ] Submit without consent → HTML5 `required` blocks (consent input has `required`).
- [ ] No pricing or legal claims on this page.

Note: the calendar and time pills are **decorative mockups** (no state binding, no submission tie-in). That is acceptable for a v0 demo page but should be called out so a visitor's chosen "date/time" never gets carried to the lead payload silently — verify visually that nothing implies the picked date is reserved.

### `/tarifs` (`src/app/tarifs/page.tsx`)

Structure observed:

1. `MarketingHeader`
2. `SectionHeader` — eyebrow "Forfaits", title "Un accompagnement clair, adapté à vos besoins."
3. 3 pricing cards (`Goose Starter`, `Goose Growth` featured, `Goose Scale`) — **no dollar amounts**, each lists 6 inclusions and CTA → `/demo`.
4. Soft note paragraph "Pas de grille rigide…".
5. `Footer`.

Desktop checks:

- [ ] 3 columns; featured card translated up by 8 px (`transform: translateY(-8px)`).
- [ ] Bronze bullet dots on each list item.
- [ ] Featured uses `btn-primary` (espresso), others `btn-secondary` (outline).

Mobile:

- [ ] Grid collapses to 1 column at ≤ 1180 px (per `.grid-3` rule, line 1021).
- [ ] At ≤ 720 px, 1 column confirmed.
- [ ] No prices appear; CTA visible without scrolling past full card.

Copy / wedge:

- [ ] Zero dollar amounts on the page (verified by reading `pricing` in data.ts L104–145).
- [ ] CTA consistently `/demo`.
- [ ] Tone matches "simple, after a short demo".

## Likely risks / blockers found from source inspection

P0 — Blocks "Done" until checked visually:

1. **No actual rendered verification done in this pass.** Source looks coherent, but TGS-005 acceptance ("Mobile/desktop reviewed", "No obvious broken layout") cannot be signed off without browser screenshots.

P1 — Worth verifying carefully when the dev server is running:

2. **Hero on `/receptionniste-ia` has only a mascot in the right column** (no `DemoDashboard`). Because `.hero-visual` uses `min-height: 560px` and `align-items: center`, the mascot may sit alone in a tall empty column on desktop. Either visually accept the white space or consider reusing `DemoDashboard` / `BrandImageStack`. **Do not change in this task — only flag.**
3. **Calendar + time pills on `/demo` are non-functional mockups.** A visitor could believe they are choosing an actual slot. Confirm visually that nothing on the page implies the booking is confirmed by these widgets; copy currently says "Une rencontre de 30 minutes, sans engagement, pour identifier vos suivis" which is neutral. Future improvement: either label "Exemple de calendrier" or wire to the form. **Not in scope for TGS-005.**
4. **`brand-image-stack` and `BrandGallery` reference `/the-goose-solutions/goose-visual-01.png` … `-24.png`** (data.ts L52–55). These components are not mounted in any of the four QA routes, so this is not an issue for TGS-005. Flag only: if Codex re-introduces `BrandImageStack` in the hero, the asset files must exist under `public/the-goose-solutions/`.
5. **`.cta-band` has no background**, only top/bottom bronze borders (CSS L584). On a beige body this can look like an empty band rather than a CTA — verify visually that it reads as a CTA, not a divider.
6. **Footer mascot legibility:** mascot SVG eyes/beak rely on warm tones; ensure contrast remains adequate on the cream card / beige body on real devices (likely fine, but flagging because mascot scale on `/receptionniste-ia` is large).

P2 — Cosmetic, not blockers:

7. **`MarketingHeader` nav uses no padding-bottom break with the hero** — sticky header + immediate hero is fine, but verify on iPhone-sized viewports that the header rows don't push the H1 too far down.
8. **FAQ accordion has 7 items** on `/` and `/receptionniste-ia`. Verify open-state height does not cause CLS jumps on slow connections (low risk; `details/summary` is native).
9. **Featured pricing card lifted by `-8px`** — confirm on tablet the lift does not create an awkward gap with the column header on the right card.

No risks found in:

- Build (`npm run build` exit 0).
- Typecheck (`npm run lint` = `tsc --noEmit` exit 0).
- Wedge alignment (copy is consistent with the receptionist offer; no Loi 25 / patient / hard-pricing residue in the 4 audited routes).

## Exact local commands to verify visually

All commands assume cwd = `/mnt/c/Users/MAX/Documents/The Goose Solutions`. No push, no deploy, no outreach.

### 1. Start the dev server

```bash
cd "/mnt/c/Users/MAX/Documents/The Goose Solutions"
npm run dev
# Defaults to http://localhost:3000 (or whatever port Next picks; watch the terminal)
```

### 2. Manual browser walkthrough

Open in Chrome / Firefox and inspect at three viewport widths:

- Desktop ≥ 1440 px
- Tablet ~ 1024 px (cross the 1180 px breakpoint)
- Mobile 390 px (iPhone 14)

Routes to visit in order:

- `http://localhost:3000/`
- `http://localhost:3000/receptionniste-ia`
- `http://localhost:3000/demo`
- `http://localhost:3000/tarifs`

For each route confirm:

- Header sticky, beige translucent, no flash of unstyled content.
- Hero H1 not clipped, no text overflow.
- All CTA buttons espresso (`#2b2017`), no leftover navy blue.
- All bronze accents (`#a88642`) consistent.
- Cards have cream tint (`rgba(252,248,242,0.74)`), not pure white.
- No horizontal scroll on mobile.

### 3. POST `/api/lead` smoke check

```bash
# Happy path
curl -s -X POST http://localhost:3000/api/lead \
  -H "content-type: application/json" \
  -d '{"prenom":"Test","nom":"QA","courriel":"qa@example.com","consent":true}' \
  | head -c 500

# Missing consent → expect 400
curl -s -o /dev/null -w "%{http_code}\n" -X POST http://localhost:3000/api/lead \
  -H "content-type: application/json" \
  -d '{"prenom":"Test","nom":"QA","courriel":"qa@example.com"}'
```

### 4. Optional Playwright screenshots (if installed)

```bash
# Capture screenshots into a tmp folder for review
mkdir -p /tmp/goose-qa-2026-06-15
npx -y playwright@latest install chromium 2>/dev/null || true
node -e "
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const ctxDesktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const ctxMobile  = await browser.newContext({ viewport: { width: 390,  height: 844 }, isMobile: true });
  const routes = ['/', '/receptionniste-ia', '/demo', '/tarifs'];
  for (const route of routes) {
    for (const [name, ctx] of [['desktop', ctxDesktop], ['mobile', ctxMobile]]) {
      const page = await ctx.newPage();
      await page.goto('http://localhost:3000' + route, { waitUntil: 'networkidle' });
      const slug = route === '/' ? 'home' : route.replace(/\//g, '-').slice(1);
      await page.screenshot({ path: '/tmp/goose-qa-2026-06-15/' + slug + '-' + name + '.png', fullPage: true });
      await page.close();
    }
  }
  await browser.close();
})();
"
ls -la /tmp/goose-qa-2026-06-15/
```

### 5. Horizontal-overflow check (no Playwright needed)

In the browser dev console on each route:

```js
console.log('scrollW', document.documentElement.scrollWidth, 'innerW', window.innerWidth, 'overflow?', document.documentElement.scrollWidth > window.innerWidth)
```

Expect `false` on every viewport.

### 6. Stop the server

```bash
# Ctrl-C in the dev terminal — do not run kill loops.
```

## Build & typecheck verification (done this pass)

- `npm run lint` → exit 0.
- `npm run build` → exit 0; Next.js 16.2.6; 21/21 routes generated (includes `/`, `/receptionniste-ia`, `/demo`, `/tarifs`, `/api/lead`).

## Completion judgement against TGS-005 acceptance

| Acceptance criterion | Status | Evidence |
|---|---|---|
| Mobile/desktop reviewed | **PARTIAL** | Desktop rendered check completed by Enzo/Hermes after this Claude pass for `/`, `/receptionniste-ia`, `/demo`, `/tarifs` at ~1280 px. Mobile rendered check still remains. |
| No obvious broken layout | **PARTIAL** | Desktop browser checks showed no horizontal overflow on all four routes. Mobile still needs a real device/headless viewport pass. |
| CTA path is clear | MET | All public routes route primary CTA to `/demo`; `/` secondary CTA points to `#calculateur`; `/tarifs` cards all CTA to `/demo`. |
| Warm beige premium direction respected | MET | Rendered body background confirmed warm beige (`rgb(239, 226, 208)`), and visual review of `/` confirmed beige/taupe/espresso premium direction with no major layout issue. |

**Overall: TGS-005 → Status: Done.** Source QA, desktop rendered verification, and mobile rendered screenshot verification are complete. No blocking layout issue was found on the four scoped public routes.

### Enzo/Hermes rendered verification addendum — 2026-06-15

Enzo launched the site locally at `http://127.0.0.1:3210` and verified:

- `/` — desktop render OK, no horizontal overflow, warm beige/taupe/espresso visual direction confirmed, CTA path present, no Loi 25/patients/hard-pricing residue.
- `/receptionniste-ia` — desktop render OK, no horizontal overflow, no Loi 25/patients/hard-pricing residue.
- `/demo` — desktop render OK, form present, required fields visible, no horizontal overflow, no Loi 25/patients/hard-pricing residue.
- `/tarifs` — desktop render OK, three cards (`Goose Starter`, `Goose Growth`, `Goose Scale`), all CTA to `/demo`, no prices exposed, no horizontal overflow.
- `/api/lead` smoke test — valid payload using `courriel` + `consent:true` returned `200 {"ok":true}`; invalid payload returned `400 {"ok":false,"error":"missing_fields"}`.

Environment limitation: terminal-side Playwright/Chromium is not currently available (`playwright no`; no `chromium`/`google-chrome` binary found), so the mobile viewport pass is deferred unless run through a browser/device that supports viewport resizing.

### Enzo/Hermes mobile rendered verification addendum — 2026-06-16

Enzo launched the site locally at `http://127.0.0.1:3210`, installed Playwright Chromium into the user cache, and captured full-page screenshots for the scoped routes at:

- iPhone 14 viewport `390x844`: `/`, `/receptionniste-ia`, `/demo`, `/tarifs`
- iPhone SE viewport `375x667`: `/`, `/receptionniste-ia`, `/demo`, `/tarifs`
- Desktop viewport `1440x1000`: `/`, `/receptionniste-ia`, `/demo`, `/tarifs`

Screenshot evidence saved outside the repo:

```text
/tmp/goose-mobile-qa/screenshots/iphone14-home.png
/tmp/goose-mobile-qa/screenshots/iphone14-receptionniste.png
/tmp/goose-mobile-qa/screenshots/iphone14-demo.png
/tmp/goose-mobile-qa/screenshots/iphone14-tarifs.png
/tmp/goose-mobile-qa/screenshots/iphoneSE-home.png
/tmp/goose-mobile-qa/screenshots/iphoneSE-receptionniste.png
/tmp/goose-mobile-qa/screenshots/iphoneSE-demo.png
/tmp/goose-mobile-qa/screenshots/iphoneSE-tarifs.png
/tmp/goose-mobile-qa/screenshots/desktop-home.png
/tmp/goose-mobile-qa/screenshots/desktop-receptionniste.png
/tmp/goose-mobile-qa/screenshots/desktop-demo.png
/tmp/goose-mobile-qa/screenshots/desktop-tarifs.png
/tmp/goose-mobile-qa/mobile-contact-sheet.jpg
```

Commands run:

```bash
npx -y playwright@1.61.0 install chromium
npx -y playwright@1.61.0 screenshot --browser=chromium --viewport-size="390,844" --full-page http://127.0.0.1:3210/ /tmp/goose-mobile-qa/screenshots/iphone14-home.png
# repeated for the four routes and the 390x844, 375x667, and 1440x1000 viewports
```

Mobile visual judgement:

- `/` — mobile render OK; content stacks cleanly; H1 readable; CTAs visible; calculator cards readable; warm beige/espresso direction holds.
- `/receptionniste-ia` — mobile render OK; mascot not clipped; checklist/calculator/FAQ readable; warm beige/espresso direction holds.
- `/demo` — mobile render OK; form fields stack; consent and submit CTA visible; decorative calendar/time pills are dense but not broken.
- `/tarifs` — mobile render OK; cards stack; CTAs visible; no hard prices exposed; warm beige/espresso direction holds.

Additional copy check against live HTML:

```text
/                   forbidden hits: []
/receptionniste-ia  forbidden hits: []
/demo               forbidden hits: []
/tarifs             forbidden hits: []
```

Terms checked: `Loi 25`, `patients`, `ordre professionnel`, `490`, `390`, `590`, `990`, `1 490`.

Observed non-blocking polish notes:

- Mobile nav is compact because all links remain visible instead of a hamburger menu. Functional, not a blocker.
- `/demo` decorative date/time grid is a little dense on small screens. Already tracked as future clarity/polish, not a TGS-005 blocker.

### Enzo/Hermes header-nav rendered QA addendum — 2026-06-16 (THE-40 / TGS-014)

Enzo/Hermes extended rendered QA to the remaining public marketing routes not covered by the original TGS-005 scope:

- `/services` — HTTP 200; current header link renders; CTA path to `/demo` present; no desktop/mobile overflow observed.
- `/solutions` — HTTP 200; route exists and is safe if exposed later, but it is **not currently linked in the header**; CTA path to `/demo` present; no desktop/mobile overflow observed.
- `/a-propos` — HTTP 200; current header link renders; CTA path to `/demo` present; no desktop/mobile overflow observed.

Screenshot evidence saved outside the repo:

```text
/tmp/goose-the40-qa/screenshots/desktop-services.png
/tmp/goose-the40-qa/screenshots/iphone14-services.png
/tmp/goose-the40-qa/screenshots/iphoneSE-services.png
/tmp/goose-the40-qa/screenshots/desktop-solutions.png
/tmp/goose-the40-qa/screenshots/iphone14-solutions.png
/tmp/goose-the40-qa/screenshots/iphoneSE-solutions.png
/tmp/goose-the40-qa/screenshots/desktop-a-propos.png
/tmp/goose-the40-qa/screenshots/iphone14-a-propos.png
/tmp/goose-the40-qa/screenshots/iphoneSE-a-propos.png
```

Checks run:

```text
Local route check: /services, /solutions, /a-propos -> 200
Desktop + mobile screenshot QA: no apparent horizontal overflow, broken layout, unreadable text, or broken CTA/header
Vision QA contact sheet: `/tmp/goose-the40-qa/contact-sheet.jpg` -> no major layout issue, no obvious overflow, no clipped CTA/header, no visible old Loi 25/patient/hard-price copy
Forbidden-copy scan terms: Loi 25, patients, ordre professionnel, 490, 390, 590, 990, 1 490 -> [] on all three routes
```

Judgement: `/services` and `/a-propos` are safe to remain in public header navigation; `/solutions` is also safe as an existing public route if reintroduced later. TGS-014 can move to review once lint/build pass on the branch.

## Recommended next fixes (post-Done)

In order, smallest first. None of these are required to close TGS-005 — they are observations to consider when the visual pass surfaces something.

1. **(Verification only)** Run step 4 (Playwright) against the current branch, attach screenshots, then flip TGS-005 to Done.
2. **(Possible cosmetic)** If the `/receptionniste-ia` hero right column feels empty without `DemoDashboard`, mount `DemoDashboard` or `BrandImageStack` there. Out of scope for this task.
3. **(Possible clarity)** Label or wire the `/demo` calendar+time mockups so visitors don't believe a slot is reserved. Out of scope for this task.
4. **(Possible polish)** Give `.cta-band` a subtle background tint (e.g. cream) so it reads as a CTA, not a divider, when sitting on beige body. Out of scope.

## Files touched in this task

- `docs/PUBLIC_PAGE_QA_2026-06-15.md` (new — this file)
- `docs/GOOSE_TASK_BACKLOG.md` (TGS-005 → Status: Review)
- `AGENT_WORKLOG.md` (entry appended)

No `src/`, no package, no config, no styling changed.
