# Set up "Tommy Trunks and Tyres Coach" in ChatGPT

This pack makes a Custom GPT (a personal ChatGPT helper) for Tommy. **No API key is needed.**

**Cost:** uses the ChatGPT Plus subscription — about **A$29.99/mo** through the App Store, or **A$30/mo** on the web. Making a GPT needs a paid ChatGPT plan such as Plus — UNVERIFIED which plans can create GPTs right now.

## What's in this pack
| File | What it's for |
|---|---|
| `instructions.txt` | The Coach's instructions. Paste these into the GPT. (Under 8,000 characters.) |
| `knowledge.md` | One knowledge file: business summary, checklist, Today's Three, research (UNVERIFIED labels kept), negotiation, mindset and audiobooks, YouTube and courses plans. No personal information about Tommy. |
| `conversation-starters.txt` | Ready-made buttons Tommy can tap to start a chat. |
| `build_knowledge.py` | Rebuilds `knowledge.md` from the website's content files (optional). |

## Steps
1. Open **ChatGPT** (https://chatgpt.com) and sign in.
2. Tap **Explore GPTs** in the menu. — UNVERIFIED: menu names can change.
3. Tap **Create** (top right). — UNVERIFIED
4. Open the **Configure** tab. — UNVERIFIED
5. **Name:** type `Tommy Trunks and Tyres Coach`.
6. **Instructions:** open `instructions.txt`, copy everything, and paste it into the Instructions box. (The Backroom Coach page also has a Copy button for these.)
7. **Knowledge:** tap **Upload files** and choose `knowledge.md`.
8. **Conversation starters:** add each line from `conversation-starters.txt`.
9. **Sharing / visibility:** set it to **Only me**. — UNVERIFIED: the exact label may differ.
10. Tap **Create** (or **Update**) and save.
11. Copy the GPT's link and put it in place of `{{CUSTOM_GPT_URL}}` on the Coach page, so the **Talk it through with my Coach** button opens it.

## Updating the knowledge later
- In The Backroom, open **Coach** and tap **Regenerate knowledge file from my site**. It builds a fresh `knowledge.md` in your browser (nothing is sent anywhere) and downloads it.
- Or run `python3 gpt-pack/build_knowledge.py` on the computer.
- Then upload the new file to the GPT's Knowledge section, replacing the old one.

## Optional advanced path
The Coach page also has "Connect API key (advanced)". In staging it's a demo only. API cost: **UNVERIFIED — check OpenAI's API pricing**.

## Works in Grok or ChatGPT
The same `instructions.txt` works in Grok or in ChatGPT, for example pasted as custom instructions or into a project, with `knowledge.md` attached if that place allows files. The menu names there may differ — UNVERIFIED.

## Human Design
The instructions include a Human Design section, labelled personal guidance, not professional advice. The Coach only uses design details Tommy provides himself.
