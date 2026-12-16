(() => {
 'use strict';
 const slide=document.querySelector('#s05');
 if(!slide)return;
 const buttons=[...slide.querySelectorAll('button[data-dist]')],panels=[...slide.querySelectorAll('[data-dist-panel]')];
 function select(key){
  if(!panels.some(p=>p.dataset.distPanel===key))return;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.dist===key)));
  panels.forEach(p=>{
   const show=p.dataset.distPanel===key;
   p.hidden=!show;p.classList.remove('dist-enter');
   if(show){p.getBoundingClientRect();p.classList.add('dist-enter')}
  });
  const detail=slide.querySelector('.dist-detail');if(detail)detail.scrollTop=0;
 }
 buttons.forEach(b=>b.addEventListener('click',()=>select(b.dataset.dist)));
})();
