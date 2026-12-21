/* Today's Three: shows only the next 3 unfinished steps; same three kept for the local day unless some are finished. */
(function(){
  const KEY='ttt_today_three';
  const YT=[
    {id:'yt-google', title:'A Google account', why:'You need a Google account to create a YouTube channel.', how:['Create or sign in to a Google account.']},
    {id:'yt-name', title:'Channel name: "Tommy Trunks and Tyres Teaches"', why:'The channel name matches the business, so viewers remember you.', how:['Create the channel and give it the name "Tommy Trunks and Tyres Teaches".','Check the name is free.']},
    {id:'yt-brand', title:'Banner and logo', why:'A banner and logo make the channel look like your business.', how:['Make a banner and a profile picture. The site logo can be a starting point.']},
    {id:'yt-about', title:'About text linking to the site', why:'The About section tells viewers who you are and where to find you.', how:['Write a short About text.','Add a link to tommytrunksandtyres.com.']},
    {id:'yt-first3', title:'First 3 videos', why:'A few videos give new viewers something to watch.', how:['Pick three ideas from the YouTube Plan.','Film and upload them.']},
    {id:'yt-rhythm', title:'A posting rhythm', why:'Posting regularly keeps the channel going without pressure.', how:['Choose how often you can realistically post.']},
    {id:'yt-safety', title:'Safety and "not professional advice" disclaimers', why:'A safety note and disclaimer keep viewers safe and set expectations.', how:['Add a safety note and a "not professional advice" line to videos and descriptions.']}
  ];
  function localDate(d){ d=d||new Date(); const p=n=>String(n).padStart(2,'0'); return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate()); }

  async function allSteps(checklist){
    const out=[];
    checklist.steps.forEach(s=>out.push({key:'biz:'+s.id, store:'ttt_checklist_progress', id:s.id, group:'Business setup', title:s.title, why:s.why, how:s.detail||[], sources:s.sources||[], link:'#allSteps'}));
    YT.forEach(s=>out.push({key:'yt:'+s.id, store:'ttt_youtube_setup', id:s.id, group:'YouTube setup', title:s.title, why:s.why, how:s.how, link:'youtube.html'}));
    const t=await TTT.loadJSON('content/today.json');
    ((t&&t.steps)||[]).forEach(s=>out.push({key:'soc:'+s.id, store:'ttt_setup_progress', id:s.id, group:s.group||'Social setup', title:s.plain||s.title, why:s.why, how:s.how||[], link:s.link}));
    return out;
  }
  function isDone(s){ const p=TTT.store.get(s.store,{}); return !!p[s.id]; }
  function setDone(s,v){ const p=TTT.store.get(s.store,{}); p[s.id]=v; if(s.store==='ttt_checklist_progress') p._updated=new Date().toISOString(); TTT.store.set(s.store,p); }

  // Pure: given ordered steps, done-check and saved state, return today's visible keys and new state.
  function computeToday(steps, doneFn, saved, today){
    const byKey={}; steps.forEach(s=>byKey[s.key]=s);
    const unfinished=steps.filter(s=>!doneFn(s)).map(s=>s.key);
    let ids;
    if(saved && saved.date===today && Array.isArray(saved.ids)){
      ids=saved.ids.filter(k=>byKey[k] && !doneFn(byKey[k]));
    } else {
      ids=[];
    }
    for(const k of unfinished){ if(ids.length>=3) break; if(!ids.includes(k)) ids.push(k); }
    ids=ids.slice(0,3);
    return {ids, state:{date:today, ids}};
  }
  window.TodayThree={computeToday, localDate};

  async function init(){
    const root=document.getElementById('todayThree'); if(!root) return;
    const checklist=window.TTTChecklist; if(!checklist) return;
    const steps=await allSteps(checklist);
    const byKey={}; steps.forEach(s=>byKey[s.key]=s);
    let selected=null;

    function render(){
      const today=localDate();
      const saved=TTT.store.get(KEY,null);
      const r=computeToday(steps, isDone, saved, today);
      if(saved && saved.date===today && Array.isArray(saved.doneToday)) r.state.doneToday=saved.doneToday;
      TTT.store.set(KEY, r.state);
      const list=document.getElementById('todayList');
      document.getElementById('todayDate').textContent=new Date().toLocaleDateString('en-AU',{weekday:'long', day:'numeric', month:'long'});
      const doneToday=(saved && saved.date===today && Array.isArray(saved.doneToday)) ? saved.doneToday : [];
      if(!r.ids.length){
        list.innerHTML='<p class="lead">All steps are done. Nice work!</p>';
        document.getElementById('todayLine').classList.add('hidden');
        document.getElementById('todayQuestion').classList.add('hidden');
      } else {
        list.innerHTML=r.ids.map((k,i)=>{ const s=byKey[k]; return '<button type="button" class="btn today-item'+(selected===k?' sel':'')+'" data-key="'+k+'"><span class="today-num">'+(i+1)+'</span><span><span class="today-group">'+TTT.esc(s.group)+'</span>'+TTT.esc(s.title)+'</span></button>'; }).join('');
        document.getElementById('todayLine').classList.remove('hidden');
        document.getElementById('todayQuestion').classList.remove('hidden');
      }
      if(doneToday.length){
        list.insertAdjacentHTML('beforeend', doneToday.filter(k=>byKey[k]).map(k=>'<div class="today-done">✓ Done today: '+TTT.esc(byKey[k].title)+'</div>').join(''));
      }
      list.querySelectorAll('[data-key]').forEach(b=>b.addEventListener('click',()=>{ selected=b.dataset.key; render(); showDetail(byKey[selected]); }));
      if(selected && !r.ids.includes(selected)){ selected=null; document.getElementById('todayDetail').innerHTML=''; }
    }

    function showDetail(s){
      const box=document.getElementById('todayDetail');
      box.innerHTML='<div class="card today-open"><h3>'+TTT.esc(s.title)+'</h3>'+
        '<div class="why"><strong>Why:</strong> '+TTT.esc(s.why)+'</div>'+
        '<p style="margin-top:8px"><strong>How:</strong></p><ul>'+s.how.map(h=>'<li>'+TTT.esc(h)+'</li>').join('')+'</ul>'+
        (s.link?'<p><a class="btn" href="'+TTT.esc(s.link)+'">Open the full guide</a></p>':'')+
        '<button type="button" class="btn primary big" id="todayDone">✓ Mark this done</button></div>';
      document.getElementById('todayDone').addEventListener('click',()=>{
        setDone(s,true);
        const st=TTT.store.get(KEY,{date:localDate(),ids:[]});
        const doneToday=(st.date===localDate() && Array.isArray(st.doneToday))?st.doneToday:[];
        if(!doneToday.includes(s.key)) doneToday.push(s.key);
        st.doneToday=doneToday; TTT.store.set(KEY,st);
        selected=null; box.innerHTML='';
        render();
        document.dispatchEvent(new CustomEvent('ttt-progress'));
        TTT.toast('Nice one — marked done');
      });
      box.scrollIntoView({behavior:'smooth', block:'nearest'});
    }
    render();
    document.addEventListener('ttt-progress', render);
    window.addEventListener('storage', render);
  }
  document.addEventListener('ttt-checklist-ready', init);
})();
