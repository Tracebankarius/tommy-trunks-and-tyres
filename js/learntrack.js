/* Tommy's 5-step learning track: one-tap Copy ChatGPT Prompt per step. Local only. */
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('.copy-step-prompt').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const pre=document.getElementById(btn.getAttribute('data-prompt'));
      const status=btn.parentElement.querySelector('.copy-status');
      const ok=await TTT.copyText(pre.textContent.trim());
      if(status) status.textContent = ok===false ? 'Copy did not work. Open the prompt above, select it and copy it.' : 'Copied. Now paste it into ChatGPT.';
    });
  });
});
