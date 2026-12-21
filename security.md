# Security notes — Tommy Trunks and Tyres (staging)

## What the staging site does now
The **Enter code** button opens `enter.html`. The first time, the owner picks a code. After that the code is checked **in the browser only**, and the Backroom pages remember "unlocked" for the browser tab.

**This is NOT real security.** The Backroom pages (`dashboard.html`, `car-hunter.html`, `learn.html`) are ordinary files. Anyone who knows the file names, or who looks at the site's code, can open them without the code. Use this gate only for a private preview.

## Real protection options for going live

### 1. Netlify password protection (simplest — recommended to start)
- Netlify can ask for a password before it shows the site, or before it shows certain pages (for example only the Backroom pages).
- The password is checked by Netlify's servers, not in the browser, so the pages can't be opened by skipping a script.
- The owner sets the password himself in the Netlify dashboard.
- Password protection is a paid-plan feature (check current Netlify pricing and which plan includes it).
- Trade-off: one shared password. If it leaks, change it. Everyone who knows it sees the same Backroom.

### 2. Netlify Identity (per-person logins)
- Each person gets their own login (email + password). The owner sets his own password through an invite or sign-up email.
- Better if more than one person will use the Backroom later, or if you want to remove one person's access without changing everyone else's.
- Trade-off: more setup. It needs configuration, and the Backroom pages must be set to require a login. Netlify has changed how Identity is offered over time, so check the current Netlify docs and pricing before choosing it.

### 3. A code checked only in the browser (what staging uses now)
- Easy and free, but **not safe**. The code and the check are visible in the page source, and the files can be opened directly.
- Fine for keeping casual visitors out of a preview; not fine for private business notes.

## Recommendation (plain English)
Before this goes live, put the Backroom pages behind **Netlify password protection**, with the owner choosing the password in Netlify. If later more than one person needs their own login, look at **Netlify Identity**. Remove or keep the staging code screen only as a friendly extra step — never as the only lock.

## Other notes
- All saved data (checklist ticks, wishlist, logged cars) stays in the browser's localStorage on that device. It isn't sent anywhere, but it also isn't backed up unless exported (Car Hunter has Export backup).
- The contact form is Netlify Forms-ready markup but is blocked in staging.
