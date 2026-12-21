/* Step by Step: renders one section per platform from content/setup.json. */
document.addEventListener('DOMContentLoaded', async ()=>{
  if(!TTT.guard()) return;
  const data=await TTT.loadJSON('content/setup.json');
  const box=document.getElementById('platforms');
  if(!data){ box.innerHTML='<p class="note">Couldn\'t load content/setup.json. Open the site through a local web server (see README).</p>'; return; }
  function linkify(t){ return TTT.esc(t).replace(/(https?:\/\/[^\s<]+?)(?=[)\s,;]|$)/g,'<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>'); }
  document.getElementById('platformJump').innerHTML=data.platforms.map(p=>'<a class="btn" href="#'+p.id+'">'+TTT.esc(p.icon||'')+' '+TTT.esc(p.name)+'</a>').join('');
  box.innerHTML=data.platforms.map((p,i)=>'<section class="platform" id="'+p.id+'">'+
    '<header><h2>'+(i+1)+'. '+TTT.esc(p.icon||'')+' '+TTT.esc(p.name)+(p.placeholder?' <span class="pill lk">'+TTT.esc(p.placeholder)+'</span>':'')+'</h2></header>'+
    '<div class="platform-body"><p>'+linkify(p.intro||'')+'</p>'+
    (p.link?'<p><a class="btn primary" href="'+TTT.esc(p.link.href)+'">'+TTT.esc(p.link.label)+'</a></p>':'')+
    ((p.steps&&p.steps.length)?'<ol>'+p.steps.map(s=>'<li>'+linkify(s)+'</li>').join('')+'</ol>':'')+
    ((p.sources&&p.sources.length)?'<details><summary>Sources ('+p.sources.length+')</summary><ul class="sources">'+p.sources.map(s=>'<li>'+linkify(s)+'</li>').join('')+'</ul></details>':'')+
    '</div></section>').join('');
});
