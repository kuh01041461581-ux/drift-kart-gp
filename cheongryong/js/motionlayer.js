// ── 동작 전환 층 (motion layer) ───────────────────────────────────────────
// 자세가 어디서 오든(자세 값, 모션캡처, 달리기) 마지막에 한 번 거치는 층. 선수 모델(M3.Fig)마다 상태 하나를 둔다.
//  1) 관성 보간: 자세의 출처가 바뀌면 직전 자세·속도와의 차이를 '덧셈 몫'으로 떼어 두고, 임계 감쇠 용수철로 0.2~0.3초에 걸쳐 0으로 줄인다.
//     새 동작은 처음부터 제 속도로 흐르고 차이만 사라지므로 멈칫하거나 튀지 않는다. 골반은 세계 좌표로 다뤄 몸 위치·방향이 갑자기 바뀌어도 이어진다.
//  2) 가감속 한계: 몸이 낼 수 없는 가속은 덧셈 몫으로 흡수해 출발과 멈춤이 둥글어진다.
//  3) 보폭 맞춤: 달리기 모션의 진행을 실제로 움직인 거리로 돌린다.
//  5) 비켜 가기(space): 두 몸이 겹칠 것 같으면 덜 바쁜 쪽이 옆으로 비킨다. 매 프레임 자세를 정하기 전에 한 번 부른다.
//  6) 출발과 멈춤(run): 달리기 앞뒤에 실제로 뛰어나가고 멈춰 서는 기록을 끼운다. 시간이 아니라 온 거리·남은 거리로 장면을 고른다.
//     제자리에서 돌 때는 도는 쪽 발부터 떼어, 몸이 갈 방향으로 앞서 놓는다(f.tr 남은 각, f.tv 도는 빠르기). 발이 비틀린 몫은 엉덩관절과 무릎이 나눠 갖는다.
//  4) 발 디딤: 땅에 닿은 발은 세계 좌표에 붙들고 두 마디 역운동학으로 다리를 푼다. 몸이 떠나가면 발을 들어 옮겨 딛는다(미끄러지지 않고 잔걸음).
// 유니티로 옮길 때: step()의 1)·2)는 HumanPoseHandler나 Animation Job 뒤에, 4)는 OnAnimatorIK나 TwoBoneIK로 그대로 옮길 수 있다. three.js에 기대는 것은 벡터·사원수 계산뿐이다.
const ML=(()=>{
const T=window.THREE;if(!T)return{};
const C={wj:11,wArm:10,wPel:9.5,wPos:13,wY:22,acc:52,accY:95,lockIn:.036,lockOut:.062,maxPose:.15,maxClip:.24,yawMax:.55,vmax:13};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),UP=V(0,1,0);
const JN=['spine_01','spine_02','spine_03','neck_01','head','clavicle_l','upperarm_l','lowerarm_l','hand_l','clavicle_r','upperarm_r','lowerarm_r','hand_r','thigh_l','calf_l','foot_l','ball_l','thigh_r','calf_r','foot_r','ball_r'];
const ARM=/^(clav|upper|lower|hand)/;
// 발을 땅에 붙이지 않는 자세(누움·미끄러짐·공중)와, 팔이 원본 그대로 빨라야 하는 모션
const FREE=/^(dive|slide|hslide|scatch|fly|hop|over|jump|jmpC|hug)/,FAST=/^(throw|throwS|pit|swing|bunt)/;
const t={a:Q(),b:Q(),c:Q(),d:Q(),y:Q(),v:V(),w:V(),u:V(),k:V(),m:new T.Matrix4(),e:new T.Euler(),m2:V()};
const lg=(q,o)=>{let w=q.w,s=1;if(w<0){w=-w;s=-1}const l=Math.hypot(q.x,q.y,q.z);if(l<1e-7)return o.set(2*s*q.x,2*s*q.y,2*s*q.z);const a=2*Math.atan2(l,w)*s/l;return o.set(q.x*a,q.y*a,q.z*a)};
const ex=(v,q)=>{const a=v.length();if(a<1e-7)return q.set(v.x/2,v.y/2,v.z/2,1).normalize();const s=Math.sin(a/2)/a;return q.set(v.x*s,v.y*s,v.z*s,Math.cos(a/2))};
const spr=(x,v,w,dt)=>{const e=Math.exp(-w*dt);for(const k of['x','y','z']){const c=v[k]+w*x[k];x[k]=(x[k]+c*dt)*e;v[k]=(v[k]-w*c*dt)*e}};
const cap=(v,m)=>{const l=v.length();if(l>m)v.multiplyScalar(m/l);return v};
const J_=()=>({r:Q(),o:Q(),x:V(),v:V(),wr:V(),wo:V(),p:0,on:0});
function mk(f){return f.L_={ok:0,j:JN.map(J_),pel:J_(),pr:V(),po:V(),vr:V(),vo:V(),x:V(),v:V(),ft:{l:foot(),r:foot()},drop:0,flag:0,src:null,ct:0,ph:Math.random(),sp:0,still:0,rp:V(),rq:Q(),lean:V(),ac:V()}}
const foot=()=>({s:0,p:V(),o:V(),yaw:0,oy:0,lf:0,lx:0,lz:0,u:0,d:.2,a:V(),ay:0,an:0,out:V(),t:0});
const on=f=>f.L_||mk(f),reset=f=>{if(f.L_)f.L_.ok=0},flag=f=>{if(f.L_)f.L_.flag=1};
// 관절 하나. q는 이번 프레임의 원래 자세, 돌려주는 값은 이어 붙인 자세(q에 덮어쓴다)
function joint(j,q,dt,w,cut,lim){
 const W=t.v;lg(t.a.copy(j.r).conjugate().premultiply(q),W).divideScalar(dt); // 원본의 각속도
 if(j.p){j.v.copy(j.wo).sub(W);cap(j.v,C.vmax);if(j.v.dot(j.x)>0)j.v.multiplyScalar(.45);j.p=0;j.wr.copy(W)}
 const kink=t.w.copy(W).sub(j.wr).length();
 if(cut||kink>lim){ex(t.u.copy(j.wo).multiplyScalar(dt*.8),t.b).multiply(j.o);lg(t.c.copy(q).conjugate().premultiply(t.b),j.x);j.p=1;j.on=1}
 else{j.wr.copy(W);if(j.on){spr(j.x,j.v,w,dt);if(j.x.lengthSq()<1e-7&&j.v.lengthSq()<1e-5){j.on=0;j.x.set(0,0,0);j.v.set(0,0,0)}}}
 j.r.copy(q);if(j.on)q.premultiply(ex(j.x,t.b)).normalize();
 lg(t.a.copy(j.o).conjugate().premultiply(q),j.wo).divideScalar(dt);cap(j.wo,20);j.o.copy(q)}
const yq=(f,y)=>t.y.setFromAxisAngle(UP,y*(f.mir<0?-1:1));
// 몸 위치(root)를 옮기는 일을 하되, 보이는 골반은 제자리에 둔다
function keep(f,fn){const L=f.L_,P=f.bones.pelvis,g=f.root;if(!L||!L.ok)return fn();g.updateMatrix();const w=V().copy(P.position).applyMatrix4(g.matrix),q=Q().copy(yq(f,g.rotation.y)).multiply(P.quaternion);P.position.copy(L.rp);P.quaternion.copy(L.rq);fn();g.updateMatrix();P.position.copy(w).applyMatrix4(t.m.copy(g.matrix).invert());P.quaternion.copy(yq(f,g.rotation.y).conjugate()).multiply(q)}
// 뼈가 밖에서 바뀌었을 때(좌타자가 좌우를 되돌릴 때) 지금 모습을 이어받는다
function adopt(f){const L=f.L_;if(!L||!L.ok)return;const Z=j=>{j.on=j.p=0;for(const k of['x','v','wr','wo'])j[k].set(0,0,0)};JN.forEach((n,i)=>{const j=L.j[i];Z(j);j.r.copy(f.bones[n].quaternion);j.o.copy(j.r)});const j=L.pel;Z(j);j.r.copy(yq(f,f.root.rotation.y)).multiply(f.bones.pelvis.quaternion);j.o.copy(j.r);L.mir=f.mir;L.flag=1;L.rp.x*=-1;const r=L.rq;r.set(r.x,-r.y,-r.z,r.w);const a=L.ft.l;L.ft.l=L.ft.r;L.ft.r=a}
// 달리기 모션의 한 바퀴 보폭(m)
// (디딘 발이 뒤로 밀리는 속도로 잰 값: 조깅은 표시 길이의 .87배, 전력 질주는 .90배)
const stride=(f,c)=>c.len*(c.k==='run'?.90:c.k==='spr'?1:.87)*(f.R.l.lt+f.R.l.lk)*f.sy,SV={run:5.2,jog:3.0,spr:8.2},sLen=(f,c,v)=>stride(f,c)*(c.k==='spr'?Math.max(.62,Math.min(1.10,.42+.58*v/8.2)):Math.min(1,.62+.38*v/SV[c.k]));
// 두 모션에서 왼발이 땅에 닿는 때를 맞추는 차이. 조깅과 질주를 오갈 때 발이 엇갈리지 않는다
const PH=k=>k==='run'?.29:k==='spr'?.23:0,cph=(L,k)=>(L.ph+PH(k))%1;
// 출발과 멈춤: 서 있다 달려 나가는 첫 네댓 걸음과 달리다 멈춰 서는 마지막 두세 걸음은, 한 바퀴를 되풀이하는 달리기 모션으로는 만들 수 없다.
// 실제로 사람이 뛰어나가고(st) 멈춰 서고(sp) 급히 서는(spq) 기록을 앞뒤에 끼운다. 장면은 '몇 미터 왔나, 몇 미터 남았나'로 고르므로 발이 미끄러지지 않고 도착 시각도 그대로다.
// 부르는 쪽이 매 프레임 f.rd={g:온 거리, l:남은 거리, st:출발을 쓸까, sp:멈춤을 쓸까(이름)}을 넣어 준다. 멈춤 동작의 발 순서에 맞게 그 앞 몇 걸음의 보폭을 조금 늘이거나 줄인다(w).
const tAt=(c,x)=>{const d=c.d,v=x*1000;if(v<=d[0])return 0;let a=0,b=c.n-1;while(b-a>1){const m=(a+b)>>1;if(d[m]<v)a=m;else b=m}return(a+Math.min(1,(v-d[a])/Math.max(1,d[b]-d[a])))/c.fps},wr=x=>{x-=Math.floor(x);return x>.5?x-1:x},LE={sp:[1.10,2.45],spq:[1.95,3.30]};
// 멈춤 동작으로 들어갈 자리: 남은 거리 1.1~2.45m 사이에서, 그때의 발 순서가 지금 달리는 발과 가장 잘 맞는 곳을 고른다(좌우를 바꾼 동작까지 함께 본다)
function entry(R,c,S,cur,Sr,lo,hi){const D=c.d[c.n-1]/1000*S;let m=9,o=null;for(let e=lo;e<=hi+.001;e+=.09){const le=Math.min(e*S,R.l),adv=(R.l-le)/Sr,q=c.ph[Math.min(c.n-1,Math.round(tAt(c,(D-le)/S)*c.fps))];for(const h of[0,.5]){const df=wr(q-cur-adv+h),w=Math.abs(df)-Math.min(.17*adv,Math.abs(df))+Math.abs(df)*.05;if(w<m){m=w;o={le,sd:h?-1:1,w:adv>.03?Math.max(-.17,Math.min(.17,df/adv)):0,er:m}}}if(R.l<=e*S)break}return o}
function ends(f,L,R,MO){const S=(f.R.l.lt+f.R.l.lk)*f.sy/.792,v=L.sp;if(R.s===undefined){R.s=R.st&&v<1.6?1:0;{let d=f.ty===undefined?0:f.ty-f.root.rotation.y;d-=6.283185307*Math.round(d/6.283185307);const q=(f.mir<0?-1:1)*d;R.m=Math.abs(d)>.5?(q>0?'':'~'):Math.random()<.5?'':'~';R.n=(f.rv||0)>4.8&&R.g+R.l>4.5&&MO.stx?'stx':'st'}R.L=R.g+R.l;R.w=0}const go=(c,t)=>{/* 거리로 고른 시간이 건너뛰지 않게, 제 빠르기의 .4~1.65배 안에서만 흐른다 */if(f.cl&&f.cl.c===c){const h=f.mdt||1/60,p=f.cl.t;t=Math.min(c.dur-.001,Math.max(p+h*.4,Math.min(p+h*1.65,t)))}f.clip(c.k,t,{dm:1,fade:.2});f.rnf=1;return 1};let cur=(L.ph+PH('run'))%1;
 const st=R.s===1?MO[R.n+R.m]:null,t0=st?tAt(st,R.g/S):0;if(st)cur=st.ph[Math.min(st.n-1,Math.round(t0*st.fps))];
 if(R.sp){const c=MO[R.sp],[a,b]=LE[R.sp],lo=Math.min(a,R.L*.42/S),hi=Math.min(b,R.L*.62/S);if(!R.e&&R.l<11){const Sr=sLen(f,v>5.6&&MO.spr?MO.spr:MO.run,v),o=entry(R,c,S,cur,Sr,lo,hi);if(o){R.w=st?0:o.w;if(R.l<=o.le+.02||R.l<=lo*S){R.sd=o.sd;R.e=1}}}
  if(R.e){R.w=0;const D=c.d[c.n-1]/1000*S;return go(MO[R.sp+(R.sd>0?'':'~')],tAt(c,(D-R.l)/S))}}
 if(st){if(R.g/S<st.d[st.n-1]/1000)return go(st,t0);R.s=2;L.ph=(st.ph[st.n-1]-PH('run')+1)%1}return 0}
function run(f,amp,MO){const L=on(f),v=L.sp;if(f.rd&&MO.st&&L.ok&&ends(f,L,f.rd,MO))return f;let k=f.cl?.c.k;const hi=k==='run'||k==='spr'?4.0:4.7,hs=k==='spr'?5.2:5.9;k=MO.spr&&v>hs?'spr':v>hi||!L.ok&&amp>.72?'run':'jog';const c=MO[k];f.clip(k,cph(L,k)*c.n/c.fps,{loop:1});f.rnf=1;return f}
function pre(f,dt){const L=f.L_,c=f.cl;if(!L||!c||!f.rnf||!c.c.len)return;const S=sLen(f,c.c,L.sp);L.ph=(L.ph+Math.max(L.sp,.7)*dt/S*(1+(f.rd?f.rd.w||0:0)))%1;c.t=cph(L,c.c.k)*c.c.n/c.c.fps}
const PO_=V(),VO_=V();
function step(f,dt){
 const L=on(f),J=f.bones,P=J.pelvis,g=f.root,c=f.cl,src=c?c.c:0,nm=f.nm||'';
 // 서 있는 동안에도 무게를 천천히 옮긴다. 발은 붙들려 있어 몸만 흔들린다
 {const w=(!c||!f.rnf&&!f.au&&c.t===L.ct&&!c.c.lift)&&!f.air&&!FREE.test(nm)&&L.sp<.6?1:0;L.sw=(L.sw||0)+(w-(L.sw||0))*(1-Math.exp(-2.5*dt));L.tm=(L.tm||f.ph*3)+dt;if(L.sw>.01){const a=L.tm*(1.05+f.ph*.05),k=f.calm?0:L.sw;P.position.x+=Math.sin(a)*.024*k;P.position.z+=Math.sin(a*.63+1)*.013*k}}
 {const q=f.lwQ||(f.sld&&f.rnf&&f.rd&&f.rd.l<3.0?f.sld>1?[.15,.26]:[.13,-.15]:0),k=1-Math.exp(-(q?8:9)*dt);L.lw=(L.lw||0)+((q&&f.rnf?q[0]:0)-(L.lw||0))*k;L.lp=q&&f.rnf?q[1]:0;if(L.lw>.001)P.position.y-=L.lw}
 L.rp.copy(P.position);L.rq.copy(P.quaternion);g.updateMatrix();
 const pw=t.k.copy(P.position).applyMatrix4(g.matrix),pq=t.d.copy(yq(f,g.rotation.y)).multiply(P.quaternion);
 if(L.ok&&(pw.distanceToSquared(L.pr)>1.7||L.mir!==f.mir||L.rig!==f.rig))L.ok=0;
 if(!L.ok){L.ok=1;L.mir=f.mir;L.rig=f.rig;L.flag=0;L.src=src;L.ct=c?c.t:0;L.sp=0;L.drop=0;L.gs=undefined;L.gf=0;L.lean.set(0,0,0);if(L.av){L.av.set(0,0,0);L.sv.set(0,0,0);L.pp.copy(pw)}
  JN.forEach((n,i)=>{const j=L.j[i];j.r.copy(J[n].quaternion);j.o.copy(j.r);j.on=j.p=0;for(const k of['x','v','wr','wo'])j[k].set(0,0,0)});const j=L.pel;j.r.copy(pq);j.o.copy(pq);j.on=j.p=0;for(const k of['x','v','wr','wo'])j[k].set(0,0,0);L.pr.copy(pw);L.po.copy(pw);for(const k of['vo','x'])L[k].set(0,0,0);for(const s of['l','r']){const F=L.ft[s];F.s=0;F.o.set(0,0,0);F.oy=0;F.t=0}return}
 // 출처가 바뀌었나: 모션이 달라졌거나, 같은 모션의 시간이 건너뛰었나
 let cut=L.flag||src!==L.src;if(!cut&&c&&!c.o.loop&&!c.o.dm&&Math.abs(c.t-L.ct)>dt*3+.05)cut=1;L.flag=0;L.src=src;L.ct=c?c.t:0;
 const fast=c&&FAST.test(c.c.k),lim=fast?70:c?26:16;
 // 골반 위치(세계): 원래 자리를 제 속도로 뒤쫓되 몸이 낼 수 있는 가속(C.acc)을 넘지 않는다. 원래 자리가 뛰거나 한 프레임 멈칫해도 몸은 둥글게 이어진다
 {const dv=/^(dive|slide|scatch)/.test(nm),w=(f.rw>.25||f.rwR>.25)&&L.er&&!f.air&&(dv||!FREE.test(nm))?1:0,mx=dv?.95:.42,k=1-Math.exp(-(w?11:5)*dt);L.ra=L.ra||V();if(w){t.w.copy(L.er).add(L.ra);const l=Math.hypot(t.w.x,t.w.z);if(l>mx){t.w.x*=mx/l;t.w.z*=mx/l}t.w.y=Math.max(-.22,Math.min(.03,t.w.y));L.ra.lerp(t.w,k)}else L.ra.multiplyScalar(1-k);L.er=null}
 {const vr=t.v.copy(pw).sub(L.pr).divideScalar(dt),h=Math.hypot(vr.x,vr.z);if(h>11){vr.x*=11/h;vr.z*=11/h}vr.y=Math.max(-6,Math.min(6,vr.y));L.pr.copy(pw);pw.add(L.ra);if(L.av)pw.add(L.av);
  const A=fast&&!cut?C.acc*2.4:C.acc,w=C.wPos,wy=C.wY,n=Math.max(1,Math.ceil(dt*60-.01)),h_=dt/n;PO_.copy(L.po);VO_.copy(L.vo);
  /* 화면이 느려도 튕기지 않게 잘게 나눠 셈한다. 목표는 지난 장 자리에서 이번 자리로 고르게 옮겨 간다 */
  for(let i=1;i<=n;i++){const r=dt-i*h_,ax=w*w*(pw.x-vr.x*r-PO_.x-VO_.x*h_)+2*w*(vr.x-VO_.x),az=w*w*(pw.z-vr.z*r-PO_.z-VO_.z*h_)+2*w*(vr.z-VO_.z),l=Math.hypot(ax,az),q=l>A?A/l:1,ay=Math.max(-C.accY,Math.min(C.accY,wy*wy*(pw.y-vr.y*r-PO_.y-VO_.y*h_)+2*wy*(vr.y-VO_.y)));
   VO_.x+=ax*q*h_;VO_.y+=ay*h_;VO_.z+=az*q*h_;PO_.addScaledVector(VO_,h_)}}
 const po=pw.copy(PO_);const vo=t.u.copy(VO_);{const k=1-Math.exp(-14*dt),ax=(vo.x-L.vo.x)/dt,az=(vo.z-L.vo.z)/dt;L.ac.x+=(Math.max(-14,Math.min(14,ax))-L.ac.x)*(1-Math.exp(-7*dt));L.ac.z+=(Math.max(-14,Math.min(14,az))-L.ac.z)*(1-Math.exp(-7*dt));L.vo.copy(vo);const s=Math.hypot(vo.x,vo.z);L.sp+=(s-L.sp)*k}L.po.copy(po);
 joint(L.pel,pq,dt,C.wPel,cut,fast?70:14);{const a=Math.atan2(2*(pq.x*pq.z+pq.w*pq.y)*(f.mir<0?-1:1),1-2*(pq.x*pq.x+pq.y*pq.y));let d=a-(L.pyl??a);if(d>Math.PI)d-=6.283185307;if(d<-Math.PI)d+=6.283185307;L.pyl=a;L.py=(L.py||0)+d}
 const pl0=t.c.copy(P.quaternion).conjugate();P.position.copy(po).applyMatrix4(t.m.copy(g.matrix).invert());P.quaternion.copy(yq(f,g.rotation.y).conjugate()).multiply(pq);
 if(f.bat&&f.bat.visible&&f.bk_){const d=pl0.premultiply(P.quaternion);f.bat.position.sub(L.rp).applyQuaternion(d).add(P.position);f.bat.quaternion.premultiply(d)}
 for(let i=0;i<JN.length;i++){const n=JN[i];joint(L.j[i],J[n].quaternion,dt,ARM.test(n)?C.wArm:C.wj,cut,i>12&&c&&c.c.con?22:lim)}
 // 가속하면 앞으로, 멈추려 하면 뒤로 기운다. 굽은 길에서는 안쪽으로 기운다
 if(c&&c.c.len&&f.rnf||L.lean.lengthSq()>1e-5){const run=c&&f.rnf?1:0,y=g.rotation.y,ax=L.ac.x*Math.cos(y)-L.ac.z*Math.sin(y),az=L.ac.x*Math.sin(y)+L.ac.z*Math.cos(y);const k=1-Math.exp(-6*dt);L.lean.x+=(run*(Math.max(-.16,Math.min(.17,az*.016))+(L.lp||0))-L.lean.x)*k;L.lean.z+=(run*Math.max(-.12,Math.min(.12,-ax*.014*(f.mir<0?-1:1)))-L.lean.z)*k;t.e.set(L.lean.x,0,L.lean.z);t.a.setFromEuler(t.e);J.spine_01.quaternion.premultiply(t.b.copy(P.quaternion).conjugate().multiply(t.a).multiply(P.quaternion))}
 // 돌 때는 고개와 가슴이 먼저 가고 골반이 따라온다
 {const a=!f.rnf&&!f.air&&!FREE.test(nm)&&!fast&&L.sp<1.6&&!(c&&c.t<c.c.pt)?Math.max(-.30,Math.min(.30,(f.tr||0)*.34)):0;L.tl=(L.tl||0)+(a-(L.tl||0))*(1-Math.exp(-7.5*dt));if(Math.abs(L.tl)>.003){const m=L.tl*(f.mir<0?-1:1);t.a.setFromAxisAngle(UP,m*.34);J.spine_01.quaternion.premultiply(t.a);J.spine_02.quaternion.premultiply(t.a);J.spine_03.quaternion.premultiply(t.a);J.neck_01.quaternion.premultiply(t.b.setFromAxisAngle(UP,m*.75))}}
 feet(f,L,dt,nm,c,fast)}
// ── 서로 비켜 가기 ──
// 두 몸이 곧 겹칠 것 같으면 덜 바쁜 쪽이 옆으로 비킨다. 자리 계산(root)은 그대로 두고 보이는 몸만 옮기므로 판정과 시간은 달라지지 않는다.
// 붙어 있는 것이 맞는 자세(태그, 슬라이딩, 포옹, 타격)는 건드리지 않는다.
const TOUCH=/^(tag|slide|hslide|dive|scatch|hug|lift|swing|bunt|fly|over|hop|kneel)/,IDLE=/^(ready|rest|watch|hips|uset|ump|set|stand|sad|cheer|roar|clap|getup|lead|high|pump)/,SP={r:.70,t:.75,a:[],m:new WeakMap()};
function space(figs,run,dt){
 const A=SP.a;let n=0;const put=(f,k)=>{const L=f.L_;if(!f.root.visible||!f.ml||!L||!L.ok||f.air||dt>.05){if(L&&L.av)L.av.multiplyScalar(.8);return}if(!L.av){L.av=V();L.sv=V();L.at=V();L.pp=L.pr.clone()}const q=1-Math.exp(-12*dt);t.v.copy(L.pr).sub(L.pp).divideScalar(Math.max(dt,1e-3));if(t.v.lengthSq()>150)t.v.set(0,0,0);L.sv.lerp(t.v,q);L.pp.copy(L.pr);L.at.set(0,0,0);const nm=f.nm||'',go=!!(f.cl&&f.rnf);A[n]=A[n]||{};const o=A[n++];o.f=f;o.L=L;o.k=k;o.no=TOUCH.test(nm);/* 비키지 않는 정도: 공을 다루는 중 4, 달리는 주자 3, 선 주자 2.5, 선 야수 1.5, 자리로 가는 야수 1, 심판 .5 */o.p=k===2?(go?3:2.5):k===1?(go?1:IDLE.test(nm)?1.5:4):.5};
 for(const k in figs)if(k!=='X')put(figs[k],k[0]==='U'?0:1);for(const f of run)put(f,2);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=A[i],b=A[j];if(a.no||b.no||a.k===2&&b.k===2)continue;const dx=a.L.pr.x-b.L.pr.x,dz=a.L.pr.z-b.L.pr.z,r2=dx*dx+dz*dz;if(r2>42)continue;
  const vx=a.L.sv.x-b.L.sv.x,vz=a.L.sv.z-b.L.sv.z,sp=Math.hypot(vx,vz),R=a.p===4||b.p===4?.56:SP.r;let nx,nz,need,w=1;
  if(sp>.6){const tc=Math.max(0,Math.min(SP.t,-(dx*vx+dz*vz)/(sp*sp))),cx=dx+vx*tc,cz=dz+vz*tc,lx=-vz/sp,lz=vx/sp,sd=cx*lx+cz*lz,al=(cx*vx+cz*vz)/sp;if(cx*cx+cz*cz>R*R)continue;const M=SP.m.get(a.f)||SP.m.set(a.f,new Map()).get(a.f);let g=M.get(b.f);if(!g||Math.abs(sd)>.25){g=sd>=0?1:-1;M.set(b.f,g)}need=Math.sqrt(Math.max(0,R*R-al*al))-g*sd;nx=lx*g;nz=lz*g;const u=tc/SP.t;w=1-u*u*(3-2*u)}
  else{const r=Math.sqrt(r2);need=R-r;if(r>.06){nx=dx/r;nz=dz/r}else{nx=1;nz=0}}
  if(!(need>0))continue;const d=a.p-b.p,sa=d>=.5?0:d<=-.5?1:.5;a.L.at.x+=nx*need*w*sa;a.L.at.z+=nz*need*w*sa;b.L.at.x-=nx*need*w*(1-sa);b.L.at.z-=nz*need*w*(1-sa)}
 for(let i=0;i<n;i++){const L=A[i].L;cap(L.at,.8);L.av.lerp(L.at,1-Math.exp(-9*dt));if(L.av.lengthSq()<1e-6)L.av.set(0,0,0)}}
// ── 발 디딤 ──
const H={h:V(),k:V(),a:V(),b:V(),th:Q(),ca:Q(),fo:Q(),d1:V(),d2:V(),tg:V(),D:V(),pole:V(),n1:V(),n2:V(),wa:V(),wb:V(),q:Q(),i:new T.Matrix4(),h0:V(),h1:V(),f1:V(),f2:V(),qa:Q(),qb:Q(),m:new T.Matrix4()};
function feet(f,L,dt,nm,c,fast){
 const J=f.bones,P=J.pelvis,g=f.root,R=f.R,sc=f.sy,free=f.air||FREE.test(nm)||f.nofoot||!!(c&&c.t<c.c.pt),loco=!!(c&&(c.c.len||c.c.d&&!f.au)&&f.rnf),sp=Math.hypot(L.vo.x,L.vo.z);L.still=sp<.25?L.still+dt:0;H.i.copy(g.matrix).invert();const G={},trn=!loco&&!free&&sp<1.5&&(Math.abs(f.tr||0)>.10||Math.abs(f.tv||0)>.55)?1:0,tr=trn?f.tr||0:0,tvv=Math.abs(f.tv||0);L.trn=trn;L.fr=(L.fr||0)+1;let need=0;
 // 비탈과 뜬 발: 두 발의 높이를 먼저 재어 골반을 옮긴다. gd = 골반이 옮겨 간 높이, hb_ = 뿌리(root) 자리의 땅 높이
 const hm=typeof TURF!=='undefined'?TURF.hM:null,hb_=hm?hm(g.position.x,g.position.z):0,md=hm&&Math.hypot(g.position.x,g.position.z+18.05)<4.6;let gd=0;{let q=0,w=0,m=9;for(const s of['l','r']){const th=H.th.copy(P.quaternion).multiply(J['thigh_'+s].quaternion),ca=H.ca.copy(th).multiply(J['calf_'+s].quaternion),fo=H.fo.copy(ca).multiply(J['foot_'+s].quaternion),a=H.a.copy(J['calf_'+s].position).applyQuaternion(th).add(H.h.copy(J['thigh_'+s].position).applyQuaternion(P.quaternion)).add(P.position).add(H.k.copy(J['foot_'+s].position).applyQuaternion(ca)),b=H.b.copy(J['ball_'+s].position).applyQuaternion(fo).add(a).applyMatrix4(g.matrix);a.applyMatrix4(g.matrix);const lo=Math.min(a.y-R[s].an*sc,b.y-(R[s].an+R[s].bl.y)*sc)-g.position.y;m=Math.min(m,lo);if(md){const z=Math.exp(-Math.max(0,lo)/.035);q+=(hm(b.x,b.z)-hb_)*z;w+=z}}
  const pl=c&&/^pit/.test(c.c.k)&&c.t>c.c.rel-.05?1:0,sl=md&&w>1e-6?q/w:0,fl=free||loco||c&&(c.c.len||c.c.k==='hop')?0:Math.max(0,Math.min(pl?.30:.22,m-(pl?.003:.018))),k1=L.gs===undefined?1:1-Math.exp(-15*dt),k2=L.gs===undefined?1:1-Math.exp(-(pl?95:fl>(L.gf||0)?34:20)*dt);L.pl=pl;L.gs=(L.gs||0)+(sl-(L.gs||0))*k1;L.gf=(L.gf||0)+(fl-(L.gf||0))*k2;gd=L.gs-L.gf;if(Math.abs(gd)<1e-4)gd=0;P.position.y+=gd}
 for(const s of['l','r']){const o=G[s]=L['g'+s]=L['g'+s]||{h:V(),k:V(),a:V(),th:Q(),ca:Q(),fo:Q(),wa:V(),wb:V(),tg:V(),dy:0};
  o.th.copy(P.quaternion).multiply(J['thigh_'+s].quaternion);o.ca.copy(o.th).multiply(J['calf_'+s].quaternion);o.fo.copy(o.ca).multiply(J['foot_'+s].quaternion);
  o.h.copy(J['thigh_'+s].position).applyQuaternion(P.quaternion).add(P.position);o.k.copy(J['calf_'+s].position).applyQuaternion(o.th).add(o.h);o.a.copy(J['foot_'+s].position).applyQuaternion(o.ca).add(o.k);
  o.wb.copy(J['ball_'+s].position).applyQuaternion(o.fo).add(o.a).applyMatrix4(g.matrix);o.wa.copy(o.a).applyMatrix4(g.matrix);
  // 베이스를 밟고 받는 자세: 뒤에 남긴 발을 베이스 모서리(f.pin)에 댄다
  {const on_=f.pin&&/^(stretch|digout)/.test(nm)&&s===(nm.endsWith('~')?'l':'r')?1:0;o.pw=(o.pw||0)+(on_-(o.pw||0))*(1-Math.exp(-14*dt));if(o.pw>.01&&f.pin){let dx=f.pin[0]-o.wa.x,dz=f.pin[1]-o.wa.z;const l=Math.hypot(dx,dz);if(l<1.1){const k=o.pw*Math.min(1,.62/Math.max(.01,l));dx*=k;dz*=k;o.wa.x+=dx;o.wa.z+=dz;o.wb.x+=dx;o.wb.z+=dz;o.sh=1}}else o.sh=0}
  const F=L.ft[s],O=L.ft[s==='l'?'r':'l'],gy=g.position.y+(L.pl?L.gs||0:gd),ha=o.wa.y-gy-R[s].an*sc,hb=o.wb.y-gy-(R[s].an+R[s].bl.y)*sc,lo=Math.min(ha,hb),tip=(z=>z*z*(3-2*z))(Math.max(0,Math.min(1,(ha-hb)/.055))),hl=Math.hypot(o.wb.x-o.wa.x,o.wb.z-o.wa.z),yk=Math.max(0,Math.min(1,(hl-.05)/.07)),ry=Math.atan2(o.wb.x-o.wa.x,o.wb.z-o.wa.z);/* 발끝이 땅을 향해 서 있으면 발 방향을 알 수 없으므로 돌리지 않는다 */
  const ref=t.m2.copy(o.wa).lerp(o.wb,tip);F.t+=dt;let ox=F.o.x,oz=F.o.z,oy=F.oy,lift=0;
  // 붙든 발에서 원래 자세 발까지의 어긋남
  const near=a=>{while(a>Math.PI)a-=6.28319;while(a<-Math.PI)a+=6.28319;return a};
  if(F.s===1){if(F.an===undefined)F.an=tip;if(F.an!==tip){const q=tip-F.an,dx=o.wb.x-o.wa.x,dz=o.wb.z-o.wa.z,cs=Math.cos(F.oy),sn=Math.sin(F.oy);F.p.x+=(dx*cs+dz*sn)*q;F.p.z+=(-dx*sn+dz*cs)*q;F.an=tip}ox=F.p.x-ref.x;oz=F.p.z-ref.z;oy=near(F.yaw-ry)*yk;const e=Math.hypot(ox,oz),still=L.still>.18;
   if(free||lo>(loco?.075:C.lockOut)&&(loco||c||lo>.10)){F.s=0;F.t=0}
   else if(loco){const fw=sp>.8?((ref.x-F.lx)*L.vo.x+(ref.z-F.lz)*L.vo.z)/sp/dt:0;if(e>.34||fw>3.4&&F.t>.04){F.s=0;F.t=0}}
   else{const ld=trn&&(tr*(f.mir<0?-1:1)>0?'l':'r')===s,m=L.pl&&O.s!==1?.62:fast?C.maxClip:trn?.27:still?.055:C.maxPose,ym=trn?(ld?.36:.50):still?.30:C.yawMax;
    // 돌기 시작하면 도는 쪽 발을 먼저 떼고, 그 발이 땅에 닿은 뒤에 다른 발이 따라온다
    const g0=ld&&Math.abs(tr)>.45&&O.s===1&&O.t>.10&&F.t>.14&&Math.abs(near(F.yaw-ry))<.36,wait_=trn&&!ld&&O.s===1&&Math.abs(oy)<.62&&e<.33&&Math.abs(near(O.yaw-(O.ry??O.yaw)))>.30;
    if((g0||e>m||Math.abs(oy)>ym)&&!wait_&&(O.s!==2||e>(trn?.44:m*2.2))&&(F.t>.05||e>.3)){F.s=2;F.u=0;F.t=0;F.a.copy(F.p);F.ay=oy;F.g0=L.py;const ta=Math.min(1,Math.abs(tr)/1.4);F.d=fast?Math.max(.20,Math.min(.32,.10+e*.42)):trn?Math.max(.17,Math.min(.36,.24+.12*ta-.022*tvv)):Math.max(.13,Math.min(.30,e*.34),Math.min(.27,.26-.035*sp));F.hh=trn?.045+.035*ta:Math.min(.12,.05+e*.14+sp*.012)}}
   // 디딘 발은 발볼을 축으로 돌아갈 수 있다. 발목과 무릎이 비틀리기 전에 발이 따라 돈다
   if(F.s===1){const yl=loco?.42:.72;if(Math.abs(oy)>yl)oy=Math.sign(oy)*yl;if(yk<.92||Math.abs(oy)>yl-.001)F.yaw=ry+(yk<.92?oy:oy/yk)}F.ry=ry}
  if(F.s===2){F.u+=dt/F.d;const u=Math.min(1,F.u),w=(z=>z*z*(3-2*z))(Math.max(0,Math.min(1,(u-.10)/.80))),r=(1-u)*F.d,lead=Math.min(.20,sp*.075),vx=sp>.05?L.vo.x/sp:0,vz=sp>.05?L.vo.z/sp:0;
   // 옮겨 딛을 자리: 몸이 가는 쪽으로 조금 앞서 딛는다. 어긋남은 몸이 움직인 만큼 뒤로 밀리므로 함께 셈한다
   let ty_=0,tx=0,tz=0;if(trn){ty_=Math.sign(tr||f.tv||0)*Math.min(Math.abs(tr),tvv*r+.58);const cx=ref.x-L.po.x,cz=ref.z-L.po.z,cs=Math.cos(ty_),sn=Math.sin(ty_);tx=cx*cs+cz*sn-cx;tz=-cx*sn+cz*cs-cz}F.ty=F.ty===undefined||F.u<dt/F.d*1.5?ty_:F.ty+(ty_-F.ty)*(1-Math.exp(-22*dt));F.tx=F.tx===undefined||F.u<dt/F.d*1.5?tx:F.tx+(tx-F.tx)*(1-Math.exp(-22*dt));F.tz=F.tz===undefined||F.u<dt/F.d*1.5?tz:F.tz+(tz-F.tz)*(1-Math.exp(-22*dt));
   ox=(F.a.x-ref.x)*(1-w)+(vx*lead+F.tx)*w;oz=(F.a.z-ref.z)*(1-w)+(vz*lead+F.tz)*w;oy=Math.max(-2.1,Math.min(2.1,F.ay-(L.py-F.g0)))*(1-w)+F.ty*w;lift=(fast||sp>1.2?4*u*(1-u):6.75*u*(1-u)*(1-u))*F.hh;if(free){F.s=0}else if(u>=1){F.s=1;F.t=0;F.an=tip;F.p.copy(ref);F.p.x+=ox;F.p.z+=oz;F.yaw=ry+oy}}
  else if(F.s===0){const k=Math.exp(-(loco?13:9)*dt);ox=F.o.x*k;oz=F.o.z*k;oy=F.oy*k;const fv=Math.hypot(ref.x-F.lx,ref.z-F.lz)/dt;/* 공중에서 앞으로 나가는 발은 땅을 스치지 않게 살짝 든다 */const lt_=!free&&fv>1.6?Math.max(0,Math.min(.075,(fv-1.6)*.05)-Math.max(0,lo)):0;F.lf=(F.lf||0)+(lt_-(F.lf||0))*(1-Math.exp(-22*dt));lift=F.lf;if(!free&&lo<(loco?.045:C.lockIn)&&(!loco||F.t>.10&&fv<3.2)&&!(fv>2.3&&c&&/^pit/.test(c.c.k))){F.lf=0;F.s=1;F.t=0;F.an=tip;F.p.copy(ref);F.p.x+=ox;F.p.z+=oz;F.yaw=ry+oy}}
  F.lx=ref.x;F.lz=ref.z;if(F.s!==0)F.lf=0;F.o.set(ox,0,oz);F.oy=oy;/* 몸이 낮아져도 발은 땅속으로 들어가지 않는다 */if(lo<0&&(!free||!f.air))lift=Math.max(lift,-lo);/* 발밑의 땅이 뿌리 자리보다 낮거나 높은 만큼 */if(md){o.lo=lo;o.rx=ref.x+ox;o.rz=ref.z+oz;lift+=hm(o.rx,o.rz)-hb_-L.gs}o.lift=lift;o.off=o.sh||Math.abs(ox)+Math.abs(oz)>.0008||Math.abs(lift)>.001||Math.abs(oy)>.004;
  o.tg.copy(o.wa);o.tg.x+=ox;o.tg.z+=oz;o.tg.y+=lift;if(oy&&tip){const dx=o.wa.x-o.wb.x,dz=o.wa.z-o.wb.z,cs=Math.cos(oy),sn=Math.sin(oy);o.tg.x+=(dx*cs+dz*sn-dx)*tip;o.tg.z+=(-dx*sn+dz*cs-dz)*tip}
  o.tg.applyMatrix4(H.i);const dh=Math.hypot(o.tg.x-o.h.x,o.tg.z-o.h.z),LL=(R[s].lt+R[s].lk)*.997,mv=Math.sqrt(Math.max(0,LL*LL-dh*dh));if(o.off&&F.s===1&&!loco)need=Math.max(need,o.h.y-o.tg.y-mv)}
 // 다리가 모자라면 골반을 조금 낮춘다
 L.drop+=(Math.max(0,Math.min(.11,need))-L.drop)*(1-Math.exp(-(need>L.drop?26:9)*dt));if(L.drop>.001)P.position.y-=L.drop;
 for(const s of['l','r']){const o=G[s],F=L.ft[s];if(L.drop>.001)o.h.y-=L.drop,o.k.y-=L.drop,o.a.y-=L.drop;if(!o.off&&L.drop<=.001)continue;const lt=R[s].lt,lk=R[s].lk,d1=H.d1.copy(o.k).sub(o.h),d2=H.d2.copy(o.a).sub(o.k),D=H.D.copy(o.tg).sub(o.h),l=Math.max(Math.abs(lt-lk)+.02,Math.min(D.length(),(lt+lk)*.998));D.normalize();
  if(Math.abs(F.oy)>.01){const q=H.q.setFromAxisAngle(UP,Math.max(-.62,Math.min(.62,F.oy*.64))*(f.mir<0?-1:1));d1.applyQuaternion(q);d2.applyQuaternion(q);o.th.premultiply(q);o.ca.premultiply(q)}
  // 지금 자세에서 무릎이 향한 쪽(pole). 다리가 거의 펴져 있으면 넓적다리의 앞쪽을 쓴다
  const D0=H.n1.copy(d1).add(d2).normalize(),pole=H.pole.copy(d1);pole.addScaledVector(D0,-pole.dot(D0));const pl_=pole.length(),z_=H.n2.set(0,0,1).applyQuaternion(H.q.copy(R[s].t).conjugate().premultiply(o.th));z_.addScaledVector(D0,-z_.dot(D0)).normalize();const c1=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};if(pl_>1e-4)pole.divideScalar(pl_);const kz=c1((pl_-.015)/.06)*c1((pole.dot(z_)+.25)/.5);pole.multiplyScalar(kz).addScaledVector(z_,1-kz).normalize();
  H.qa.copy(yq(f,g.rotation.y));if(o.pt===L.fr-1){const q_=H.f1.copy(o.pp).applyQuaternion(H.qb.copy(H.qa).conjugate());q_.addScaledVector(D0,-q_.dot(D0));if(q_.lengthSq()>1e-4){q_.normalize();const ag=Math.acos(Math.max(-1,Math.min(1,q_.dot(pole)))),mx=dt*11;if(ag>mx){pole.multiplyScalar(Math.sin(mx)).addScaledVector(q_,Math.sin(ag-mx)).normalize()}}}o.pp=(o.pp||V()).copy(pole).applyQuaternion(H.qa);o.pt=L.fr;
  const h0=H.h0.crossVectors(D0,pole).normalize();H.q.setFromUnitVectors(D0,D);pole.applyQuaternion(H.q);pole.addScaledVector(D,-pole.dot(D)).normalize();const h1=H.h1.crossVectors(D,pole);
  const an=Math.acos(Math.max(-1,Math.min(1,(lt*lt+l*l-lk*lk)/(2*lt*l)))),n1=H.n1.copy(D).multiplyScalar(Math.cos(an)).addScaledVector(pole,Math.sin(an)),n2=H.n2.copy(D).multiplyScalar(l).addScaledVector(n1,-lt).normalize();
  const fr=(q,a,h)=>{H.f1.copy(h).addScaledVector(a,-h.dot(a)).normalize();H.f2.crossVectors(H.f1,a);return q.setFromRotationMatrix(H.m.makeBasis(H.f1,a,H.f2))};
  const th=H.th.copy(fr(H.qa,n1,h1)).multiply(fr(H.qb,d1.normalize(),h0).conjugate()).multiply(o.th),ca=H.ca.copy(fr(H.qa,n2,h1)).multiply(fr(H.qb,d2.normalize(),h0).conjugate()).multiply(o.ca),fo=H.fo.setFromAxisAngle(UP,Math.max(-.9,Math.min(.9,F.oy))*(f.mir<0?-1:1)).multiply(o.fo);
  if(md){const w=Math.exp(-Math.max(0,o.lo)/.04);if(w>.05){const x=o.rx,z=o.rz,nx=-(hm(x+.05,z)-hm(x-.05,z))/.1*w,nz=-(hm(x,z+.05)-hm(x,z-.05))/.1*w,y=g.rotation.y,cs=Math.cos(y),sn=Math.sin(y);fo.premultiply(H.qa.setFromUnitVectors(UP,H.f1.set((nx*cs-nz*sn)*(f.mir<0?-1:1),1,nx*sn+nz*cs).normalize()))}}
  J['thigh_'+s].quaternion.copy(H.q.copy(P.quaternion).conjugate()).multiply(th);J['calf_'+s].quaternion.copy(H.q.copy(th).conjugate()).multiply(ca);J['foot_'+s].quaternion.copy(H.q.copy(ca).conjugate()).multiply(fo)}}
// 맨손 처리: 오른팔 두 마디를 풀어 손바닥을 공(f.rtR)에 댄다
function reachR(f){const J=f.bones,g=f.root,w=f.rwR;g.updateMatrixWorld(true);H.i.copy(g.matrixWorld).invert();const L=(o,n)=>o.setFromMatrixPosition(J[n].matrixWorld).applyMatrix4(H.i),gq=(o,n)=>{o.identity();for(let k=J[n];k&&k.isBone;k=k.parent)o.premultiply(k.quaternion);return o};const S=L(H.h,'upperarm_r'),E=L(H.k,'lowerarm_r'),K=L(H.a,'hand_r'),P=H.b.copy(f.hand('R')).applyMatrix4(H.i),la=S.distanceTo(E),lb=E.distanceTo(K),D=H.D.copy(f.rtR).applyMatrix4(H.i).sub(P).multiplyScalar(w).add(K).sub(S),l=Math.max((la+lb)*.34,Math.min(D.length(),(la+lb)*.985));D.normalize();const d1=H.d1.copy(E).sub(S).normalize(),d2=H.d2.copy(K).sub(E).normalize(),pole=H.pole.set(-.45,-1,-.25);pole.addScaledVector(D,-pole.dot(D)).normalize();const an=Math.acos(Math.max(-1,Math.min(1,(la*la+l*l-lb*lb)/(2*la*l)))),n1=H.n1.copy(D).multiplyScalar(Math.cos(an)).addScaledVector(pole,Math.sin(an)),n2=H.n2.copy(D).multiplyScalar(l).addScaledVector(n1,-la).normalize();const cl=gq(H.q,'clavicle_r'),ua=gq(H.th,'upperarm_r'),fa=gq(H.ca,'lowerarm_r');ua.premultiply(H.fo.setFromUnitVectors(d1,n1));fa.premultiply(H.fo.setFromUnitVectors(d2,n2));J.upperarm_r.quaternion.copy(cl.invert()).multiply(ua);J.lowerarm_r.quaternion.copy(H.fo.copy(ua).invert()).multiply(fa);const Z=f.L_;if(w>.25&&Z&&f.mdt){Z.er=(Z.e_=Z.e_||V()).copy(f.rtR).sub(f.hand('R'));if(Z.er.length()>1.4)Z.er=null}}
// 뻗은 글러브와 공 사이에 남은 거리
function gap(f){const L=f.L_;if(!L||f.rw<.25||f.rwR>.1)return;const h=f.hand('L');L.er=(L.e_=L.e_||V()).copy(f.rt).sub(h);if(L.er.length()>1.4)L.er=null}
return{space,gap,reachR,C,on,adopt,reset,flag,step,pre,run,keep,FREE}})();
if(typeof module!=='undefined')module.exports=ML;
