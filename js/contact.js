document.addEventListener('DOMContentLoaded', ()=>{
  const f=document.getElementById('contactForm'); if(!f) return;
  f.addEventListener('submit', e=>{ e.preventDefault(); document.getElementById('contactMsg').textContent='This form is a placeholder and is not live yet, so your message was not sent.'; });
});
