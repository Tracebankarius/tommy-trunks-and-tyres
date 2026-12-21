/* GPT setup pack: regenerate knowledge.md in the browser, Copy my progress. No network except loading this site's own files. */
(function(){
  const YT_STEPS=[['yt-google','A Google account'],['yt-name','Channel name: "Tommy Trunks and Tyres Teaches"'],['yt-brand','Banner and logo'],['yt-about','About text linking to the site'],['yt-first3','First 3 videos'],['yt-rhythm','A posting rhythm'],['yt-safety','Safety and "not professional advice" disclaimers']];
  async function text(url){ const r=await fetch(url,{cache:'no-store'}); if(!r.ok) throw new Error(url); return r.text(); }
  function download(name, content, type){
    const blob=new Blob([content],{type:type||'text/markdown'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click();
    setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  async function buildKnowledge(){
    const [cl, ln, td, su, yt, co] = await Promise.all([
      TTT.loadJSON('content/checklist.json'), TTT.loadJSON('content/learn.json'), TTT.loadJSON('content/today.json'), TTT.loadJSON('content/setup.json'),
      text('YOUTUBE-PLAN.md'), text('COURSES-PLAN.md')]);
    const o=[];
    o.push('# Tommy Trunks and Tyres Coach — knowledge file\n');
    o.push("Generated from the Tommy Trunks and Tyres website content. Contains no personal information about Tommy.\n");
    o.push('## Business summary\n');
    o.push('Tommy Trunks and Tyres is a small used-car business in Queensland, Australia. It buys used cars, including undervalued or broken ones, fixes them up, and sells them on, with fair dealing. Website: tommytrunksandtyres.com (not live yet). The private owner area of the website is called The Backroom. The site is a gift to Tommy; every feature works with no purchase.\n');
    o.push('## Business setup checklist\n');
    cl.steps.forEach((s,i)=>{
      o.push('### '+(i+1)+'. '+s.title); o.push('- Why: '+s.why);
      (s.detail||[]).forEach(d=>o.push('- '+d));
      if(s.sources && s.sources.length) o.push('- Sources: '+s.sources.join(' ; '));
      o.push('');
    });
    o.push('## How Today\'s Three works\n');
    o.push('The Backroom dashboard shows only the next 3 unfinished steps each day, drawn in order from the business setup checklist, then the YouTube setup steps, then the social setup steps. It says "You can probably finish two of these today" and asks "Which one of these three feels right to you?". Tommy taps one to see its why and how, and ticks it when done. When a step is finished, the next unfinished step appears, so never more than 3 are shown. The same three are kept for the day (by local date) unless some are finished. There is no rush wording and no countdown.\n');
    o.push("Social setup steps in Today's Three:\n");
    ((td&&td.steps)||[]).forEach(s=>o.push('- '+s.title+': '+s.why));
    o.push('');
    o.push('## YouTube setup steps\n');
    YT_STEPS.forEach(s=>o.push('- '+s[1]));
    o.push('');
    o.push('## Step by Step: platform setup\n');
    ((su&&su.platforms)||[]).forEach(p=>{
      o.push('### '+p.name); o.push(p.intro||'');
      (p.steps||[]).forEach((st,i)=>o.push((i+1)+'. '+st));
      if(p.sources && p.sources.length) o.push('Sources: '+p.sources.join(' ; '));
      o.push('');
    });
    const n=ln.negotiation;
    o.push('## Negotiation tips\n'); o.push(n.intro+'\n');
    n.tips.forEach(t=>o.push('- '+t));
    if(n.sources) o.push('Sources: '+n.sources.join(' ; '));
    o.push('');
    const d=ln.demand;
    o.push('## Car demand and related research\n'); o.push(d.intro+'\n');
    d.points.forEach(t=>o.push('- '+t));
    (d.extra||[]).forEach(x=>{ o.push('\n### '+x.heading); x.points.forEach(t=>o.push('- '+t)); });
    if(d.sources){ o.push('\nSources:'); d.sources.forEach(s=>o.push('- '+s)); }
    o.push('');
    o.push('## Mindset and audiobooks\n');
    o.push('Daily nudge: "'+ln.nudge+'"\n');
    ln.audiobooks.forEach(a=>o.push('- '+a.title+' — '+a.by+'. '+a.why+' Audio: '+(a.audio||'')+'. '+(a.links||[]).map(l=>l.url).join(', ')));
    if(ln.audiobooks_note) o.push('\n'+ln.audiobooks_note);
    if(ln.similar){ o.push('\nMore uplifting audiobooks:'); ln.similar.items.forEach(a=>o.push('- '+a.title+' — '+a.by+': '+a.url)); }
    o.push('');
    o.push('## YouTube plan\n'); o.push(yt.replace(/^# /m,'### '));
    o.push('\n## Courses plan\n'); o.push(co.replace(/^# /m,'### '));
    return o.join('\n')+'\n';
  }

  function num(v){ return TTT.num(v); }
  async function buildProgress(includeNotes, includeDesign){
    const cl=await TTT.loadJSON('content/checklist.json');
    const prog=TTT.store.get('ttt_checklist_progress',{});
    const L=[];
    const now=new Date();
    L.push('My progress — '+now.toLocaleDateString('en-AU',{weekday:'long', day:'numeric', month:'long', year:'numeric'}));
    L.push('');
    const done=cl.steps.filter(s=>prog[s.id]), todo=cl.steps.filter(s=>!prog[s.id]);
    L.push('Checklist: '+done.length+' of '+cl.steps.length+' done');
    L.push('Ticked: '+(done.length?done.map(s=>s.title).join('; '):'none yet'));
    L.push('Not ticked yet: '+(todo.length?todo.map(s=>s.title).join('; '):'none'));
    L.push('');
    const tt=TTT.store.get('ttt_today_three',null);
    const names={};
    cl.steps.forEach(s=>names['biz:'+s.id]=s.title);
    YT_STEPS.forEach(s=>names['yt:'+s[0]]=s[1]);
    const td=await TTT.loadJSON('content/today.json'); ((td&&td.steps)||[]).forEach(s=>names['soc:'+s.id]=s.plain||s.title);
    L.push("Today's Three: "+(tt && tt.ids && tt.ids.length ? tt.ids.map(k=>names[k]||k).join('; ') : 'not opened yet'));
    L.push('');
    const cars=TTT.store.get('ttt_hunter_cars',[]);
    L.push('Car candidates: '+cars.length);
    cars.forEach(c=>{
      const buy=num(c.price), rep=num(c.repairs), sale=num(c.sale);
      let line='- '+(c.title||'Car')+(c.price?' — asking '+TTT.money(buy):'');
      if(c.sale){ const p=sale-buy-rep; line+=' · est. profit before fees '+TTT.money(p)+(sale>0?' (margin '+(p/sale*100).toFixed(1)+'%)':''); }
      else line+=' · no expected sale price logged';
      L.push(line);
    });
    L.push('');
    const yp=TTT.store.get('ttt_youtube_setup',{});
    L.push('YouTube setup: '+YT_STEPS.filter(s=>yp[s[0]]).length+' of '+YT_STEPS.length+' done');
    const cp=TTT.store.get('ttt_courses_progress',{});
    const lessons=Object.keys(cp).filter(k=>cp[k]===true).length;
    L.push('Courses: '+lessons+' of 25 lessons done');
    if(includeDesign!==false){
      const d=TTT.store.get('ttt_hd_design',{})||{};
      const filled=d.type||d.strategy||d.authority||d.profile||(d.defined||[]).length||(d.undefined||[]).length||(d.stella||'').trim();
      L.push('');
      L.push('My Design (personal guidance, not professional advice): '+(filled?'':'not filled in yet'));
      if(filled){
        L.push('- Type: '+(d.type||'not set'));
        L.push('- Strategy: '+(d.strategy||'not set'));
        L.push('- Authority: '+(d.authority||'not set'));
        L.push('- Profile: '+(d.profile||'not set'));
        L.push('- Defined centres: '+((d.defined||[]).join(', ')||'not set'));
        L.push('- Undefined centres: '+((d.undefined||[]).join(', ')||'not set'));
        if((d.stella||'').trim()) L.push('- Pasted from Stella: '+d.stella.trim());
      }
    }
    if(includeNotes){
      L.push('');
      const cn=TTT.store.get('ttt_coach_notes','');
      L.push('My coach notes: '+(cn?cn:'(none)'));
      const tn=TTT.store.get('ttt_thinking_notes',[]);
      L.push('My Thinking Space notes:');
      if(tn.length) tn.forEach(x=>L.push('- '+(x.title||'(no title)')+(x.body?': '+x.body:''))); else L.push('- (none)');
    }
    return L.join('\n');
  }
  window.GPTPack={buildKnowledge, buildProgress};

  document.addEventListener('DOMContentLoaded', ()=>{
    const regen=document.getElementById('regenKnowledge');
    if(regen) regen.addEventListener('click', async ()=>{
      try{ const md=await buildKnowledge(); download('knowledge.md', md); document.getElementById('regenMsg').textContent='Done — knowledge.md downloaded ('+md.length.toLocaleString('en-AU')+' characters). Nothing was sent anywhere.'; }
      catch(e){ document.getElementById('regenMsg').textContent='Could not build the file. Open the site through a local web server.'; }
    });
    const cpBtn=document.getElementById('copyProgressBtn');
    if(cpBtn){
      const refresh=async()=>{ const p=document.getElementById('progressPreview'); if(p) p.textContent=await buildProgress(document.getElementById('includeNotes').checked, !document.getElementById('leaveOutDesign') || !document.getElementById('leaveOutDesign').checked); };
      refresh();
      document.getElementById('includeNotes').addEventListener('change', refresh);
      const lod=document.getElementById('leaveOutDesign'); if(lod) lod.addEventListener('change', refresh);
      cpBtn.addEventListener('click', async ()=>{
        const txt=await buildProgress(document.getElementById('includeNotes').checked, !document.getElementById('leaveOutDesign') || !document.getElementById('leaveOutDesign').checked);
        const ok=await TTT.copyText(txt); refresh();
        TTT.toast(ok?'Progress copied — paste it into ChatGPT':'Copy failed — open Preview and copy the text');
      });
    }
  });
})();
