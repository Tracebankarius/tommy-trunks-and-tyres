/* Social extras on All Linked Together: launch post templates, post log, after-post check-in, placeholder guides. Local only. */
document.addEventListener('DOMContentLoaded', ()=>{
  if(!TTT.guard()) return;
  const esc=TTT.esc;
  const TPL=[
    {t:'Meet Tommy', b:'👋 Meet Tommy from Tommy Trunks and Tyres!\nWe buy used cars, fix them up properly and sell them on to their next happy owner.\nGot a car to sell? Even broken? Send us a message.\ntommytrunksandtyres.com'},
    {t:'In the Shop Today', b:'🔧 In the shop today: {{CAR_NAME}}\nHere\'s what we\'re working on and why. Follow along to see the finished result!'},
    {t:'DIY Fix mini-guide', b:'🛠️ DIY fix: {{FIX_NAME}}\n1. {{STEP_1}}\n2. {{STEP_2}}\n3. {{STEP_3}}\nGeneral information only, not professional advice. Work safely.'},
    {t:'Deal of the Week', b:'🚗 Deal of the Week: {{CAR_NAME}}\n{{SHORT_STORY}}\nMessage us if you\'d like a closer look.'},
    {t:'Tommy Teaches', b:'🎓 Tommy Trunks and Tyres Teaches\nThis week\'s tip: {{TIP}}\nMore lessons coming soon.'}
  ];
  let tp=0;
  const drawTpl=()=>{
    const pages=Math.ceil(TPL.length/3); const view=TPL.slice(tp*3,tp*3+3);
    document.getElementById('tplView').innerHTML=view.map((x,i)=>'<div class="card" style="margin:13px 0"><h3>'+esc(x.t)+'</h3><pre class="prompt" id="tpl'+(tp*3+i)+'">'+esc(x.b)+'</pre><button type="button" class="btn" data-copy="tpl'+(tp*3+i)+'" data-copied="Post copied">📋 Copy</button></div>').join('');
    document.getElementById('tplPager').innerHTML='<button type="button" class="btn" id="tplPrev"'+(tp===0?' disabled':'')+'>← Back</button><span class="muted">'+(tp+1)+' of '+pages+'</span><button type="button" class="btn" id="tplNext"'+(tp===pages-1?' disabled':'')+'>Go →</button>';
    document.getElementById('tplPrev').onclick=()=>{tp--;drawTpl();}; document.getElementById('tplNext').onclick=()=>{tp++;drawTpl();};
    TTT.wireCopyButtons(document.getElementById('tplView'));
  };
  drawTpl();
  // post log
  const LK='ttt_post_log'; let lp=0;
  const drawLog=()=>{
    const log=TTT.store.get(LK,[]); const pages=Math.max(1,Math.ceil(log.length/3)); if(lp>=pages) lp=pages-1;
    const view=log.map((x,i)=>({x,i})).reverse().slice(lp*3,lp*3+3);
    document.getElementById('postLog').innerHTML=log.length?view.map(({x,i})=>'<div class="card note-card" data-log="'+i+'" style="margin:8px 0"><div class="row" style="justify-content:space-between"><strong>'+esc(x.text)+'</strong>'+(x.well?'<span class="milestone"><img src="assets/milestone-metatron.svg" alt="Did well"></span>':'')+'</div><div class="muted small">'+esc(x.at)+(x.tags&&x.tags.length?' · '+x.tags.map(esc).join(', '):'')+'</div><div class="row" style="margin-top:8px"><button type="button" class="btn" data-well="'+i+'" aria-pressed="'+(x.well?'true':'false')+'">'+(x.well?'★ Did well':'☆ Mark did well')+'</button><button type="button" class="btn danger" data-del="'+i+'">Delete</button></div></div>').join(''):'<p class="note">No posts logged yet.</p>';
    document.getElementById('plPager').innerHTML=pages>1?'<button type="button" class="btn" id="plPrev"'+(lp===0?' disabled':'')+'>← Back</button><span class="muted">'+(lp+1)+' of '+pages+'</span><button type="button" class="btn" id="plNext"'+(lp===pages-1?' disabled':'')+'>Go →</button>':'';
    const a=document.getElementById('plPrev'), b=document.getElementById('plNext'); if(a)a.onclick=()=>{lp--;drawLog();}; if(b)b.onclick=()=>{lp++;drawLog();};
    document.querySelectorAll('[data-well]').forEach(btn=>btn.onclick=()=>{ const l=TTT.store.get(LK,[]); const i=+btn.dataset.well; l[i].well=!l[i].well; TTT.store.set(LK,l); drawLog(); });
    document.querySelectorAll('[data-del]').forEach(btn=>btn.onclick=()=>{ const l=TTT.store.get(LK,[]); l.splice(+btn.dataset.del,1); TTT.store.set(LK,l); drawLog(); });
  };
  document.getElementById('plAdd').onclick=()=>{ const t=document.getElementById('plText').value.trim(); if(!t) return; const tags=document.getElementById('plTags').value.split(',').map(s=>s.trim()).filter(Boolean); const l=TTT.store.get(LK,[]); l.push({text:t,tags,well:false,at:new Date().toLocaleString('en-AU',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}); TTT.store.set(LK,l); document.getElementById('plText').value=''; document.getElementById('plTags').value=''; lp=0; drawLog(); };
  drawLog();
  document.querySelectorAll('input[name=afterPost]').forEach(r=>r.onchange=()=>{ TTT.store.set('ttt_after_post',{v:r.value,at:new Date().toISOString()}); document.getElementById('afterPostMsg').textContent='Thanks — saved on this device: '+r.value; });
  const ap=TTT.store.get('ttt_after_post',null); if(ap){ const r=document.querySelector('input[name=afterPost][value="'+ap.v+'"]'); if(r) r.checked=true; }
  const LATER=[
    {h:'Instagram', p:'Handle: @tommytrunksandtyres · Link: {{INSTAGRAM_URL}} · Placeholder only, nothing connected.'},
    {h:'TikTok', p:'Handle: @tommytrunksandtyres · Link: {{TIKTOK_URL}} · Placeholder only, nothing connected.'},
    {h:'Buffer scheduling', p:'Placeholder only. UNVERIFIED — check current limits and prices. Nothing connected.'},
    {h:'Mailchimp newsletter', p:'Placeholder only. UNVERIFIED — check current plans. Nothing connected.'},
    {h:'Connect Stripe or bank later', p:'Placeholder only. Nothing is connected and no payment details are stored here.'}
  ];
  let xp=0;
  const drawLater=()=>{ const pages=Math.ceil(LATER.length/3); document.getElementById('laterList').innerHTML=LATER.slice(xp*3,xp*3+3).map(x=>'<div class="card" style="margin:8px 0"><h3>'+esc(x.h)+'</h3><p>'+esc(x.p)+'</p></div>').join('');
    document.getElementById('laterPager').innerHTML='<button type="button" class="btn" id="xpPrev"'+(xp===0?' disabled':'')+'>← Back</button><span class="muted">'+(xp+1)+' of '+pages+'</span><button type="button" class="btn" id="xpNext"'+(xp===pages-1?' disabled':'')+'>Go →</button>';
    document.getElementById('xpPrev').onclick=()=>{xp--;drawLater();}; document.getElementById('xpNext').onclick=()=>{xp++;drawLater();}; };
  drawLater();
});
