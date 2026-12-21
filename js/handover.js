/* Handover walkthrough: one part at a time, 3 steps visible at most, ticks saved locally. */
document.addEventListener('DOMContentLoaded', ()=>{
  const KEY='ttt_handover_ticks';
  const esc=TTT.esc;
  const PARTS=[
    {id:'sites', title:'The websites', steps:['Look over the front page and the new pages: Cars for sale, How to fix it, Demos and Family of sites.','Decide what you want to change.','Move the site to your own Netlify account when you are ready (see the guide).']},
    {id:'domains', title:'The domains', steps:['See the six domains and their prices in the Domains card below.','Set up your own Namecheap account.','Accept the free push from Damien, then handle renewals yourself.']},
    {id:'coach', title:'The Coach and GPT setup pack', steps:['Open the Coach page.','Follow the GPT setup pack steps to make your Coach.','Paste your Custom GPT link in place of the placeholder.']},
    {id:'social', title:'The social guides', steps:['Open Step by Step.','Open All Linked Together.','Tick each setup step as you go.']},
    {id:'skool', title:'The Skool plan', steps:['Read the Skool section in Step by Step.','Look at the Courses Plan.','Decide if and when Skool suits you.']}
  ];
  let idx=0;
  const ticks=()=>TTT.store.get(KEY,{});
  function draw(){
    const p=PARTS[idx], t=ticks();
    document.getElementById('hoCount').textContent='Part '+(idx+1)+' of '+PARTS.length;
    document.getElementById('hoView').innerHTML='<h2>'+esc(p.title)+'</h2>'+p.steps.slice(0,3).map((s,i)=>{ const id=p.id+'-'+(i+1); return '<div class="lesson'+(t[id]?' done':'')+'"><label class="tick"><input type="checkbox" data-ho="'+id+'"'+(t[id]?' checked':'')+' aria-label="Done: '+esc(s)+'"><span class="box" aria-hidden="true">✓</span></label><div><div class="lt">'+(i+1)+'. '+esc(s)+'</div></div></div>'; }).join('')+
      (p.id==='sites'?'<p><a class="btn" href="guide.html">Open the ownership guide</a></p>':'')+(p.id==='coach'?'<p><a class="btn" href="coach.html">Open Coach</a></p>':'');
    document.getElementById('hoPrev').disabled=idx===0;
    document.getElementById('hoNext').disabled=idx===PARTS.length-1;
    document.querySelectorAll('[data-ho]').forEach(c=>c.onchange=()=>{ const t=ticks(); t[c.dataset.ho]=c.checked; TTT.store.set(KEY,t); progress(); c.closest('.lesson').classList.toggle('done', c.checked); });
    progress();
  }
  function progress(){ const t=ticks(); const done=PARTS.filter(p=>[1,2,3].every(i=>t[p.id+'-'+i])).length; document.getElementById('hoProgress').innerHTML=(done===PARTS.length?'<span class="milestone"><img src="assets/milestone-metatron.svg" alt=""></span> ':'')+done+' of '+PARTS.length+' parts taken over'; }
  document.getElementById('hoPrev').onclick=()=>{ if(idx>0){ idx--; draw(); } };
  document.getElementById('hoNext').onclick=()=>{ if(idx<PARTS.length-1){ idx++; draw(); } };
  draw();
  let pp=1;
  const pd=()=>{ document.querySelectorAll('#pushSteps li').forEach(li=>{ const n=+li.dataset.push; li.classList.toggle('hidden', pp===1 ? n>3 : n<=3); }); document.getElementById('pushCount').textContent=pp===1?'Steps 1–3 of 4':'Step 4 of 4'; document.getElementById('pushPrev').disabled=pp===1; document.getElementById('pushNext').disabled=pp===2; };
  document.getElementById('pushPrev').onclick=()=>{pp=1; pd();};
  document.getElementById('pushNext').onclick=()=>{pp=2; pd();};
  pd();
});
