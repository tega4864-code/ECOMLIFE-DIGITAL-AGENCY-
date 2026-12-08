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
/* v36 flowing text reveal: whole elements only (no word splitting), starts after fonts load, no layout shift */
(()=>{const H=document.documentElement;const S='h1,h2,h3,.big,.big2,.lead,.kicker,.k8';
const all=[...document.querySelectorAll(S)].filter(e=>!e.closest('.h28,.ui'));
const show=e=>e.classList.add('tx-in');
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){all.forEach(show);H.classList.remove('js-tx');return}
const io=new IntersectionObserver(es=>{let k=0;es.forEach(e=>{if(e.isIntersecting){e.target.style.transitionDelay=Math.min(k++,4)*90+'ms';show(e.target);io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -4% 0px'});
let go=false;const start=()=>{if(go)return;go=true;all.forEach(e=>io.observe(e))};
const sweep=()=>{if(!go)return;const vh=innerHeight;all.forEach(e=>{if(!e.classList.contains('tx-in')&&e.getBoundingClientRect().top<vh*.96){show(e);io.unobserve(e)}})};let tk=0;addEventListener('scroll',()=>{if(!tk){tk=requestAnimationFrame(()=>{tk=0;sweep()})}},{passive:true});(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(start);setTimeout(start,1200)})();

/* Discord username: copy on tap */
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;const v=b.dataset.copy;
const done=()=>{let t=document.querySelector('.copied-tip');if(!t){t=document.createElement('div');t.className='copied-tip';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent='Discord username "'+v+'" copied';clearTimeout(t._h);t._h=setTimeout(()=>t.remove(),2200)};
if(navigator.clipboard)navigator.clipboard.writeText(v).then(done,done);else done()});
