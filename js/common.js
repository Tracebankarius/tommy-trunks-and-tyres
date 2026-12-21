/* Shared helpers: staging gate, copy buttons, content loading, money formatting. */
(function(){
  const GATE_KEY = 'ttt_staging_code_hash';
  const SESSION_KEY = 'ttt_staging_unlocked';

  // Simple hash so the code isn't stored in plain text. NOT security: anyone can read the page source.
  async function hash(s){
    try{
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('ttt:'+s));
      return Array.from(new Uint8Array(buf)).map(b=>b.toString(16).padStart(2,'0')).join('');
    }catch(e){ // crypto.subtle needs https/localhost; fallback for plain file preview
      let h=5381; const t='ttt:'+s; for(let i=0;i<t.length;i++){h=((h<<5)+h+t.charCodeAt(i))>>>0;} return 'fb'+h.toString(16);
    }
  }
  window.TTT = {
    hash,
    isUnlocked(){ try{ return sessionStorage.getItem(SESSION_KEY)==='1'; }catch(e){ return false; } },
    unlock(){ try{ sessionStorage.setItem(SESSION_KEY,'1'); }catch(e){} },
    lock(){ try{ sessionStorage.removeItem(SESSION_KEY); }catch(e){} },
    getCodeHash(){ try{ return localStorage.getItem(GATE_KEY); }catch(e){ return null; } },
    setCodeHash(h){ try{ localStorage.setItem(GATE_KEY,h); }catch(e){} },
    guard(){
      if(!TTT.isUnlocked()){
        const next = encodeURIComponent(location.pathname.split('/').pop() || 'dashboard.html');
        location.replace('enter.html?next='+next);
        return false;
      }
      return true;
    },
    toast(msg){
      let t=document.querySelector('.toast');
      if(!t){ t=document.createElement('div'); t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); }
      t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),1800);
    },
    async copyText(text){
      try{ await navigator.clipboard.writeText(text); return true; }catch(e){}
      try{ const ta=document.createElement('textarea'); ta.value=text; ta.style.position='fixed'; ta.style.opacity='0'; document.body.appendChild(ta); ta.select(); const ok=document.execCommand('copy'); ta.remove(); return ok; }catch(e){ return false; }
    },
    // Adds a one-tap Copy button to every element with [data-copy-target] or builds prompt blocks.
    wireCopyButtons(root=document){
      root.querySelectorAll('[data-copy]').forEach(btn=>{
        if(btn._wired) return; btn._wired=true;
        btn.addEventListener('click', async ()=>{
          const el=document.getElementById(btn.getAttribute('data-copy'));
          const ok=await TTT.copyText(el ? el.textContent.trim() : '');
          TTT.toast(ok ? (btn.getAttribute('data-copied') || 'Copied — paste it into ChatGPT') : 'Copy failed — long-press the text to copy');
        });
      });
    },
    promptBlock(id, text){
      const wrap=document.createElement('div');
      const pre=document.createElement('pre'); pre.className='prompt'; pre.id=id; pre.textContent=text;
      const b=document.createElement('button'); b.type='button'; b.className='btn'; b.setAttribute('data-copy',id); b.textContent='📋 Copy prompt for ChatGPT';
      wrap.appendChild(pre); wrap.appendChild(b); return wrap;
    },
    async loadJSON(url){
      try{ const r=await fetch(url,{cache:'no-store'}); if(!r.ok) throw new Error(r.status); return await r.json(); }
      catch(e){ return null; }
    },
    money(n){
      if(n===null||n===undefined||isNaN(n)) return '—';
      const sign = n<0 ? '−' : '';
      return sign + '$' + Math.abs(n).toLocaleString('en-AU',{minimumFractionDigits: n%1? 2:0, maximumFractionDigits:2});
    },
    num(v){ if(v===null||v===undefined) return 0; const n=parseFloat(String(v).replace(/[^0-9.\-]/g,'')); return isNaN(n)?0:n; },
    esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); },
    store:{
      get(k,d){ try{ const v=localStorage.getItem(k); return v?JSON.parse(v):d; }catch(e){ return d; } },
      set(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ return false; } }
    }
  };
  document.addEventListener('DOMContentLoaded', ()=>{
    TTT.wireCopyButtons();
    document.querySelectorAll('[data-lock]').forEach(b=>b.addEventListener('click',()=>{ TTT.lock(); location.href='index.html'; }));
  });

  // v5: show brand names and domain names in the logo lettering (Jost SemiBold, capitals, spaced).
  // Wraps matching text in <span class="brand-lettering">. Text stays the same; only the look changes.
  (function(){
    const RE=/(tommytrunksandtyresteaches\.com|tommytrunksandtyres\.com|tomtntt\.(?:com|app)|tomtnt\.(?:com|app)|Tommy Trunks and Tyres Teaches|Tommy Trunks and Tyres)/gi;
    const SKIP=new Set(['SCRIPT','STYLE','TEXTAREA','INPUT','SELECT','OPTION','PRE','CODE','NOSCRIPT','svg','SVG']);
    function ok(node){
      let p=node.parentElement;
      while(p){
        if(SKIP.has(p.tagName)||SKIP.has(p.nodeName)) return false;
        if(p.tagName==='PRE') return false;
        if(p.classList && (p.classList.contains('brand-lettering')||p.classList.contains('brand'))) return false;

        if(p.isContentEditable) return false;
        p=p.parentElement;
      }
      return true;
    }
    function wrap(root){
      const walker=document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      const list=[]; let n;
      const DISPLAY='h1,h2,h3,footer,.dom,.domain-row,strong,b,.kicker,figcaption,.site-card';
      while((n=walker.nextNode())){
        if(!(RE.test(n.nodeValue) && ok(n) && !/\{\{/.test(n.nodeValue))) { RE.lastIndex=0; continue; }
        RE.lastIndex=0;
        const pe=n.parentElement;
        const whole=pe && pe.textContent.trim().replace(/^[\W_]+|[\W_]+$/g,'')===n.nodeValue.trim();
        if(whole || (pe && pe.closest(DISPLAY))) list.push(n);
      }
      for(const t of list){
        const frag=document.createDocumentFragment();
        let last=0; const s=t.nodeValue; RE.lastIndex=0; let m;
        while((m=RE.exec(s))){
          if(m.index>last) frag.appendChild(document.createTextNode(s.slice(last,m.index)));
          const sp=document.createElement('span'); sp.className='brand-lettering'+(/\./.test(m[0])?' domain':''); sp.textContent=m[0];
          frag.appendChild(sp); last=m.index+m[0].length;
        }
        if(last<s.length) frag.appendChild(document.createTextNode(s.slice(last)));
        t.parentNode.replaceChild(frag,t);
      }
    }
    let pending=false;
    function schedule(){ if(pending) return; pending=true; setTimeout(()=>{ pending=false; wrap(document.body); },30); }
    document.addEventListener('DOMContentLoaded',()=>{
      wrap(document.body);
      new MutationObserver(schedule).observe(document.body,{childList:true,subtree:true});
    });
  })();
})();
