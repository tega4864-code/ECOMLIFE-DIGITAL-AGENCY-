/* Homepage hero: dotted globe horizon with order routes (canvas 2D). Land outline: Natural Earth 1:110m (public domain). */
(()=>{const h=document.querySelector('.h28'),cv=h&&h.querySelector('.h28-cv');if(!cv)return;
const ctx=cv.getContext('2d');if(!ctx)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MW=720,MH=360,RLE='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';
const mask=new Uint8Array(MW*MH);{const b=atob(RLE);let i=0;for(let y=0;y<MH;y++){let x=0,c=0;while(x<MW){const r=b.charCodeAt(i++);if(c)mask.fill(1,y*MW+x,y*MW+x+r);x+=r;c^=1}}}
const isLand=(la,lo)=>{let y=((90-la)*2)|0,x=((lo+180)*2)|0;if(y<0)y=0;if(y>=MH)y=MH-1;x=((x%MW)+MW)%MW;return mask[y*MW+x]};
const rad=Math.PI/180,vec=(la,lo)=>[Math.cos(la*rad)*Math.cos(lo*rad),Math.sin(la*rad),Math.cos(la*rad)*Math.sin(lo*rad)];
const HUBS=[[40.7,-74],[34,-118.2],[43.7,-79.4],[19.4,-99.1],[51.5,-.1],[48.9,2.35],[52.5,13.4],[40.4,-3.7],[45.5,9.2],[6.5,3.4],[25.2,55.3],[41,29],[19,72.8],[22.5,114],[35.7,139.7],[37.6,127],[-23.5,-46.6],[1.35,103.8],[30,31.2],[59.3,18.1],[47.6,-122.3],[41.9,-87.6],[55.8,37.6],[53.3,-6.3]].map(([a,b])=>vec(a,b));
let W=0,H=0,dpr=1,R=0,cx=0,cy=0,L0=.22,T0=-32*rad,cT=Math.cos(T0),sT=Math.sin(T0);
const bg=document.createElement('canvas'),bx=bg.getContext('2d');
let stars=[],rows=[];
const fit=()=>{const r=h.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,1.6);W=Math.round(r.width);H=Math.round(r.height);cv.width=bg.width=Math.round(W*dpr);cv.height=bg.height=Math.round(H*dpr);
  const mob=W<900;R=mob?Math.max(W*1.25,520):Math.max(W*.8,920);cx=mob?W*.5:W*.44;cy=(mob?H-Math.min(H*.36,400):H*.62)+R;
  stars=[];let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<Math.round(W*H/5200);i++){const x=rnd()*W,y=rnd()*H;if(Math.hypot(x-cx,y-cy)<R*1.02)continue;stars.push([x,y,.15+rnd()*.55,rnd()*6.28,.5+rnd()*1.6,rnd()<.08])}
  /* dot rows: equal-area lat/lon grid, spacing ~7px on screen */
  const st=Math.max(.35*rad,(mob?6.5:7.2)/R);rows=[];for(let la=-90*rad+st/2;la<90*rad;la+=st){const cl=Math.cos(la),n=Math.max(1,Math.round(2*Math.PI*cl/st)),dl=2*Math.PI/n,ld=new Uint8Array(n);for(let c=0;c<n;c++)ld[c]=isLand(la/rad,(-Math.PI+(c+.5)*dl)/rad);rows.push([Math.sin(la),cl,n,dl,ld])}
  /* static layer: sphere body, rim light and atmosphere */
  bx.setTransform(dpr,0,0,dpr,0,0);bx.clearRect(0,0,W,H);
  let g=bx.createRadialGradient(cx,cy,R*.96,cx,cy,R*1.28);g.addColorStop(0,'rgba(255,106,0,.30)');g.addColorStop(.12,'rgba(255,106,0,.16)');g.addColorStop(.45,'rgba(255,90,0,.05)');g.addColorStop(1,'rgba(255,90,0,0)');
  bx.fillStyle=g;bx.beginPath();bx.arc(cx,cy,R*1.28,0,7);bx.fill();
  g=bx.createRadialGradient(cx-R*.25,cy-R*.75,R*.1,cx,cy,R);g.addColorStop(0,'#151210');g.addColorStop(.7,'#0b0a09');g.addColorStop(1,'#080808');
  bx.fillStyle=g;bx.beginPath();bx.arc(cx,cy,R,0,7);bx.fill();
  g=bx.createRadialGradient(cx,cy,R*.9,cx,cy,R*1.004);g.addColorStop(0,'rgba(255,106,0,0)');g.addColorStop(.86,'rgba(255,106,0,.05)');g.addColorStop(.985,'rgba(255,140,60,.55)');g.addColorStop(1,'rgba(255,170,100,0)');
  bx.fillStyle=g;bx.beginPath();bx.arc(cx,cy,R*1.004,0,7);bx.fill();
};
const proj=(x,y,z,lift)=>{const c=Math.cos(L0),s=Math.sin(L0);const d=x*c+z*s,u=-x*s+z*c;const dd=d*cT+y*sT,v=-d*sT+y*cT;const k=R*(lift||1);return [cx+u*k,cy-v*k,dd,u*u+v*v]};
/* order routes */
const arcs=[],pings=[];let next=0;
const spawn=now=>{for(let tries=0;tries<12;tries++){const a=HUBS[Math.random()*HUBS.length|0],b=HUBS[Math.random()*HUBS.length|0];if(a===b)continue;
  const dot=a[0]*b[0]+a[1]*b[1]+a[2]*b[2],ang=Math.acos(Math.max(-1,Math.min(1,dot)));if(ang<.35||ang>1.9)continue;
  const pa=proj(...a),pb=proj(...b);if(pa[2]<-.05&&pb[2]<-.05)continue;if(pa[1]>H+40&&pb[1]>H+40)continue;
  arcs.push({a,b,ang,t0:now,dur:2300+ang*900,lift:.035+ang*.075});return}};
const slerp=(a,b,ang,t)=>{const s=Math.sin(ang),k1=Math.sin((1-t)*ang)/s,k2=Math.sin(t*ang)/s;return [a[0]*k1+b[0]*k2,a[1]*k1+b[1]*k2,a[2]*k1+b[2]*k2]};
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
const LV=8,bucketL=Array.from({length:LV},()=>[]),bucketO=Array.from({length:LV},()=>[]);
const draw=(now,still)=>{const t=now/1000;if(!still)L0=.22-t*.012;
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  for(const s of stars){const a=s[2]*(still?1:.55+.45*Math.sin(t*s[4]+s[3]));ctx.fillStyle=s[5]?'rgba(255,170,110,'+a+')':'rgba(255,255,255,'+a+')';ctx.fillRect(s[0],s[1],s[5]?1.6:1.1,s[5]?1.6:1.1)}
  ctx.drawImage(bg,0,0,W,H);
  for(let k=0;k<LV;k++){bucketL[k].length=0;bucketO[k].length=0}
  const yMax=H+3,vMin=(cy-yMax)/R;
  for(const [sl,cl,n,dl,ld] of rows){if(cl*Math.abs(sT)+sl*cT<vMin)continue;
    const half=1.9,c0=Math.floor((L0-half+Math.PI)/dl),c1=Math.ceil((L0+half+Math.PI)/dl);
    for(let cc=c0;cc<=c1;cc++){const c=((cc%n)+n)%n,lo=-Math.PI+(c+.5)*dl,dlt=lo-L0;const d=cl*Math.cos(dlt);const dd=d*cT+sl*sT;if(dd<=.015)continue;const v=-d*sT+sl*cT;if(v<vMin)continue;const u=cl*Math.sin(dlt);const sx=cx+u*R;if(sx<-4||sx>W+4)continue;
      const k=Math.min(LV-1,(Math.min(1,dd*1.7)*LV)|0);(ld[c]?bucketL:bucketO)[k].push(sx,cy-v*R)}}
  for(let k=0;k<LV;k++){const f=(k+.5)/LV;
    let b=bucketO[k];if(b.length){ctx.fillStyle='rgba(255,236,220,'+(.07+f*.17).toFixed(3)+')';ctx.beginPath();for(let j=0;j<b.length;j+=2)ctx.rect(b[j]-.65,b[j+1]-.65,1.3,1.3);ctx.fill()}
    b=bucketL[k];if(b.length){ctx.fillStyle='rgba(255,'+(150+f*75|0)+','+(90+f*100|0)+','+(.38+f*.58).toFixed(3)+')';const z=1.2+f*1.1;ctx.beginPath();for(let j=0;j<b.length;j+=2)ctx.rect(b[j]-z/2,b[j+1]-z/2,z,z);ctx.fill()}}
  /* routes */
  if(!still&&now>next){spawn(now);next=now+520+Math.random()*520}
  ctx.lineCap='round';
  for(let i=arcs.length-1;i>=0;i--){const A=arcs[i],p=still?1.4:(now-A.t0)/A.dur;if(p>1.6){arcs.splice(i,1);continue}
    const head=Math.min(1,ease(Math.min(1,p))),tail=Math.max(0,head-.42-(p>1?(p-1)*1.6:0)),fade=p>1?Math.max(0,1-(p-1)/.6):1;
    const n=28;let prev=null;
    for(let j=0;j<=n;j++){const tt=tail+(head-tail)*j/n;const q=slerp(A.a,A.b,A.ang,tt),lift=1+A.lift*Math.sin(Math.PI*tt);const P=proj(q[0],q[1],q[2],lift);const vis=P[2]>0||P[3]*lift*lift>1.0;
      if(prev&&vis&&prev[4]){const al=(j/n)*fade*(still?.55:.9);ctx.strokeStyle='rgba(255,'+(120+j*3)+',40,'+al.toFixed(3)+')';ctx.lineWidth=.6+1.4*j/n;ctx.beginPath();ctx.moveTo(prev[0],prev[1]);ctx.lineTo(P[0],P[1]);ctx.stroke()}
      prev=[P[0],P[1],P[2],P[3],vis]}
    if(prev&&prev[4]&&p<1&&!still){ctx.fillStyle='rgba(255,220,190,.95)';ctx.beginPath();ctx.arc(prev[0],prev[1],1.8,0,7);ctx.fill();ctx.fillStyle='rgba(255,106,0,.25)';ctx.beginPath();ctx.arc(prev[0],prev[1],6,0,7);ctx.fill()}
    if(p>=1&&!A.pinged&&!still){A.pinged=1;pings.push({v:A.b,t0:now})}}
  for(let i=pings.length-1;i>=0;i--){const P0=pings[i],k=(now-P0.t0)/1400;if(k>1){pings.splice(i,1);continue}const P=proj(...P0.v);if(P[2]<=0)continue;
    ctx.strokeStyle='rgba(255,140,60,'+(1-k).toFixed(3)+')';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(P[0],P[1],3+k*18,0,7);ctx.stroke();ctx.fillStyle='rgba(255,200,160,'+(1-k*.6).toFixed(3)+')';ctx.beginPath();ctx.arc(P[0],P[1],2,0,7);ctx.fill()}
  h.classList.add('g28')};
fit();
let run=!RM,raf=0;const loop=now=>{draw(now);if(run)raf=requestAnimationFrame(loop)};
const still=()=>{fit();const now=performance.now();arcs.length=0;for(let i=0;i<7;i++)spawn(now);draw(now,true)};
addEventListener('resize',()=>{fit();if(RM)still()});
if(RM){still();return}
raf=requestAnimationFrame(loop);
new IntersectionObserver(es=>{const v=es[0].isIntersecting;if(v&&!run){run=true;raf=requestAnimationFrame(loop)}else if(!v){run=false;cancelAnimationFrame(raf)}}).observe(h);
document.addEventListener('visibilitychange',()=>{if(document.hidden){run=false;cancelAnimationFrame(raf)}else if(!run){run=true;raf=requestAnimationFrame(loop)}});
})();
