// 매치 엔진: 공 하나하나가 결과를 만든다.
// 구종과 코스를 고르고, 제구만큼 빗나가고, 타자가 칠지 말지 정하고, 맞은 공은 타구 속도와 발사각으로 날아가 야수의 발과 겨룬다.
// 투수의 고유 회전과 익스텐션. 구속이 같아도 공 끝이 다르다. KBO 직구 평균 2,200회 안팎을 기준으로 삼았다
const TMK=p=>{if(p.tmk)return p.tmk;const r=seeded('tm'+p.id+p.n),g=()=>(r()+r()+r()+r()-2)*1.7,z=cl(g()*.8+((p.st.brk??50)-50)*.012,-2.2,2.4),ext=1.78+((p.ht||180)-180)*.009+g()*.07;Object.defineProperty(p,'tmk',{value:{z,ext},configurable:true,enumerable:false});return p.tmk};
const SPN={fb:15.3,ts:14.6,si:14.4,ct:16,sl:18.2,hs:17.6,vs:17.4,sw:19.4,sv:19.6,cv:21.4,dc:21,kc:20.4,ch:12.6,cc:12.8,pb:9.5,fk:8.6,sp:9.6,sc:14,kn:2.2};
const tmNote=p=>{const t=TMK(p);return t.z>1?'떠오르는 직구':t.z>.35?'힘 있는 직구':t.z<-1?'가라앉는 직구':t.z<-.35?'묵직한 직구':'평균적인 직구'};
// 타구 방향 성향(6.6): 타고난 특성이다. m 당긴 쪽으로 쏠리는 정도, s 흩어지는 폭, ev·con 타구 속도와 정확도에 주는 차이
const SPR={pull:{n:'당겨치기',d:'타구가 당긴 쪽으로 몰린다. 힘이 실리지만 시프트에 걸리기 쉽다',m:.235,s:.285,ev:2.0,con:-1},
 oppo:{n:'밀어치기',d:'바깥쪽 공을 결대로 밀어 반대쪽으로 보낸다',m:-.10,s:.30,ev:-2.2,con:3},
 fan:{n:'부채꼴 타법',d:'좌우를 가리지 않고 고르게 보낸다. 시프트가 통하지 않는다',m:.02,s:.42,ev:-1.2,con:2.4},
 '':{n:'보통',d:'당긴 타구가 조금 더 많다',m:.10,s:.33,ev:0,con:0}};
// 힘이 좋으면 당겨치기, 정확하면 부채꼴이 나오기 쉽다. 이름과 얼굴로 정해 늘 같다
function sprOf(p){if(!p)return'';if(p.spr!==undefined&&SPR[p.spr])return p.spr;const w=(p.cap?.pow??p.st?.pow??50)-50,c=(p.cap?.con??p.st?.con??50)-50,a=cl(.22+w*.0055-c*.002,.08,.42),b=cl(.12+c*.0022-w*.0022,.05,.24),f=cl(.12+c*.0045,.05,.30),x=seeded('spr'+p.n+(p.face||0))();return p.spr=x<a?'pull':x<a+b?'oppo':x<a+b+f?'fan':''}
// 왼쪽·가운데·오른쪽으로 가는 타구 비율(%). l 좌타석이면 1
const sprPct=(p,l)=>{const o=SPR[sprOf(p)],m=(l?1:-1)*(o.m-.05),F=x=>{const z=(x-m)/o.s,t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-d:d},L=F(-.262),R=1-F(.262);return[Math.round(L*100),100-Math.round(L*100)-Math.round(R*100),Math.round(R*100)]};
const SIM=(()=>{
 const Q=Math.PI/4,fence=(a,k)=>PARK.fence(a,k??EN.pk),sg=x=>1/(1+Math.exp(-x)),ES={fb:1,ts:1,si:1,ct:1};
 const POS={P:[0,-17],'1B':[16,-25],'2B':[9,-35.5],SS:[-9,-35.5],'3B':[-16,-25],LF:[-33,-73],CF:[0,-87],RF:[33,-73],C:[0,1.4]},INF=['1B','2B','3B','SS','P'],OUT=['LF','CF','RF'];
 // 타구의 비행: 중력, 공기 저항, 회전이 만드는 양력을 0.02초마다 쌓아 간다. 항력 계수와 회전수는 일리노이대 앨런 네이선 교수의 타구 모형을 따른다
 // 땅에 닿으면 튀고, 마찰로 느려지다 구르고, 담장에 맞으면 되돌아 나온다. 경기 결과도 화면의 공도 이 궤적 하나를 쓴다
 const DT=.02,NM=430,X_=new Float32Array(NM),Y_=new Float32Array(NM),Z_=new Float32Array(NM),RD=Math.PI/180,W0=[0,0];
 // 지금 경기의 환경: 구장(담장·파울 지역), 공기 밀도, 바닥. 경기 결과와 화면의 공이 같은 값을 쓴다
 const PH={e:.44,mu:.40,ro:3.1},E0={pk:PARK.T.std,rho:1,G:PH,hop:.01,wet:0,dEV:0};let EN=E0;
 function run(EV,LA,d0,l,w,full,G=EN.G){const pk_=EN.pk,ka=.01765*EN.rho;const v0=EV/3.6,la=LA*RD,fx=Math.sin(d0),fz=-Math.cos(d0),ph=d0/RD,wb=cl(120*LA-763,-2600,4800),sd=cl(94*ph+(l?-849:849),-3000,3000)*.42,rpm=Math.hypot(wb,sd)||1,om=rpm*.10472*.0369,ax=-fz*wb/rpm,ay=-sd/rpm,az=fx*wb/rpm,cd=.3008+.0292*rpm/1000;
  let x=0,y=.95,z=-.35,vx=v0*Math.cos(la)*fx,vy=v0*Math.sin(la),vz=v0*Math.cos(la)*fz,n=0,i0=-1,wl=0,hr=0,nb=0,ro=0,xl=0,zl=0,hg=0,top=0,sp=1,st=0;const air=!!(w[0]||w[1]);
  for(let i=0;i<900;i++){if(n<NM&&!st){X_[n]=x;Y_[n]=y;Z_[n]=z;n++}else if(!hr)break;
   if(!ro){const q=air?Math.min(1,.3+y/14):0,ux=vx-w[0]*q,uz=vz-w[1]*q,s=Math.sqrt(ux*ux+vy*vy+uz*uz)||.01,S=sp*om/s,k=ka*s,c=k*S/(.4+2.32*S),D=k*cd;
    const lx=ay*uz-az*vy,ly=az*ux-ax*uz,lz=ax*vy-ay*ux;vx+=(c*lx-D*ux)*DT;vy+=(c*ly-D*vy-9.81)*DT;vz+=(c*lz-D*uz)*DT}
   else{const s=Math.hypot(vx,vz),q=Math.max(0,s-(G.ro+.0045*s*s)*DT)/(s||1);vx*=q;vz*=q;if(s<.25){if(n<NM){X_[n]=x;Y_[n]=y;Z_[n]=z;n++}break}}
   x+=vx*DT;y+=vy*DT;z+=vz*DT;if(y>top)top=y;
   if(!hr&&x*x+z*z>4200&&z<0){const a=Math.atan2(x,-z),aa=Math.abs(a);if(aa<1.05){const r=Math.hypot(x,z),f=aa>Q?PARK.foul(a,pk_):PARK.fence(a,pk_);if(r>=f){if(aa<Q&&y>PARK.wh(a,pk_)+.12)hr=i;else{const nx=x/r,nz=z/r,vn=vx*nx+vz*nz;vx=(vx-vn*nx)*.78-vn*nx*.34;vz=(vz-vn*nz)*.78-vn*nz*.34;vy*=.62;x=nx*(f-.12);z=nz*(f-.12);sp=.1;if(!wl)wl=n;if(i0<0){i0=n;xl=x;zl=z;hg=n*DT}}}}}
   if(hr&&!st){const a=Math.atan2(x,-z),o=Math.hypot(x,z)-PARK.fence(a,pk_);if(y<1.9+o*.6)st=n}
   if(y<.04){y=.04;if(i0<0&&!hr){i0=n;xl=x;zl=z;hg=n*DT;if(!full)break}if(hr){xl=x;zl=z;hg=i*DT;break}
    if(!ro){const s=Math.hypot(vx,vz)||.01,e=vy<-9?G.e*.86:G.e,J=Math.min(G.mu*(1+e)*-vy,s*.285);vx*=1-J/s;vz*=1-J/s;vy=-vy*e;sp*=.25;nb++;if(vy<.55){vy=0;ro=1}}}}
  return{n,i0,wl,hr,st,xl,zl,hg,top,nb}}
 // 땅에 떨어질 자리가 h.dir이 되도록 휘는 만큼 미리 안쪽으로 내보낸다. 바람은 그다음에 밀어낸다
 const aim=(h,l)=>{if(h.LA<9)return h.dir;const r=run(h.EV,h.LA,h.dir,l,W0,0);return h.dir-(Math.atan2(r.xl,-r.zl)-h.dir)};
 const flight=f=>{const e0=EN;EN=f.en||E0;const r=run(f.EV,f.LA,f.d0,f.l,f.w||W0,1);r.x=X_.slice(0,r.n);r.y=Y_.slice(0,r.n);r.z=Z_.slice(0,r.n);r.dt=DT;EN=e0;return r};
 const fly=(v,a)=>{const r=run(v,a,0,0,W0,0);return[Math.hypot(r.xl,r.zl),r.hg]};
 // 볼카운트마다 존에 넣으려는 비율과 타자의 적극성 [볼][스트라이크]
 const ZI=[[.65,.56,.37],[.70,.62,.47],[.78,.69,.56],[.88,.79,.67]],SW=[[-.70,.12,1.12],[-.30,.32,1.22],[-.15,.52,1.38],[-3.0,.40,1.58]];
 const K={con:2.18,foul:.445,pop:.062,ev:128.2,evs:20.5,la:11,las:24,err:.018};
 function ctx(m,o,d){const b=m.batter.p,p=m.pitcher,P=m.pitEff(),B=m.batEff(),s=m.half,l=btS(b,p)==='좌',th=p.th==='좌'?-1:1,same=btS(b,p)===p.th,fm=p.fm||0,seen=Math.min(4,m.bs_.get(b.id)?.pa_||0),T=n=>o===n,D=n=>d===n;
  for(const X of[P,B])for(const k in X)if(k!=='tired'&&k!=='lim'&&k!=='n'&&X[k]>62)X[k]=62+(X[k]-62)*.62;const c={b,p,P,B,l,th,fm,o,d,pos:d==='dp'||d==='infield'?d:m.al_?m.al_():'',sp:SPR[sprOf(b)],z:[...Array(9)].map((_,i)=>zV(b,l,i)),bs:m.bs,out:m.outs,cnt:null,con:0,ev:0,la:0,sw:0,ch:0,zi:0,lk:null,am:null,guess:0,sl:0,wd:m.wd,seen,tm:TMK(p)};
  c.m=m;c.en=EN=PARK.env(m);c.ev+=EN.dEV;
  // 같은 투수를 세 번째 만나면 눈에 익는다. 지친 투수일수록 더 크다
  c.con+=(same?-1:1)*(fm>1?4.2:2.2)+[0,.6,2.0,3.2,3.6][seen]*(1+(1-P.tired)*2);
  {const b0=m.bs[0],o1=m.outs<2;c.dp_=!!(b0&&o1);c.r3_=!!(m.bs[2]&&o1);c.run_=m.canSteal()&&b0&&(b0.st.spd??40)>=58?1:0}
  // 스킬은 확률이 아니라 공 하나의 힘으로 바뀐다
  c.con-=m.ske(b,'k','B')*170+m.ske(p,'pk','P')*170;c.pk=m.ske(p,'pk','P')*170;c.ch-=m.ske(b,'bb','B')*13;const bab=m.ske(b,'bab','B')-m.ske(p,'weak','P')+(m.buff['luck'+m.half]?.035:0)-(m.buff['dluck'+(1-m.half)]?.028:0);c.ev+=bab*230;c.con+=bab*60;c.ev+=m.ske(b,'hr','B')*330;c.la+=m.ske(b,'fly','B')*42-m.ske(p,'gb','P')*60;c.xb=m.ske(b,'xb','B');
  if(T('wait')){c.sw=-.62;c.ch=-.30;c.con-=3;c.zi+=.035}if(T('power')){c.ev+=8.5;c.la+=4;c.con-=13;c.sw+=.12;c.ch+=.08}if(T('contact')){c.ev-=8.5;c.con+=16;c.la-=4;c.sw+=.1}if(T('first')){c.fst=1;c.con+=2.5;c.ev+=2.5}if(T('sf')){c.la+=8;c.con-=4;c.ev-=1.5;c.sw+=.05}c.ev+=c.sp.ev;c.con+=c.sp.con;if(T('push')){const o=sprOf(b)==='oppo';c.sp={...c.sp,m:-.20,s:.28};c.ev-=o?3.5:6.5;c.con+=o?2:0;c.la-=2}if(T('hnr')){c.hnr=1;c.con+=7;c.ev-=5;c.la-=7}
  if(D('attack')){c.zi+=.12;c.ev+=(B.pow-50)*.22-.5;c.con+=(B.con-50)*.16-1;c.sw+=.08}if(D('tempt')){c.zi-=.12;c.con-=5;c.ch+=.12+(50-B.eye)*.022;c.ev-=2}
  return c}
 // 구종 고르기: 불리하면 직구, 유리하면 결정구. 같은 공을 거듭 던지지 않는다
 function pickT(c,b,s,last){const ks=Object.keys(c.p.pt||{fb:0}),beh=b-s,w=ks.map(k=>(ES[k]?(k==='fb'?2.1:1.1)*(1+beh*.17):Math.max(.25,1+(c.p.pt[k]||0)*.07)*(s===2?1.55:1)*(1-Math.max(0,beh)*.17))*(k===last?.72:1)*(c.dp_&&(k==='si'||k==='ts')?1.45:1)*(c.r3_&&(k==='fk'||k==='kn'||k==='cv')?.82:1)*(c.run_?(ES[k]?1.14:.90):1));let x=R()*sum(w);for(let i=0;i<ks.length;i++){x-=w[i];if(x<=0)return ks[i]}return ks[0]}
 // 파울 지역의 뜬공: 파울 지역이 넓은 구장일수록, 야수의 발이 빠를수록 잡힌다
 function foulTry(c,h){const m=c.m,w=c.wd||W0,d0=aim(h,c.l),r=run(h.EV,h.LA,d0,c.l,w,1),a=Math.atan2(r.xl,-r.zl),D=Math.hypot(r.xl,r.zl);if(Math.abs(a)<=Q||r.hg<1.2)return null;const lim=PARK.foul(a,EN.pk)-.7;if(D>lim+1.2)return null;let u=null;
  for(const k in POS){const of=OUT.includes(k),C=k==='C',[x,z]=spot(k,c.pos,0),f=m.fldAt(k),v=go_(r.hg-.12,C?.62:of?FK.ort:.55,(of?FK.ov:C?5.6:6.4)+(Math.min(f.v,76)-50)*.03,.6)+.9-Math.hypot(x-r.xl,z-r.zl);if(!u||v>u.v)u={k,v,f}}
  const p=sg((u.v+Math.min(0,(lim-D))*2)/.8-EN.wet*.3);if(R()>=p)return null;const O={EV:h.EV,LA:h.LA,bt:h.LA<24?'LD':'FB',foulfly:1,fp:u.k,f:u.f,dir:a,dist:D,hang:r.hg,at:[r.xl,r.zl],tc:Math.max(.3,r.hg-.14),mg:u.v,rt:4.42,gem:u.v<.6&&u.k!=='C'?1:0,fl:{EV:h.EV,LA:h.LA,d0,l:c.l,w,en:enF()}};return{EV:h.EV,LA:h.LA,dir:a,pre:O}}
 function foulPop(c,b,s,y,st){if(R()>K.pop+(y>.2?.05:0)+(st-50)*.0012)return null;const l=c.l?-1:1,q=R(),a=(q<.60?l:-l)*(Q+.04+Math.abs(gauss())*(q<.60?.62:.42)+(q>.9?1.1:0));return foulTry(c,{EV:cl(82+gauss()*15,52,128),LA:cl(56+gauss()*14,24,84),dir:cl(a,-3,3)})}
 const enF=()=>({pk:EN.pk,rho:EN.rho,G:EN.G});
 function pa(c,cn){let b=cn?.b||0,s=cn?.s||0,last=cn?.t,lv=cn?.v||0,lz=null,n=0,guess=0;const P=c.P,B=c.B,pit=[],pd=[],sig=cl(.70-(P.ctl*.55+P.cmd*.45-50)*.0098,.28,1.15);let aimd=0;
  while(n++<18){const t=pickT(c,b,s,last),br=!ES[t],T=PT[t];
   // 노리는 자리
   let tz,ti=null;const zone=R()<cl(ZI[b][s]+c.zi-(br&&s===2?.10:0)+(br?-.03:.03),.12,.95);
   if(c.am!=null&&(zone||R()<.62)){ti=c.am;tz=[(ti%3-1)*.66,(1-(ti/3|0))*.66]}
   else if(zone){const w=c.z.map((h,i)=>Math.exp(-h*cl(.05+(P.cmd-35)*.011,.05,.6))*(i===4?.45:1)*(br&&i>5?1.8:1)*(!br&&i<3?(c.dp_?.85:1.15):1)*(c.dp_&&i>5?1.18:1));let x=R()*sum(w);ti=0;for(;ti<8;ti++){x-=w[ti];if(x<=0)break}tz=[(ti%3-1)*.62,(1-(ti/3|0))*.62]}
   else{const e=1.22+R()*.25,q=R(),aw=c.l?-1:1;tz=br?(q<.68?[(R()-.4)*1.1*aw,-e]:[aw*e,-.4+R()*.6]):(q<.42?[(R()-.5)*1.2,e]:q<.84?[aw*e,(R()-.5)*1.3]:[-aw*e,(R()-.5)])}
   const x=tz[0]+gauss()*sig*.92,y=tz[1]+gauss()*sig*(br?1.06:.96),ax=Math.abs(x),ay=Math.abs(y),inz=ax<1.07&&ay<1.05,cx=cl(Math.floor((x+1)*1.5),0,2),cy=cl(Math.floor((1-y)*1.5),0,2),cell=cy*3+cx,h=c.z[cell];
   const v=Math.round(kmh(c.p.st.vel)-(1-P.tired)*14-R()*4+T.v+(R()-.5)*3),q={...m0(c,t),v,lx:x,ly:y,zc:inz?cell:null};{const a=c.tm;q.rpm=Math.round(v*(SPN[t]||15)*(1+a.z*.045)*(.985+R()*.03)/10)*10;q.ivb=Math.round((t==='fb'?39:t==='ct'?24:t==='ts'?24:t==='si'?14:30-T.y*112)*(.6+v/350)+(br?-a.z*2:a.z*4.2)+(R()-.5)*5);q.hb=Math.round(-q.x*62+(R()-.5)*5);q.ext=Math.round((a.ext+(R()-.5)*.08)*100)/100}
   // 구위: 직구는 구속과 제구, 변화구는 휘는 폭. 앞 공과 속도나 높이가 다르면 타이밍이 어긋난다
   let st=br?P.brk*.86+(c.p.pt[t]||0)*.75+P.vel*.14:P.vel*.86+P.cmd*.14+(c.p.pt[t]||0)*.4;st+=br?c.tm.z*1.3:c.tm.z*2.1+(y>.2?c.tm.z*1.2:0);st+=(c.tm.ext-1.78)*9;if(last){const dv=Math.abs(v-lv),dy=lz?Math.abs(lz[1]-y):0;st+=Math.min(6,dv*.26)+Math.min(2.5,dy*1.3)-(t===last&&dv<5&&dy<.5?3.2:0)}if(s===2)st+=c.pk||0;
   const mid=Math.max(ax,ay),dist=inz?0:Math.hypot(Math.max(0,ax-1.05),Math.max(0,ay-1.05));
   // 몸에 맞는 공
   if((c.l?x>1.95:x<-1.95)&&ay<2.2&&R()<.42){pit.push('H');pd.push(q);return{r:'HBP',pit,pd}}
   let k=0;const lk=c.lk!=null&&c.lk===cell,lk2=c.lk!=null&&!lk;
   let pS=inz?SW[b][s]+.80-(mid>.72?(mid-.72)*1.7:0)*(s===2?.4:1)+(h>0?h*.12:0)+c.sw*(s===2?.12:1)+(B.eye-50)*.004
     :SW[b][s]-.62-dist*(s===2?2.5:3.1)+(br?.34:0)+(st-50)*.012-(B.eye-50)*.033+c.ch*2+c.sw*(s===2?.2:.8);
   if(c.lk!=null&&s<2)pS+=lk?1.5:inz?-.35:-.2;if(c.fst&&n===1&&!cn?.n)pS+=inz?2.2:.7;if(c.hnr)pS+=2.4;if(c.sl)pS+=inz?1.6:.3;
   last=t;lv=v;lz=[x,y];
   if(R()>=sg(pS)){if(inz){s++;q.sw=0;pd.push(q);if(s>=3){pit.push('K');return{r:'K',look:1,pit,pd,c:cell}}pit.push('S')}else{b++;pd.push(q);if(b>=4){pit.push('B4');return{r:'BB',pit,pd}}pit.push('B')}continue}
   // 휘두른다
   q.sw=1;let pc=K.con-(inz?mid*.38:.75+dist*2.3)+(B.con+c.con-st)*.0225-(br?.12:0)+(c.lk!=null?(lk?.85:lk2&&inz?-.17:0):0)+h*.05+(s===2?.12:0)-c.guess;
   if(R()>=sg(pc)){s++;pd.push(q);if(s>=3){pit.push('K');return{r:'K',pit,pd,c:cell}}pit.push('S');continue}
   if(R()<K.foul+(inz?0:.10)+(s===2?.02:0)-(c.hnr||c.sl?.12:0)-(lk?.10:0)){const u=foulPop(c,b,s,y,st);if(u){pit.push('X');pd.push(q);return{r:'X',pit,pd,c:cell,lk,...u}}if(s<2)s++;pd.push(q);pit.push('F');continue}
   pit.push('X');pd.push(q);
   // 맞은 타구: 힘과 정확도, 공의 위력과 코스가 속도를 정하고 공의 높이가 각도를 정한다
   const sq=gauss()+(B.con+c.con*.45-st)*.019+(inz?.22-mid*.42:-.75)+h*.10+(lk?.75:0)-c.guess*.8,EV=cl(K.ev+(B.pow-50)*.40+(B.con-50)*.12+c.ev+sq*K.evs-Math.max(0,sq)*2.2+(br?-1.5:1),58,186);
   let LA=K.la+c.la+(br?0:c.tm.z*1.6)+y*7+(br?-1.2:1)+(B.pow-50)*.07+gauss()*(K.las-Math.max(-1.2,Math.min(1.6,sq))*7.5)*(c.sl?.6:1);if(c.sl)LA-=9;
   const pull=c.l?1:-1,sp=pull*(c.sp.m+(br?.07:-.03)+(c.l?x:-x)*.05-(v>142?.07:0)+(LA<8?.10:-.02))+gauss()*c.sp.s,dir=cl(sp,-Q*.985,Q*.985);
   // 파울 선을 벗어난 타구는 파울이다. 뜬공이면 바람에 밀려 넘어가기도 하고, 야수가 파울 지역에서 잡기도 한다
   if(Math.abs(sp)>Q*.985||LA>=9&&Math.abs(dir)>Q*.80){let out=Math.abs(sp)>Q*.985,h={EV,LA:cl(LA,-38,86),dir:sp};if(LA>=9){const r=run(EV,h.LA,aim(h,c.l),c.l,c.wd||W0,0);out=Math.abs(Math.atan2(r.xl,-r.zl))>Q;if(!out)h.dir=dir}if(out){const u=LA>=16?foulTry(c,h):null;if(u){return{r:'X',pit,pd,c:cell,lk,...u}}pit.pop();pit.push('F');if(s<2)s++;continue}}
   return{r:'X',pit,pd,EV,LA,dir,c:cell,lk,sq}}
  return{r:'BB',pit,pd}}
 const m0=(c,t)=>{const T=PT[t],f=c.fm,z=ES[t],p=c.p,X=T.x*(T.x>0?[.8,1,1.3,1.15][f]:[.75,1,1.25,1.1][f])+(z?[.03,-.03,-.13,-.12][f]:f===2?.08:0),Y=t==='fb'?[-.14,-.07,.08,-.16][f]:T.y*(z?[.9,1,1.25,1.35][f]:[1.12,1,.7,.42][f]);return{t,n:T.n,f,x:X*c.th,y:Y,q:t==='fb'?p.st.vel:p.st.brk+(p.pt[t]||0)}};
 // 수비 위치: 전진 수비와 병살 수비는 실제로 선 자리가 바뀐다
 // 시프트: 타자가 많이 보내는 쪽으로 여섯 명이 옮겨 선다(sL 왼쪽, sR 오른쪽). 2루를 사이에 두고 양쪽에 두 명씩은 지킨다. bunt는 1·3루수가 앞으로 나와 달려들 채비를 한다
 const SL={'3B':[-17.4,-25.8],SS:[-12.6,-36.4],'2B':[2.4,-38.0],'1B':[13.8,-26.0],LF:[-38,-71],CF:[-9.5,-86.5],RF:[25,-76.5]},MIR={'3B':'1B','1B':'3B',SS:'2B','2B':'SS',LF:'RF',RF:'LF',CF:'CF'},BN={'3B':[-12.8,-16.8],'1B':[12.8,-16.8],'2B':[12.6,-31],SS:[-3.6,-35.6]};
 const move=(k,d,x,z)=>{if(d==='sL')return SL[k]||[x,z];if(d==='sR'){const q=MIR[k]&&SL[MIR[k]];return q?[-q[0],q[1]]:[x,z]}if(d==='bunt')return BN[k]||[x,z];return null};
 const spot=(k,d,sl)=>{let[x,z]=POS[k];const mv=move(k,d,x,z);if(mv)[x,z]=mv;if(d==='infield'&&INF.includes(k)&&k!=='P'){x*=.93;z*=.80}else if(d==='dp'&&(k==='SS'||k==='2B')){x*=.60;z*=.93}else if(d==='deep'&&OUT.includes(k)){x*=1.07;z*=1.07}else if(d==='shallow'&&OUT.includes(k)){x*=.90;z*=.90}else if(d==='line'){if(k==='1B'||k==='3B'){x*=1.17;z*=.98}else if(k==='LF'||k==='RF')x*=1.09}if(sl&&(k==='3B'||k==='1B')){x*=.80;z*=.62}return[x,z]};
 // 타구 처리: 야수의 발, 손, 어깨와 타자의 발이 시간을 다툰다
 // 달려간 거리: 반응한 뒤 속도가 차오른다
 const go_=(t,rt,v,ta)=>{const q=t-rt;return q<=0?0:v*(q-ta*(1-Math.exp(-q/ta)))};
 const FK={iv:6.42,irt:.39,ita:.42,ig:1.2,ov:7.1,ort:.72,ota:.92,og:.6,tr:1.02,ih:.17,b2:-.55,b3:-.27,lp:.5,lo:.30,cb:.75,pr:.42,pg:1.2,g2:.46,g3:.26};
 function field(m,c,h){EN=c.en||PARK.env(m);const get=k=>{c.fc=c.fc||{};let f=c.fc[k];if(!f){f={...m.fldAt(k)};if(f.v>64)f.v=64+(f.v-64)*.6;c.fc[k]=f}return f},w=c.wd||W0,LA=cl(h.LA,-38,86),bspd=c.B.spd,t1=4.42-(bspd-50)*.0125-(c.l?.10:0),O={EV:h.EV,LA:h.LA};
  let d0=aim(h,c.l),r=run(h.EV,LA,d0,c.l,w,1),an=Math.atan2(r.xl,-r.zl);const gb=h.LA<9,Kv=(k,a,b)=>a+(get(k).v-50)*b;O.bt=gb?'GB':h.LA<24?'LD':'FB';
  if(!gb&&Math.abs(an)>Q){let u=null;for(const k in POS){const of=OUT.includes(k),[a,b]=spot(k,c.pos,0),v=go_(r.hg-.12,of?FK.ort:.5,Kv(k,of?FK.ov:6.5,.03),.6)+1-Math.hypot(a-r.xl,b-r.zl);if(!u||v>u.v)u={k,v}}
   if(u.v>0&&R()<sg(u.v/1.2+.6)){O.foulfly=1;O.fp=u.k;O.f=get(u.k);O.dir=an;O.dist=Math.hypot(r.xl,r.zl);O.hang=r.hg;O.at=[r.xl,r.zl];O.tc=Math.max(.3,r.hg-.14);O.fl={EV:h.EV,LA,d0,l:c.l,w,en:enF()};return O}
   d0+=Math.sign(an)*Q*.972-an;r=run(h.EV,LA,d0,c.l,w,1);an=cl(Math.atan2(r.xl,-r.zl),-Q*.995,Q*.995)}
  O.rt=t1;O.dir=gb?h.dir:an;O.hang=r.hg;O.fl={EV:h.EV,LA,d0,l:c.l,w,en:enF()};O.dist=Math.hypot(r.xl,r.zl);if(r.hr){O.hr=1;return O}
  // 먼저 손이 닿는 야수: 궤적을 따라가며 야수의 발이 공보다 빠른 첫 자리를 찾는다
  const seek=(k,i0,i1,ym,V,rt,ta,g,cm,ps)=>{const[a,b]=ps||spot(k,c.pos,c.sl&&c.bite);let bm=-99,bi=i0;for(let i=i0;i<i1;i+=2){if(Y_[i]>ym)continue;const q=go_(i*DT,rt,V,ta)+g-Math.hypot(X_[i]-a,Z_[i]-b);if(q>bm){bm=q;bi=i}if(q>=cm)return{k,i,mg:q,ok:1}}return{k,i:bi,mg:bm}},far=(k,i)=>{const[a,b]=spot(k,c.pos,c.sl&&c.bite);return Math.hypot(X_[i]-a,Z_[i]-b)};
  const at=i=>[X_[i],Z_[i]];
  if(gb){const hp=h.EV>80&&R()<EN.hop+(m.wear||0)*.030?1:0;if(hp)O.hop=1;let i1=8;while(i1<r.n&&X_[i1]*X_[i1]+Z_[i1]*Z_[i1]<2100)i1++;let best=null;
   for(const k of['P','1B','2B','3B','SS','C']){const p=k==='P',C=k==='C',o=seek(k,C?30:p?12:16,i1,2.35,Kv(k,p||C?5.2:FK.iv,.030),p?.50:C?.62:FK.irt,p||C?.5:FK.ita,(p?.85:C?.5:FK.ig+(k==='3B'||k==='1B'?FK.cb:0))+(get(k).v-50)*.010-(hp&&!p&&!C?.75:0)-EN.wet*.05,.35);if(C&&!o.ok)continue;if(!best||(o.ok&&(!best.ok||o.i<best.i))||(!o.ok&&!best.ok&&o.mg>best.mg))best=o}
   if(best&&R()<(best.ok?.985:sg(best.mg/FK.ih-.6))){const f=get(best.k),[tx,tz]=at(best.i),t=best.i*DT,off=far(best.k,best.i),D=Math.hypot(tx-19.4,tz+19.4),un=best.k==='1B'&&D<9,th=t+(un?.25+D/6.2:FK.tr-(f.arm-50)*.002+Math.min(.34,Math.max(0,off-1.5)*.055)+D/(30.5+(f.arm-50)*.075)+EN.wet*.05+gauss()*.035*(1.6-f.v/100));O.fp=best.k;O.at=[tx,tz];O.off=off;O.f=f;O.mg=best.mg;O.tm=th;O.tg=O.tc=t;O.rt=t1;O.dist=Math.hypot(tx,tz);const z=CT.race(th-t1,.15);O.g1=z.m;if(z.ok){O.hit=1;O.inf=1;O.b=1;O.rest=O.at}return O}
   O.hit=1;O.thr=best?.k||'SS';O.dist=30;return pick(O,c,get,r,i1-4,go_,Kv)}
  let best=null;const e=Math.max(4,r.i0);
  for(const k in POS){const of=OUT.includes(k);if(k==='C'&&(O.dist>16||r.hg<2))continue;const p=k==='P'||k==='C',V=Kv(k,of?FK.ov:p?5.0:6.6,.030),o=seek(k,of?20:9,e,of?2.7:2.95,V,of?FK.ort:p?.5:.40,of?FK.ota:.45,(of?FK.og:1.35)+(get(k).v-50)*.022,99,spot(k,c.pos,0));o.of=of;const v=o.mg+(of?0:-1.2);if(!best||v>best.v)best={...o,v}}
  {const f=get(best.k);O.fp=best.k;O.f=f;const p=sg(best.mg/(best.of?FK.lo*2.4:FK.lp)+(best.of?.55:.1));if(R()<p){let i=best.i;if(best.mg>.9){const of=best.of,p=best.k==='P'||best.k==='C',V=Kv(best.k,of?FK.ov:p?5.0:6.6,.030),[a,b]=spot(best.k,c.pos,0),q=j=>go_(j*DT,of?FK.ort:p?.5:.40,V,of?FK.ota:.45)+.9-Math.hypot(X_[j]-a,Z_[j]-b);for(let j=e-1;j>10&&Y_[j]<2.05;j--)if(q(j)>.4)i=j}O.at=at(i);O.tc=i*DT;O.mg=best.mg;O.off=far(best.k,i);O.gem=best.mg<(best.of?1.0:.5)&&best.k!=='C'&&best.k!=='P'?1:0;return O}}
  O.hit=1;if(!best.of)O.thr=best.k;O.wall=!!r.wl;return pick(O,c,get,r,e,go_,Kv)}
 // 빠진 공을 주우러 간다. 공이 구르는 길목을 끊거나, 담장에서 튕겨 나온 공을 쫓는다
 function pick(O,c,get,r,i0,go_,Kv){let b=null;for(const k of[...OUT,'SS','2B','1B','3B']){const of=OUT.includes(k),[a,q]=spot(k,c.pos,0),V=Kv(k,of?FK.ov:6.4,.03),lim=b?Math.min(r.n,b.i):r.n;for(let i=Math.max(i0,20);i<lim;i+=2){if(Y_[i]>1.7)continue;if(go_(i*DT,(of?FK.pr:.6)+(O.wall&&of?.25:0),V+.2,.55)+FK.pg>=Math.hypot(X_[i]-a,Z_[i]-q)){b={k,i};break}}}
  if(!b){const i=r.n-1,z=OUT.map(k=>[k,Math.hypot(POS[k][0]-X_[i],POS[k][1]-Z_[i])]).sort((p,q)=>p[1]-q[1])[0];b={k:z[0],i,t:FK.ort+.3+z[1]/6.6}}
  const f=get(b.k),t=Math.max(b.t||0,b.i*DT)+(O.wall?.15:0),ji=Math.min(r.n-1,Math.round(t/DT)),x=X_[ji],z=Z_[ji];O.f=f;O.fp=b.k;O.rest=[x,z];O.tc=t;O.get=t;O.at=O.bt==='GB'?undefined:[r.xl,r.zl];if(O.thr===b.k)O.thr=undefined;
  // 타자 주자가 한 베이스를 더 갈지: 공을 줍는 시간 + 송구 시간과 자기 발을 견준다. 무리하면 잡힌다
  const s=c.B.spd,D2=Math.hypot(x,z+38.8),D3=Math.hypot(x+19.4,z+19.4),wt=EN.wet*.06,t2=t+1.05+CT.thr(D2,f.arm).t+wt,t3=t+1.35+CT.thr(D3,f.arm-3).t+wt,s2=8.25-(s-50)*.024-(c.l?.1:0)+wt,s3=11.35-(s-50)*.038+wt,g=gauss()*.26,m3=t3-s3,m2=t2-s2,o2=c.out===2;O.b=1;O.rn=[t2,s2];
  if(m3+g>FK.g3+(o2?.10:0)){const q=CT.race(m3+.12,.16);O.rn=[t3,s3];O.bm=q.m;O.bD=D3;if(q.ok)O.b=3;else{O.b=2;O.bo=1}}
  else if(m2+g>FK.g2-c.xb*2.4){const q=CT.race(m2+.05,.16);O.bm=q.m;O.bD=D2;if(q.ok)O.b=2;else O.bo=1}
  return O}
 // 기대 안타율: 같은 속도와 각도의 타구를 여러 방향으로 보내 안타가 되는 비율
 const xba=(m,c,h)=>{if(!c)return 0;if(h.pre)return .02;let n=0;for(let i=0;i<60;i++){const O=field(m,c,{...h,dir:cl(gauss()*.36,-Q*.98,Q*.98)});if(O.hit||O.hr)n++}return n/60};
 return{set env(e){EN=e||E0},get env(){return EN},xba,ctx,pa,field,fly,flight,fence,K,FK,PH,POS,spot,move}})();
// 구장 바람: 돔은 잔잔하고, 바닷가와 언덕은 세다. x는 1루 쪽, z는 홈 쪽이 +
function windOf(m){const v=venOf(m)[0],p=PARK.get(m.pk||v);if(p.dome)return[0,0];const r=seeded('w'+(S?.year||0)+'|'+m.day+'|'+v),[a0,q,k]=p.w,s=(r()+r())*k,u=(r()*2-1),a=q>0?a0+u*Math.PI*(1-q*.8):r()*Math.PI*2;return[Math.sin(a)*s,-Math.cos(a)*s]}
const windN=w=>{const s=Math.hypot(...w);if(s<.8)return'바람 없음';const a=Math.atan2(w[0],-w[1])*180/Math.PI,b=Math.abs(a);return`${b<30?'가운데 담장 쪽':b>150?'홈 쪽':a>0?(b<100?'오른쪽 담장 쪽':'1루에서 홈 쪽'):(b<100?'왼쪽 담장 쪽':'3루에서 홈 쪽')}으로 초속 ${s.toFixed(1)}m 바람`};
