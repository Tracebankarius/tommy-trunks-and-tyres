/* Thinking Space: notes pad with search, delete + undo. localStorage only. */
document.addEventListener('DOMContentLoaded', ()=>{
  if(!TTT.guard()) return;
  const $=id=>document.getElementById(id);
  const KEY='ttt_thinking_notes';
  let notes=TTT.store.get(KEY,[]); if(!Array.isArray(notes)) notes=[];
  let editingId=null, deleted=null, undoTimer=null;

  function fmt(iso){ try{ return new Date(iso).toLocaleString('en-AU',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'}); }catch(e){ return iso; } }
  function save(){ TTT.store.set(KEY,notes); }

  function render(){
    const q=$('noteSearch').value.trim().toLowerCase();
    const list=notes.filter(n=>!q || (n.title+' '+n.body).toLowerCase().includes(q)).sort((a,b)=>new Date(b.updated)-new Date(a.updated));
    $('noteCount').textContent = notes.length ? (q ? list.length+' of '+notes.length+' notes match' : notes.length+' note'+(notes.length>1?'s':'')) : '';
    const box=$('notesList');
    if(!notes.length){ box.innerHTML='<div class="card"><p class="muted">No notes yet. Write your first one above and tap <strong>Save note</strong>.</p></div>'; return; }
    if(!list.length){ box.innerHTML='<div class="card"><p class="muted">No notes match "'+TTT.esc(q)+'".</p></div>'; return; }
    box.innerHTML=list.map(n=>'<article class="card note-card" data-id="'+n.id+'"><h3>'+TTT.esc(n.title||'(no title)')+'</h3>'+
      '<div class="muted small">'+fmt(n.updated)+(n.updated!==n.created?' · edited':'')+'</div>'+
      (n.body?'<p class="body" style="margin-top:6px">'+TTT.esc(n.body)+'</p>':'')+
      '<div class="row"><button type="button" class="btn" data-edit="'+n.id+'">Edit</button><button type="button" class="btn danger" data-del="'+n.id+'">Delete</button></div></article>').join('');
    box.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>{
      const n=notes.find(x=>x.id===b.dataset.edit); if(!n) return;
      editingId=n.id; $('nTitle').value=n.title; $('nBody').value=n.body; $('editorTitle').textContent='Edit note'; $('saveNote').textContent='Update note'; $('cancelNote').classList.remove('hidden');
      $('noteEditor').scrollIntoView({behavior:'smooth'});
    }));
    box.querySelectorAll('[data-del]').forEach(b=>b.addEventListener('click',()=>{
      const i=notes.findIndex(x=>x.id===b.dataset.del); if(i<0) return;
      deleted={note:notes[i], index:i}; notes.splice(i,1); save(); render();
      if(editingId===deleted.note.id) resetForm();
      showUndo();
    }));
  }
  function showUndo(){
    $('undoBar').classList.remove('hidden');
    clearTimeout(undoTimer); undoTimer=setTimeout(()=>{ $('undoBar').classList.add('hidden'); deleted=null; }, 8000);
  }
  $('undoBtn').addEventListener('click', ()=>{
    if(!deleted) return;
    notes.splice(Math.min(deleted.index, notes.length), 0, deleted.note); deleted=null; save(); render();
    $('undoBar').classList.add('hidden'); clearTimeout(undoTimer); TTT.toast('Note restored');
  });
  function resetForm(){ $('noteForm').reset(); editingId=null; $('editorTitle').textContent='New note'; $('saveNote').textContent='Save note'; $('cancelNote').classList.add('hidden'); }
  $('cancelNote').addEventListener('click', resetForm);
  $('noteForm').addEventListener('submit', e=>{
    e.preventDefault();
    const title=$('nTitle').value.trim(), body=$('nBody').value.trim();
    if(!title && !body){ TTT.toast('Write a title or a note first'); return; }
    const now=new Date().toISOString();
    if(editingId){ const n=notes.find(x=>x.id===editingId); if(n){ n.title=title; n.body=body; n.updated=now; } }
    else notes.push({id:'n'+Date.now()+Math.random().toString(36).slice(2,6), title, body, created:now, updated:now});
    save(); resetForm(); render(); TTT.toast('Note saved on this phone');
  });
  $('noteSearch').addEventListener('input', render);
  render();
});
