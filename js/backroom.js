/* Backroom tools: settings (hide / reorder / wording style), rolling local backups, first-login tour,
   Ask Buddy check-in, guide help checks, owner nav paging (max 3 visible), milestone icons. Local only; no network. */
(function(){
  const page=document.body.dataset.page||'';
  const PUBLIC = page==='public' || page==='enter';
  const SKEY='ttt_ui_settings', BKEY='ttt_backups', TKEY='ttt_tour_seen';
  const esc=s=>TTT.esc(s);
  const settings=()=>Object.assign({hidden:[], order:[], wording:'warm'}, TTT.store.get(SKEY,{})||{});
  const saveSettings=s=>TTT.store.set(SKEY,s);

  // ---------- sections that can be hidden / reordered (dashboard) ----------
  function dashSections(){
    const main=document.querySelector('main'); if(!main) return [];
    return [...main.children].filter(e=>e.matches('section.card, details.card, div.grid') && !e.id.match(/^(hdOnboard|hdTip|tourCard)$/)).map((e,i)=>{
      if(!e.dataset.sec){ const h=e.querySelector('h2,summary,a.btn'); e.dataset.sec = e.id || ('sec-'+i+'-'+((h&&h.textContent)||'').trim().slice(0,20).replace(/\W+/g,'-')); }
      return e;
    });
  }
  const secName=e=>{ const h=e.querySelector('h2,summary,a.btn'); return ((h&&h.textContent)||e.dataset.sec).trim().replace(/\s+/g,' ').slice(0,48); };
  function applySettings(){
    if(page!=='dashboard') return;
    const s=settings(); const secs=dashSections(); const main=document.querySelector('main');
    secs.forEach(e=>e.classList.toggle('hidden-by-setting', s.hidden.includes(e.dataset.sec)));
    if(s.order && s.order.length){
      const anchor=document.getElementById('settingsAnchor');
      const ordered=[...s.order.map(k=>secs.find(e=>e.dataset.sec===k)).filter(Boolean), ...secs.filter(e=>!s.order.includes(e.dataset.sec))];
      ordered.forEach(e=>{ if(anchor) main.insertBefore(e, anchor); else main.appendChild(e); });
    }
  }

  // ---------- backups ----------
  function snapshotData(){
    const d={}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k.startsWith('ttt_') && k!==BKEY && k!=='ttt_staging_code_hash') d[k]=localStorage.getItem(k); } return d;
  }
  function backups(){ const b=TTT.store.get(BKEY,[]); return Array.isArray(b)?b:[]; }
  function takeSnapshot(force){
    try{
      const data=snapshotData(); const str=JSON.stringify(data); const list=backups();
      const last=list[list.length-1];
      if(!force && last && JSON.stringify(last.data)===str) return false;
      if(!Object.keys(data).length) return false;
      list.push({at:new Date().toISOString(), data});
      while(list.length>5) list.shift();
      localStorage.setItem(BKEY, JSON.stringify(list)); return true;
    }catch(e){ return false; }
  }
  function restore(i){
    const list=backups(); const b=list[i]; if(!b) return false;
    takeSnapshot(true);
    Object.keys(snapshotData()).forEach(k=>{ if(!(k in b.data)) localStorage.removeItem(k); });
    Object.keys(b.data).forEach(k=>localStorage.setItem(k, b.data[k]));
    return true;
  }
  function downloadBackup(){
    const blob=new Blob([JSON.stringify({app:'Tommy Trunks and Tyres — Backroom backup', at:new Date().toISOString(), data:snapshotData()}, null, 2)], {type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='tommy-backroom-backup.json'; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();}, 500);
  }
  window.TTTBackup={takeSnapshot, backups, restore, downloadBackup, snapshotData};

  // ---------- settings page ----------
  function renderSettings(){
    const root=document.getElementById('settingsRoot'); if(!root) return;
    // settings for dashboard sections are read from a saved list of section names
    const s=settings();
    const known=TTT.store.get('ttt_dash_sections',[]);
    let order=[...s.order.filter(k=>known.some(x=>x.key===k)), ...known.map(x=>x.key).filter(k=>!s.order.includes(k))];
    const nameOf=k=>(known.find(x=>x.key===k)||{name:k}).name;
    root.innerHTML='<section class="card" id="wordingSetting"><h2>Wording style</h2><div class="chips" role="radiogroup" aria-label="Wording style">'+
      [['warm','Warm'],['plain','Plain'],['short','Short']].map(([v,l])=>'<label><input type="radio" name="wording" value="'+v+'"'+(s.wording===v?' checked':'')+'> '+l+'</label>').join('')+'</div><p class="note">Changes the Today\'s Three line on the Dashboard.</p></section>'+
      '<section class="card" id="sectionsSetting"><h2>Show, hide and reorder Dashboard sections</h2><p class="muted">Untick to hide a section. Use Up and Down to move it. 3 at a time.</p><div id="secList"></div><div class="row" id="secPager"></div></section>'+
      '<section class="card"><h2>🧬 My Design</h2><p>Redo or change your design on the Dashboard.</p><a class="btn" href="dashboard.html#myDesign">Edit My Design</a></section>'+
      '<section class="card" id="backupSetting"><h2>🛟 Backups</h2><p class="muted">A rolling copy of your Backroom data is saved on this device (the last 5 snapshots). Nothing is sent anywhere.</p>'+
      '<div class="row"><button type="button" class="btn" id="backupNow">Save a backup now</button><button type="button" class="btn primary" id="backupDownload">⬇ Download my backup (JSON)</button></div>'+
      '<div id="backupList" style="margin-top:13px"></div><p id="backupMsg" class="note" role="status"></p></section>'+
      '<section class="card" id="copyProgressLink"><h2>📋 Copy my progress</h2><p>Copy a short summary to paste into ChatGPT.</p><a class="btn" href="coach.html#copyProgress">Go to Copy my progress</a></section>'+
      '<section class="card" id="pwLink"><h2>🔑 Build your password pattern</h2><a class="btn" href="password-pattern.html">Open the lesson</a></section>'+
      '<section class="card"><h2>Tour</h2><button type="button" class="btn" id="redoTour">Show the first-login tour again</button></section>';
    let pg=0;
    const drawSecs=()=>{
      const pages=Math.max(1,Math.ceil(order.length/3)); if(pg>=pages) pg=pages-1;
      const view=order.slice(pg*3, pg*3+3);
      root.querySelector('#secList').innerHTML=view.map(k=>{ const idx=order.indexOf(k); return '<div class="row sec-row" data-sec-row="'+esc(k)+'" style="justify-content:space-between;margin:8px 0"><label class="row" style="margin:0"><input type="checkbox" data-show="'+esc(k)+'"'+(s.hidden.includes(k)?'':' checked')+' style="width:24px;height:24px;min-height:0"> '+esc(nameOf(k))+'</label><span class="row"><button type="button" class="btn" data-up="'+esc(k)+'"'+(idx===0?' disabled':'')+' aria-label="Move up: '+esc(nameOf(k))+'">↑ Up</button><button type="button" class="btn" data-down="'+esc(k)+'"'+(idx===order.length-1?' disabled':'')+' aria-label="Move down: '+esc(nameOf(k))+'">↓ Down</button></span></div>'; }).join('');
      root.querySelector('#secPager').innerHTML=pages>1?'<button type="button" class="btn" id="secPrev"'+(pg===0?' disabled':'')+'>← Back</button><span class="muted">Page '+(pg+1)+' of '+pages+'</span><button type="button" class="btn" id="secNext"'+(pg===pages-1?' disabled':'')+'>Go →</button>':'';
      const cur=settings();
      root.querySelectorAll('[data-show]').forEach(c=>c.onchange=()=>{ const st=settings(); const k=c.dataset.show; st.hidden=st.hidden.filter(x=>x!==k); if(!c.checked) st.hidden.push(k); saveSettings(st); });
      const move=(k,dir)=>{ const st=settings(); const i=order.indexOf(k), j=i+dir; if(j<0||j>=order.length) return; [order[i],order[j]]=[order[j],order[i]]; st.order=[...order]; saveSettings(st); drawSecs(); };
      root.querySelectorAll('[data-up]').forEach(b=>b.onclick=()=>move(b.dataset.up,-1));
      root.querySelectorAll('[data-down]').forEach(b=>b.onclick=()=>move(b.dataset.down,1));
      const pv=root.querySelector('#secPrev'), nx=root.querySelector('#secNext'); if(pv) pv.onclick=()=>{pg--; drawSecs();}; if(nx) nx.onclick=()=>{pg++; drawSecs();};
    };
    drawSecs();
    root.querySelectorAll('input[name=wording]').forEach(r=>r.onchange=()=>{ const st=settings(); st.wording=r.value; saveSettings(st); });
    const drawBackups=()=>{
      const list=backups();
      root.querySelector('#backupList').innerHTML='<p style="font-weight:700">Restore a backup</p>'+(list.length?list.map((b,i)=>({b,i})).reverse().slice(0,5).map(({b,i})=>'<div class="row" style="justify-content:space-between;margin:8px 0"><span>'+esc(new Date(b.at).toLocaleString('en-AU',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}))+' · '+Object.keys(b.data).length+' saved items</span><button type="button" class="btn" data-restore="'+i+'">Restore a backup</button></div>').join(''):'<p class="note">No backups yet.</p>');
      root.querySelectorAll('[data-restore]').forEach(b=>b.onclick=()=>{ if(confirm('Restore this backup? Your current data is backed up first.')){ restore(+b.dataset.restore); root.querySelector('#backupMsg').textContent='Backup restored.'; drawBackups(); } });
    };
    drawBackups();
    root.querySelector('#backupNow').onclick=()=>{ takeSnapshot(true); root.querySelector('#backupMsg').textContent='Backup saved on this device.'; drawBackups(); };
    root.querySelector('#backupDownload').onclick=downloadBackup;
    root.querySelector('#redoTour').onclick=()=>{ localStorage.removeItem(TKEY); location.href='dashboard.html'; };
  }

  // ---------- first-login tour (max 3 cards) ----------
  function maybeTour(){
    if(page!=='dashboard' || localStorage.getItem(TKEY)==='1' || document.getElementById('tourCard')) return;
    if(localStorage.getItem('ttt_hd_onboard_seen')!=='1') { document.addEventListener('click', e=>{ if(e.target.closest('#obSave,#obSkip')) setTimeout(maybeTour, 50); }); }
    if(localStorage.getItem('ttt_hd_onboard_seen')!=='1') return;
    const cards=[
      {h:'Welcome to your Backroom', p:'This quick tour shows how to make it yours. You can change anything that doesn\'t suit you.'},
      {h:'Hide or reorder sections', p:'In Settings you can hide Dashboard sections you don\'t use, and move them up or down.'},
      {h:'Change the wording style', p:'Pick Warm, Plain or Short wording in Settings.'},
      {h:'Redo My Design, and backups', p:'Edit My Design any time. Settings also keeps backups you can restore or download.'}
    ].slice(0,3).concat([{h:'Redo My Design, and backups', p:'Edit My Design any time. Settings also keeps backups you can restore or download.'}]).slice(0,3);
    // 3 cards max
    const three=[cards[0], {h:'Make it yours', p:'In Settings you can hide or reorder Dashboard sections and change the wording style (Warm, Plain or Short).'}, {h:'Redo My Design, and backups', p:'Edit My Design any time. Settings also keeps backups you can restore or download.'}];
    let i=0;
    const el=document.createElement('section'); el.className='card gold'; el.id='tourCard'; el.setAttribute('aria-live','polite');
    const main=document.querySelector('main'); main.insertAdjacentElement('afterbegin', el);
    const draw=()=>{ el.innerHTML='<p class="muted small" id="tourCount">Tour '+(i+1)+' of 3</p><h2>'+esc(three[i].h)+'</h2><p>'+esc(three[i].p)+'</p><div class="row">'+
      (i>0?'<button type="button" class="btn" id="tourBack">← Back</button>':'')+'<button type="button" class="btn primary" id="tourNext">'+(i===2?'Done ✓':'Go →')+'</button>'+(i===2?'<a class="btn" href="settings.html">Open Settings</a>':'')+'<button type="button" class="btn" id="tourSkip">Skip</button></div>';
      const b=el.querySelector('#tourBack'); if(b) b.onclick=()=>{i--; draw();};
      el.querySelector('#tourNext').onclick=()=>{ if(i<2){ i++; draw(); } else end(); };
      el.querySelector('#tourSkip').onclick=end;
    };
    const end=()=>{ localStorage.setItem(TKEY,'1'); el.remove(); };
    draw();
  }

  // ---------- Ask Buddy ----------
  function buddyButton(){
    if(PUBLIC || document.getElementById('askBuddyBtn')) return;
    const b=document.createElement('button'); b.type='button'; b.className='btn primary ask-buddy'; b.id='askBuddyBtn'; b.textContent='🤝 Ask Buddy';
    const ti=document.querySelector('.top-inner');
    if(ti){ const bar=document.createElement('div'); bar.className='buddy-bar'; bar.appendChild(b); ti.parentElement.insertAdjacentElement('afterend', bar); } else document.body.appendChild(b);
    b.onclick=openBuddy;
  }
  function gptUrl(){
    const a=document.querySelector('#talkBtn');
    const href=a ? a.getAttribute('href') : null;
    return href;
  }
  function openBuddy(){
    let ov=document.getElementById('buddyOverlay');
    if(!ov){ ov=document.createElement('div'); ov.id='buddyOverlay'; ov.className='tut-overlay'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-labelledby','buddyTitle'); document.body.appendChild(ov); }
    const state={step:1, mood:'', energy:''};
    const moods=['Good','Okay','Flat']; const energies=['Lots','Some','Low'];
    async function summary(){
      const L=['Ask Buddy check-in'];
      L.push("What's feeling easy? What isn't? Want a hand?");
      L.push('Mood: '+(state.mood||'not picked'));
      L.push('Energy: '+(state.energy||'not picked'));
      if(state.q) L.push('My question: '+state.q);
      let prog='';
      try{ if(window.GPTPack && GPTPack.buildProgress) prog=await GPTPack.buildProgress(false); }catch(e){}
      if(!prog){ try{ prog=await fallbackProgress(); }catch(e){} }
      return L.join('\n')+(prog?'\n\n'+prog:'');
    }
    async function fallbackProgress(){
      const cl=await TTT.loadJSON('content/checklist.json'); const p=TTT.store.get('ttt_checklist_progress',{});
      const done=cl?cl.steps.filter(s=>p[s.id]).length:0;
      return 'Checklist: '+done+' of '+(cl?cl.steps.length:7)+' done';
    }
    function draw(){
      let body='';
      if(state.step===1) body='<h2 id="buddyTitle">🤝 Ask Buddy</h2><p class="nudge">What\'s feeling easy? What isn\'t? Want a hand?</p>'+
        '<p style="font-weight:700">How\'s your mood?</p><div class="chips" id="buddyMood">'+moods.map(m=>'<label><input type="radio" name="bMood" value="'+m+'"'+(state.mood===m?' checked':'')+'> '+m+'</label>').join('')+'</div>'+
        '<div class="row" style="margin-top:13px"><button type="button" class="btn primary big" id="buddyNext" style="flex:1">Go →</button><button type="button" class="btn" id="buddyClose">Close</button></div>';
      else if(state.step===2) body='<h2 id="buddyTitle">🤝 Ask Buddy</h2><p style="font-weight:700">How\'s your energy?</p><div class="chips" id="buddyEnergy">'+energies.map(m=>'<label><input type="radio" name="bEnergy" value="'+m+'"'+(state.energy===m?' checked':'')+'> '+m+'</label>').join('')+'</div>'+
        '<label for="buddyQ">Anything you want to ask? (optional)</label><textarea id="buddyQ">'+esc(state.q||'')+'</textarea>'+
        '<div class="row" style="margin-top:13px"><button type="button" class="btn" id="buddyBack">← Back</button><button type="button" class="btn primary big" id="buddyNext" style="flex:1">Go →</button></div>';
      else {
        const a=document.querySelector('a[data-gpt-url]');
        body='<h2 id="buddyTitle">🤝 Ask Buddy</h2><p>Your check-in is copied, ready to paste to your Coach.</p><pre class="prompt" id="buddySummary"></pre>'+
          '<div id="buddyHandoff"></div><p id="buddyMsg" class="note" role="status"></p>'+
          '<div class="row" style="margin-top:13px"><button type="button" class="btn" id="buddyBack">← Back</button><button type="button" class="btn" id="buddyCopy">Copy again</button><button type="button" class="btn" id="buddyClose">Close</button></div>';
      }
      ov.innerHTML='<div class="tut-panel"><div class="tut-top"><span class="pill">Step '+state.step+' of 3</span>'+(state.step<3?'<button type="button" class="btn" id="buddyX" aria-label="Close">✕ Close</button>':'<span></span>')+'</div>'+body+'</div>';
      const q=s=>ov.querySelector(s);
      if(q('#buddyClose')) q('#buddyClose').onclick=()=>ov.remove();
      if(q('#buddyX')) q('#buddyX').onclick=()=>ov.remove();
      if(q('#buddyBack')) q('#buddyBack').onclick=()=>{ if(state.step===2){ } if(state.step===3){} state.step--; draw(); };
      ov.querySelectorAll('input[name=bMood]').forEach(r=>r.onchange=()=>state.mood=r.value);
      ov.querySelectorAll('input[name=bEnergy]').forEach(r=>r.onchange=()=>state.energy=r.value);
      if(q('#buddyNext')) q('#buddyNext').onclick=async ()=>{ if(state.step===2){ state.q=q('#buddyQ').value.trim(); } state.step++; draw(); if(state.step===3) await finish(); };
      if(q('#buddyCopy')) q('#buddyCopy').onclick=async ()=>{ const ok=await TTT.copyText(await summary()); q('#buddyMsg').textContent=ok?'Copied.':'Copy failed — long-press the text to copy.'; };
    }
    async function finish(){
      const txt=await summary();
      const pre=ov.querySelector('#buddySummary'); if(pre) pre.textContent=txt;
      const ok=await TTT.copyText(txt);
      const msg=ov.querySelector('#buddyMsg'); if(msg) msg.textContent=ok?'Copied to your clipboard — paste it into your Coach.':'Copy failed — long-press the text to copy.';
      // GPT url: read from coach page config stored in a meta? Use content placeholder check via local file fetch of coach.html (same origin)
      let url='{{CUSTOM_GPT_URL}}';
      try{ const r=await fetch('coach.html',{cache:'no-store'}); const html=await r.text(); const m=html.match(/id="talkBtn"[^>]*href="([^"]+)"/) || html.match(/href="([^"]+)"[^>]*id="talkBtn"/); if(m) url=m[1]; }catch(e){}
      const box=ov.querySelector('#buddyHandoff'); if(!box) return;
      if(!url || url.indexOf('{{')!==-1 || url.charAt(0)==='#') box.innerHTML='<a class="btn primary big" id="buddyTalk" href="coach.html#gptPack">Make your Coach first</a>';
      else box.innerHTML='<a class="btn primary big" id="buddyTalk" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">🗣️ Talk it through with my Coach</a>';
    }
    draw();
  }

  // ---------- owner nav: show max 3 links at a time ----------
  function pageNav(){
    const nav=document.querySelector('nav.owner'); if(!nav || nav._paged) return; nav._paged=true;
    const links=[...nav.querySelectorAll('a')]; if(links.length<=3) return;
    const cur=Math.max(0, links.findIndex(a=>a.getAttribute('aria-current')==='page'));
    let pg=Math.floor(cur/3);
    const prev=document.createElement('button'); prev.type='button'; prev.className='btn nav-arrow'; prev.id='navPrev'; prev.setAttribute('aria-label','Previous pages'); prev.textContent='‹';
    const next=document.createElement('button'); next.type='button'; next.className='btn nav-arrow'; next.id='navNext'; next.setAttribute('aria-label','More pages'); next.textContent='›';
    const lab=document.createElement('span'); lab.className='nav-page muted small'; lab.id='navPage';
    nav.insertBefore(prev, links[0]); nav.appendChild(lab); nav.appendChild(next);
    const pages=Math.ceil(links.length/3);
    const draw=()=>{ links.forEach((a,i)=>{ a.classList.toggle('nav-off', Math.floor(i/3)!==pg); }); lab.textContent=(pg+1)+'/'+pages; prev.disabled=pg===0; next.disabled=pg===pages-1; };
    prev.onclick=()=>{ if(pg>0){ pg--; draw(); } }; next.onclick=()=>{ if(pg<pages-1){ pg++; draw(); } };
    draw();
  }

  // ---------- guide help check on guide / tutorial steps ----------
  function helpHTML(){
    return '<div class="help-check" data-help><p class="help-q">Does this make sense so far? Want a short video or a checklist?</p>'+
      '<div class="row help-actions"><button type="button" class="btn" data-help-act="video">Short video</button><button type="button" class="btn" data-help-act="checklist">Checklist</button><button type="button" class="btn" data-help-act="skip">Skip</button></div>'+
      '<div class="help-panel hidden" data-help-panel><div class="row mode-toggle" role="group" aria-label="Written or video"><button type="button" class="btn" data-mode="written" aria-pressed="true">Written</button><button type="button" class="btn" data-mode="video" aria-pressed="false">Video</button></div>'+
      '<div data-side="written"></div><div data-side="video" class="hidden"><div class="video-placeholder">▶ Video placeholder · {{YOUTUBE_VIDEO_ID}}<br><span class="note">Nothing is loaded from the internet in staging.</span></div></div>'+
      '<div class="row"><button type="button" class="btn" data-help-act="rewatch">Rewatch</button><button type="button" class="btn" data-help-act="skip">Skip</button></div></div></div>';
  }
  function wireHelp(h, sourceList){
    if(h._wired) return; h._wired=true;
    const panel=h.querySelector('[data-help-panel]');
    const fillChecklist=()=>{
      const side=panel.querySelector('[data-side="written"]');
      const items=sourceList? sourceList() : [];
      side.innerHTML=items.length?'<ul class="chk-list">'+items.map(t=>'<li><label class="chk-step"><input type="checkbox"> <span>'+esc(t)+'</span></label></li>').join('')+'</ul>':'<p class="note">Follow the written steps above.</p>';
    };
    const setMode=m=>{ panel.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.mode===m))); panel.querySelector('[data-side="written"]').classList.toggle('hidden', m!=='written'); panel.querySelector('[data-side="video"]').classList.toggle('hidden', m!=='video'); if(m==='written') fillChecklist(); };
    h.addEventListener('click', e=>{
      const b=e.target.closest('button'); if(!b) return;
      if(b.dataset.mode){ setMode(b.dataset.mode); return; }
      const a=b.dataset.helpAct;
      if(a==='video'){ panel.classList.remove('hidden'); setMode('video'); }
      else if(a==='checklist'){ panel.classList.remove('hidden'); setMode('written'); }
      else if(a==='rewatch'){ panel.classList.remove('hidden'); }
      else if(a==='skip'){ panel.classList.add('hidden'); }
    });
  }
  function addHelpChecks(){
    // Step by Step platform guides
    document.querySelectorAll('.platform .platform-body').forEach(body=>{
      if(body.querySelector('[data-help]')) return;
      body.insertAdjacentHTML('beforeend', helpHTML());
      wireHelp(body.querySelector('[data-help]'), ()=>[...body.querySelectorAll('ol li')].map(li=>li.textContent.trim()));
    });
    // Tutorial steps (public tutorial overlay)
    document.querySelectorAll('.tut-step').forEach(st=>{
      if(st.closest('#hdTut') || st.querySelector('[data-help]')) return;
      st.insertAdjacentHTML('beforeend', helpHTML());
      wireHelp(st.querySelector('[data-help]'), ()=>[...st.querySelectorAll('p, li')].map(x=>x.textContent.trim()).filter(Boolean));
    });
    // checklist steps on dashboard
    document.querySelectorAll('#steps .step').forEach(st=>{
      if(st.querySelector('[data-help]')) return;
      const host=st.querySelector(':scope > div')||st;
      host.insertAdjacentHTML('beforeend', helpHTML());
      wireHelp(host.querySelector('[data-help]'), ()=>[...host.querySelectorAll('details li, .editable li')].map(x=>x.textContent.trim()));
    });
  }

  // ---------- milestone icons ----------
  function milestones(){
    document.querySelectorAll('[data-module]').forEach(m=>{
      const c=m.querySelector('[data-module-count]'); if(!c) return;
      const t=c.textContent.trim(); const mm=t.match(/^(\d+)\/(\d+)/);
      let ic=m.querySelector('.milestone');
      if(mm && mm[1]===mm[2] && mm[2]!=='0'){ if(!ic){ c.insertAdjacentHTML('beforebegin','<span class="milestone" title="Module finished"><img src="assets/milestone-tesseract.svg" alt="Module finished"></span> '); } }
      else if(ic) ic.remove();
    });
    const pt=document.getElementById('progressText');
    if(pt){ const m=pt.textContent.match(/(\d+) of (\d+)/); let ic=pt.querySelector('.milestone');
      if(m && m[1]===m[2]){ if(!ic) pt.insertAdjacentHTML('afterbegin','<span class="milestone"><img src="assets/milestone-tesseract.svg" alt="All steps done"></span> '); } else if(ic) ic.remove(); }
  }

  function rememberDashSections(){
    if(page!=='dashboard') return;
    const secs=dashSections().map(e=>({key:e.dataset.sec, name:secName(e)}));
    TTT.store.set('ttt_dash_sections', secs);
  }

  document.addEventListener('DOMContentLoaded', ()=>{
    if(PUBLIC){ setTimeout(addHelpChecks, 400); return; }
    pageNav(); buddyButton(); renderSettings();
    setTimeout(()=>{ rememberDashSections(); applySettings(); maybeTour(); addHelpChecks(); milestones(); }, 500);
    setTimeout(()=>{ takeSnapshot(false); }, 1200);
    // snapshot on changes (debounced), keep rolling 5
    let t=null;
    const origSet=localStorage.setItem.bind(localStorage);
    document.addEventListener('change', ()=>{ clearTimeout(t); t=setTimeout(()=>{ takeSnapshot(false); milestones(); }, 800); });
    document.addEventListener('click', ()=>{ clearTimeout(t); t=setTimeout(()=>{ takeSnapshot(false); milestones(); addHelpChecks(); }, 900); });
    // step by step renders async
    const plats=document.getElementById('platforms'); if(plats) new MutationObserver(()=>addHelpChecks()).observe(plats,{childList:true});
    const steps=document.getElementById('steps'); if(steps) new MutationObserver(()=>addHelpChecks()).observe(steps,{childList:true});
  });
  window.addEventListener('pageshow', ()=>{});
  window.TTTSettings={applySettings, settings};
})();
