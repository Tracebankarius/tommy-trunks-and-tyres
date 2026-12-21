/* Staging-only gate. NOT real security. */
document.addEventListener('DOMContentLoaded', ()=>{
  const params=new URLSearchParams(location.search);
  const nextRaw=params.get('next')||'dashboard.html';
  const next=/^[a-z0-9\-]+\.html$/i.test(nextRaw)?nextRaw:'dashboard.html';
  const setup=document.getElementById('setup'), login=document.getElementById('login'), msg=document.getElementById('gateMsg');
  const has=!!TTT.getCodeHash();
  setup.classList.toggle('hidden', has);
  login.classList.toggle('hidden', !has);

  document.getElementById('setupForm').addEventListener('submit', async e=>{
    e.preventDefault();
    const a=document.getElementById('newCode').value.trim(), b=document.getElementById('newCode2').value.trim();
    if(a.length<4){ msg.textContent='Please choose a code with at least 4 characters.'; return; }
    if(a!==b){ msg.textContent='The two codes don\'t match. Try again.'; return; }
    TTT.setCodeHash(await TTT.hash(a)); TTT.unlock(); location.href=next;
  });
  document.getElementById('loginForm').addEventListener('submit', async e=>{
    e.preventDefault();
    const a=document.getElementById('code').value.trim();
    if((await TTT.hash(a))===TTT.getCodeHash()){ TTT.unlock(); location.href=next; }
    else msg.textContent='That code didn\'t match. Try again.';
  });
  document.getElementById('resetCode').addEventListener('click', ()=>{
    if(confirm('Reset the staging code on this device? You can then choose a new one.')){ try{localStorage.removeItem('ttt_staging_code_hash');}catch(e){} TTT.lock(); location.reload(); }
  });
});
