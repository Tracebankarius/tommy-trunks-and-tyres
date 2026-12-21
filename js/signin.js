/* Sign-in MOCK. Never stores, logs or sends what is typed: fields are cleared straight away. */
document.addEventListener('DOMContentLoaded', ()=>{
  const f=document.getElementById('signinForm');
  f.addEventListener('submit', e=>{
    e.preventDefault();
    document.getElementById('siEmail').value='';
    document.getElementById('siPass').value='';
    f.reset();
    document.getElementById('signinMsg').textContent='Staging preview — nothing was saved or sent';
  });
  document.getElementById('forgotBtn').addEventListener('click', ()=>{
    document.getElementById('siEmail').value=''; document.getElementById('siPass').value='';
    document.getElementById('signinStep').classList.add('hidden');
    document.getElementById('forgotStep').classList.remove('hidden');
  });
  document.getElementById('forgotBack').addEventListener('click', ()=>{
    document.getElementById('forgotStep').classList.add('hidden');
    document.getElementById('signinStep').classList.remove('hidden');
  });
});
