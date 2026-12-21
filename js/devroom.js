/* Developer Room (v5). Local previews only on load. No network requests on load.
   Manual WebRTC offer/answer uses the browser only; no signaling server is contacted. */
(function(){
  const KQ='ttt_devroom_queue', KS='ttt_devroom_signal';
  let localStream=null, screenStream=null, pc=null;
  document.addEventListener('DOMContentLoaded', ()=>{
    const $=id=>document.getElementById(id);
    if(!$('devCall')) return;
    const status=t=>{ $('devMediaStatus').textContent=t; };
    const lv=$('localVideo');
    function setActive(on){ ['micBtn','videoBtn','stopBtn'].forEach(id=>$(id).disabled=!on); }
    function mediaError(e, what){
      if(!navigator.mediaDevices) return 'This browser cannot use the '+what+' here.';
      if(e && (e.name==='NotFoundError'||e.name==='DevicesNotFoundError')) return 'No '+what+' was found on this device. You can still use the Approval Queue below.';
      if(e && (e.name==='NotAllowedError'||e.name==='PermissionDeniedError')) return 'Permission for the '+what+' was not given. Allow it in the browser settings to use it.';
      return 'The '+what+' could not be started. You can still use the Approval Queue below.';
    }
    $('camBtn').addEventListener('click', async ()=>{
      if(!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia){ status('This browser cannot use the camera or microphone here.'); return; }
      try{
        localStream=await navigator.mediaDevices.getUserMedia({video:true,audio:true});
        lv.srcObject=localStream; setActive(true); status('Camera and microphone are on. This is a local preview.');
      }catch(e){ status(mediaError(e,'camera or microphone')); }
    });
    $('micBtn').addEventListener('click', ()=>{
      if(!localStream) return;
      const t=localStream.getAudioTracks()[0]; if(!t){ status('No microphone was found.'); return; }
      t.enabled=!t.enabled; $('micBtn').textContent=t.enabled?'Mute mic':'Unmute mic'; $('micBtn').setAttribute('aria-pressed', String(t.enabled));
      status(t.enabled?'Microphone is on.':'Microphone is muted.');
    });
    $('videoBtn').addEventListener('click', ()=>{
      if(!localStream) return;
      const t=localStream.getVideoTracks()[0]; if(!t){ status('No camera was found.'); return; }
      t.enabled=!t.enabled; $('videoBtn').textContent=t.enabled?'Turn camera off':'Turn camera on'; $('videoBtn').setAttribute('aria-pressed', String(t.enabled));
      status(t.enabled?'Camera is on.':'Camera is off.');
    });
    $('shareBtn').addEventListener('click', async ()=>{
      if(!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia){ status('Screen sharing is not available in this browser.'); return; }
      try{
        screenStream=await navigator.mediaDevices.getDisplayMedia({video:true});
        lv.srcObject=screenStream; $('stopBtn').disabled=false; status('Screen sharing preview is on.');
        const tr=screenStream.getVideoTracks()[0]; if(tr) tr.addEventListener('ended', ()=>{ stopAll(); });
      }catch(e){ status(e && e.name==='NotAllowedError' ? 'Screen sharing was cancelled.' : 'Screen sharing could not be started on this device.'); }
    });
    function stopAll(){
      [localStream,screenStream].forEach(s=>{ if(s) s.getTracks().forEach(t=>t.stop()); });
      localStream=null; screenStream=null; lv.srcObject=null; setActive(false); status('Everything is stopped.');
    }
    $('stopBtn').addEventListener('click', stopAll);

    const savedSignal=TTT.store.get(KS,'');
    if(savedSignal) $('signalUrl').value=savedSignal;
    $('signalSave').addEventListener('click', ()=>{
      TTT.store.set(KS, $('signalUrl').value.trim());
      $('signalStatus').textContent='Room link saved on this device. Nothing connects until both people join.';
    });

    function newPC(){
      if(pc) return pc;
      pc=new RTCPeerConnection(); // no STUN/TURN servers, so no outside requests
      const s=screenStream||localStream; if(s) s.getTracks().forEach(t=>pc.addTrack(t,s));
      pc.ontrack=ev=>{ $('remoteVideo').srcObject=ev.streams[0]; };
      return pc;
    }
    function waitIce(p){ return new Promise(res=>{ if(p.iceGatheringState==='complete') return res(); const t=setTimeout(res,2500); p.addEventListener('icegatheringstatechange',()=>{ if(p.iceGatheringState==='complete'){ clearTimeout(t); res(); } }); }); }
    $('makeOffer').addEventListener('click', async ()=>{
      try{ const p=newPC(); await p.setLocalDescription(await p.createOffer()); await waitIce(p); $('sdpOut').value=JSON.stringify(p.localDescription); $('sdpStatus').textContent='Offer ready. Copy the text above and send it to the other person.'; }
      catch(e){ $('sdpStatus').textContent='Could not make an offer in this browser.'; }
    });
    $('makeAnswer').addEventListener('click', async ()=>{
      try{ const p=newPC(); await p.setRemoteDescription(JSON.parse($('sdpIn').value)); await p.setLocalDescription(await p.createAnswer()); await waitIce(p); $('sdpOut').value=JSON.stringify(p.localDescription); $('sdpStatus').textContent='Answer ready. Copy the text above and send it back.'; }
      catch(e){ $('sdpStatus').textContent='That connection text could not be read. Ask for it to be copied again.'; }
    });
    $('useAnswer').addEventListener('click', async ()=>{
      try{ await pc.setRemoteDescription(JSON.parse($('sdpIn').value)); $('sdpStatus').textContent='Answer added. The two devices can now connect directly.'; }
      catch(e){ $('sdpStatus').textContent='That answer could not be read. Make an offer first, then paste the answer.'; }
    });

    // Approval Queue: suggestions are inert until Tommy approves or declines.
    function load(){ return TTT.store.get(KQ, []); }
    function save(q){ TTT.store.set(KQ, q); }
    function render(){
      const q=load();
      const pend=q.filter(x=>x.status==='pending'), hist=q.filter(x=>x.status!=='pending');
      $('queuePending').innerHTML = pend.length ? pend.map(x=>'<article class="card sugg" data-id="'+x.id+'"><h3>Suggested Change — Review &amp; Approve / Decline</h3><p>'+TTT.esc(x.text)+'</p><p class="note">Suggested by Mr Trace Robbinicus dé Bankarius · waiting for Tommy\'s sign-off · does nothing until approved</p><div class="row plug-buttons"><button type="button" class="btn primary" data-approve="'+x.id+'">Approve</button><button type="button" class="btn" data-decline="'+x.id+'">Decline</button></div></article>').join('') : '<p class="note">No suggestions waiting.</p>';
      $('queueHistory').innerHTML = hist.length ? '<ul class="sugg-history">'+hist.map(x=>'<li><strong>'+(x.status==='approved'?'Approved':'Declined')+'</strong> by Tommy: '+TTT.esc(x.text)+'</li>').join('')+'</ul>' : '<p class="note">No approved or declined suggestions yet.</p>';
    }
    $('suggAdd').addEventListener('click', ()=>{
      const t=$('suggText').value.trim();
      if(!t){ $('suggStatus').textContent='Write the suggested change first.'; return; }
      const q=load(); q.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6), text:t, status:'pending', by:'Mr Trace Robbinicus dé Bankarius', at:new Date().toISOString()});
      save(q); $('suggText').value=''; $('suggStatus').textContent='Added to the Approval Queue. It waits until Tommy approves or declines it.'; render();
    });
    $('queuePending').addEventListener('click', ev=>{
      const b=ev.target.closest('button'); if(!b) return;
      const id=b.getAttribute('data-approve')||b.getAttribute('data-decline'); if(!id) return;
      const q=load(); const it=q.find(x=>x.id===id); if(!it) return;
      it.status=b.hasAttribute('data-approve')?'approved':'declined'; it.decidedAt=new Date().toISOString();
      save(q); render();
    });
    render();
  });
})();
