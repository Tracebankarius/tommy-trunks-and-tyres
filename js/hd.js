/* Human Design layer (Backroom only). Personal guidance, not professional advice.
   Never calculates a chart, never asks for birth details. Saved on this device only (localStorage ttt_hd_*). */
(function(){
  const KEY='ttt_hd_design', ONB='ttt_hd_onboard_seen', TUT='ttt_hd_tutorial_pending', TIP='ttt_hd_tip_seen';
  const esc=s=>TTT.esc(s);
  let CFG=null;
  const get=()=>TTT.store.get(KEY,{});
  const save=d=>TTT.store.set(KEY,d);
  function isFilled(d){ d=d||get(); return !!(d && (d.type||d.strategy||d.authority||d.profile||(d.defined||[]).length||(d.undefined||[]).length||(d.stella||'').trim())); }
  function profileLines(d){ d=d||get(); return (d.profile||'').split('/').filter(Boolean); }
  function badgeFor(tag){
    const pl=profileLines(); if(!pl.length || !tag) return '';
    const hit=(tag.lines||[]).map(String).filter(l=>pl.includes(l));
    if(!hit.length) return '';
    return '<div><span class="profile-badge">Suggested for your '+esc(get().profile)+'</span> <span class="profile-why">'+esc(tag.why||'')+'</span></div>';
  }
  window.HD={get, save, isFilled, profileLines, badgeFor, cfg:()=>CFG};

  function options(list, val, blank){ return '<option value="">'+(blank||'— not set —')+'</option>'+list.map(o=>'<option'+(o===val?' selected':'')+'>'+esc(o)+'</option>').join(''); }
  function centreChips(name, chosen){
    return '<div class="chips hd" data-centres="'+name+'" data-chip-page="0">'+CFG.centres.map((c,i)=>'<label data-ci="'+i+'"><input type="checkbox" value="'+esc(c)+'"'+(chosen.includes(c)?' checked':'')+'> '+esc(c)+'</label>').join('')+'</div>'+
      '<div class="row chip-pager" style="margin-top:8px"><button type="button" class="btn chip-prev" aria-label="Previous centres">←</button><span class="muted small chip-count"></span><button type="button" class="btn chip-next" aria-label="More centres">→</button></div>';
  }
  function wireChips(root){
    root.querySelectorAll('[data-centres]').forEach(box=>{
      if(box._paged) return; box._paged=true;
      const pager=box.nextElementSibling; let pg=0; const pages=Math.ceil(CFG.centres.length/3);
      const draw=()=>{ box.querySelectorAll('label').forEach(l=>l.classList.toggle('hidden', Math.floor(+l.dataset.ci/3)!==pg)); pager.querySelector('.chip-count').textContent=(pg+1)+' of '+pages; pager.querySelector('.chip-prev').disabled=pg===0; pager.querySelector('.chip-next').disabled=pg===pages-1; };
      pager.querySelector('.chip-prev').onclick=()=>{ if(pg>0){pg--; draw();} };
      pager.querySelector('.chip-next').onclick=()=>{ if(pg<pages-1){pg++; draw();} };
      draw();
    });
  }
  // Paged form: 3 steps, so no more than a few choices show at once.
  function formHTML(d, prefix){
    d=d||{};
    return '<div class="hd-form" data-prefix="'+prefix+'" data-hd-step="1">'+
      '<p class="muted small hd-step-count">Step 1 of 3</p>'+
      '<div class="hd-step" data-step="1"><div class="fields two">'+
      '<div><label for="'+prefix+'Type">Type</label><select id="'+prefix+'Type">'+options(CFG.types,d.type)+'</select></div>'+
      '<div><label for="'+prefix+'Strategy">Strategy</label><select id="'+prefix+'Strategy">'+options(CFG.strategies,d.strategy)+'</select></div>'+
      '<div><label for="'+prefix+'Authority">Authority</label><select id="'+prefix+'Authority">'+options(CFG.authorities,d.authority)+'</select></div>'+
      '</div></div>'+
      '<div class="hd-step hidden" data-step="2"><div><label for="'+prefix+'Profile">Profile</label><select id="'+prefix+'Profile">'+options(CFG.profiles,d.profile)+'</select></div>'+
      '<p style="font-weight:700;margin:13px 0 5px">Defined centres</p>'+centreChips(prefix+'Def', d.defined||[])+
      '<p style="font-weight:700;margin:13px 0 5px">Undefined centres</p>'+centreChips(prefix+'Undef', d.undefined||[])+'</div>'+
      '<div class="hd-step hidden" data-step="3"><label for="'+prefix+'Stella">Paste from Stella (optional)</label><textarea id="'+prefix+'Stella" placeholder="Paste your design notes from Stella here">'+esc(d.stella||'')+'</textarea></div>'+
      '<div class="row hd-pager" style="margin-top:13px"><button type="button" class="btn hd-prev" disabled>← Back</button><button type="button" class="btn hd-next">Go →</button></div>'+
      '</div>';
  }
  function wirePager(root){
    wireChips(root);
    root.querySelectorAll('.hd-form').forEach(f=>{
      if(f._paged) return; f._paged=true;
      const show=n=>{ f.dataset.hdStep=n; f.querySelectorAll('.hd-step').forEach(s=>s.classList.toggle('hidden', +s.dataset.step!==n)); f.querySelector('.hd-step-count').textContent='Step '+n+' of 3'; f.querySelector('.hd-prev').disabled=n===1; f.querySelector('.hd-next').disabled=n===3; };
      f.querySelector('.hd-prev').onclick=()=>show(Math.max(1,+f.dataset.hdStep-1));
      f.querySelector('.hd-next').onclick=()=>show(Math.min(3,+f.dataset.hdStep+1));
      show(1);
    });
  }
  function readForm(root, prefix){
    const v=id=>{ const e=root.querySelector('#'+prefix+id); return e?e.value:''; };
    const ch=n=>[...root.querySelectorAll('[data-centres="'+prefix+n+'"] input:checked')].map(i=>i.value);
    const def=ch('Def'), undef=ch('Undef').filter(c=>!def.includes(c));
    return {type:v('Type'), strategy:v('Strategy'), authority:v('Authority'), profile:v('Profile'), defined:def, undefined:undef, stella:v('Stella')};
  }
  function changed(){ document.dispatchEvent(new CustomEvent('hd:changed')); }

  // ---------- Today's Three wording + pause + progress ----------
  function applyToday(){
    const line=document.getElementById('todayLine'), q=document.getElementById('todayQuestion'); if(!line||!q||!CFG) return;
    const d=get(); const t=d.type && CFG.todayByType[d.type];
    const base=t||CFG.todayDefault;
    line.textContent=base.line; q.textContent=base.question;
    let add=document.getElementById('todayAuthorityAdd');
    const extra=d.authority && CFG.authorityAdd[d.authority];
    if(extra){ if(!add){ add=document.createElement('p'); add.id='todayAuthorityAdd'; add.className='today-q'; q.insertAdjacentElement('afterend', add);} add.textContent=extra; add.classList.remove('hidden'); }
    else if(add) add.classList.add('hidden');
    // wording style setting
    const st=(TTT.store.get('ttt_ui_settings',{})||{}).wording||'warm';
    const box=document.getElementById('todayThree');
    if(st==='plain'){ if(!t){ line.textContent='Two of these can probably be finished today.'; } }
    if(st==='short'){ line.textContent = t ? base.line : 'Two of these today.'; }
    box && box.setAttribute('data-wording', st);
    renderPause(); renderProgress();
  }
  function pauseTexts(){
    const d=get(); const P=CFG.pause; const out=[];
    if(d.type && P.byType[d.type]) out.push(P.byType[d.type]);
    if(d.authority && P.byAuthority[d.authority]) out.push(P.byAuthority[d.authority]);
    if(!out.length) out.push(P.fallback);
    return out;
  }
  function renderPause(){
    const list=document.getElementById('todayList'); if(!list) return;
    let card=document.getElementById('todayPause');
    if(!card){ card=document.createElement('div'); card.id='todayPause'; card.className='card hd-tip'; card.setAttribute('aria-live','polite'); list.insertAdjacentElement('beforebegin', card); }
    if(!isFilled()){ card.classList.add('hidden'); list.classList.remove('hidden'); const qb=document.getElementById('todayQuestion'), lb=document.getElementById('todayLine'); return; }
    card.classList.remove('hidden');
    if(card.dataset.done==='1'){ list.classList.remove('hidden'); card.innerHTML='<button type="button" class="btn" id="pauseAgain">Pause and check in again</button>'; card.querySelector('#pauseAgain').onclick=()=>{card.dataset.done=''; card._i=0; renderPause();}; return; }
    const texts=pauseTexts(); const i=card._i||0;
    list.classList.add('hidden');
    card.innerHTML='<p class="hd-label">'+esc(CFG.label)+'</p><p class="kicker-small muted small">Check-in '+(i+1)+' of '+texts.length+'</p><p class="nudge" id="pauseText">'+esc(texts[i])+'</p>'+
      '<div class="row"><button type="button" class="btn primary big" id="pauseNext" style="flex:1">'+(i<texts.length-1?'Go':'Go — show my three')+'</button><button type="button" class="btn" id="pauseSkip">Skip</button></div>';
    card.querySelector('#pauseNext').onclick=()=>{ if(i<texts.length-1){ card._i=i+1; renderPause(); } else { card.dataset.done='1'; renderPause(); } };
    card.querySelector('#pauseSkip').onclick=()=>{ card.dataset.done='1'; renderPause(); };
  }
  function renderProgress(){
    const root=document.getElementById('todayThree'); if(!root) return;
    let p=document.getElementById('todayProgress');
    if(!p){ p=document.createElement('div'); p.id='todayProgress'; p.className='today-progress'; p.setAttribute('role','status'); root.appendChild(p); }
    const st=TTT.store.get('ttt_today_three',null)||{};
    const today=window.TodayThree?TodayThree.localDate():'';
    const n=(st.date===today && Array.isArray(st.doneToday))?Math.min(3,st.doneToday.length):0;
    p.innerHTML=(n===3?'<span class="milestone" aria-hidden="true"><img src="assets/milestone-metatron.svg" alt=""></span> ':'')+'<span id="todayProgressText">'+esc(CFG.progress[String(n)])+'</span>';
  }

  // ---------- Centre encouragements ----------
  function renderCentres(){
    const box=document.getElementById('centreCard'); if(!box) return;
    const d=get();
    if(!isFilled() || !((d.defined||[]).length || (d.undefined||[]).length)){ box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    const pool=[];
    (d.defined||[]).forEach(c=>{ const e=CFG.centreEncouragements[c]; if(e) pool.push({c, s:'defined', t:e.defined}); });
    (d.undefined||[]).forEach(c=>{ const e=CFG.centreEncouragements[c]; if(e) pool.push({c, s:'undefined', t:e.undefined}); });
    const day=Math.floor(Date.now()/86400000);
    const picks=[]; for(let i=0;i<Math.min(3,pool.length);i++) picks.push(pool[(day+i)%pool.length]);
    const motors=['Throat','G (Self)','Root'].filter(c=>(d.defined||[]).includes(c));
    const guide=motors.length?motors.map(m=>CFG.motorGuidance[m]):(((d.undefined||[]).some(c=>['Throat','G (Self)','Root'].includes(c)))?[CFG.motorGuidance.none]:[]);
    box.innerHTML='<h2>🌿 A little encouragement</h2><p class="hd-label">'+esc(CFG.label)+'</p><ul id="centreList">'+picks.map(p=>'<li><strong>'+esc(p.t)+'</strong> <span class="muted small">('+esc(p.s)+' '+esc(p.c)+')</span></li>').join('')+'</ul>'+
      (guide.length?'<div class="why" id="motorGuide">'+guide.map(g=>'<p style="margin:0 0 8px">'+esc(g)+'</p>').join('')+'</div>':'');
  }

  // ---------- My Design card ----------
  function renderDesignCard(){
    const box=document.getElementById('myDesign'); if(!box) return;
    const d=get();
    box.innerHTML='<h2>🧬 My Design</h2><p class="hd-label">'+esc(CFG.label)+'</p>'+
      '<p class="muted">Optional. Fill in what you know, or paste it from Stella. Nothing is worked out for you, and it stays on this device only.</p>'+
      '<p id="designStatus" class="note">'+(isFilled(d)?'Your design is saved on this device.':'Your design is blank.')+'</p>'+
      formHTML(d,'md')+
      '<div class="row" style="margin-top:13px"><button type="button" class="btn primary big" id="mdSave" style="flex:1">Save my design</button><button type="button" class="btn" id="mdClear">Clear</button></div>'+
      '<div class="row" style="margin-top:8px"><button type="button" class="btn" id="mdTutorial">Show my design guide</button></div><p id="mdMsg" class="note" role="status"></p>';
    wirePager(box);
    box.querySelector('#mdSave').onclick=()=>{ const was=isFilled(); const nd=readForm(box,'md'); save(nd); localStorage.setItem(ONB,'1'); if(isFilled(nd)) localStorage.setItem(TUT,'1'); box.querySelector('#mdMsg').textContent='Saved on this device.'; changed(); if(isFilled(nd)) showTutorial(); };
    box.querySelector('#mdClear').onclick=()=>{ localStorage.removeItem(KEY); changed(); };
    box.querySelector('#mdTutorial').onclick=()=>{ if(isFilled()) showTutorial(); else box.querySelector('#mdMsg').textContent='Fill in your design first.'; };
  }

  // ---------- Onboarding (first Backroom login) ----------
  function showOnboarding(){
    const main=document.querySelector('main'); if(!main || document.getElementById('hdOnboard')) return;
    const el=document.createElement('section'); el.className='card hd-tip'; el.id='hdOnboard';
    el.innerHTML='<h2>👋 Welcome. Want to add My Design?</h2><p class="hd-label">'+esc(CFG.label)+'</p>'+
      '<p>This is optional. If you know your Human Design, pick it below or paste it from Stella. We never ask for birth details. You can skip and do it later.</p>'+
      formHTML(get(),'ob')+
      '<div class="row" style="margin-top:13px"><button type="button" class="btn primary big" id="obSave" style="flex:1">Save my design</button><button type="button" class="btn big" id="obSkip" style="flex:1">Skip for now</button></div>';
    main.insertAdjacentElement('afterbegin', el);
    wirePager(el);
    el.querySelector('#obSave').onclick=()=>{ const nd=readForm(el,'ob'); save(nd); localStorage.setItem(ONB,'1'); el.remove(); if(isFilled(nd)){ localStorage.setItem(TUT,'1'); } changed(); if(isFilled(nd)) showTutorial(); };
    el.querySelector('#obSkip').onclick=()=>{ localStorage.setItem(ONB,'1'); el.remove(); };
  }

  // ---------- HD tutorial after saving design: 3–5 cards, one at a time ----------
  function tutorialCards(){
    const d=get(), T=CFG.tutorialCards, cards=[];
    cards.push({h:T.title, p:'Personal guidance, not professional advice.'});
    if(d.type && T.type[d.type]) cards.push({h:'Your Type: '+d.type, p:T.type[d.type]});
    const strat=d.strategy || (d.type && CFG.strategyByType[d.type]);
    if(strat && T.strategy[strat]) cards.push({h:'Your Strategy', p:T.strategy[strat]});
    if(d.authority && T.authority[d.authority]) cards.push({h:'Your Authority', p:T.authority[d.authority]});
    const pl=profileLines(d);
    if(pl.length) cards.push({h:'Your Profile: '+d.profile, p:pl.map(l=>'Line '+l+' ('+(CFG.profileLineNames[l]||'')+'): '+(CFG.profileLines[l]||'')).join(' ')});
    cards.push({h:'Your own guidance', p:T.closing});
    return cards.slice(0,5);
  }
  function showTutorial(){
    let ov=document.getElementById('hdTut');
    if(!ov){ ov=document.createElement('div'); ov.id='hdTut'; ov.className='tut-overlay'; ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); document.body.appendChild(ov); }
    const cards=tutorialCards(); let i=0;
    function draw(){
      ov.innerHTML='<div class="tut-panel"><div class="tut-top"><span class="pill" id="hdTutCount">Card '+(i+1)+' of '+cards.length+'</span><button type="button" class="btn" id="hdTutClose">✕ Close</button></div>'+
        '<div class="tut-step"><h2 id="hdTutTitle">'+esc(cards[i].h)+'</h2><p>'+esc(cards[i].p)+'</p><p class="hd-label">'+esc(CFG.label)+'</p></div>'+
        '<div class="tut-nav"><button type="button" class="btn big" id="hdTutBack"'+(i===0?' disabled':'')+'>← Back</button><button type="button" class="btn primary big" id="hdTutNext">'+(i===cards.length-1?'Done ✓':'Go →')+'</button></div></div>';
      ov.querySelector('#hdTutClose').onclick=close;
      ov.querySelector('#hdTutBack').onclick=()=>{ if(i>0){ i--; draw(); } };
      ov.querySelector('#hdTutNext').onclick=()=>{ if(i<cards.length-1){ i++; draw(); } else close(); };
    }
    function close(){ ov.remove(); localStorage.removeItem(TUT); }
    ov.classList.remove('hidden'); draw();
  }

  // ---------- One-time tip on first Backroom visit when design is filled ----------
  function maybeTip(){
    const main=document.querySelector('main'); if(!main || !document.getElementById('todayThree')) return;
    if(!isFilled() || localStorage.getItem(TIP)==='1' || document.getElementById('hdTip')) return;
    const el=document.createElement('section'); el.className='card hd-tip'; el.id='hdTip';
    el.innerHTML='<h2>✨ Tools that fit your design</h2><p class="hd-label">'+esc(CFG.label)+'</p><p>Your design is saved. Today\'s Three, Thinking Space and Learn &amp; Mindset now use wording that fits it. Use them in a way that feels right to you, and change anything in Settings.</p><button type="button" class="btn primary" id="hdTipOk">Got it</button>';
    const tt=document.getElementById('todayThree'); tt.insertAdjacentElement('beforebegin', el);
    el.querySelector('#hdTipOk').onclick=()=>{ localStorage.setItem(TIP,'1'); el.remove(); };
  }

  // ---------- Thinking Space prompts ----------
  function renderPrompts(){
    const ed=document.getElementById('noteEditor'); if(!ed || document.getElementById('promptChips')) return;
    const box=document.createElement('div'); box.id='promptChips';
    ed.insertAdjacentElement('afterbegin', box);
    let page=0;
    const draw=()=>{
      const pl=profileLines(); const items=[];
      CFG.generalPrompts.forEach(p=>items.push({p, tag:''}));
      pl.forEach(l=>(CFG.profilePrompts[l]||[]).forEach(p=>items.push({p, tag:'Line '+l+' · '+(CFG.profileLineNames[l]||'')})));
      const pages=Math.ceil(items.length/3); if(page>=pages) page=0;
      const view=items.slice(page*3, page*3+3);
      box.innerHTML='<p style="font-weight:700;margin:0 0 8px">Writing prompts <span class="muted small">(tap to use)</span></p>'+(pl.length?'<p class="hd-label">'+esc(CFG.label)+'</p>':'')+
        '<div class="chips" id="promptChipList">'+view.map(x=>'<button type="button" class="btn prompt-chip" data-prompt="'+esc(x.p)+'">'+esc(x.p)+(x.tag?' <span class="muted small">· '+esc(x.tag)+'</span>':'')+'</button>').join('')+'</div>'+
        (pages>1?'<div class="row" style="margin-top:8px"><button type="button" class="btn" id="promptMore">More prompts ('+(page+1)+' of '+pages+')</button></div>':'');
      box.querySelectorAll('.prompt-chip').forEach(b=>b.onclick=()=>{ const t=document.getElementById('nBody'); const ti=document.getElementById('nTitle'); if(ti && !ti.value) ti.value=b.dataset.prompt; t.value=(t.value?t.value+'\n\n':'')+b.dataset.prompt+'\n'; t.focus(); });
      const m=box.querySelector('#promptMore'); if(m) m.onclick=()=>{ page=(page+1)%pages; draw(); };
    };
    draw();
  }

  // ---------- Learn & Mindset: profile badges and tailored suggestions ----------
  function tagCards(){
    const tags=CFG.learnTags||{};
    document.querySelectorAll('#audioList .card h3, #similarList .card h3').forEach(h=>{
      const tag=(tags.audiobooks||{})[h.textContent.trim()];
      const old=h.parentElement.querySelector('.profile-badge'); if(old) old.parentElement.remove();
      const b=badgeFor(tag); if(b) h.insertAdjacentHTML('afterend', b);
    });
    document.querySelectorAll('.lesson').forEach(l=>{
      const inp=l.querySelector('input[data-id]'); if(!inp) return;
      const old=l.querySelector('.profile-badge'); if(old) old.parentElement.remove();
      const b=badgeFor((tags.lessons||{})[inp.dataset.id]); if(b) (l.querySelector('.lt')||l).insertAdjacentHTML('afterend', b);
    });
  }
  function renderLearn(){
    const anchor=document.getElementById('audiobooks'); if(!anchor) return;
    tagCards();
    let box=document.getElementById('hdLearn');
    if(!box){ box=document.createElement('section'); box.className='card hd-tip'; box.id='hdLearn'; anchor.insertAdjacentElement('beforebegin', box); }
    if(!isFilled()){ box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    const d=get(), R=CFG.reflections, qs=[];
    if(d.type && R.type[d.type]) qs.push(R.type[d.type]);
    if(d.authority && R.authority[d.authority]) qs.push(R.authority[d.authority]);
    [...(d.defined||[]),...(d.undefined||[])].forEach(c=>{ if(qs.length<3 && R.centres[c] && !qs.includes(R.centres[c])) qs.push(R.centres[c]); });
    const pl=profileLines(d);
    const books=[]; const ab=CFG.learnTags.audiobooks;
    Object.keys(ab).forEach(t=>{ if((ab[t].lines||[]).map(String).some(l=>pl.includes(l))) books.push(t); });
    box.innerHTML='<h2>🌱 Suggestions for your design</h2><p class="hd-label">'+esc(CFG.label)+'</p>'+
      (pl.length?'<h3>Books that lean toward your '+esc(d.profile)+' profile</h3>'+(books.length?'<ul id="hdBooks">'+books.slice(0,3).map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul>':'<p class="note">No close matches tagged yet.</p>')+(books.length>3?'<p class="note">More are marked with a badge in the lists below.</p>':''):'')+
      '<h3>Reflection questions</h3><ul id="hdReflections">'+qs.slice(0,3).map(q=>'<li>'+esc(q)+'</li>').join('')+'</ul>';
  }

  async function init(){
    if(document.body.dataset.page==='public') return;
    CFG=await TTT.loadJSON('content/human-design.json'); if(!CFG) return;
    const page=document.body.dataset.page;
    if(page==='dashboard'){
      renderDesignCard();
      if(localStorage.getItem(ONB)!=='1' && !isFilled()) showOnboarding();
      maybeTip();
      if(localStorage.getItem(TUT)==='1' && isFilled()) showTutorial();
      renderCentres();
      applyToday();
      // re-apply after Today's Three re-renders
      const list=document.getElementById('todayList');
      if(list) new MutationObserver(()=>{ renderProgress(); const c=document.getElementById('todayPause'); if(c && !c.classList.contains('hidden') && c.dataset.done!=='1') list.classList.add('hidden'); }).observe(list,{childList:true});
    }
    if(page==='thinking') renderPrompts();
    if(page==='learn') setTimeout(renderLearn, 300);
  }
  document.addEventListener('hd:changed', ()=>{
    renderDesignCard(); renderCentres(); applyToday(); renderLearnSafe();
    const p=document.body.dataset.page; if(p==='thinking'){ const b=document.getElementById('promptChips'); if(b){ b.remove(); renderPrompts(); } }
    maybeTip();
  });
  function renderLearnSafe(){ if(document.body.dataset.page==='learn' && CFG) renderLearn(); }
  document.addEventListener('DOMContentLoaded', ()=>setTimeout(init, 50));
})();
