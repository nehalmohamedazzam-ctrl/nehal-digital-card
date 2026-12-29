'use strict';
document.documentElement.classList.add('js');
const toggle=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#site-nav');
if(toggle&&navigation){
  const close=()=>{toggle.setAttribute('aria-expanded','false');navigation.classList.remove('is-open');toggle.textContent='Menu';};
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));navigation.classList.toggle('is-open',open);toggle.textContent=open?'Close':'Menu';});
  navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){close();toggle.focus();}});
  const desktop=window.matchMedia('(min-width:1001px)');
  desktop.addEventListener('change',()=>{if(desktop.matches)close();});
}
