document.addEventListener('DOMContentLoaded', async ()=>{
  if(!TTT.guard()) return;
  const $=id=>document.getElementById(id);
  const data=await TTT.loadJSON('content/learn.json');
  if(!data){ $('learnRoot').insertAdjacentHTML('afterbegin','<p class="note">Couldn\'t load content/learn.json. Open the site through a local web server (see README).</p>'); return; }
  // Turn plain URLs in text into links (opened only if tapped).
  function linkify(text){
    return TTT.esc(text).replace(/(https?:\/\/[^\s<]+?)(?=[)\s,;]|$)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
  }
  function sources(el, list){
    if(!el || !list || !list.length) return;
    el.innerHTML='<details><summary>Sources ('+list.length+')</summary><ul class="sources">'+list.map(x=>'<li>'+linkify(x)+'</li>').join('')+'</ul></details>';
  }
  $('nudgeText').textContent=data.nudge;
  const n=data.negotiation; $('negHeading').textContent=n.heading; $('negStatus').textContent=n.status; $('negIntro').textContent=n.intro;
  $('negTips').innerHTML=n.tips.map(t=>'<li>'+linkify(t)+'</li>').join('');
  sources($('negSources'), n.sources);
  document.getElementById('negPrompt').textContent=n.chatgpt_prompt;
  const d=data.demand; $('demHeading').textContent=d.heading; $('demStatus').textContent=d.status; $('demIntro').innerHTML=linkify(d.intro);
  $('demPoints').innerHTML=d.points.map(t=>'<li>'+linkify(t)+'</li>').join('');
  $('demandExtra').innerHTML=(d.extra||[]).map(x=>'<h3 style="margin-top:14px">'+TTT.esc(x.heading)+'</h3><ul>'+x.points.map(t=>'<li>'+linkify(t)+'</li>').join('')+'</ul>').join('');
  sources($('demandSources'), d.sources);
  $('audioNote').textContent=data.audiobooks_note||'';
  $('audioList').innerHTML=data.audiobooks.map(a=>{
    const links=(a.links||[]).map(l=>'<a class="btn" style="margin:4px 6px 4px 0" href="'+TTT.esc(l.url)+'" target="_blank" rel="noopener noreferrer">'+TTT.esc(l.label)+'</a>').join('');
    return '<div class="card" style="margin:10px 0"><h3>'+TTT.esc(a.title)+'</h3><div class="muted small">'+TTT.esc(a.by)+'</div><p>'+TTT.esc(a.why)+'</p>'+(a.audio?'<p class="small">Audio: '+TTT.esc(a.audio)+'</p>':'')+'<div>'+links+'</div></div>';
  }).join('');
  if(data.similar){
    $('similarHeading').textContent=data.similar.heading;
    $('similarList').innerHTML=data.similar.items.map(a=>'<div class="card" style="margin:10px 0"><h3>'+TTT.esc(a.title)+'</h3><div class="muted small">'+TTT.esc(a.by)+'</div><a class="btn" href="'+TTT.esc(a.url)+'" target="_blank" rel="noopener noreferrer">Open page ↗</a></div>').join('');
  }
});
