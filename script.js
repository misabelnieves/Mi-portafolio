const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));}document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());

// Efectos de entrada discretos y accesibles
document.documentElement.classList.add('js');
const revealItems=document.querySelectorAll('.section,.visual-photo,.activity-tile,.course-group,.experience');
if('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.08});
  revealItems.forEach(el=>{el.classList.add('reveal');observer.observe(el)});
}
