# Ownership guide — move Tommy Trunks and Tyres to your own accounts

This site is yours to use free. Every feature works with no purchase. If you'd like to own it outright, you can buy it back from Damien and move it to your own accounts. That step is optional.

Take these steps one at a time.

## 1. Create a free Netlify account — A$0 on the free plan
1. Netlify is the service that puts your website online.
2. Go to netlify.com and tap **Sign up**. You can sign up with an email or with GitHub.
3. Choose the free plan. Cost: **A$0** on the free plan.

## 2. Create a free GitHub account and upload the source — A$0
1. GitHub is a safe place to store the website's files.
2. Go to github.com and create a free account. Cost: **A$0**.
3. Tap **New repository**, name it (for example `tommy-trunks-site`) and choose **Private**.
4. Unzip the downloaded source, then use **Add file → Upload files** to upload everything inside it, and save (commit).
5. In Netlify, choose **Add new site → Import an existing project**, pick GitHub, and select your private repo. Leave the build settings empty (this site needs no build step) and deploy.

## 3. Point tommytrunksandtyres.com at Netlify — A$0 to add DNS records
1. In Netlify, open **Domain management** and add **tommytrunksandtyres.com**. Netlify then shows you exactly what to set up.
2. **Option A:** switch the domain's nameservers to the Netlify DNS nameservers Netlify shows you, in your Namecheap account.
3. **Option B:** keep Namecheap's DNS and add the **A record** and **CNAME** exactly as Netlify shows them.
4. Adding the DNS records costs **A$0**. The domain's yearly renewal is about US$19.98, roughly A$31 a year (Namecheap price as reported 18 Dec 2026; check your Namecheap account for the exact amount).
5. DNS changes can take a while to show up. Netlify turns on the secure padlock (HTTPS) automatically once the domain is connected.

## 4. Change the dashboard password to one only you know
1. Right now the staging "Enter code" screen is only a preview lock, not real security.
2. **Option 1 — Netlify Identity** (free tier, **A$0**): turn on Identity for the site in Netlify, invite your own email, and set your own password from the invite email. The Backroom pages then need your login. Check the current Netlify docs, because Identity has changed over time.
3. **Option 2 — Netlify site password** (paid plan — check current Netlify pricing): in the site's settings, turn on password protection and type a password only you know. Netlify then asks for it before showing the site.
4. Either way, pick a password you haven't used anywhere else.

## Stuck? Ask ChatGPT
Copy this, change "step X", describe what you see, then paste it into ChatGPT.

```
I'm setting up my website tommytrunksandtyres.com on my own Netlify and GitHub accounts, and I'm not technical.
I'm stuck on step X (1 = Netlify account, 2 = GitHub private repo and connecting it to Netlify, 3 = pointing the Namecheap domain at Netlify, 4 = changing the dashboard password).
Here's what I see on my screen:
[describe what's on your screen, or paste the error message]
Please explain in plain English, one small step at a time, what to tap next. Don't ask me to share passwords.
```
