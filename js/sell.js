/* Public "Sell Your Car" form. Staging: never submits anywhere. */
document.addEventListener('DOMContentLoaded', ()=>{
  const f=document.getElementById('sellCarForm'); if(!f) return;
  f.addEventListener('submit', e=>{ e.preventDefault(); document.getElementById('sellMsg').textContent='Staging preview — nothing was sent'; });
});
