/* Password pattern lesson: paging (3 steps at a time) and a fake-word explainer. No inputs. */
document.addEventListener('DOMContentLoaded', ()=>{
  let pg=1;
  const show=()=>{ document.querySelectorAll('.pw-page').forEach(p=>p.classList.toggle('hidden', +p.dataset.page!==pg)); document.getElementById('pwCount').textContent=pg===1?'Steps 1–3 of 6':'Steps 4–6 of 6'; document.getElementById('pwPrev').disabled=pg===1; document.getElementById('pwNext').disabled=pg===2; };
  document.getElementById('pwPrev').onclick=()=>{pg=1; show();};
  document.getElementById('pwNext').onclick=()=>{pg=2; show();};
  document.querySelectorAll('#pwSites [data-twist]').forEach(b=>b.onclick=()=>{ document.getElementById('pwOut').textContent='Example, do not use: rustyute-rainyday-TT-47-'+b.dataset.twist; });
  show();
});
