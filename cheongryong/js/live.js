// 사진 움직임: 사진 한 장을 숨 쉬고, 고개를 살짝 움직이고, 눈을 깜빡이게 한다. <img data-live> 를 찾아 캔버스로 바꿔 그린다
// 얼굴 좌표는 js/live_meta.js(LIVE_META). 좌표가 없는 사진이나 WebGL이 안 되는 기기에서는 원래 사진 그대로 둔다
const LIVE=(()=>{
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D T;uniform float A,C,S;uniform vec2 P;uniform vec4 M;uniform vec4 Ea[2];uniform vec4 Eb[2];uniform vec2 Ec[2];
vec2 rot(vec2 q,float a){float c=cos(a),s=sin(a);return vec2(c*q.x-s*q.y,s*q.x+c*q.y);}
void main(){vec2 p=vec2(v.x*A,v.y);
 // 몸 전체가 아주 조금 좌우로 실린다(아래쪽은 고정)
 float ws=smoothstep(1.,.72,p.y);vec2 b=vec2(P.x,1.25);p-=(rot(p-b,M.z)-(p-b))*ws;
 // 숨: 어깨 위는 함께 오르내리고 가슴은 늘어난다
 float wb=1.-smoothstep(S,S+(1.-S)*.85+.001,p.y);p.y+=M.x*wb;
 // 고개: 목을 축으로 조금 기운다
 float wh=1.-smoothstep(C+.02,S,p.y);p-=(rot(p-P,M.y)-(p-P))*wh;
 // 눈 깜빡임: 윗눈꺼풀을 아래로 내린다. 속눈썹 띠는 모양 그대로 내려오고 눈두덩 살만 늘어난다
 for(int i=0;i<2;i++){vec2 d=p-Ea[i].xy;float u=dot(d,Ea[i].zw),w0=dot(d,Eb[i].xy),hw=Eb[i].z,k=clamp(1.-(u/hw)*(u/hw),0.,1.);
  float vl=Eb[i].w*k,vu=Ec[i].x*k,E=vu-vl,h=w0-vl,Tt=Ec[i].y-vl,w=M.w*(1.-smoothstep(.80*hw,1.12*hw,abs(u)));
  if(w>.001&&h>0.&&h<Tt&&E>0.){float e1=E*(1.-w),dl=min(E*.5,(Tt-E)*.35);if(h>e1){float hs=h<e1+dl?E+(h-e1):E+dl+(h-e1-dl)*(Tt-E-dl)/(Tt-e1-dl);p+=Eb[i].xy*(hs-h);}}}
 vec2 uv=vec2(p.x/A,p.y);vec4 c=texture2D(T,uv);if(uv.x<0.||uv.x>1.||uv.y<0.||uv.y>1.)c=vec4(0.);gl_FragColor=c;}`;
const L=[];let raf=0,last=0,off=false;const MAX=3;
const keyOf=s=>{const m=/([^\/]+)\.(?:webp|jpe?g|png)(?:\?.*)?$/.exec(s||'');return m?m[1]:''};
function make(img){const k=img.dataset.live||img.dataset.n||keyOf(img.currentSrc||img.src),m=typeof LIVE_META!=='undefined'&&LIVE_META[k];if(!m||!img.naturalWidth)return null;
 const cv=document.createElement('canvas'),s=Math.min(1,1280/Math.max(img.naturalWidth,img.naturalHeight));cv.width=Math.round(img.naturalWidth*s);cv.height=Math.round(img.naturalHeight*s);
 const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return null;
 const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
 let pr;try{pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw 0}catch(e){return null}
 gl.useProgram(pr);const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const la=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(la);gl.vertexAttribPointer(la,2,gl.FLOAT,false,0,0);
 const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)}catch(e){return null}
 for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 const U=n=>gl.getUniformLocation(pr,n);gl.uniform1f(U('A'),m.a);gl.uniform1f(U('C'),m.c);gl.uniform1f(U('S'),Math.min(.97,m.s));gl.uniform2f(U('P'),m.p[0],m.p[1]);
 gl.uniform4fv(U('Ea'),new Float32Array(m.e.flatMap(e=>e.slice(0,4))));gl.uniform4fv(U('Eb'),new Float32Array(m.e.flatMap(e=>[e[4],e[5],e[6],e[7]])));gl.uniform2fv(U('Ec'),new Float32Array(m.e.flatMap(e=>[e[8],e[9]])));
 gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);
 cv.className=img.className;if(img.getAttribute('style'))cv.setAttribute('style',img.getAttribute('style'));cv.setAttribute('role','img');cv.setAttribute('aria-label',img.alt||'');cv.dataset.lv=k;
 const r=Math.random;return{img,cv,gl,uM:U('M'),m,ph:[r()*6.3,r()*6.3,r()*6.3,r()*6.3],t:r()*20,nb:1.2+r()*2.5,bt:-1,db:0}}
function draw(o,dt){o.t+=dt;const t=o.t,m=o.m,f=m.f;
 // 깜빡임: 2.6~5.6초에 한 번, 가끔 두 번 연달아. 감는 데 0.07초, 뜨는 데 0.14초
 let b=0;if(o.bt<0&&t>o.nb){o.bt=t;o.db=Math.random()<.18?1:0}if(o.bt>=0){const x=t-o.bt;b=x<.07?x/.07:x<.11?1:x<.25?1-(x-.11)/.14:0;if(x>=.25){if(o.db){o.db=0;o.bt=t+.09}else{o.bt=-1;o.nb=t+2.6+Math.random()*3}}if(x<0)b=0}
 const br=f*.030*(.5-.5*Math.cos(t*6.283/3.9+o.ph[0])),hd=.016*Math.sin(t*6.283/5.7+o.ph[1])+.007*Math.sin(t*6.283/2.9+o.ph[2]),sw=.0032*Math.sin(t*6.283/7.3+o.ph[3]);
 const gl=o.gl;gl.uniform4f(o.uM,br,hd,sw,b*b*(3-2*b));gl.clear(gl.COLOR_BUFFER_BIT);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
function drop(o){const i=L.indexOf(o);if(i>=0)L.splice(i,1);try{o.gl.getExtension('WEBGL_lose_context')?.loseContext()}catch(e){}if(o.cv.isConnected){o.img.style.display=o.d0;o.cv.remove()}}
function loop(ts){raf=0;const dt=Math.min(.1,(ts-last)/1000||0);if(dt>=.03||!last){last=ts;for(const o of[...L]){if(!o.cv.isConnected){drop(o);continue}if(o.cv.offsetParent!==null||o.cv.getClientRects().length)try{draw(o,dt)}catch(e){drop(o)}}}if(L.length)raf=requestAnimationFrame(loop)}
function mount(img){if(off||img._lv||!img.isConnected)return;if(!img.complete||!img.naturalWidth||/^data:image\/gif/.test(img.src)){img.addEventListener('load',()=>mount(img),{once:true});return}img._lv=1;let o=null;try{o=make(img)}catch(e){}if(!o)return;
 while(L.length>=MAX)drop(L[0]);o.d0=img.style.display;img.parentNode.insertBefore(o.cv,img);img.style.display='none';L.push(o);try{draw(o,0)}catch(e){drop(o);return}if(!raf){last=0;raf=requestAnimationFrame(loop)}}
function scan(n){if(n.nodeType!==1)return;if(n.matches?.('img[data-live]'))mount(n);n.querySelectorAll?.('img[data-live]').forEach(mount)}
function init(){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches){off=true;return}}catch(e){}new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)scan(n)}).observe(document.documentElement,{childList:true,subtree:true});scan(document.documentElement)}
if(typeof document!=='undefined'){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()}
return{mount,get n(){return L.length},set off(v){off=!!v;if(off)for(const o of[...L])drop(o)},_step(dt){for(const o of L)draw(o,dt)},_L:L}})();
