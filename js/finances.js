/* Private Finances (v5). Amounts and practice numbers live only in this browser's localStorage. No network. */
(function(){
  const K='ttt_finances_splits', KD='ttt_finances_deal';
  const num=v=>{ const n=parseFloat(v); return isFinite(n)&&n>=0?n:0; };
  const aud=n=>'$'+n.toLocaleString('en-AU',{minimumFractionDigits:0,maximumFractionDigits:2});
  document.addEventListener('DOMContentLoaded', ()=>{
    document.querySelectorAll('#moneyPrivate').forEach(box=>{
      const g=id=>box.querySelector('#'+id);
      const fields=['mpCapital','mpSavings','mpInvest','mpSplit'];
      function summary(d){
        if(!d){ g('mpSummary').textContent=''; return; }
        g('mpSummary').textContent='Saved: keep capital '+aud(d.capital)+' safe · '+aud(d.savings)+' to savings and '+aud(d.invest)+' to invest each time · '+d.split+'% of returns to savings.';
      }
      const saved=TTT.store.get(K,null);
      if(saved){ g('mpCapital').value=saved.capital; g('mpSavings').value=saved.savings; g('mpInvest').value=saved.invest; g('mpSplit').value=saved.split; summary(saved); }
      g('mpSave').addEventListener('click', ()=>{
        const d={capital:num(g('mpCapital').value), savings:num(g('mpSavings').value), invest:num(g('mpInvest').value), split:Math.min(100,num(g('mpSplit').value))};
        TTT.store.set(K,d); summary(d); g('mpStatus').textContent='Saved on this device only.';
      });
      g('mpClear').addEventListener('click', ()=>{
        try{ localStorage.removeItem(K); }catch(e){}
        fields.forEach(f=>g(f).value=''); summary(null); g('mpStatus').textContent='Cleared.';
      });
    });
    document.querySelectorAll('#dealCalc').forEach(box=>{
      const g=id=>box.querySelector('#'+id);
      function show(buy,fix,sell){
        const out=buy+fix, profit=sell-out;
        const restored=Math.min(sell,out), returns=Math.max(0,profit);
        const lines=[
          'Capital out: you spend '+aud(out)+' ('+aud(buy)+' for the car + '+aud(fix)+' fixing it).',
          'Sale proceeds in: '+aud(sell)+' comes back when it sells.',
          'Capital restored first: '+aud(restored)+' of the sale goes back to your capital.',
          profit>=0 ? 'Profit / returns kept separate: '+aud(returns)+'.' : 'No profit this time: the sale is '+aud(-profit)+' short of your capital. The capital rule says do not spend into the capital.'
        ];
        g('dcOut').innerHTML=lines.map(t=>'<li>'+TTT.esc(t)+'</li>').join('');
      }
      const prev=TTT.store.get(KD,null);
      if(prev){ g('dcBuy').value=prev.buy; g('dcFix').value=prev.fix; g('dcSell').value=prev.sell; show(prev.buy,prev.fix,prev.sell); }
      g('dcGo').addEventListener('click', ()=>{
        const d={buy:num(g('dcBuy').value), fix:num(g('dcFix').value), sell:num(g('dcSell').value)};
        TTT.store.set(KD,d); show(d.buy,d.fix,d.sell);
      });
    });
  });
})();
