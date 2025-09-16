// Simple client-side behaviors for demo
document.addEventListener('DOMContentLoaded', ()=> {
  const themeBtn = document.getElementById('themeBtn');
  const lang = document.getElementById('lang');
  const note = document.getElementById('note');
  const notesList = document.getElementById('notesList');
  const saveNote = document.getElementById('saveNote');
  const assistantRun = document.getElementById('assistantRun');
  const assistantInput = document.getElementById('assistantInput');
  const assistantOutput = document.getElementById('assistantOutput');

  // Theme
  themeBtn.addEventListener('click', ()=> {
    const t = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
  });

  // Notes (localStorage)
  function renderNotes(){
    const arr = JSON.parse(localStorage.getItem('sr_notes')||'[]');
    notesList.innerHTML = '';
    arr.forEach((n,i)=> {
      const li = document.createElement('li');
      li.textContent = n;
      notesList.appendChild(li);
    });
  }
  saveNote.addEventListener('click', ()=> {
    const arr = JSON.parse(localStorage.getItem('sr_notes')||'[]');
    if(note.value.trim()==='') return alert('اكتب ملاحظة');
    arr.unshift(note.value.trim());
    localStorage.setItem('sr_notes', JSON.stringify(arr.slice(0,50)));
    note.value='';
    renderNotes();
  });
  renderNotes();

  // Assistant (mock) - simple summarizer (very small)
  assistantRun.addEventListener('click', ()=> {
    const text = assistantInput.value.trim();
    if(!text) return alert('الصق نص الدرس أولاً');
    // naive summary: take first 3 sentences (split by . or ! or ?)
    const parts = text.split(/[\.\?\!]\s*/).filter(Boolean);
    const summary = parts.slice(0,3).join('. ') + (parts.length>3 ? '...' : '');
    assistantOutput.textContent = 'تلخيص تجريبي:\n' + summary + '\n\nمخطط ذهني (نقاط):\n' + parts.slice(0,5).map((p,i)=> '- '+p.trim()).join('\\n');
  });

  // language switcher: minimal labels
  lang.addEventListener('change', ()=> {
    const v = lang.value;
    if(v==='ar'){ document.documentElement.lang='ar'; document.body.dir='rtl'; }
    else { document.documentElement.lang='en'; document.body.dir='ltr'; }
  });
});
