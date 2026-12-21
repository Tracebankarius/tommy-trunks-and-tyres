/* v6: Tom's special link + electric-blue .app accent. Local storage only; nothing is sent anywhere; no fingerprinting. */
(function(){
  var KEY='ttt_tom_device';
  function isTom(){ try{ return localStorage.getItem(KEY)==='1'; }catch(e){ return false; } }
  function remember(){ try{ localStorage.setItem(KEY,'1'); localStorage.setItem(KEY+'_since', new Date().toISOString()); }catch(e){} }
  var path=location.pathname.replace(/\/+$/,'');
  var onKey=/\/tom-private-key(\.html)?$/.test(path) || document.body.hasAttribute('data-tom-key');
  var onWelcome=/(^|\/)welcome(\.html)?$/.test(path);
  if(onKey) remember();

  function panel(returning){
    if(document.getElementById('tomKeyPanel')) return;
    var main=document.querySelector('main'); if(!main) return;
    var s=document.createElement('section');
    s.className='card tom-key-panel'; s.id='tomKeyPanel'; s.setAttribute('aria-labelledby','tomKeyTitle');
    s.innerHTML='<p class="kicker">Tom\u2019s private link</p>'+
      '<h2 id="tomKeyTitle">'+(returning?'Welcome back, Tom':'This device is now remembered as Tom\u2019s')+'</h2>'+
      '<p>'+(returning?'This browser was remembered from your special link, so your welcome and induction are ready.':'Your special link has been recognised. This browser will remember it next time, using this browser\u2019s own storage only. Nothing is sent anywhere.')+'</p>'+
      '<p>Read your welcome and Christmas message below, then start the tour.</p>'+
      '<div class="grid"><a class="btn primary big" id="tomStartTour" href="index.html#tutorial">Start the welcome tour</a></div>';
    var hero=main.querySelector('.hero');
    if(hero && hero.nextSibling) main.insertBefore(s, hero.nextSibling); else main.insertBefore(s, main.firstChild);
  }

  // Electric blue on ".app" in domain names, as on the six-domain sheet. Text is unchanged.
  function blueApp(){
    document.querySelectorAll('.brand-lettering.domain').forEach(function(el){
      if(el.querySelector('.v6-app')) return;
      var t=el.textContent, i=t.toLowerCase().lastIndexOf('.app');
      if(i<0 || i+4!==t.length) return;
      el.textContent='';
      el.appendChild(document.createTextNode(t.slice(0,i)));
      var sp=document.createElement('span'); sp.className='v6-app'; sp.textContent=t.slice(i); el.appendChild(sp);
    });
  }

  document.addEventListener('DOMContentLoaded', function(){
    if(onKey) panel(false);
    else if(onWelcome && isTom()) panel(true);
    if(onKey || (onWelcome && isTom())) document.body.classList.add('tom-device');
    blueApp();
    setTimeout(blueApp, 120);
    new MutationObserver(function(){ blueApp(); }).observe(document.body,{childList:true,subtree:true});
  });
})();
