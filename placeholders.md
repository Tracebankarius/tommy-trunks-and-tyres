# Placeholders — Tommy Trunks and Tyres (private staging)

Domain: decided — **tommytrunksandtyres.com** (no longer a placeholder). The site is not live yet.
Red is reached on Signal (button in The Backroom dashboard); no phone number is used.

## Text placeholders (look like `{{NAME}}`)
| Placeholder | Where | What goes there |
|---|---|---|
| `{{CONTACT_EMAIL}}` | `index.html` — contact section | Business contact email (owner to supply) |
| `{{CONTACT_PHONE}}` | `index.html` — contact section | Business contact phone (owner to supply) |
| `{{ABOUT_DETAILS}}` | `index.html` — Who we are | Optional extra details such as service area or hours |
| `{{ONLINE_ACCOUNTS_COSTS}}` | `content/checklist.json` — step 4 Online accounts | Costs of Namecheap, GitHub, Netlify etc. Not covered by LoreKeeper's research yet |
| `{{BUYBACK_PRICE}}` | `ownership.html` — optional buy-back price and mock button | Price for the optional buy-back from Damien. Not set. |
| `{{STRIPE_PAYMENT_LINK}}` | `ownership.html` — shown as text and in an HTML comment | Stripe Payment Link for the optional buy-back. Not set; no payment is taken in staging. |
| `{{SOURCE_ZIP}}` | `ownership.html` — "Download full source (zip)" link | Link to the full source zip, added at handover. |
| `{{CUSTOM_GPT_URL}}` | `coach.html` and `dashboard.html` — "Talk it through with my Coach" | Link to Tommy's Custom GPT once it is made. Until then the button says "Make your Coach first" and links to the setup steps. |
| `{{FACEBOOK_URL}}` | Public footer (`index.html`), `linked.html` | Facebook Page link |
| `{{INSTAGRAM_URL}}` | Public footer (`index.html`), `linked.html` | Instagram link |
| `{{SNAPCHAT_URL}}` | Public footer (`index.html`), `linked.html`, `content/setup.json` | Snapchat link |
| `{{YOUTUBE_URL}}` | Public footer (`index.html`), `linked.html` | YouTube channel link |
| `{{SKOOL_URL}}` | Public footer (`index.html`), `linked.html` | Skool group link |

| `{{LOGO}}` | Header of every page (`.logo-slot`) | **FILLED — draft logo, pending owner review.** The slot now shows the main lockup, `brand/tommytrunksandtyres-silver-on-green.svg` (silver on racing green, which suits the green header), with alt text "Tommy Trunks and Tyres". The browser tab icon on every page is now the TNT badge: `brand/favicon.svg`, `brand/favicon-32.png` and `brand/favicon-16.png`. |
| `{{HERO_ART}}` | `index.html` (front page, straight after the hero), `welcome.html` (straight after the welcome hero), `handover.html` (under the heading) | Hero art to be supplied. Each slot shows a silver car-and-toolbox drawing as a fallback until the art arrives. |

Filled from LoreKeeper's research on 18 Dec 2026 and removed from this list: `{{ABN_DETAILS}}`, `{{BUSINESS_NAME_DETAILS}}`, `{{BANK_DETAILS}}`, `{{QLD_DEALER_LICENCE_DETAILS}}`, `{{INSURANCE_DETAILS}}`, `{{TAX_RECORDS_DETAILS}}`, `{{NEGOTIATION_TIP_1..3}}`, `{{CAR_DEMAND_POINT_1..2}}`, `{{RED_PHONE}}` (replaced by the Signal button).

## Platform choice note
- **Snapchat** (Step by Step section 2, Today's Three social steps, footer icon) came from a voice message and **may be the wrong platform**. The platform name is one entry in `content/setup.json` (`platforms[1].name`), so it can be swapped for another platform easily.

## Still UNVERIFIED
Kept as LoreKeeper marked them:
- Whether the business name "Tommy Trunks and Tyres" is available (checklist step 2).
- Dealer-licence wording "either generally or for a single transaction" — secondary source, UNVERIFIED against the Act text (step 5).
- Whether a separate dealer licence application fee applies on top of the licence fee (step 5).
- Motor dealer training course cost (step 5).
- Dealer plate fee, about $704.44 a year (step 5).
- Insurance premiums (step 6).
- Brisbane-specific demand rankings (Learn & Mindset, car demand).
- Skool: whether GST is added for Australian buyers; any card foreign-currency fee (Step by Step, Skool).

Marked UNVERIFIED by this build (not checked against official sources):
- Facebook Page steps, menu names and A$0 cost.
- Snapchat business setup steps, username availability, website link.
- Meta Business Suite being free (A$0) and its exact steps.
- Buffer free plan and other schedulers — "check current limits and prices".
- Custom GPT builder menu names (Explore GPTs, Create, Configure, Only me) and which plans can create GPTs.
- API cost: "UNVERIFIED — check OpenAI's API pricing".

## Unconfirmed
- `tommytrunksandtyresteaches.com` as a future courses site — still unconfirmed and under check (`courses.html`, `COURSES-PLAN.md`).
- The share link https://tommytrunksandtyres.com works once the domain is bought and the site is live.

## Functional / content placeholders (not `{{ }}` tokens)
| Item | Where | Status |
|---|---|---|
| Contact form backend | `index.html` | Netlify Forms-ready markup, marked "Placeholder form — not live"; submission blocked. No backend. |
| Backroom code gate | `enter.html`, `js/enter.js`, `js/common.js` | Staging-only browser check, marked "Not real security". Replace with real protection before going live (see `SECURITY.md`). |
| Calculator fee fields | `car-hunter.html` | Example fields with no amounts filled in. |
| Logo | Header `.logo-slot` on every page | Filled with the draft main lockup from `brand/` (pending owner review). The old placeholder `assets/logo.svg` is no longer used by any page; the tab icon is now `brand/favicon.svg` plus the 16 and 32 px PNGs. |
| Car illustration | `assets/car.svg` | Placeholder SVG; no photos of people used anywhere. |
| Staging banner | Top of every page | "PRIVATE STAGING — not live." Remove before going live. |
| Radius | Car Hunter wishlist | Saved as a note only; distance is not calculated. |
| Coach API mode | `coach.html`, `js/coach.js` | DEMO ONLY (optional advanced path): key never used, saved or sent; canned replies; zero network calls. |
| Coach instructions | `content/coach-instructions.txt`, `gpt-pack/instructions.txt` | Drafts for the Coach. |
| Buy-back button | `ownership.html` | Mock button only. Nothing is locked behind it. |
| YouTube channel | `youtube.html` | Plan only; no account created; no revenue figures. |
| Share message | `SHARE-WITH-TOMMY.md`, dashboard | Draft only; nothing sent. |

## Added in the v3 redesign (18 Dec 2026)
| Placeholder | Where | What goes there |
|---|---|---|
| `{{PRICE}}` | `content/cars.json` | Price of each car for sale |
| `{{CAR_1_NAME}}` … `{{CAR_3_NAME}}`, `{{CAR_1_STORY}}` … `{{CAR_3_STORY}}` | `content/cars.json` | Car name and short story |
| `{{CAR_1_MAKE}}` … `{{CAR_3_MAKE}}`, `{{CAR_1_DETAILS}}` … `{{CAR_3_DETAILS}}`, `{{CAR_1_STATUS}}` … `{{CAR_3_STATUS}}` | `content/cars.json` | Make (for the filter), details line (km · body · gearbox), status: Available, In Workshop, Sold or Coming soon |
| `{{TRUST_SIGNAL}}`, `{{SOLD_CARS_NOTE}}` | `content/cars.json`, `cars.html` | Extra trust point; note for the sold cars section |
| `{{GUIDE_CAR}}`, `{{CAR_MAKE}}`, `{{CAR_MODEL}}`, `{{CAR_YEAR}}` | `content/public.json`, `fix.html` | Car that a how-to guide is for; "Pick your car" fields |
| `{{DEMO_1_TITLE}}` … `{{DEMO_3_TITLE}}`, `{{DEMO_1_LENGTH}}` … `{{DEMO_3_LENGTH}}` | `content/public.json` | Demo titles and lengths |
| `{{YOUTUBE_VIDEO_ID}}` | Demos and video placeholder slots | YouTube video id. In staging the slot is click-to-load and never loads YouTube. |
| `{{PURPOSE_...}}` (6) | `content/public.json` family list | One-line purpose for each family site |
| `{{SELL_FORM_TARGET}}` | `index.html` Sell Your Car form `action` | Where the sell form sends details later |
| `{{TIKTOK_URL}}` | `linked.html` later-channels placeholders | TikTok profile link |
| `{{CAR_NAME}}`, `{{FIX_NAME}}`, `{{STEP_1..3}}`, `{{SHORT_STORY}}`, `{{TIP}}` | Launch post templates (`js/social.js`) | Words to fill in before posting |

### Sell form — later options
The public "Sell Your Car" form is a placeholder. On staging, submitting shows "Staging preview — nothing was sent" and makes no request. Later it can use **Netlify Forms** (add `data-netlify="true"` and a hidden `form-name`, and set the action), or an email option that sends to the business inbox. Neither is set up.

### Codex principles
LoreKeeper's design research arrived (`/workspace/lorekeeper/tommy-trunks-20261218/DESIGN-RESEARCH.md`) and is folded into `DESIGN-SYSTEM.md`. There is no "Codex pending" placeholder.

### Domain ownership
The family of sites (tommytrunksandtyres.com, tomtnt.com, tommytrunksandtyresteaches.com, tomtntt.com, tomtnt.app, tomtntt.app) are each marked "Coming soon · not yet live". Code MATHprime reports the six domains were bought on 18 Dec 2026 (order 222623897). The sites themselves are not live yet.

## Added with the third add-on (welcome, sign-in mock, password lesson, handover)
| Placeholder | Where | What goes there |
|---|---|---|
| `{{DOMAIN_PURCHASE_DATE}}` | `handover.html` | filled 18 Dec 2026; order details as reported by Code MATHprime. Bought 18 Dec 2026 (Namecheap order 222623897, transaction 269976497, 3:29 PM AEST, US$75.56 ≈ A$117.38), expire 18 Dec 2027, auto-renew off. |

### Sign-in
`signin.html` is a **mock only**. It never stores, logs or sends what is typed. A real sign-in later needs a proper service (for example **Netlify Identity**), and only on Damien's say-so. The existing Enter code gate still works.

### Domain prices
The Domains card on `handover.html` shows the Namecheap prices and says the six domains were bought on 18 Dec 2026, expire on 18 Dec 2027, and have auto-renew off (order details as reported by Code MATHprime).
