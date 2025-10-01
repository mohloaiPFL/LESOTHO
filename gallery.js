document.addEventListener('DOMContentLoaded',()=>{
  const imgs=[...document.querySelectorAll('#grid img')];
  document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{
    const f=b.dataset.filter; imgs.forEach(i=>i.parentElement.style.display=(f==='all'||i.dataset.cat===f)?'':'none');
  });
  const lb=document.getElementById('lb'), lbimg=document.getElementById('lbimg'), lbcap=document.getElementById('lbcap');

  
  imgs.forEach(i=>i.onclick=()=>{lbimg.src=i.src; lbcap.textContent=i.alt||''; lb.classList.remove('hidden');});
  document.getElementById('lbx').onclick=()=>lb.classList.add('hidden');
  document.getElementById('lbbg').onclick=()=>lb.classList.add('hidden');
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') lb.classList.add('hidden'); });
});
