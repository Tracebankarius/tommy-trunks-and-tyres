#!/usr/bin/env python3
"""Builds gpt-pack/knowledge.md from the site's content files. Run: python3 gpt-pack/build_knowledge.py
No personal information about Tommy is included."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rj(p): return json.load(open(os.path.join(ROOT, p), encoding='utf-8'))
cl = rj('content/checklist.json'); ln = rj('content/learn.json'); td = rj('content/today.json'); su = rj('content/setup.json')
yt = open(os.path.join(ROOT,'YOUTUBE-PLAN.md'), encoding='utf-8').read()
co = open(os.path.join(ROOT,'COURSES-PLAN.md'), encoding='utf-8').read()
o = []
o.append("# Tommy Trunks and Tyres Coach — knowledge file\n")
o.append("Generated from the Tommy Trunks and Tyres website content. Contains no personal information about Tommy.\n")
o.append("## Business summary\n")
o.append("Tommy Trunks and Tyres is a small used-car business in Queensland, Australia. It buys used cars, including undervalued or broken ones, fixes them up, and sells them on, with fair dealing. Website: tommytrunksandtyres.com (not live yet). The private owner area of the website is called The Backroom. The site is a gift to Tommy; every feature works with no purchase.\n")
o.append("## Business setup checklist\n")
for i, s in enumerate(cl['steps'], 1):
    o.append(f"### {i}. {s['title']}")
    o.append(f"- Why: {s['why']}")
    for d in s.get('detail', []): o.append(f"- {d}")
    if s.get('sources'): o.append("- Sources: " + " ; ".join(s['sources']))
    o.append("")
o.append("## How Today's Three works\n")
o.append("The Backroom dashboard shows only the next 3 unfinished steps each day, drawn in order from the business setup checklist, then the YouTube setup steps, then the social setup steps. It says \"You can probably finish two of these today\" and asks \"Which one of these three feels right to you?\". Tommy taps one to see its why and how, and ticks it when done. When a step is finished, the next unfinished step appears, so never more than 3 are shown. The same three are kept for the day (by local date) unless some are finished. There is no rush wording and no countdown.\n")
o.append("Social setup steps in Today's Three:\n")
for s in td['steps']:
    o.append(f"- {s['title']}: {s['why']}")
o.append("")
o.append("## YouTube setup steps\n")
for t in ["A Google account", "Channel name: \"Tommy Trunks and Tyres Teaches\"", "Banner and logo", "About text linking to the site", "First 3 videos", "A posting rhythm", "Safety and \"not professional advice\" disclaimers"]:
    o.append(f"- {t}")
o.append("")
o.append("## Step by Step: platform setup\n")
for p in su['platforms']:
    o.append(f"### {p['name']}")
    o.append(p.get('intro',''))
    for i, st in enumerate(p.get('steps', []), 1): o.append(f"{i}. {st}")
    if p.get('sources'): o.append("Sources: " + " ; ".join(p['sources']))
    o.append("")
n = ln['negotiation']
o.append("## Negotiation tips\n")
o.append(n['intro'] + "\n")
for t in n['tips']: o.append(f"- {t}")
if n.get('sources'): o.append("Sources: " + " ; ".join(n['sources']))
o.append("")
d = ln['demand']
o.append("## Car demand and related research\n")
o.append(d['intro'] + "\n")
for t in d['points']: o.append(f"- {t}")
for x in d.get('extra', []):
    o.append(f"\n### {x['heading']}")
    for t in x['points']: o.append(f"- {t}")
if d.get('sources'):
    o.append("\nSources:")
    for s in d['sources']: o.append(f"- {s}")
o.append("")
o.append("## Mindset and audiobooks\n")
o.append(f"Daily nudge: \"{ln['nudge']}\"\n")
for a in ln['audiobooks']:
    links = ", ".join(l['url'] for l in a.get('links', []))
    o.append(f"- {a['title']} — {a['by']}. {a['why']} Audio: {a.get('audio','')}. {links}")
if ln.get('audiobooks_note'): o.append("\n" + ln['audiobooks_note'])
if ln.get('similar'):
    o.append("\nMore uplifting audiobooks:")
    for a in ln['similar']['items']: o.append(f"- {a['title']} — {a['by']}: {a['url']}")
o.append("")
o.append("## YouTube plan\n")
o.append(re.sub(r'^# ', '### ', yt, flags=re.M))
o.append("\n## Courses plan\n")
o.append(re.sub(r'^# ', '### ', co, flags=re.M))
txt = "\n".join(o) + "\n"
open(os.path.join(ROOT, 'gpt-pack', 'knowledge.md'), 'w', encoding='utf-8').write(txt)
print("wrote knowledge.md", len(txt), "chars")
