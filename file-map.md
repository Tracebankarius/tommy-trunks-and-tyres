# What every part of this site does — Tommy Trunks and Tyres file map

Written in plain English. Read this before you change anything. The safest way to try a change: make a copy of the whole folder first, change one thing, then open the page and check it still works.

## The pages

| File | What it is | Who sees it |
|---|---|---|
| index.html | Front page: hero, hero art slot, cars, how-to guides, demos, family of sites, Sell Your Car form, contact, tutorial | Public |
| cars.html | Cars for sale, with filters | Public |
| fix.html | How to fix it guides | Public |
| demos.html | Video demo slots (click to load, nothing loads from the internet in staging) | Public |
| family.html | Family of sites: the six domains | Public |
| welcome.html | Welcome page for Tommy, with preview pictures | Public |
| signin.html | Sign-in preview (mock only, nothing is stored) | Public |
| enter.html | Enter code door to The Backroom | Owner |
| dashboard.html | The Backroom dashboard: Message Red on Signal, Today's Three, Coach link, progress | Owner |
| car-hunter.html | Car Hunter: saved searches and notes | Owner |
| coach.html | Coach, Custom GPT setup pack, Connect your ChatGPT panel, Copy Tutor Prompt | Owner |
| thinking.html | Thinking Space notes | Owner |
| learn.html | Learn & Mindset lessons and audio list | Owner |
| step-by-step.html | Step by Step setup plan | Owner |
| youtube.html | YouTube Plan | Owner |
| courses.html | Courses Plan | Owner |
| linked.html | All Linked Together: social channels and post log | Owner |
| ownership.html | Ownership, Site Code & File Map download | Owner |
| guide.html | Beginner guide: move the site to your own accounts, GitHub, domains, safe edits | Owner |
| settings.html | Settings, backups, Connect your ChatGPT panel | Owner |
| handover.html | Handover walkthrough, domains card, Site Code & File Map, tutor prompt | Owner |
| password-pattern.html | Password pattern lesson | Owner |

## The built-in features (faculties)

- **The Backroom**: the private owner area behind the Enter code door. The code lock is a preview lock, not real security.
- **Today's Three**: three small jobs for today, picked for you, with a done tick.
- **Coach**: coaching chat demo, coach notes, Copy my progress, and the Custom GPT setup pack in gpt-pack/.
- **Connect your ChatGPT**: optional panel on Coach and Settings. Saves your own OpenAI API key in your browser only, with Save, Test, Clear and a chat box.
- **Ask Buddy**: a small check-in button in The Backroom.
- **Human Design layer**: My Design, onboarding, centre cards, Today's Three adapted to the design. The Human Design label stays.
- **Thinking Space**: private notes and prompts.
- **Car Hunter**: keep track of cars you are looking at.
- **Tutorial and tour**: guided walk-throughs.
- **Settings and backups**: change display options, download a backup of your saved progress, restore it.
- **Message Red on Signal**: dashboard only, never on public pages.
- **Background music**: one-tap Play / mute button under the header on every page. The track is assets/bg-track.mp3.
- **Public shop pages**: cars for sale, how-to guides, demos, family of sites, Sell Your Car form (placeholder, sends nothing in staging).
- **Handover walkthrough**: five parts, ticks saved on the device.
- **Site Code & File Map**: download of the full source code.

## Folders and files

| Path | What it holds |
|---|---|
| css/style.css | Basic layout, buttons, forms |
| css/sacred.css | Type sizes, Fibonacci spacing, faint motifs |
| css/palette-v4.css | The five colours: racing green #004225, steel blue #1F3A5F, silver #C0C5CC, graphite #3A3F44, mist #E6E8EA |
| css/brand-v5.css | Logo lettering (Jost), flat silver, music button, ChatGPT panel |
| js/ | One file per feature, for example today.js (Today's Three), coach.js (Coach), bgtrack.js (music), apikey.js (Connect your ChatGPT) |
| js/common.js | Shared helpers, the Enter code gate, brand lettering |
| content/ | Words and lists shown on the pages (cars, checklist, lessons, setup steps) |
| assets/ | Pictures, motif drawings, welcome preview pictures, bg-track.mp3, fonts/Jost |
| brand/ | The round 2 logo family and TNT favicon |
| gpt-pack/ | Custom GPT setup pack and the site takeover tutor prompt |
| *.md | Guides and notes, including this file map |

## How to tweak things safely

1. **Change words**: most page words are in the HTML files. Open the file in a plain text editor, change only the words between the tags, save, and reload the page.
2. **Change lists** such as cars or checklist steps: edit the matching file in content/. Keep the commas and quote marks exactly as they are.
3. **Change colours**: only use the five colours above.
4. **Don't rename or move files.** Pages link to each other by file name.
5. **Don't delete** js/ or css/ files. If a feature stops working, put back your copy.
6. **Keep placeholders** like {{PRICE}} until you have the real detail.
7. **Never put passwords or API keys in the code.**
