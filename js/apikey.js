/* Connect ChatGPT panel (v5). The key is saved only in this browser's localStorage.
   No request is made on page load. api.openai.com is called only when Tommy taps Test or Send with a saved key. */
(function(){
  const KEY='ttt_openai_api_key';
  const MODEL='gpt-4o-mini';
  const get=()=>{ try{ return localStorage.getItem(KEY)||''; }catch(e){ return ''; } };
  document.addEventListener('DOMContentLoaded', ()=>{
    const root=document.getElementById('apiPlug'); if(!root) return;
    const $=id=>document.getElementById(id);
    const input=$('plugKey'), status=$('plugStatus'), chat=$('plugChat'), form=$('plugForm'), msg=$('plugMsg');
    function say(t){ status.textContent=t; }
    function refresh(){
      const k=get();
      input.value='';
      input.placeholder = k ? 'A key is saved on this device. Paste a new one to replace it.' : 'Paste your OpenAI API key here';
      if(k) say('A key is saved in this browser only. Tap Test to check it works.');
      else say('No key saved yet. The chat below will ask you to save one first.');
    }
    function add(who, text){
      const d=document.createElement('div'); d.className='msg '+(who==='me'?'me':'coach'); d.textContent=text; chat.appendChild(d); chat.scrollTop=chat.scrollHeight; return d;
    }
    $('plugSave').addEventListener('click', ()=>{
      const v=input.value.trim();
      if(!v){ say('Paste your key first, then tap Save.'); return; }
      try{ localStorage.setItem(KEY, v); }catch(e){ say('This browser would not let the key be saved.'); return; }
      refresh(); say('Saved. Your key is kept in this browser only.');
    });
    $('plugClear').addEventListener('click', ()=>{
      try{ localStorage.removeItem(KEY); }catch(e){}
      refresh(); say('Key cleared from this browser.');
    });
    async function callOpenAI(body, path){
      const k=get();
      const opt={method: body?'POST':'GET', headers:{'Authorization':'Bearer '+k}};
      if(body){ opt.headers['Content-Type']='application/json'; opt.body=JSON.stringify(body); }
      const r=await fetch('https://api.openai.com/v1/'+path, opt);
      if(!r.ok){ const e=new Error('HTTP '+r.status); e.status=r.status; throw e; }
      return r.json();
    }
    function explain(e){
      if(e && e.status===401) return 'OpenAI did not accept that key. Check you copied the whole key, then save it again.';
      if(e && e.status===429) return 'OpenAI says the key has reached its limit or has no credit. Check your OpenAI account billing.';
      if(e && e.status) return 'OpenAI answered with an error ('+e.status+'). Try again in a minute.';
      return 'Could not reach OpenAI. Check your internet connection and try again.';
    }
    $('plugTest').addEventListener('click', async ()=>{
      if(!get()){ say('Save your key first, then tap Test.'); return; }
      say('Testing the connection to OpenAI…');
      try{ await callOpenAI(null,'models'); say('Connected. Your key works with OpenAI.'); }
      catch(e){ say(explain(e)); }
    });
    form.addEventListener('submit', async ev=>{
      ev.preventDefault();
      const text=msg.value.trim(); if(!text) return;
      if(!get()){ say('Save your OpenAI API key above first, then send your message.'); return; }
      add('me', text); msg.value='';
      const wait=add('coach','Thinking…');
      try{
        const data=await callOpenAI({model:MODEL, messages:[
          {role:'system', content:'You are a friendly helper for Tommy, who runs Tommy Trunks and Tyres, a small used-car business in Queensland, Australia. Answer in plain English, short and practical. Ask open questions one at a time. Never ask for passwords or personal details.'},
          {role:'user', content:text}]}, 'chat/completions');
        wait.textContent=(data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || 'No answer came back. Try again.';
      }catch(e){ wait.textContent=explain(e); }
    });
    refresh();
  });
})();
