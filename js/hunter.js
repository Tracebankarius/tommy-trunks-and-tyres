/* Car Hunter prototype: wishlist, manual/paste logging, scoring, compare, deal calculator. Local only, no scraping. */
(function(){
const WKEY='ttt_hunter_wishlist', CKEY='ttt_hunter_cars';
const FAULTS=['Dents / scratches','Needs tyres','Brakes','Battery','Air con','Suspension','Windscreen / glass','Service due','Warning lights','Small mechanical','Interior / trim','Not running'];
const SOURCES=['Marketplace','Gumtree','Carsales','Auction','Other'];

// ---------- paste parsing ----------
function parseListing(text){
  const t=String(text||''); const out={};
  const price=t.match(/\$\s?([0-9]{1,3}(?:,[0-9]{3})+|[0-9]{3,7})(?:\.\d{2})?/);
  if(price) out.price=parseInt(price[1].replace(/,/g,''),10);
  const yr=t.match(/\b(19[5-9][0-9]|20[0-3][0-9])\b/);
  if(yr) out.year=parseInt(yr[1],10);
  const km=t.match(/\b([0-9]{1,3}(?:,[0-9]{3})+|[0-9]{2,6})\s*(?:km|kms|kilometres|kilometers)\b/i);
  if(km) out.km=parseInt(km[1].replace(/,/g,''),10);
  const lines=t.split(/\n/).map(s=>s.trim()).filter(Boolean);
  let title=lines.find(l=>yr && l.includes(String(out.year)) && !/^\$/.test(l)) || lines.find(l=>!/^\$/.test(l));
  if(title) out.title=title.slice(0,80);
  const loc=t.match(/\b([A-Z][a-z]+(?: [A-Z][a-z]+)*),?\s+(QLD|NSW|VIC|SA|WA|TAS|NT|ACT)\b/);
  if(loc) out.suburb=loc[1]+' '+loc[2];
  const src=SOURCES.find(s=>s!=='Other' && new RegExp(s,'i').test(t)); if(src) out.source=src;
  return out;
}

// ---------- scoring (0-100) against wishlist ----------
function scoreCar(car, w){
  w=w||{}; const parts=[]; let total=0, max=0;
  const want=(w.makeModel||'').toLowerCase().split(/[\s,\/]+/).filter(x=>x.length>1);
  if(want.length){
    max+=35; const hay=((car.title||'')+' '+(car.makeModel||'')).toLowerCase();
    const hits=want.filter(x=>hay.includes(x)).length; const pts=Math.round(35*hits/want.length);
    total+=pts; parts.push(hits===want.length?'Matches make/model':hits?'Partly matches make/model':'Different make/model');
  }
  const p=TTT.num(car.price);
  if(w.maxPrice||w.minPrice){
    max+=30; const lo=TTT.num(w.minPrice), hi=TTT.num(w.maxPrice);
    if(!p){ parts.push('No price logged'); }
    else if((!lo||p>=lo) && (!hi||p<=hi)){ total+=30; parts.push('Price in range'); }
    else if(hi && p<=hi*1.1){ total+=15; parts.push('Price just above range'); }
    else if(lo && p<lo){ total+=20; parts.push('Price below range'); }
    else parts.push('Price outside range');
  }
  const fixable=(w.faults||[]).map(f=>f.toLowerCase());
  const carFaults=(car.faults||[]);
  if(carFaults.length){
    max+=25; const bad=carFaults.filter(f=>!fixable.includes(f.toLowerCase()));
    if(!bad.length){ total+=25; parts.push('All faults are ones you can fix'); }
    else { const pts=Math.max(0,25-Math.round(25*bad.length/carFaults.length)); total+=pts; parts.push('Faults you didn\'t list as fixable: '+bad.join(', ')); }
  } else if(fixable.length){ max+=25; total+=25; parts.push('No faults noted'); }
  if(w.suburb){
    max+=10; const a=(car.suburb||'').toLowerCase(), b=w.suburb.toLowerCase().trim();
    if(a && b && (a.includes(b)||b.includes(a.split(' ')[0]))){ total+=10; parts.push('In your suburb'); } else parts.push('Suburb not matched (check distance yourself)');
  }
  const score=max?Math.round(100*total/max):null;
  return {score, parts};
}

// ---------- deal calculator ----------
const FEE_FIELDS=['feeRego','feeSafety','feeTransfer','feeAds','feeOther'];
function calcDeal(v){
  const buy=TTT.num(v.buy), repairs=TTT.num(v.repairs);
  const fees=FEE_FIELDS.reduce((s,k)=>s+TTT.num(v[k]),0);
  const sale=TTT.num(v.sale);
  const totalCost=buy+repairs+fees;
  const profit=sale-totalCost;
  const margin=sale>0 ? profit/sale*100 : null;          // profit as % of sale price
  const roi=totalCost>0 ? profit/totalCost*100 : null;    // profit as % of money put in
  return {buy, repairs, fees, sale, totalCost, profit, margin, roi};
}

window.Hunter={parseListing, scoreCar, calcDeal, FAULTS, SOURCES};

// ---------- UI ----------
document.addEventListener('DOMContentLoaded', ()=>{
  if(document.body.dataset.page!=='hunter') return;
  if(!TTT.guard()) return;
  let wishlist=TTT.store.get(WKEY,{makeModel:'',minPrice:'',maxPrice:'',faults:[],suburb:'',radius:''});
  let cars=TTT.store.get(CKEY,[]);
  const $=id=>document.getElementById(id);

  function chips(container, selected, name){
    container.innerHTML='';
    FAULTS.forEach(f=>{
      const l=document.createElement('label'); const i=document.createElement('input'); i.type='checkbox'; i.value=f; i.name=name; i.checked=selected.includes(f);
      l.append(i, document.createTextNode(f)); container.appendChild(l);
    });
  }
  const checked=c=>Array.from(c.querySelectorAll('input:checked')).map(i=>i.value);

  function fillWishlist(){
    $('wMake').value=wishlist.makeModel||''; $('wMin').value=wishlist.minPrice||''; $('wMax').value=wishlist.maxPrice||'';
    $('wSuburb').value=wishlist.suburb||''; $('wRadius').value=wishlist.radius||'';
    chips($('wFaults'), wishlist.faults||[], 'wfault');
  }
  fillWishlist();
  $('wishlistForm').addEventListener('submit', e=>{
    e.preventDefault();
    wishlist={makeModel:$('wMake').value.trim(), minPrice:$('wMin').value.trim(), maxPrice:$('wMax').value.trim(), faults:checked($('wFaults')), suburb:$('wSuburb').value.trim(), radius:$('wRadius').value.trim()};
    TTT.store.set(WKEY,wishlist); renderCars(); TTT.toast('Wishlist saved');
  });

  chips($('cFaults'), [], 'cfault');
  let editingId=null;
  $('parseBtn').addEventListener('click', ()=>{
    const r=parseListing($('pasteText').value); const found=[];
    if(r.title){$('cTitle').value=r.title; found.push('title');}
    if(r.price){$('cPrice').value=r.price; found.push('price');}
    if(r.year){$('cYear').value=r.year; found.push('year');}
    if(r.km){$('cKm').value=r.km; found.push('km');}
    if(r.suburb){$('cSuburb').value=r.suburb; found.push('suburb');}
    if(r.source){$('cSource').value=r.source; found.push('source');}
    if(!$('cNotes').value) $('cNotes').value=$('pasteText').value.trim().slice(0,500);
    $('parseResult').textContent=found.length?'Filled in: '+found.join(', ')+'. Check them before saving.':'Couldn\'t find details — fill the boxes in by hand.';
  });

  function readCarForm(){
    return {title:$('cTitle').value.trim(), price:$('cPrice').value.trim(), year:$('cYear').value.trim(), km:$('cKm').value.trim(),
      source:$('cSource').value, suburb:$('cSuburb').value.trim(), link:$('cLink').value.trim(), faults:checked($('cFaults')), notes:$('cNotes').value.trim(),
      repairs:$('cRepairs').value.trim(), sale:$('cSale').value.trim()};
  }
  function clearCarForm(){ $('carForm').reset(); chips($('cFaults'), [], 'cfault'); editingId=null; $('saveCar').textContent='Save car'; $('cancelEdit').classList.add('hidden'); $('parseResult').textContent=''; }
  $('carForm').addEventListener('submit', e=>{
    e.preventDefault(); const c=readCarForm();
    if(!c.title){ TTT.toast('Add a car name or title first'); return; }
    if(editingId){ const i=cars.findIndex(x=>x.id===editingId); if(i>=0) cars[i]={...cars[i],...c}; }
    else cars.push({...c, id:'c'+Date.now()+Math.random().toString(36).slice(2,6), added:new Date().toISOString()});
    TTT.store.set(CKEY,cars); clearCarForm(); renderCars(); TTT.toast('Car saved');
  });
  $('cancelEdit').addEventListener('click', clearCarForm);

  function dealFor(c){ return calcDeal({buy:c.price, repairs:c.repairs, sale:c.sale}); }

  function renderCars(){
    const box=$('carList'); box.innerHTML='';
    $('carCount').textContent=cars.length? cars.length+' car'+(cars.length>1?'s':'')+' logged' : '';
    if(!cars.length){ box.innerHTML='<div class="card"><p class="muted">No cars logged yet. Paste a listing above or type one in, then tap <strong>Save car</strong>.</p></div>'; renderCompare(); return; }
    const withScore=cars.map(c=>({c, s:scoreCar(c,wishlist)}));
    const sort=$('sortBy').value;
    withScore.sort((a,b)=> sort==='score' ? (b.s.score??-1)-(a.s.score??-1) : sort==='price' ? TTT.num(a.c.price)-TTT.num(b.c.price) : new Date(b.c.added)-new Date(a.c.added));
    withScore.forEach(({c,s})=>{
      const d=document.createElement('article'); d.className='card car';
      const cls=s.score==null?'s-mid':s.score>=70?'s-good':s.score>=40?'s-mid':'s-low';
      const deal=dealFor(c);
      const profitHtml = (c.sale||c.repairs) ? '<div>Est. profit before fees: <strong class="'+(deal.profit>=0?'profit-pos':'profit-neg')+'">'+TTT.money(deal.profit)+'</strong></div>' : '';
      d.innerHTML=
        '<div class="car-head"><div><h3>'+TTT.esc(c.title)+'</h3><div class="muted small">'+TTT.esc(c.source||'')+(c.suburb?' · '+TTT.esc(c.suburb):'')+' · added '+new Date(c.added).toLocaleDateString('en-AU')+'</div></div>'+
          '<div class="score '+cls+'" title="Match score out of 100">'+(s.score==null?'–':s.score)+'</div></div>'+
        '<div><span class="tag">'+TTT.money(TTT.num(c.price))+'</span>'+(c.year?'<span class="tag">'+TTT.esc(c.year)+'</span>':'')+(c.km?'<span class="tag">'+Number(c.km).toLocaleString('en-AU')+' km</span>':'')+(c.faults||[]).map(f=>'<span class="tag">'+TTT.esc(f)+'</span>').join('')+'</div>'+
        (s.parts.length?'<div class="small muted">'+TTT.esc(s.parts.join(' · '))+'</div>':'')+
        profitHtml+
        (c.notes?'<details><summary>Notes</summary><p class="small">'+TTT.esc(c.notes)+'</p></details>':'')+
        (c.link?'<a href="'+TTT.esc(c.link)+'" target="_blank" rel="noopener noreferrer">Open listing ↗</a>':'')+
        '<label class="row" style="font-weight:600"><input type="checkbox" data-compare="'+c.id+'" style="width:24px;height:24px;min-height:0"> Compare this car</label>'+
        '<div class="row"><button type="button" class="btn" data-edit="'+c.id+'">Edit</button><button type="button" class="btn" data-calc="'+c.id+'">Use in calculator</button><button type="button" class="btn danger" data-del="'+c.id+'">Delete</button></div>';
      box.appendChild(d);
    });
    box.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>{ if(confirm('Delete this car from your list?')){ cars=cars.filter(c=>c.id!==b.dataset.del); TTT.store.set(CKEY,cars); renderCars(); } }));
    box.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>{
      const c=cars.find(x=>x.id===b.dataset.edit); if(!c) return; editingId=c.id;
      $('cTitle').value=c.title||''; $('cPrice').value=c.price||''; $('cYear').value=c.year||''; $('cKm').value=c.km||''; $('cSource').value=c.source||'Marketplace';
      $('cSuburb').value=c.suburb||''; $('cLink').value=c.link||''; $('cNotes').value=c.notes||''; $('cRepairs').value=c.repairs||''; $('cSale').value=c.sale||'';
      chips($('cFaults'), c.faults||[], 'cfault'); $('saveCar').textContent='Update car'; $('cancelEdit').classList.remove('hidden');
      $('carForm').scrollIntoView({behavior:'smooth'});
    }));
    box.querySelectorAll('[data-calc]').forEach(b=>b.addEventListener('click',()=>{
      const c=cars.find(x=>x.id===b.dataset.calc); if(!c) return;
      $('dBuy').value=c.price||''; $('dRepairs').value=c.repairs||''; $('dSale').value=c.sale||''; updateCalc();
      $('calculator').scrollIntoView({behavior:'smooth'});
    }));
    box.querySelectorAll('[data-compare]').forEach(b=>b.addEventListener('change',renderCompare));
    renderCompare();
  }

  function renderCompare(){
    const ids=Array.from(document.querySelectorAll('[data-compare]:checked')).map(x=>x.dataset.compare);
    const sel=cars.filter(c=>ids.includes(c.id)); const out=$('compareOut');
    if(sel.length<2){ out.innerHTML='<p class="note">Tick <strong>Compare this car</strong> on two or more cars to see them side by side.</p>'; return; }
    const rows=[['Price',c=>TTT.money(TTT.num(c.price))],['Year',c=>TTT.esc(c.year||'—')],['Km',c=>c.km?Number(c.km).toLocaleString('en-AU'):'—'],['Source',c=>TTT.esc(c.source||'—')],['Suburb',c=>TTT.esc(c.suburb||'—')],
      ['Faults',c=>TTT.esc((c.faults||[]).join(', ')||'None noted')],['Match score',c=>{const s=scoreCar(c,wishlist).score; return s==null?'—':s+'/100';}],
      ['Est. profit before fees',c=>(c.sale||c.repairs)?TTT.money(dealFor(c).profit):'—']];
    out.innerHTML='<div class="tablewrap"><table><thead><tr><th></th>'+sel.map(c=>'<th>'+TTT.esc(c.title)+'</th>').join('')+'</tr></thead><tbody>'+
      rows.map(r=>'<tr><th>'+r[0]+'</th>'+sel.map(c=>'<td>'+r[1](c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  $('sortBy').addEventListener('change', renderCars);

  function readCalc(){ const v={buy:$('dBuy').value, repairs:$('dRepairs').value, sale:$('dSale').value}; FEE_FIELDS.forEach(k=>v[k]=$(k).value); return v; }
  function pct(x){ return x==null?'—':(x<0?'−':'')+Math.abs(x).toFixed(1)+'%'; }
  function updateCalc(){
    const r=calcDeal(readCalc());
    $('rCost').textContent=TTT.money(r.totalCost); $('rFees').textContent=TTT.money(r.fees); $('rSale').textContent=TTT.money(r.sale);
    $('rProfit').textContent=TTT.money(r.profit); $('rProfit').className='big-number '+(r.profit>=0?'profit-pos':'profit-neg');
    $('rMargin').textContent=pct(r.margin); $('rRoi').textContent=pct(r.roi);
    $('rVerdict').textContent = !r.sale ? 'Enter an expected sale price to see the profit.' : r.profit>0 ? 'Looks like a profit of '+TTT.money(r.profit)+' if it sells for '+TTT.money(r.sale)+'.' : r.profit===0 ? 'Break-even — no profit, no loss.' : 'This would lose '+TTT.money(Math.abs(r.profit))+'.';
  }
  $('calcForm').addEventListener('input', updateCalc);
  $('calcForm').addEventListener('submit', e=>e.preventDefault());
  $('calcClear').addEventListener('click', ()=>{ $('calcForm').reset(); updateCalc(); });
  updateCalc();

  $('exportBtn').addEventListener('click', ()=>{
    const blob=new Blob([JSON.stringify({app:'tommy-trunks-car-hunter', version:1, exported:new Date().toISOString(), wishlist, cars},null,2)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='car-hunter-backup-'+new Date().toISOString().slice(0,10)+'.json'; document.body.appendChild(a); a.click(); a.remove();
    TTT.toast('Backup downloaded');
  });
  $('importFile').addEventListener('change', async e=>{
    const f=e.target.files[0]; if(!f) return;
    try{ const data=JSON.parse(await f.text());
      if(!data || !Array.isArray(data.cars)) throw new Error('bad');
      if(!confirm('Replace your current wishlist and car list with this backup?')) return;
      cars=data.cars; wishlist=data.wishlist||wishlist; TTT.store.set(CKEY,cars); TTT.store.set(WKEY,wishlist); fillWishlist(); renderCars(); TTT.toast('Backup loaded');
    }catch(err){ alert('That file isn\'t a Car Hunter backup.'); }
    e.target.value='';
  });

  renderCars();
});
})();
