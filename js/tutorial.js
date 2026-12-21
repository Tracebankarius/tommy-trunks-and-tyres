/* Public front page tutorial walkthrough (overlay). No network. */
document.addEventListener('DOMContentLoaded', ()=>{
  const ov=document.getElementById('tutorial'); if(!ov) return;
  const steps=Array.from(ov.querySelectorAll('.tut-step'));
  const btn=document.getElementById('tutorialBtn');
  let i=0, last=null;
  const dots=document.getElementById('tutDots');
  dots.innerHTML=steps.map(()=>'<span></span>').join('');
  function show(n){
    i=Math.max(0,Math.min(steps.length-1,n));
    steps.forEach((s,k)=>s.classList.toggle('hidden',k!==i));
    Array.from(dots.children).forEach((d,k)=>d.classList.toggle('on',k===i));
    document.getElementById('tutCount').textContent='Step '+(i+1)+' of '+steps.length;
    document.getElementById('tutBack').disabled = i===0;
    document.getElementById('tutNext').textContent = i===steps.length-1 ? 'Done ✓' : 'Next →';
    ov.querySelector('.tut-panel').scrollTop=0;
  }
  function open(){ last=document.activeElement; ov.classList.remove('hidden'); document.body.style.overflow='hidden'; show(0); document.getElementById('tutNext').focus(); }
  function close(){ ov.classList.add('hidden'); document.body.style.overflow=''; if(location.hash==='#tutorial') history.replaceState(null,'',location.pathname); if(last&&last.focus) last.focus(); }
  btn.addEventListener('click', open);
  document.getElementById('tutClose').addEventListener('click', close);
  document.getElementById('tutBack').addEventListener('click', ()=>show(i-1));
  document.getElementById('tutNext').addEventListener('click', ()=>{ if(i===steps.length-1) close(); else show(i+1); });
  ov.addEventListener('click', e=>{ if(e.target===ov) close(); });
  document.addEventListener('keydown', e=>{
    if(ov.classList.contains('hidden')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowRight' && i<steps.length-1) show(i+1);
    if(e.key==='ArrowLeft') show(i-1);
  });
  if(location.hash==='#tutorial') open();
  window.addEventListener('hashchange', ()=>{ if(location.hash==='#tutorial') open(); });
});
