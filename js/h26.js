/* v26 hero: load-in and header colour over the light hero */
(()=>{const h=document.querySelector('.h26'),nav=document.querySelector('.nav');if(!h)return;
document.documentElement.classList.add('js26');
requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('in')));
setTimeout(()=>h.classList.add('in'),1500);
if(!nav)return;
const set=()=>{const open=document.querySelector('.links.open');nav.classList.toggle('lt26',!open&&scrollY<h.offsetHeight-nav.offsetHeight-10)};
addEventListener('scroll',set,{passive:true});addEventListener('resize',set);
const mb=document.querySelector('.menu');if(mb)mb.addEventListener('click',()=>setTimeout(set,0));set()})();
