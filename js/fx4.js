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
