/* Owner dashboard: on-track checklist with saved progress. */
document.addEventListener('DOMContentLoaded', async ()=>{
  if(!TTT.guard()) return;
  const KEY='ttt_checklist_progress';
  const list=document.getElementById('steps');
  const data=await TTT.loadJSON('content/checklist.json');
  if(!data){ list.innerHTML='<p class="note">Couldn\'t load content/checklist.json. Open the site through a local web server (see README).</p>'; return; }
  let progress=TTT.store.get(KEY,{});

  function renderProgress(){
    progress=TTT.store.get(KEY,{});
    const total=data.steps.length, done=data.steps.filter(s=>progress[s.id]).length;
    document.getElementById('progressText').textContent = done===total ? 'All '+total+' steps done — nice work!' : done+' of '+total+' steps done';
    document.getElementById('progressBar').style.width=(done/total*100)+'%';
    document.getElementById('progressWrap').setAttribute('aria-valuenow', done);
    document.getElementById('progressWrap').setAttribute('aria-valuemax', total);
    document.querySelectorAll('#steps input[type=checkbox]').forEach(cb=>{ const id=cb.closest('.step').id.replace('step-',''); cb.checked=!!progress[id]; cb.closest('.step').classList.toggle('done', cb.checked); });
  }

  data.steps.forEach((s,i)=>{
    const card=document.createElement('section'); card.className='card step'; card.id='step-'+s.id;
    const label=document.createElement('label'); label.className='tick'; label.title='Tick when done';
    const cb=document.createElement('input'); cb.type='checkbox'; cb.checked=!!progress[s.id]; cb.setAttribute('aria-label','Mark done: '+s.title);
    const box=document.createElement('span'); box.className='box'; box.textContent='✓'; box.setAttribute('aria-hidden','true');
    label.append(cb,box);
    const body=document.createElement('div');
    const h=document.createElement('h3'); h.textContent=(i+1)+'. '+s.title; body.appendChild(h);
    const why=document.createElement('div'); why.className='why'; why.innerHTML='<strong>Why:</strong> '+TTT.esc(s.why); body.appendChild(why);
    const det=document.createElement('details');
    const sum=document.createElement('summary'); sum.textContent='More detail'; det.appendChild(sum);
    const ed=document.createElement('div'); ed.className='editable'; ed.setAttribute('data-editable','checklist.'+s.id);
    ed.innerHTML='<span class="pill lk">'+TTT.esc(s.label||'Editable')+'</span>';
    const ul=document.createElement('ul'); (s.detail||[]).forEach(d=>{ const li=document.createElement('li'); li.textContent=d; ul.appendChild(li); }); ed.appendChild(ul);
    det.appendChild(ed);
    if(s.sources && s.sources.length){
      const sd=document.createElement('details'); const ss=document.createElement('summary'); ss.textContent='Sources ('+s.sources.length+')'; sd.appendChild(ss);
      const sul=document.createElement('ul'); sul.className='sources';
      s.sources.forEach(src=>{ const li=document.createElement('li'); const m=src.match(/https?:\/\/\S+/);
        if(m){ const pre=src.slice(0,m.index); if(pre) li.appendChild(document.createTextNode(pre)); const a=document.createElement('a'); a.href=m[0]; a.textContent=m[0]; a.target='_blank'; a.rel='noopener noreferrer'; li.appendChild(a); }
        else li.textContent=src; sul.appendChild(li); });
      sd.appendChild(sul); det.appendChild(sd);
    }
    body.appendChild(det);
    if(s.chatgpt_prompt){
      const p=document.createElement('p'); p.className='note'; p.style.marginTop='8px'; p.textContent='Ask ChatGPT (copy, then paste into ChatGPT):'; det.appendChild(p);
      det.appendChild(TTT.promptBlock('prompt-'+s.id, s.chatgpt_prompt));
    }
    card.append(label, body);
    card.classList.toggle('done', cb.checked);
    cb.addEventListener('change', ()=>{ progress=TTT.store.get(KEY,{}); progress[s.id]=cb.checked; progress._updated=new Date().toISOString(); TTT.store.set(KEY,progress); card.classList.toggle('done',cb.checked); renderProgress(); document.dispatchEvent(new CustomEvent('ttt-progress')); });
    list.appendChild(card);
  });
  renderProgress();
  TTT.wireCopyButtons();
  const up=progress._updated; if(up){ document.getElementById('savedAt').textContent='Progress saved on this device · last change '+new Date(up).toLocaleString('en-AU'); }

  document.getElementById('resetProgress').addEventListener('click', ()=>{
    if(confirm('Untick all checklist steps?')){ progress={}; TTT.store.set(KEY,progress); location.reload(); }
  });

  const see=document.getElementById('seeEverything');
  if(see) see.addEventListener('click', e=>{ e.preventDefault(); const d=document.getElementById('allSteps'); d.open=true; d.scrollIntoView({behavior:'smooth'}); });
  if(location.hash==='#allSteps'){ const d=document.getElementById('allSteps'); if(d) d.open=true; }

  window.TTTChecklist=data;
  document.dispatchEvent(new CustomEvent('ttt-checklist-ready'));
});
