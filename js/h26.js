/* v26 hero: orange silk (WebGL) that follows the cursor, load-in, and header colour over the hero */
(()=>{const h=document.querySelector('.h26'),nav=document.querySelector('.nav');if(!h)return;
document.documentElement.classList.add('js26');
requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.add('in')));
setTimeout(()=>h.classList.add('in'),1500);

/* header and floating button colours while the hero is under them */
if(nav){const set=()=>{const open=document.querySelector('.links.open');const on=!open&&scrollY<h.offsetHeight-nav.offsetHeight-10;nav.classList.toggle('lt26',on);document.body.classList.toggle('on26',!open&&scrollY+innerHeight-50<h.offsetHeight)};
addEventListener('scroll',set,{passive:true});addEventListener('resize',set);
const mb=document.querySelector('.menu');if(mb)mb.addEventListener('click',()=>setTimeout(set,0));set()}

/* silk */
const cv=h.querySelector('.h26-cv');if(!cv)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false,powerPreference:'low-power'});if(!gl)return;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec2 uR;uniform float uT;uniform vec2 uM;uniform float uS;uniform vec2 uV;
float pat(vec2 p){
  float t=uT;
  vec2 d=p-uM;float r=exp(-dot(d,d)*4.5);
  float w=r*(1.4+uS*1.6);float cw=cos(w),sw=sin(w);
  vec2 q=uM+mat2(cw,-sw,sw,cw)*d*(1.-r*.25)-uV*r*.6;
  float a=.62;q=mat2(cos(a),-sin(a),sin(a),cos(a))*q*1.05;
  q.y+=.05*sin(7.*q.x-t*1.6);
  q.x+=.04*cos(5.*q.y+t*1.1);
  return .55+.45*sin(5.*(q.x+q.y+cos(3.*q.x+5.*q.y)+.06*t)+sin(18.*(q.x+q.y-.12*t)));
}
void main(){
  vec2 p=gl_FragCoord.xy/uR.y;
  float v=pat(p);
  float e=1.5/uR.y;
  float gx=pat(p+vec2(e,0.))-v,gy=pat(p+vec2(0.,e))-v;
  float sh=clamp(.5+(gx-gy)*.9/(e*30.),0.,1.);
  vec3 lo=vec3(.84,.31,.0),mid=vec3(1.,.42,.0),hi=vec3(1.,.66,.34);
  vec3 col=mix(lo,mid,smoothstep(.05,.7,v));
  col=mix(col,hi,smoothstep(.82,1.,v)*.85);
  col=mix(col,col*vec3(1.08,1.12,1.2),sh*.35);
  gl_FragColor=vec4(min(col,vec3(1.)),1.);
}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return gl.getShaderParameter(o,gl.COMPILE_STATUS)?o:null};
const vs=sh(gl.VERTEX_SHADER,VS),fs=sh(gl.FRAGMENT_SHADER,FS);if(!vs||!fs)return;
const pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
gl.useProgram(pr);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const U=n=>gl.getUniformLocation(pr,n),uR=U('uR'),uT=U('uT'),uM=U('uM'),uS=U('uS'),uV=U('uV');
let W=0,H=0;const fit=()=>{const r=h.getBoundingClientRect(),k=(innerWidth<700?.5:.6)*Math.min(devicePixelRatio||1,1.5);W=Math.max(2,Math.round(r.width*k));H=Math.max(2,Math.round(r.height*k));if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}gl.viewport(0,0,W,H);gl.uniform2f(uR,W,H)};
fit();addEventListener('resize',fit);
/* pointer, in the shader's units (height = 1, origin bottom left) */
const tgt={x:.8,y:.5},m={x:.8,y:.5},v={x:0,y:0};let px=.8,py=.5,s=0,last=0,auto=true;
const move=e=>{const r=h.getBoundingClientRect();if(e.clientY<r.top||e.clientY>r.bottom)return;if(e.pointerType!=='touch')auto=false;const nx=(e.clientX-r.left)/r.height,ny=1-(e.clientY-r.top)/r.height;v.x+=(nx-tgt.x)*.6;v.y+=(ny-tgt.y)*.6;tgt.x=px=nx;tgt.y=py=ny;s=Math.min(s+.12,1.1);last=performance.now()};
if(!RM){addEventListener('pointermove',move,{passive:true})}
const t0=performance.now();let run=true,raf=0;
const draw=now=>{const t=(now-t0)/1000;
  const a=t*.3,ar=W/H;if(auto){tgt.x=ar*(.5+.32*Math.sin(a*1.3));tgt.y=.5+.3*Math.sin(a*1.7+1)}else if(now-last>2500){tgt.x=px+.07*Math.sin(a*1.9);tgt.y=py+.07*Math.cos(a*1.5)}
  m.x+=(tgt.x-m.x)*.075;m.y+=(tgt.y-m.y)*.075;v.x*=.92;v.y*=.92;s*=.965;
  gl.uniform1f(uT,t*1.3);gl.uniform2f(uM,m.x,m.y);gl.uniform1f(uS,s);gl.uniform2f(uV,Math.max(-1,Math.min(1,v.x)),Math.max(-1,Math.min(1,v.y)));
  gl.drawArrays(gl.TRIANGLES,0,3);h.classList.add('gl26');
  if(run&&!RM)raf=requestAnimationFrame(draw)};
if(RM){draw(t0+9000);addEventListener('resize',()=>draw(t0+9000))}
else{raf=requestAnimationFrame(draw);
  new IntersectionObserver(es=>{const vis=es[0].isIntersecting;if(vis&&!run){run=true;raf=requestAnimationFrame(draw)}else if(!vis){run=false;cancelAnimationFrame(raf)}}).observe(h);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){run=false;cancelAnimationFrame(raf)}else if(!run){run=true;raf=requestAnimationFrame(draw)}})}
})();
