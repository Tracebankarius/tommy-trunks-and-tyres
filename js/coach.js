/* Coach page. Staging demo only: no network calls, API key never used or stored. */
document.addEventListener('DOMContentLoaded', async ()=>{
  if(!TTT.guard()) return;
  const $=id=>document.getElementById(id);
  const HKEY='ttt_coach_chat', NKEY='ttt_coach_notes', MKEY='ttt_coach_mode';

  // instructions
  try{ const r=await fetch('content/coach-instructions.txt',{cache:'no-store'}); if(r.ok) $('coachInstructions').textContent=(await r.text()).trim(); else throw 0; }
  catch(e){ $('coachInstructions').textContent='Could not load content/coach-instructions.txt. Open the site through a local web server (see README).'; }

  // chooser
  function setMode(m){
    $('modeChatGPT').classList.toggle('hidden', m!=='chatgpt');
    $('modeApi').classList.toggle('hidden', m!=='api');
    $('chooseChatGPT').classList.toggle('sel', m==='chatgpt'); $('chooseChatGPT').setAttribute('aria-pressed', m==='chatgpt');
    $('chooseApi').classList.toggle('sel', m==='api'); $('chooseApi').setAttribute('aria-pressed', m==='api');
    TTT.store.set(MKEY,m);
  }
  $('chooseChatGPT').addEventListener('click', ()=>{ setMode('chatgpt'); $('modeChatGPT').scrollIntoView({behavior:'smooth'}); });
  $('chooseApi').addEventListener('click', ()=>{ setMode('api'); $('modeApi').scrollIntoView({behavior:'smooth'}); });
  const saved=TTT.store.get(MKEY,null); if(saved) setMode(saved);

  // demo chat (canned replies)
  const OPENER={role:'coach', text:"Hi Tommy, what's on your mind today?"};
  const CANNED=[
    "Thanks for sharing that. What feels most important about it to you right now?",
    "I hear you. What would a good next step look like for you?",
    "That makes sense. What have you tried so far, and how did it go?",
    "Got it. If this went really well, what would be different for you?",
    "Thanks, Tommy. What would you like to talk about next?"
  ];
  let chat=TTT.store.get(HKEY,null); if(!Array.isArray(chat)||!chat.length) chat=[OPENER];
  function renderChat(){
    $('chat').innerHTML=chat.map(m=>'<div class="msg '+(m.role==='me'?'me':'coach')+'">'+TTT.esc(m.text)+'</div>').join('');
    $('chat').lastElementChild && $('chat').lastElementChild.scrollIntoView({block:'nearest'});
  }
  renderChat();
  $('chatForm').addEventListener('submit', e=>{
    e.preventDefault(); const t=$('chatInput').value.trim(); if(!t) return;
    const replies=chat.filter(m=>m.role==='coach').length-1;
    chat.push({role:'me', text:t}); chat.push({role:'coach', text:CANNED[Math.max(0,replies)%CANNED.length]});
    TTT.store.set(HKEY,chat); $('chatInput').value=''; renderChat();
  });

  // notes
  $('coachNotes').value=TTT.store.get(NKEY,'');
  $('saveNotes').addEventListener('click', ()=>{ TTT.store.set(NKEY,$('coachNotes').value); TTT.toast('Notes saved on this device'); });
  $('wipeCoach').addEventListener('click', ()=>{
    if(!confirm('Wipe your coach chat and notes from this device?')) return;
    try{ localStorage.removeItem(HKEY); localStorage.removeItem(NKEY); }catch(e){}
    chat=[OPENER]; $('coachNotes').value=''; renderChat(); TTT.toast('Coach notes wiped');
  });
});
