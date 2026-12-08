/* v19: layout upgrade. Service pillars with a sticky index, and section reveal. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Homepage services: sticky list on the left, service rows on the right */
const g=$('.sv8 .sc8-g');
if(g&&!g.closest('.sv9')){
  const cards=$$('.sc8',g);
  const box=document.createElement('div');box.className='sv9';
  const nav=document.createElement('nav');nav.className='sv9-nav';nav.setAttribute('aria-label','Services');
  nav.innerHTML='<span class="sv9-cap">Our services</span><ol>'+cards.map((c,i)=>{
    c.id=c.id||'svc-'+(i+1);
    const t=$('h3',c).textContent;
    return `<li><a href="#${c.id}" data-i="${i}"><span>${String(i+1).padStart(2,'0')}</span>${t}</a></li>`}).join('')+'</ol><a class="btn p" href="services.html">All services</a>';
  g.before(box);box.append(nav,g);
  const links=$$('a[data-i]',nav);
  const set=i=>links.forEach((l,j)=>l.classList.toggle('on',i===j));set(0);
  links.forEach(l=>l.addEventListener('click',e=>{e.preventDefault();cards[+l.dataset.i].scrollIntoView({behavior:rm?'auto':'smooth',block:'center'})}));
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)set(cards.indexOf(e.target))}),{rootMargin:'-45% 0px -50% 0px'});
    cards.forEach(c=>io.observe(c));
  }
}

/* Soft rise for section intros and key blocks */
const items=$$('.s8-head,.ed9,.q8 blockquote,.cmp9-t,.f9-top,.band .wrap>h2,.sv9-nav,.sc8,.kpi-g>div');
if(!rm&&'IntersectionObserver' in window){
  items.forEach(el=>el.classList.add('rise'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in9');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  items.forEach(el=>io.observe(el));
}
})();
/* hero live feed: new orders come in on a loop */
(()=>{const f=document.querySelector('.hl-feed');if(!f||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const D=[["#p-jar","New order · Skincare store","Night cream · £26.00"],["#p-jacket","Sold on Vinted · Vintage reseller","Denim jacket · £38.00"],["#p-head","New order · Audio store","Studio headphones · £129.00"],["#p-vase","Sold on Depop · Homeware reseller","Studio vase · £32.00"],["#p-bottle","New order · Skincare store","Glow serum · £32.00"],["#p-watch","Sold on eBay · Watch reseller","Steel diver watch · £185.00"],["#p-pouch","Subscription renewed","Coffee subscription · £18.00"]];
let i=0;setInterval(()=>{if(document.hidden)return;const d=D[i++%D.length];const t=f.firstElementChild.cloneNode(true);t.querySelector('use').setAttribute('href',d[0]);t.querySelector('b').textContent=d[1];t.querySelector('small').textContent=d[2];t.querySelector('em').textContent='now';
[...f.children].forEach((c,k)=>{const e=c.querySelector('em');if(e)e.textContent=['1m','3m','6m'][k]||'9m'});t.classList.add('new');f.prepend(t);while(f.children.length>3)f.lastElementChild.remove()},3200)})();
/* services jump bar: highlight the section in view and keep it visible in the bar */
(()=>{const j=document.querySelector('.jump');if(!j||!('IntersectionObserver' in window))return;
const links=[...j.querySelectorAll('a[href^="#"]')],map=new Map();links.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t)map.set(t,a)});
const set=a=>{links.forEach(l=>l.classList.toggle('on',l===a));if(a){const w=j.querySelector('.wrap'),r=a.offsetLeft-w.clientWidth/2+a.offsetWidth/2;w.scrollTo({left:r,behavior:'smooth'})}};
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)set(map.get(e.target))})},{rootMargin:'-45% 0px -50% 0px'});map.forEach((a,t)=>io.observe(t))})();
/* flowing reveal for sub-headings and lead text */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
const els=[...document.querySelectorAll('h3,.lead,.kicker,.k8,.h28-sub,.page-hero p')].filter(e=>!e.closest('.ui,.ph,form,nav,footer,.fab,.reveal,.rise,.rv8,.rv,.flow,.splitted,[aria-hidden="true"]')&&!e.matches('.rv,.reveal,.rise'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -5% 0px'});
els.forEach((e,i)=>{const r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0&&scrollY<5){e.classList.add('flow');e.style.transitionDelay=Math.min(i,4)*90+'ms';requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.add('in')))}else{e.classList.add('flow');io.observe(e)}})})();
