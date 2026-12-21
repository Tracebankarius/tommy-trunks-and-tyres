# Tommy Trunks and Tyres — private staging site

Private staging build on this computer only. **Not deployed. Not pushed to Netlify or GitHub.** Static HTML/CSS/JS, no build step. The site makes no outside network requests by itself; outside links (Signal, ChatGPT, Audible, YouTube, research sources) open only if someone taps them.

The private owner area is called **The Backroom** everywhere in the wording. File names are unchanged.

## Pages
| File | What it is |
|---|---|
| `index.html` | Public front page: who they are, what they do, "Got a car to sell? Even broken?" call to action, contact form placeholder, **Enter code** button top-right, and a big **Tutorial** button that opens a 5-step walkthrough overlay (open site → Enter code → set/type code → The Backroom → what's inside) |
| `enter.html` | Staging-only code screen for The Backroom (Tommy sets his own code). Clearly marked NOT real security |
| `dashboard.html` | The Backroom · Dashboard: "💬 Message Red" box with the "Message Red on Signal (anytime)" button, **Today's Three** as the main view (next 3 unfinished steps from the checklist, YouTube setup and social setup; saved per day), the full checklist (7 steps, details filled from LoreKeeper's research) behind "See everything", a "Share with Tommy" card, a "Talk it through with my Coach" button, and Step by Step / All Linked Together buttons |
| `car-hunter.html` | Car Hunter prototype: wishlist, log cars (manual or pasted text), score, compare, deal calculator, ChatGPT prompt, export/import JSON |
| `coach.html` | Coach tab: "Talk it through with my Coach" (placeholder {{CUSTOM_GPT_URL}}), Custom GPT setup pack download, "Regenerate knowledge file from my site", "Copy my progress" (notes excluded unless opted in), "Use my ChatGPT" (recommended) or "Connect API key (advanced)" demo, copy-paste coach instructions, private notes |
| `thinking.html` | Thinking Space: notes and ideas pad (title, body, timestamp), search, delete with undo, saved on this phone only, plus a Questions (FAQ) section |
| `learn.html` | Learn & Mindset: daily nudge, negotiation tips, car-demand research and related sections (from LoreKeeper), audiobooks and more uplifting audiobooks |
| `youtube.html` | YouTube Plan "Tommy Trunks and Tyres Teaches": advertising angle, 24 video ideas, setup checklist with saved ticks, ChatGPT prompts |
| `courses.html` | Courses Plan "Tommy Trunks and Tyres Teaches": 5 modules, 25 lessons of about 5 minutes, each with a goal and saved tick |
| `step-by-step.html` | Step by Step: separate setup guides for Facebook Page, Snapchat (platform name is one config entry in `content/setup.json`), YouTube (links to the plan) and Skool (from LoreKeeper's Skool research) |
| `linked.html` | All Linked Together: diagram, Meta Business Suite posting to Facebook + Instagram, schedulers (UNVERIFIED), cross-links, footer social placeholders |
| `ownership.html` | "Ownership — make it yours": gift note, optional mock buy-back (`{{BUYBACK_PRICE}}`, `{{STRIPE_PAYMENT_LINK}}`), download full source (`{{SOURCE_ZIP}}`), link to the guide. Nothing is locked. |
| `guide.html` | Beginner guide: 4 numbered steps to move the site to his own accounts, plus a ChatGPT prompt |

## Documents
- `README.md` — this file
- `PLACEHOLDERS.md` — every remaining placeholder
- `SECURITY.md` — real protection recommendation for going live
- `GUIDE-OWNERSHIP.md` — ownership guide
- `SHARE-WITH-TOMMY.md` — future link and ready-to-send text message (nothing sent)
- `YOUTUBE-PLAN.md`, `COURSES-PLAN.md` — copies of the plans
- `gpt-pack/` — Custom GPT setup pack: `instructions.txt`, `knowledge.md`, `conversation-starters.txt`, `SETUP.md`, `build_knowledge.py`, `tommy-gpt-setup-pack.zip`

## Other files
- `css/style.css` — dark, mobile-first styles, 48px minimum tap targets
- `js/` — `common.js` (staging gate, copy buttons), `enter.js`, `dashboard.js`, `hunter.js`, `learn.js`, `coach.js`, `contact.js`, `tutorial.js`, `thinking.js`, `ticks.js` (YouTube + course ticks), `today.js` (Today's Three), `setup.js` (Step by Step), `gptpack.js` (knowledge export + copy progress)
- `content/checklist.json` — editable checklist details (filled from LoreKeeper's research, 18 Dec 2026; online-account costs still a placeholder)
- `content/learn.json` — editable negotiation, car-demand, audiobooks, daily nudge
- `content/coach-instructions.txt` — Tommy's Coach instructions
- `assets/logo.svg` — placeholder logo, `assets/car.svg` — illustration (no photos of people)
- `screenshots/` — 390×844 mobile full-page screenshots
- `robots.txt` — asks search engines not to index (only matters if ever deployed)

## Preview locally
```bash
cd /workspace/tommy-trunks-staging
python3 -m http.server 8080
```
Then open http://localhost:8080/ in a browser. (Use the server, not a double-clicked file, because content loads from the `content/` files.)

The Backroom: tap **Enter code** (top-right) → choose a code the first time → Dashboard. **Lock** clears the unlock for that tab. The Tutorial can be opened directly with `index.html#tutorial`.

## Editing content
- Checklist details: `content/checklist.json` (`detail`, `sources`, `label` per step).
- Negotiation / car demand / audiobooks / nudge: `content/learn.json`.
- Placeholders look like `{{NAME}}`.

## Later deployment (not done)
The folder can be deployed to Netlify as-is (publish directory = this folder). Before going live: real protection for The Backroom (see SECURITY.md), enable the contact form, replace placeholders, remove the staging banner.

No page or feature is locked behind any purchase.

## v3 redesign (18 Dec 2026)
- Design system: `DESIGN-SYSTEM.md` (Codex principles from LoreKeeper's `DESIGN-RESEARCH.md`, cited there) and `css/sacred.css`.
- New public pages: `welcome.html` (front door for the share link), `cars.html`, `fix.html`, `demos.html`, `family.html`, `signin.html` (mock only).
- New Backroom pages: `settings.html` (hide/reorder sections, wording style, backups), `password-pattern.html` (lesson), `handover.html` (handover walkthrough and domains card).
- Human Design layer (Backroom only, personal guidance): `content/human-design.json`, `js/hd.js`.
- Backroom tools: `js/backroom.js` (Ask Buddy, settings, backups, tour, nav paging, guide help checks, milestones). Social extras: `js/social.js`. Public sections: `js/public.js`, `content/cars.json`, `content/public.json`.
- Before-v3 copy of the site: `/workspace/tommy-trunks-staging-before-v3/`.
