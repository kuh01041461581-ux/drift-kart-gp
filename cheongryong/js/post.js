// 중계 화면 후처리: 접촉 음영, 배경 흐림, 빛 번짐, 색 보정. 기기가 버거우면 꺼진다
const POST=(()=>{let T,ren,rt,ha,hb,qa,qb,ao,sc,cm,M={},W=0,H=0,ok=0;
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',Z='uniform sampler2D tD;uniform float n,f;float lz(vec2 u){float d=texture2D(tD,u).x*2.-1.;return 2.*n*f/(f+n-d*(f-n));}\n';
const mk=(u,fs,o={})=>new T.ShaderMaterial({uniforms:Object.fromEntries(Object.entries(u).map(([k,v])=>[k,{value:v}])),vertexShader:VS,fragmentShader:fs,depthTest:false,depthWrite:false,...o});
function init(r){T=window.THREE;ren=r;if(!r.capabilities.isWebGL2||!r.extensions.has('EXT_color_buffer_float')&&!r.extensions.has('EXT_color_buffer_half_float'))return false;sc=new T.Scene();cm=new T.OrthographicCamera(-1,1,1,-1,0,1);M.q=new T.Mesh(new T.PlaneGeometry(2,2));M.q.frustumCulled=false;sc.add(M.q);
 const V=()=>new T.Vector2();
 M.ao=mk({tD:null,n:.4,f:1000,px:V(),k:1},Z+`uniform vec2 px;uniform float k;varying vec2 v;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
void main(){float d=lz(v);if(d>150.){gl_FragColor=vec4(1.);return;}float r=clamp(k*.42/d,px.y*2.,.10),a0=h(gl_FragCoord.xy)*6.283,s=0.;for(int i=0;i<10;i++){float t=(float(i)+.5)/10.,a=a0+float(i)*2.4;vec2 o=vec2(cos(a)*px.x/px.y,sin(a))*r*sqrt(t);vec2 z=abs(v-.5)+abs(o);if(max(z.x,z.y)>.5)continue;float e=d-lz(v+o),g=d-lz(v-o);float m=max(e,0.)*step(e,.9)+max(g,0.)*step(g,.9),c=min(e,0.)*step(-.9,e)+min(g,0.)*step(-.9,g);s+=clamp((m+c)*3.2-.06,0.,1.);}gl_FragColor=vec4(vec3(1.-s/10.*1.35),1.);}`);
 M.dn=mk({t:null,px:V(),th:0},`uniform sampler2D t;uniform vec2 px;uniform float th;varying vec2 v;void main(){vec3 c=vec3(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++){vec3 q=min(texture2D(t,v+(vec2(x,y)-.5)*px*2.).rgb,vec3(9.));c+=q/(1.+max(q.r,max(q.g,q.b))*th);}c*=.25;if(th>0.){float l=max(c.r,max(c.g,c.b))/(1.-min(.95,max(c.r,max(c.g,c.b))));c=c*smoothstep(1.15,2.8,l)*1.4;}gl_FragColor=vec4(c,1.);}`);
 // 배경만 골라 흐린다: 초점 안의 선수 색이 배경으로 번져 하얀 테두리가 생기지 않게 무게를 함께 흐린다
 M.db=mk({t:null,tD:null,n:.4,f:1000,px:V(),fd:30},Z+`uniform sampler2D t;uniform vec2 px;uniform float fd;varying vec2 v;void main(){vec4 c=vec4(0.);for(int x=0;x<2;x++)for(int y=0;y<2;y++){vec2 u=v+(vec2(x,y)-.5)*px*1.5;float w=smoothstep(fd*1.08,fd*1.22,lz(u))+.0004;c+=vec4(min(texture2D(t,u).rgb,vec3(9.)),1.)*w;}gl_FragColor=c*.25;}`);
 M.bl=mk({t:null,d:V()},`uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec4 c=texture2D(t,v)*.227;c+=(texture2D(t,v+d*1.385)+texture2D(t,v-d*1.385))*.316;c+=(texture2D(t,v+d*3.231)+texture2D(t,v-d*3.231))*.0703;gl_FragColor=c;}`);
 M.cp=mk({t:null,tH:null,tB:null,tA:null,tD:null,n:.4,f:1000,px:V(),fd:30,ds:0,bm:.5,vg:.24,sat:1.08,tm:0},Z+`uniform sampler2D t,tH,tB,tA;uniform vec2 px;uniform float fd,ds,bm,vg,sat,tm;varying vec2 v;
void main(){vec3 c=texture2D(t,v).rgb;float d=lz(v);
 {vec3 W=vec3(.2126,.7152,.0722);float l0=dot(min(c,vec3(4.)),W),a1=dot(min(texture2D(t,v+vec2(px.x,0.)).rgb,vec3(4.)),W),a2=dot(min(texture2D(t,v-vec2(px.x,0.)).rgb,vec3(4.)),W),a3=dot(min(texture2D(t,v+vec2(0.,px.y)).rgb,vec3(4.)),W),a4=dot(min(texture2D(t,v-vec2(0.,px.y)).rgb,vec3(4.)),W);float hi=max(l0,max(max(a1,a2),max(a3,a4))),lo=min(l0,min(min(a1,a2),min(a3,a4))),e=(l0*4.-a1-a2-a3-a4)*.25;float w=1.-smoothstep(.25,.85,(hi-lo)/(hi+.03));c*=clamp(1.+e/(l0+.03)*(.35+.75*w),.80,1.25);}
 if(ds>0.){float k=ds*smoothstep(fd*1.12,fd*2.1,d);vec4 h=texture2D(tH,v);c=mix(c,h.rgb/max(h.a,.0001),clamp(k,0.,1.));}
 float a=0.;for(int x=0;x<4;x++)for(int y=0;y<4;y++)a+=texture2D(tA,v+(vec2(x,y)-1.5)*px*2.).r;c*=mix(vec3(.30,.28,.36),vec3(1.),a/16.);c+=texture2D(tB,v).rgb*bm;
 float gr=max(0.,c.g-max(c.r,c.b));c.r+=gr*.20;c.g-=gr*.13;c.b+=gr*.03;float l=dot(c,vec3(.2126,.7152,.0722));c=max(vec3(0.),mix(vec3(l),c,sat));vec2 q=v-.5;c*=1.-vg*smoothstep(.18,.62,dot(q,q)*1.7);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
{vec3 g=clamp(gl_FragColor.rgb,0.,1.);g=mix(g,g*g*(3.-2.*g),.22);float y=dot(g,vec3(.3,.59,.11));g+=mix(vec3(-.006,.000,.014),vec3(.012,.004,-.012),smoothstep(.1,.8,y));g+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor.rgb=g;}
}`);
 M.lt=mk({t:null},`uniform sampler2D t;varying vec2 v;void main(){vec3 c=texture2D(t,v).rgb;float gr=max(0.,c.g-max(c.r,c.b));c.r+=gr*.20;c.g-=gr*.13;c.b+=gr*.03;vec2 q=v-.5;c*=1.-.24*smoothstep(.18,.62,dot(q,q)*1.7);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
{vec3 g=clamp(gl_FragColor.rgb,0.,1.);g=mix(g,g*g*(3.-2.*g),.22);float y=dot(g,vec3(.3,.59,.11));g+=mix(vec3(-.006,.000,.014),vec3(.012,.004,-.012),smoothstep(.1,.8,y));g+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;gl_FragColor.rgb=g;}
}`);return ok=1}
function size(){const s=ren.getDrawingBufferSize(new T.Vector2()),w=s.x,h=s.y;if(w===W&&h===H)return;W=w;H=h;for(const q of[rt,ha,hb,qa,qb,ao])q?.dispose();const o={type:T.HalfFloatType,depthBuffer:false},R=(a,p)=>new T.WebGLRenderTarget(Math.max(2,w/a|0),Math.max(2,h/a|0),p||o);rt=R(1,{type:T.HalfFloatType,samples:4,depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)});ha=R(2);hb=R(2);qa=R(4);qb=R(4);ao=R(2,{depthBuffer:false})}
const go=(m,t)=>{M.q.material=m;ren.setRenderTarget(t);ren.render(sc,cm)};
// o: fd 초점 거리, ds 배경 흐림 세기, bm 번짐, sat 채도
function render(scene,cam,o={}){if(!ok)return ren.render(scene,cam);size();const u=(m,k,v)=>m.uniforms[k].value=v,au=ren.shadowMap.autoUpdate;ren.setRenderTarget(rt);ren.render(scene,cam);ren.shadowMap.autoUpdate=false;const pn=ren.toneMapping;if(o.lite){u(M.lt,'t',rt.texture);go(M.lt,null);ren.shadowMap.autoUpdate=au;return}for(const m of[M.ao,M.cp]){u(m,'tD',rt.depthTexture);u(m,'n',cam.near);u(m,'f',cam.far)}
 u(M.ao,'px',M.ao.uniforms.px.value.set(1/W,1/H));u(M.ao,'k',1/Math.tan(cam.fov*Math.PI/360));go(M.ao,ao);
 const B=(a,b,d,s=1)=>{u(M.bl,'t',a.texture);M.bl.uniforms.d.value.set(d?s/a.width:0,d?0:s/a.height);go(M.bl,b)};
 if(o.ds>0){u(M.db,'t',rt.texture);u(M.db,'tD',rt.depthTexture);u(M.db,'n',cam.near);u(M.db,'f',cam.far);u(M.db,'fd',o.fd||30);M.db.uniforms.px.value.set(1/W,1/H);go(M.db,ha);const r=o.br||1.6;B(ha,hb,1,r);B(hb,ha,0,r);B(ha,hb,1,r*.6);B(hb,ha,0,r*.6)}
 u(M.dn,'t',rt.texture);u(M.dn,'th',1);M.dn.uniforms.px.value.set(2/W,2/H);go(M.dn,qa);B(qa,qb,1,1);B(qb,qa,0,1);B(qa,qb,1,2.4);B(qb,qa,0,2.4);
 u(M.cp,'t',rt.texture);u(M.cp,'tH',ha.texture);u(M.cp,'tB',qa.texture);u(M.cp,'tA',ao.texture);M.cp.uniforms.px.value.set(1/W,1/H);u(M.cp,'fd',o.fd||30);u(M.cp,'ds',o.ds||0);u(M.cp,'bm',o.bm??.45);u(M.cp,'sat',o.sat??1.08);ren.toneMapping=pn;go(M.cp,null);ren.shadowMap.autoUpdate=au}
return{init,render,get ok(){return ok}}})();
