window.go=function(id,idx){
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('screen-'+id).classList.add('active');
  document.querySelectorAll('.nav-item')[idx].classList.add('active');
  document.getElementById('mainWrap').scrollTop=0;
  // replay entry animations
  document.getElementById('screen-'+id).querySelectorAll('.a1,.a2,.a3,.a4,.a5,.a6').forEach(el=>{
    el.style.animation='none';void el.offsetHeight;el.style.animation='';
  });
}

window.toggleDay=function(hdr){
  const card=hdr.closest('.day-card');
  const was=card.classList.contains('open');
  document.querySelectorAll('.day-card').forEach(c=>c.classList.remove('open'));
  if(!was) card.classList.add('open');
}

window.toggleLoc=function(btn){
  btn.classList.toggle('open');
  btn.nextElementSibling.classList.toggle('open');
}

window.toggleCS=function(hdr){
  hdr.classList.toggle('open');
  const p=hdr.nextElementSibling;
  if(p&&p.classList.contains('cs-panel')) p.classList.toggle('open');
}

window.filterPicks=function(tab,cat){
  document.querySelectorAll('.ftab').forEach(t=>t.classList.remove('active'));
  tab.classList.add('active');
  document.querySelectorAll('.nb-sec').forEach(s=>{
    s.style.display=(cat==='all'||s.dataset.cat===cat)?'':'none';
  });
}

window.toggleCheck=function(item){
  item.classList.toggle('done');
  const box=item.querySelector('.cl-box');
  box.classList.toggle('on');
  const total=document.querySelectorAll('.cl-item').length;
  const done=document.querySelectorAll('.cl-item.done').length;
  const el=document.getElementById('cl-counter');
  if(el) el.textContent=done+' of '+total+' items completed';
}

window.openSOS=function(){
  const o=document.getElementById('sosOverlay');
  o.style.animation='none';void o.offsetHeight;o.style.animation='';
  o.classList.add('active');
  document.body.style.overflow='hidden';
}
window.closeSOS=function(){
  document.getElementById('sosOverlay').classList.remove('active');
  document.body.style.overflow='';
}

// Map chips
document.querySelectorAll('.mchip').forEach(c=>{
  c.addEventListener('click',function(){
    document.querySelectorAll('.mchip').forEach(x=>x.classList.remove('active'));
    this.classList.add('active');
  });
});

// Ripple on interactive elements
const rStyle=document.createElement('style');
rStyle.textContent='@keyframes ripple{to{transform:scale(9);opacity:0}}';
document.head.appendChild(rStyle);
document.querySelectorAll('.qbtn,.day-hdr,.nb-item,.ev-row,.pick-card,.mstop,.cs-hdr,.cr,.sos-btn,.drv-card').forEach(el=>{
  el.addEventListener('touchstart',function(e){
    const r=document.createElement('span');
    const rect=this.getBoundingClientRect();
    const t=e.touches[0];
    r.style.cssText=`position:absolute;width:52px;height:52px;border-radius:50%;background:rgba(36,87,62,.1);pointer-events:none;transform:scale(0);animation:ripple .5s ease forwards;left:${t.clientX-rect.left-26}px;top:${t.clientY-rect.top-26}px;z-index:0;`;
    const pos=getComputedStyle(this).position;
    if(pos==='static') this.style.position='relative';
    this.appendChild(r);
    setTimeout(()=>r.remove(),500);
  },{passive:true});
});