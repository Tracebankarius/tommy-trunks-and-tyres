/* Public sections: cars for sale, how-to guides, demo video slots, family of sites. Local content only; no outside network requests. */
(function(){
  const esc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const CAR_SVG = 'assets/car.svg';
  const isPh = s => !s || String(s).indexOf('{{') !== -1;
  function statusClass(s){ const t=String(s||'').toLowerCase(); if(isPh(s)) return 'unset'; if(t.indexOf('available')>=0) return 'available'; if(t.indexOf('workshop')>=0) return 'workshop'; if(t.indexOf('sold')>=0) return 'sold'; return 'soon'; }
  // Same order every time: photo, name, details, price, status, button. Text sits under the photo, never across it.
  function carCard(c){
    const photo = c.photo ? esc(c.photo) : CAR_SVG;
    return '<article class="tile car-card" data-car="'+esc(c.id)+'" data-status="'+esc(c.status)+'" data-make="'+esc(c.make)+'">'+
      '<div class="photo-slot"><img src="'+photo+'" alt="'+esc(c.photo ? c.title : 'Placeholder drawing of a car')+'" loading="lazy">'+
      (c.photo ? '' : '<span class="slot-label">Photo coming soon</span>')+'</div>'+
      '<div class="body"><h3>'+esc(c.title)+'</h3>'+
      (c.details ? '<p class="car-meta">'+esc(c.details)+'</p>' : '')+
      '<p class="price">'+esc(c.price)+'</p>'+
      '<p><span class="status '+statusClass(c.status)+'">'+esc(c.status || 'Status coming soon')+'</span></p>'+
      '<p>'+esc(c.story)+'</p>'+
      (c.demo ? '<a class="btn" href="demos.html#'+esc(c.demo)+'">▶ Watch its repair video</a>' : '')+
      '<a class="btn" href="index.html#contact">Ask about this car</a></div></article>';
  }
  // Each guide: does this make sense? + Written/Video toggle + checklist ticks. Video side is a placeholder slot (no network).
  function helpBlock(steps){
    const lis = (steps||[]).map((s,i)=>'<li><label class="chk-step"><input type="checkbox"> <span>'+esc(s)+'</span></label></li>').join('');
    return '<div class="help-check" data-help>'+
      '<p class="help-q">Does this make sense so far? Want a short video or a checklist?</p>'+
      '<div class="row help-actions"><button type="button" class="btn" data-help-act="video">Short video</button><button type="button" class="btn" data-help-act="checklist">Checklist</button><button type="button" class="btn" data-help-act="skip">Skip</button></div>'+
      '<div class="help-panel hidden" data-help-panel>'+
        '<div class="row mode-toggle" role="group" aria-label="Written or video"><button type="button" class="btn" data-mode="written" aria-pressed="true">Written</button><button type="button" class="btn" data-mode="video" aria-pressed="false">Video</button></div>'+
        '<div data-side="written">'+(lis ? '<ol class="chk-list">'+lis+'</ol>' : '<p class="note">The written steps are above.</p>')+'</div>'+
        '<div data-side="video" class="hidden"><div class="video-placeholder" role="img" aria-label="Video placeholder">▶ Video placeholder · {{YOUTUBE_VIDEO_ID}}<br><span class="note">Nothing is loaded from the internet in staging.</span></div></div>'+
        '<div class="row"><button type="button" class="btn" data-help-act="rewatch">Rewatch</button><button type="button" class="btn" data-help-act="skip">Skip</button></div>'+
      '</div></div>';
  }
  function wireHelp(root){
    (root||document).querySelectorAll('[data-help]').forEach(h=>{
      if(h._wired) return; h._wired=true;
      const panel=h.querySelector('[data-help-panel]');
      const setMode=m=>{ panel.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.mode===m))); panel.querySelector('[data-side="written"]').classList.toggle('hidden', m!=='written'); panel.querySelector('[data-side="video"]').classList.toggle('hidden', m!=='video'); };
      h.addEventListener('click', e=>{
        const b=e.target.closest('button'); if(!b) return;
        if(b.dataset.mode){ setMode(b.dataset.mode); return; }
        const a=b.dataset.helpAct;
        if(a==='video'){ panel.classList.remove('hidden'); setMode('video'); }
        else if(a==='checklist'){ panel.classList.remove('hidden'); setMode('written'); }
        else if(a==='rewatch'){ panel.classList.remove('hidden'); }
        else if(a==='skip'){ panel.classList.add('hidden'); }
      });
    });
  }
  window.TTTHelp={helpBlock, wireHelp};
  function guideCard(g){
    const title = g.baseTitle ? (g.verb ? 'How to ' + g.verb + ': ' : '') + g.baseTitle + (g.car ? ' · ' + g.car : '') : g.title;
    return '<article class="tile guide-card" data-guide="'+esc(g.id)+'" data-part="'+esc(g.part||'')+'"><div class="body">'+
      '<span class="guide-icon" aria-hidden="true">'+esc(g.icon)+'</span>'+(g.part?'<span class="tag">'+esc(g.part)+'</span>':'')+'<h3>'+esc(title)+'</h3><p>'+esc(g.text)+'</p>'+
      (g.tip ? '<p class="note">Tip: '+esc(g.tip)+'</p>' : '')+
      '<div class="row mode-toggle" role="group" aria-label="Watch or read"><button type="button" class="btn" data-guide-mode="read" aria-pressed="true">Read</button><button type="button" class="btn" data-guide-mode="watch" aria-pressed="false">Watch</button></div>'+
      '<div class="video-placeholder hidden" data-guide-video>▶ Video placeholder · {{YOUTUBE_VIDEO_ID}}</div>'+
      helpBlock([g.text, g.tip].filter(Boolean))+'</div></article>';
  }
  function demoCard(d){
    return '<article class="tile demo-card" id="'+esc(d.id)+'" data-demo="'+esc(d.id)+'">'+
      '<div class="demo-slot"><button type="button" class="play" aria-label="Play demo: '+esc(d.title)+'">▶</button>'+
      '<span class="vid">Video: '+esc(d.videoId)+'</span></div>'+
      '<div class="body"><h3>'+esc(d.title)+'</h3><p class="car-meta">'+esc(d.steps||'Step by step')+' · Length: '+esc(d.length||'{{DEMO_LENGTH}}')+'</p><p class="demo-msg" role="status">Tap ▶ to load the demo.</p>'+
      helpBlock([])+'</div></article>';
  }
  function siteCard(s, i){
    return '<a class="site-card'+(i===0?' home':'')+'" href="https://'+esc(s.domain)+'" rel="noopener">'+
      '<span class="dom">'+esc(s.domain)+'</span><span class="purpose">'+esc(s.purpose)+'</span>'+
      '<span class="soon">Coming soon · not yet live</span></a>';
  }
  function wireDemos(root){
    root.querySelectorAll('.demo-card .play').forEach(btn => btn.addEventListener('click', () => {
      const card = btn.closest('.demo-card');
      const vid = card.querySelector('.vid').textContent.replace('Video: ','');
      const msg = card.querySelector('.demo-msg');
      if (vid.indexOf('{{') !== -1) msg.textContent = 'Demo placeholder — no video is linked yet (' + vid + '). Nothing was loaded from the internet.';
      else msg.textContent = 'Staging preview: the video would load here only after you tap play. Nothing was loaded from the internet.';
      btn.setAttribute('aria-pressed','true');
    }));
  }
  function wireGuideModes(root){
    root.addEventListener('click', e=>{
      const b=e.target.closest('[data-guide-mode]'); if(!b) return;
      const card=b.closest('.guide-card');
      card.querySelectorAll('[data-guide-mode]').forEach(x=>x.setAttribute('aria-pressed', String(x===b)));
      card.querySelector('[data-guide-video]').classList.toggle('hidden', b.dataset.guideMode!=='watch');
    });
  }
  async function fill(sel, url, pick, render, limit){
    const el = document.querySelector(sel); if(!el) return null;
    try{
      const data = await TTT.loadJSON(url); if(!data) throw new Error("no data");
      el._data = data;
      let items = pick(data); if (limit) items = items.slice(0, limit);
      el.innerHTML = items.map(render).join('');
      wireHelp(el);
      return el;
    }catch(e){ el.innerHTML = '<p class="note">Could not load content. Open this page through the local preview server.</p>'; return null; }
  }
  // Cars page: filters with counts, sold section, trust row.
  async function carsPage(){
    const grid=document.getElementById('carsGrid'); if(!grid) return;
    const data=grid._data; if(!data) return;
    const trust=document.getElementById('trustRow');
    if(trust) trust.innerHTML=(data.trust||[]).map(t=>'<span>✓ '+esc(t)+'</span>').join('');
    const sold=document.getElementById('soldGrid');
    const isSold=c=>String(c.status||'').toLowerCase()==='sold';
    if(sold){ const s=data.cars.filter(isSold); sold.innerHTML = s.length ? s.map(carCard).join('') : '<p class="note">No sold cars listed yet. {{SOLD_CARS_NOTE}}</p>'; }
    const live=data.cars.filter(c=>!isSold(c));
    const limit=grid.hasAttribute('data-limit')?3:0;
    const fStatus=document.getElementById('fStatus'), fMake=document.getElementById('fMake'), count=document.getElementById('matchCount');
    if(fStatus){ const sts=(data.statuses||[]).filter(s=>s!=='Sold'); fStatus.innerHTML='<option value="">All statuses</option>'+sts.map(s=>'<option>'+esc(s)+'</option>').join(''); }
    if(fMake){ const ms=[...new Set(data.cars.map(c=>c.make).filter(Boolean))]; fMake.innerHTML='<option value="">All makes</option>'+ms.map(m=>'<option>'+esc(m)+'</option>').join(''); }
    function apply(){
      let items=live;
      if(fStatus && fStatus.value) items=items.filter(c=>c.status===fStatus.value);
      if(fMake && fMake.value) items=items.filter(c=>c.make===fMake.value);
      const shown=limit?items.slice(0,limit):items;
      grid.innerHTML=shown.length?shown.map(carCard).join(''):'<p class="note">No cars match yet.</p>';
      if(count) count.textContent=items.length+(items.length===1?' car matches':' cars match');
      wireHelp(grid);
    }
    if(fStatus) fStatus.addEventListener('change', apply);
    if(fMake) fMake.addEventListener('change', apply);
    apply();
  }
  async function guidesPage(){
    const grid=document.getElementById('guidesGrid'); if(!grid || !grid._data) return;
    wireGuideModes(grid);
    const pick=document.getElementById('pickPart');
    if(pick){
      const parts=[...new Set(grid._data.guides.map(g=>g.part).filter(Boolean))];
      pick.innerHTML='<option value="">All parts</option>'+parts.map(p=>'<option>'+esc(p)+'</option>').join('');
      const apply=()=>{ grid.querySelectorAll('.guide-card').forEach(c=>c.classList.toggle('hidden', !!pick.value && c.dataset.part!==pick.value)); const n=[...grid.querySelectorAll('.guide-card')].filter(c=>!c.classList.contains('hidden')).length; const mc=document.getElementById('guideCount'); if(mc) mc.textContent=n+(n===1?' guide':' guides'); };
      pick.addEventListener('change', apply); apply();
    }
  }
  document.addEventListener('DOMContentLoaded', async () => {
    await fill('#carsGrid', 'content/cars.json', d => d.cars, carCard, 0);
    await carsPage();
    await fill('#guidesGrid', 'content/public.json', d => d.guides, guideCard, document.querySelector('#guidesGrid[data-limit]') ? 3 : 0);
    await guidesPage();
    const demos = await fill('#demosGrid', 'content/public.json', d => d.demos, demoCard);
    if (demos) wireDemos(demos);
    await fill('#familyGrid', 'content/public.json', d => d.family, siteCard);
    wireHelp(document);
  });
})();
