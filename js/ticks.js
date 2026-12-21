/* Shared tick lists saved in localStorage (YouTube setup checklist, course lessons). */
document.addEventListener('DOMContentLoaded', ()=>{
  if(document.body.dataset.page!=='youtube' && document.body.dataset.page!=='courses') return;
  if(!TTT.guard()) return;
  const page=document.body.dataset.page;
  const KEY = page==='youtube' ? 'ttt_youtube_setup' : 'ttt_courses_progress';
  let prog=TTT.store.get(KEY,{});
  const boxes=Array.from(document.querySelectorAll('input[type=checkbox][data-id]'));
  const bar=document.getElementById(page==='youtube'?'ytProgressBar':'courseProgressBar');
  const txt=document.getElementById(page==='youtube'?'ytProgress':'courseProgress');
  const wrap=document.getElementById(page==='youtube'?'ytProgressWrap':'courseProgressWrap');
  function refresh(){
    const done=boxes.filter(b=>b.checked).length;
    if(txt) txt.textContent = done===boxes.length ? 'All '+boxes.length+' done — nice work!' : done+' of '+boxes.length+' done';
    if(bar) bar.style.width=(boxes.length? done/boxes.length*100 : 0)+'%';
    if(wrap){ wrap.setAttribute('aria-valuenow',done); wrap.setAttribute('aria-valuemax',boxes.length); }
    document.querySelectorAll('[data-module]').forEach(m=>{
      const mb=Array.from(m.querySelectorAll('input[type=checkbox][data-id]'));
      const c=m.querySelector('[data-module-count]'); if(c) c.textContent=mb.filter(b=>b.checked).length+'/'+mb.length;
    });
  }
  boxes.forEach(b=>{
    b.checked=!!prog[b.dataset.id];
    const row=b.closest('.lesson'); if(row) row.classList.toggle('done', b.checked);
    b.addEventListener('change', ()=>{ prog[b.dataset.id]=b.checked; TTT.store.set(KEY,prog); if(row) row.classList.toggle('done', b.checked); refresh(); });
  });
  refresh();
});
