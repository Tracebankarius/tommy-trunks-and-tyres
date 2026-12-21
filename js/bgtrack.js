/* Background track (v5). Local file assets/bg-track.mp3, loops. Starts only after a user tap (browser autoplay rules).
   Remembers on/muted choice and playback position across pages in this browser tab (sessionStorage). No network beyond this site. */
(function(){
  const K_ON='ttt_bg_on', K_MUTED='ttt_bg_muted', K_POS='ttt_bg_pos';
  const ss={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
  let audio=null, btn=null, started=false;
  function label(){
    if(!btn) return;
    const on=ss.get(K_ON)==='1', muted=ss.get(K_MUTED)==='1';
    let txt, pressed;
    if(!on){ txt='♪ Play music'; pressed='false'; }
    else if(muted){ txt='♪ Music muted · tap to unmute'; pressed='true'; }
    else if(!started){ txt='♪ Music on · tap to resume'; pressed='true'; }
    else { txt='♪ Music on · tap to mute'; pressed='true'; }
    btn.textContent=txt; btn.setAttribute('aria-pressed',pressed);
    btn.setAttribute('aria-label', !on ? 'Play background music' : (muted ? 'Background music is muted. Tap to unmute.' : 'Background music is on. Tap to mute.'));
    btn.classList.toggle('is-on', on && !muted && started);
  }
  function savePos(){ if(audio && started && isFinite(audio.currentTime)) ss.set(K_POS, String(audio.currentTime)); }
  function start(){
    if(!audio) return;
    const pos=parseFloat(ss.get(K_POS)||'0');
    if(pos>0 && audio.duration && pos<audio.duration-0.5 && Math.abs(audio.currentTime-pos)>1){ try{ audio.currentTime=pos; }catch(e){} }
    audio.muted = ss.get(K_MUTED)==='1';
    let p;
    try{ p=audio.play(); }catch(e){ p=null; }
    if(p && p.then){ p.then(()=>{ started=true; label(); }).catch(()=>{ started=false; label(); }); }
    else { started=!audio.paused; label(); }
  }
  function onFirstGesture(ev){
    if(btn && (ev.target===btn || (btn.contains && btn.contains(ev.target)))) return; // the button handles itself
    if(ss.get(K_ON)==='1' && !started) start();
  }
  function toggle(){
    const on=ss.get(K_ON)==='1', muted=ss.get(K_MUTED)==='1';
    if(!on){ ss.set(K_ON,'1'); ss.set(K_MUTED,'0'); start(); }
    else if(muted){ ss.set(K_MUTED,'0'); audio.muted=false; if(!started) start(); }
    else if(!started){ start(); }            // was on before navigating; this tap resumes it
    else { ss.set(K_MUTED,'1'); audio.muted=true; }
    label();
  }
  document.addEventListener('DOMContentLoaded', ()=>{
    const header=document.querySelector('header.top');
    if(!header || document.getElementById('bgMusicBtn')) return;
    audio=document.createElement('audio');
    audio.id='bgTrack'; audio.src='assets/bg-track.mp3'; audio.loop=true; audio.preload='none'; audio.setAttribute('aria-hidden','true');
    audio.muted = ss.get(K_MUTED)==='1';
    document.body.appendChild(audio);
    const bar=document.createElement('div'); bar.className='music-bar';
    btn=document.createElement('button'); btn.type='button'; btn.id='bgMusicBtn'; btn.className='music-btn';
    bar.appendChild(btn);
    header.insertAdjacentElement('afterend', bar);
    btn.addEventListener('click', toggle);
    label();
    ['pointerdown','keydown','touchstart'].forEach(t=>document.addEventListener(t,onFirstGesture,{passive:true}));
    setInterval(savePos, 1000);
    window.addEventListener('pagehide', savePos);
    document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden') savePos(); });
    audio.addEventListener('timeupdate', ()=>{ if(!audio._last || Date.now()-audio._last>2000){ audio._last=Date.now(); savePos(); } });
  });
})();
