/* Copy Tutor Prompt (v5). Loads the local prompt file; no outside requests. */
(function(){
  document.addEventListener('DOMContentLoaded', async ()=>{
    const pre=document.getElementById('tutorPromptText'); if(!pre) return;
    let text='';
    try{ const r=await fetch('gpt-pack/site-takeover-tutor-prompt.md',{cache:'no-store'}); if(r.ok) text=await r.text(); }catch(e){}
    const i=text.indexOf('---');
    const body=(i>=0?text.slice(i+3):text).trim();
    pre.textContent=body || 'The prompt could not be loaded. Open gpt-pack/site-takeover-tutor-prompt.md instead.';
    document.getElementById('copyTutorPrompt').addEventListener('click', async ()=>{
      const ok=await TTT.copyText(body);
      document.getElementById('tutorPromptStatus').textContent = ok===false ? 'Copy did not work. Select the text above and copy it.' : 'Copied. Now paste it into ChatGPT.';
    });
  });
})();
