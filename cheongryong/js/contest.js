// 시간 다툼: 도루, 번트, 송구와 주자, 태그업을 모두 초 단위로 재어 겨룬다. 먼저 닿는 쪽이 이긴다
// race(M,s): M은 주자에게 유리한 시간 차(초), s는 그날그날의 흔들림. ok면 주자가 산다. m은 실제로 벌어진 시간 차
const CT=(()=>{
 const sg=x=>1/(1+Math.exp(-x)),B=[[0,0],[19.4,-19.4],[0,-38.8],[-19.4,-19.4]],hy=Math.hypot,r2=x=>Math.round(x*100)/100;
 const race=(M,s,q=R)=>{const u=cl(q(),1e-4,1-1e-4);return{ok:u<sg(M/s),m:M-s*Math.log(u/(1-u)),p:sg(M/s)}};
 const sp=r=>(r?.st?.spd??40)-50,iq=r=>((r?.aca??50)-50);
 // 상수: 주자 시간은 고교 평균 발(50)을 기준으로 한 초
 const K={mot:.965,pop2:2.03,pop3:1.66,tag:.12,r12:3.455,r23:3.13,sps:.0085,arms:.0066,ss:.165,
  h2:6.88,h3:6.93,h1d:11.22,rs:.15,adv:.028,h12:3.62,h3h:3.32,fly:.17};
 // 외야 송구: 멀수록 공이 느려지고, 아주 멀면 내야수가 끊어 던지는 쪽이 빠르다
 const thr=(D,arm)=>{const v=30.5+(arm-50)*.085,t=D/v*(1+Math.max(0,D-45)*.0035),c=D/(v+1.2)+.62;return D>58&&c<t?{t:c,rl:1}:{t,rl:0}};
 // 투수가 발을 들어 공이 포수에 닿을 때까지: 동작 + 공이 날아가는 시간. 폼이 크면 느리고, 견제 기술과 침착함이 줄여 준다
 function pitT(M){const p=M.pitcher,P=M.pitEff(),v=Math.max(95,kmh(p.st.vel)-(1-P.tired)*14),big=/tornado|highkick|windup|sky|stone/.test(p.sgp||'')?.05:0,ks=Object.keys(p.pt||{fb:0}),br=ks.filter(k=>!/^(fb|ts|si|ct)$/.test(k)).length/Math.max(1,ks.length);
  return K.mot+big+((p.fm||0)>1?.03:0)-((p.st.men??50)-50)*.0012-M.ske(p,'sbd','q')*.8+(p.th==='좌'?-.02:0)+.42*138/(v-br*5)}
 // i: 뛰는 주자가 있는 자리(0 1루, 1 2루)
 function steal(M,i,o={}){const r=M.bs[i],c=M.fldAt('C'),tp=pitT(M),pop=(i?K.pop3:K.pop2)-(c.arm-50)*K.arms*(i?.85:1)-(c.v-50)*.0012,wet=PARK.env(M).wet,
   ex=(M.trust(r)+(M.off.me&&S.pl.includes(r)?(r.pers==='능구렁이'?.04:0)+(capOn('fox')?.03:0):0)+M.ske(r,'sb',o.q||'q'))*.78,
   tr=(i?K.r23:K.r12)-sp(r)*K.sps+wet*.05-ex-(i?0:M.pitcher.th==='좌'?-.03:0)-iq(r)*.0006,td=tp+pop+K.tag+wet*.03-(o.ds||0);
  return{tp,pop,tr,td,M:td-tr,p:cl(sg((td-tr)/K.ss),.05,.96)}}
 // 1·3루 더블스틸: 2루로 가던 송구를 끊어 홈으로 되던지는 시간과 3루 주자의 발
 function d13(M){const r=M.bs[2],q=M.bs[0],c=M.fldAt('C'),s=M.fldAt('SS'),td=.78-(c.arm-50)*.003+37/33.5*.97+.72-(s.v-50)*.002+36/(33+(s.arm-50)*.06)+.16,tr=3.93-sp(r)*.0125-iq(r)*.0015-M.ske(r,'sb','q')*.5-(sp(q))*.002;return{td,tr,M:td-tr,p:cl(sg((td-tr)/.20),.10,.90)}}
 // ---- 안타 뒤 주자들: 한 베이스 더 갈지 판단하고, 뛰면 송구와 겨룬다
 const bold=M=>{const t=M.off;if(t.bold===undefined){if(t.me)t.bold=0;else{const r=seeded('bold'+t.n);t.bold=(r()-.5)*.14}}return t.bold+(t.me&&M.pln&&M.pln.k==='run'?.09:0)};
 function adv(M,n,b,ev,ps,hit,hnr){const O=M._O,o0=M.outs,near=hit&&O&&O.rest&&!O.inf&&O.get!==undefined,f=near?M.fldAt(O.fp):null,nb=[null,null,null],d=M.sc[M.half]-M.sc[1-M.half],late=M.inn>=7,bo_=near?bold(M):0;let dead=0;
  const tryB=(r,to,tr,k)=>{const x=to===4?0:-19.4,z=x,D=hy(O.rest[0]-x,O.rest[1]-z),t=thr(D,f.arm),td=O.get+k+t.t+(ev.wetB||0),tR=tr-sp(r)*K.adv-(o0===2?.36:0),g=td-tR,
    th=(o0===2?(to===4?-.06:.30):o0===1?(to===4?.05:.10):(to===4?.17:.16))+(late&&d<0&&d>=-1&&to===4?-.05:0)+(d<-3||late&&d<-1?.10:0)-bo_-(hnr&&to===3?.2:0);
   if(g+gauss()*.19*(1-iq(r)*.006)<=th)return{go:0,g};const q=race(g,K.rs);return{go:1,ok:q.ok,m:q.m,td,tR,D,rl:t.rl}};
  const note=(r,to,q)=>{const W=ev.why;if(!W||!q||!q.go)return;const z={who:r.n,to,thr:r2(q.td),run:r2(q.td-q.m),gap:r2(q.m),out:q.ok?0:1,rl:q.rl,D:Math.round(q.D)};if(!W.run||z.out||Math.abs(z.gap)<Math.abs(W.run.gap)&&!W.run.out)W.run=z};
  for(let i=2;i>=0;i--){const r=M.bs[i];if(!r)continue;let t=i+1+n,q=null;if(M.outs>=3){continue}
   if(near&&!dead){if(n===1&&i===1)q=tryB(r,4,K.h2,1.15);else if(n===1&&i===0&&!nb[2])q=tryB(r,3,K.h3-(hnr?.7:0),1.25);else if(n===2&&i===0)q=tryB(r,4,K.h1d-(hnr?.7:0),1.5);if(q&&q.go)t=n===1&&i===0?3:4}
   else if(!hit){if(i===1&&n===1&&R()<.34+sp(r)*.008+(o0===2?.15:0))t=4;else if(i===0&&n===1&&!nb[2]&&R()<.22+sp(r)*.006)t=3}
   else if(O&&O.inf&&i===1&&o0===2&&R()<.04+Math.max(0,sp(r))*.003)t=4;
   note(r,t,q);
   if(q&&q.go&&!q.ok){dead=1;M.outs++;ps.o++;ev.asst=O.fp;ev.tb=t;if(t===4)ev.hout=1;else ev.xout=t;ev.moves.push({p:r,f:i+1,t,out:1});continue}
   if(q&&q.go&&!ev.tb)ev.tb=t;
   if(t===4&&hit&&n===1&&i===1&&(r.st.spd??30)>=66)ev.dash=r.n;
   if(t>=4){ev.moves.push({p:r,f:i+1,t:4});M.run(r,ev);if(hit)M.bs_.get(b.id).rbi++;ps.r++}else{while(nb[t-1])t--;nb[t-1]=r;if(t!==i+1)ev.moves.push({p:r,f:i+1,t})}}
  M.bs=nb;if(n>=4){M.run(b,ev);M.bs_.get(b.id).rbi++;ps.r++;ev.moves.push({p:b,f:0,t:4});return}
  // 타자 주자가 한 베이스를 더 노리다 잡히는 경우(앞 주자가 막고 있으면 가지 않는다)
  if(hit&&O&&O.bo&&!dead&&M.outs<3&&!nb[n]){M.outs++;ps.o++;ev.bout=n+1;ev.asst=O.fp;ev.tb=n+1;ev.moves.push({p:b,f:0,t:n+1,out:1});if(ev.why)ev.why.run={who:b.n,to:n+1,gap:r2(O.bm||-.1),out:1,D:Math.round(O.bD||0)};return}
  M.bs[n-1]=b;ev.moves.push({p:b,f:0,t:n})}
 // 밀려가는 진루. h3이면 3루 주자는 제자리
 function push(M,ev,ps,bst,h3){for(let i=2;i>=0;i--){const r=M.bs[i];if(!r||i===2&&h3||i<2&&M.bs[i+1])continue;M.bs[i]=null;ev.moves.push({p:r,f:i+1,t:i+2});if(i===2){M.run(r,ev);ps.r++;if(bst)bst.rbi++}else M.bs[i+1]=r}}
 // ---- 땅볼: 야수가 홈, 2루, 1루 가운데 잡을 수 있는 가장 앞선 주자를 고른다
 function gb(M,ev,O,f,x){const{ps,bst,b,posT,hnr,sl}=x,fp=ev.fp,o0=M.outs,off=O.off||0,D=p=>hy(O.at[0]-p[0],O.at[1]-p[1]),W=ev.why||{},r1=M.bs[0],r2_=M.bs[1],r3=M.bs[2],d=M.sc[M.half]-M.sc[1-M.half],wet=PARK.env(M).wet,
   nm=`${POSN[fp]}${f.p&&f.p.n?' '+jj(f.p.n,'이','가'):'가'}`;let h3=0,why3='';
  const fa=f.p?iq(f.p):0;
  if(r3&&o0<2&&!hnr){const fc=!!(r1&&r2_),in_=posT==='infield',th=O.tc+.72+D(B[0])/(30.5+(f.arm-50)*.06)+(fc?0:.16)+Math.min(.3,off*.05)+wet*.04,rn=K.h3h-sp(r3)*.0125+(fc?.05:0),g=th-rn,tight=M.inn>=7&&Math.abs(d)<=1,soft=fp==='P'||fp==='C';
   const go=fc||g+gauss()*.24*(1-iq(r3)*.006)>(in_?(o0===1?-.40:-.22):soft?-.05:-.34)-(x.offT==='contact'?.22:0)-(d<0&&M.inn>=8?.08:0);
   if(!go)h3=1;else if(fp!=='C'&&(in_||tight&&g<.02||g<-.24&&Math.abs(d)<=3&&!(r1&&!fc))&&g<.16){
    const q=race(g,.15);ev.close=Math.abs(q.m)<.05?1:0;ev.home=1;ev.tb=4;M.bs[2]=null;W.run={who:r3.n,to:4,thr:r2(th),run:r2(th-q.m),gap:r2(q.m),out:q.ok?0:1,D:Math.round(D(B[0]))};
    if(!q.ok){M.outs++;ps.o++;ev.moves.push({p:r3,f:3,t:4,out:1})}else{ev.moves.push({p:r3,f:3,t:4});M.run(r3,ev);bst.rbi++;ps.r++}
    if(r2_&&r1){M.bs[2]=r2_;ev.moves.push({p:r2_,f:2,t:3});M.bs[1]=null}if(r1){M.bs[1]=r1;ev.moves.push({p:r1,f:1,t:2})}M.bs[0]=b;ev.moves.push({p:b,f:0,t:1});ev.res='FC';
    ev.txt=q.ok?`${nm} 홈으로 던졌지만 세이프! ${r3.n} 득점, 타자도 1루에 삽니다`:`${in_?'전진 수비 성공! ':''}${nm} 홈으로, 3루 주자 ${r3.n} 아웃`;return M.fin(ev,true)}}
  if(r1&&o0<2&&!hnr){const pk=fp==='SS'||fp==='3B'||fp==='C'||fp==='P'&&O.at[0]>=0?'2B':'SS',pv=M.fldAt(pk),ps_=SIM.spot(pk,ev.al||''),cov=.9+hy(ps_[0]-B[2][0],ps_[1]-B[2][1])/5.4-(pv.v-50)*.003,
     t2=Math.max(O.tc+.98+Math.min(.3,off*.045)-(f.arm-50)*.0015-(f.v-50)*.002+D(B[2])/28+wet*.03,cov+.08),r12=K.h12-sp(r1)*.0125,g=t2-r12;
   if(g+gauss()*.12*(1-fa*.006)<.06&&!(g>-.12&&fp==='1B')){const q=race(g,.10);
    if(q.ok){ev.res='FC';ev.all=1;M.bs[0]=null;if(r2_){if(r3){M.bs[2]=null;ev.moves.push({p:r3,f:3,t:4});M.run(r3,ev);bst.rbi++;ps.r++}M.bs[2]=r2_;ev.moves.push({p:r2_,f:2,t:3})}else if(r3&&!h3){M.bs[2]=null;ev.moves.push({p:r3,f:3,t:4});M.run(r3,ev);bst.rbi++;ps.r++}M.bs[1]=r1;M.bs[0]=b;ev.moves.push({p:r1,f:1,t:2},{p:b,f:0,t:1});ev.tb=2;W.run={who:r1.n,to:2,thr:r2(t2),run:r2(t2-q.m),gap:r2(q.m),out:0};ev.txt=`${nm} 2루로 던졌지만 세이프! 야수선택으로 모두 살았습니다`;return M.fin(ev,true)}
    M.outs++;ps.o++;M.bs[0]=null;
    const t1=Math.max(t2,O.tc+1)+.71-.17*cl((t2-cov)/.9,0,1)-(pv.v-50)*.0025+27.4/(30.5+(pv.arm-50)*.055)+(sl?(ev.bite?.20:-.04):0)+wet*.05,z=race(t1-O.rt-.02,.20);W.dp={first:r2(t1),run:r2(O.rt),gap:r2(z.m),pv:pk};
    if(!z.ok){M.outs++;ps.o++;ev.moves.push({p:r1,f:1,t:2,out:1},{p:b,f:0,t:1,out:1});ev.res='DP';
     if(M.outs===2&&o0===0&&r2_&&!r3&&fp==='3B'&&off<2.6&&R()<.16){M.bs[1]=null;M.outs++;ps.o++;ev.tp=1;ev.moves.unshift({p:r2_,f:2,t:3,out:1});ev.txt='3루를 밟고, 2루로, 다시 1루로! 삼중살! 단숨에 이닝이 끝났습니다';return M.fin(ev,true)}
     if(M.outs<3)push(M,ev,ps,null,h3);ev.txt=`${POSN[fp]} 앞 병살타`;return M.fin(ev,true)}
    ev.moves.push({p:r1,f:1,t:2,out:1});if(M.outs<3)push(M,ev,ps,bst,h3);M.bs[0]=b;ev.moves.push({p:b,f:0,t:1});ev.res='FC';ev.txt=`${POSN[fp]} 땅볼, 선행 주자 아웃`;return M.fin(ev,true)}}
  M.outs++;ps.o++;
  // 6.0 상황 판단: 주자 2루(1·3루는 비어 있음)에 타구가 3루수·유격수 앞이면 2루 주자는 뛰면 안 된다.
  // 지능이 높은 주자는 타구를 보고 멈추고, 낮은 주자는 3루로 뛰다 걸린다. 수비도 지능이 높을수록 뛰는 주자를 먼저 태그하고 1루까지 노린다
  if(M.outs<3&&r2_&&!r1&&!r3&&!hnr&&(fp==='3B'||fp==='SS')){
   if(R()<cl(.34-iq(r2_)*.007,.05,.62)){if(R()<cl(.62+fa*.008,.25,.95)){M.bs[1]=null;ev.t3=1;
     if(R()<cl(.42+((f.arm??50)-50)*.004-sp(b)*.007,.12,.72)){M.outs++;ps.o++;ev.moves.push({p:r2_,f:2,t:3,out:1,t3:1},{p:b,f:0,t:1,out:1});ev.res='DP';ev.txt=`${POSN[fp]}, 3루로 뛰던 주자를 먼저 태그하고 1루까지! 병살`}
     else{M.bs[0]=b;ev.moves.push({p:r2_,f:2,t:3,out:1,t3:1},{p:b,f:0,t:1});ev.res='FC';ev.txt=`${POSN[fp]} 땅볼, 3루로 뛰던 2루 주자를 태그 아웃`}
     return M.fin(ev,true)}}
   else{ev.res='GO';ev.moves.push({p:b,f:0,t:1,out:1});ev.txt=`${b.n}, ${POSN[fp]} 땅볼 아웃. 2루 주자는 타구를 보고 움직이지 않았습니다`;return M.fin(ev,true)}}
  ev.res='GO';ev.moves.push({p:b,f:0,t:1,out:1});if(M.outs<3)push(M,ev,ps,bst,h3);
  const far_=off>3.4&&fp!=='P'&&fp!=='C'&&fp!=='1B';if(far_)ev.gem=1;
  ev.txt=far_?`${b.n}의 깊은 타구, ${nm} 걷어내 1루로! 호수비${ev.runs?'. 그사이 3루 주자 득점':''}`:h3&&M.bs[2]&&M.outs<3?`${POSN[fp]} 땅볼 아웃, 3루 주자는 묶였습니다`:`${b.n}, ${POSN[fp]} 땅볼 아웃${ev.runs?' 사이 3루 주자 득점':''}`;return M.fin(ev,true)}
 // ---- 태그업: 잡은 자리에서 베이스까지의 송구와 주자의 발. 얕으면 멈추고, 욕심내면 잡힌다
 function tagT(M,O,f,r,to){const x=to===3?-19.4:0,z=to===4?0:to===3?-19.4:-38.8,D=hy(O.at[0]-x,O.at[1]-z);return{g:.95+D/(30.5+(f.arm-50)*.085)*(1+Math.max(0,D-60)*.0025)+PARK.env(M).wet*.05-3.36+sp(r)*.0125,D}}
 function sacFly(M,ev,O,f,x){const r=M.bs[2],{bst,ps,b}=x,d=M.sc[M.half]-M.sc[1-M.half],q0=tagT(M,O,f,r,4);if(q0.g+gauss()*.15*(1-iq(r)*.006)<=(M.outs===2?.02:.14)-(M.inn>=8&&d>=-1&&d<=0?.08:0)-bold(M))return false;
  const q=race(q0.g,.14);M.bs[2]=null;ev.tb=4;if(ev.why)ev.why.run={who:r.n,to:4,thr:r2(q0.g+3.4-sp(r)*.0125),run:r2(q0.g+3.4-sp(r)*.0125-q.m),gap:r2(q.m),out:q.ok?0:1,D:Math.round(q0.D)};
  if(q.ok){ev.moves.push({p:r,f:3,t:4,tag:1});M.run(r,ev);bst.rbi++;bst.ab--;ps.r++;ev.res='SF';ev.txt=`${b.n}의 희생플라이! 3루 주자 득점`;M.tagUp(ev,O,f,ps,1)}
  else{M.outs++;ps.o++;ev.sfx=1;ev.tagout=1;ev.asst=ev.fp;ev.moves.push({p:r,f:3,t:4,tag:1,out:1});ev.txt=`${POSN[ev.fp]} 뜬공에 3루 주자 ${r.n} 홈으로! ${f.p&&f.p.n?jj(f.p.n,'이','가')+' ':''}홈으로 쏜 송구에 아웃`}
  return true}
 function tagUp(M,ev,O,f,ps,sf){if(!O.at)return 0;let n=0;const one=(i,th)=>{const r=M.bs[i];if(!r||M.bs[i+1]||M.outs>=3)return;const q0=tagT(M,O,f,r,i+2),g=q0.g+(sf?.42:0);if(g+gauss()*.14*(1-iq(r)*.006)<=th-bold(M))return;M.bs[i]=null;n++;const q=sf?{ok:1,m:g}:race(g,.14);
   if(q.ok){M.bs[i+1]=r;ev.moves.push({p:r,f:i+1,t:i+2,tu:1});ev.txt+=` ${r.n}, 태그업으로 ${i+2}루까지`}else{M.outs++;ps.o++;ev.moves.push({p:r,f:i+1,t:i+2,tu:1,out:1});ev.tagout=1;ev.txt+=` 태그업한 ${r.n}, ${i+2}루에서 아웃!`}
   if(ev.why&&!ev.why.run)ev.why.run={who:r.n,to:i+2,gap:r2(q.m),out:q.ok?0:1,D:Math.round(q0.D)}};one(1,M.outs===2?.20:.10);one(0,.20);return n}
 // ---- 번트: 방망이에 맞히는 솜씨 → 구르는 속도와 방향 → 달려든 야수의 시간 → 앞 주자와 1루의 시간 다툼
 // q는 난수. 성공률을 보여 줄 때는 따로 만든 난수로 여러 번 굴려 센다
 function bunt(M,P,E,posT,q,c='q',s0=0){const b=M.batter.p,g=()=>(q()+q()+q()+q()-2)/.577,con=(b.st.con??22),sk=M.ske(b,'bunt',c),bs=M.bs,li=bs[2]?2:bs[1]?1:bs[0]?0:-1,ld=li<0?null:bs[li],nas=P.vel*.55+P.brk*.25+P.cmd*.2,wet=E.wet,
   pc=sg(1.30+(con-50)*.021+sk*5.5+M.trust(b)*5-(nas-50)*.018-(posT==='bunt'?.12:0)),pit=[];let s=s0,n=0;
  for(;;){if(q()<.16&&n++<2){pit.push('B');continue}if(q()<pc)break;if(q()<.44||s>=2){pit.push('X');return{r:'pop',pit,nas}}if(li===2&&M.outs<2&&q()<.60){pit.push('X');return{r:'MISS',pit,nas}}pit.push('F');s++}
  pit.push('X');const side=li===1?(q()<.74?-1:1):li===0?(q()<.62?1:-1):q()<.5?1:-1,dir=side*cl(.50+g()*.22,-.2,.77),v=cl(7.0+g()*1.5*(1.2-(con-50)*.007-sk*2)+(nas-50)*.02,2.6,13),a=3.4*(E.G.ro/3.1),ux=Math.sin(dir),uz=-Math.cos(dir),
   ps=t=>{const T=Math.min(t,v/a),w=v*T-a*T*T/2+.6;return[ux*w,uz*w]},cn=posT==='bunt'||posT==='infield',S0={P:[0,-15.6],C:[0,1.2],'1B':cn?[8.6,-12]:[12.6,-18.5],'3B':cn?[-8.6,-12]:[-12.6,-18.5]};let k=null,t=9;
  for(const x of['P','C','1B','3B']){const f=M.fldAt(x),V=(x==='C'?5.4:x==='P'?5.4:6.1)+(f.v-50)*.022,rt=(x==='P'?.52:x==='C'?.42:.24)+wet*.04;for(let i=.4;i<t;i+=.05){const w=ps(i);if(V*(i-rt)+.7>=hy(w[0]-S0[x][0],w[1]-S0[x][1])){if(i<t){t=i;k=x}break}}}
  if(!k){k='P';t=2.6}const at=ps(t),f=M.fldAt(k),av=31+(f.arm-50)*.07,rl=(k==='C'?.80:.86)-(f.v-50)*.002+wet*.05,bat=4.42-((b.st.spd??40)-50)*.0125-(btS(b,M.pitcher)==='좌'?.10:0)+(li<0?-.16:-.08);
  const o={pit,nas,k,t,at,v,dir,r:'SAC'};
  if(ld&&M.outs<2){const to=(li+2)%4,D=hy(at[0]-B[to][0],at[1]-B[to][1]),fc=li===0||li===1&&bs[0]||li===2&&bs[0]&&bs[1],run=(li===2?2.80:li===1?3.36:3.42)-sp(ld)*.0125,T=t+rl+D/av+(fc?0:.15),m=T-run;o.lead={T,run,m,li};
   if(m+g()*.17*(1-iq(f.p)*.006)<-.10){const z=race(m,.14,q);o.lead.m=z.m;o.r=z.ok?'ALL':'FC';return o}}
  const T1=t+rl+.06+hy(at[0]-19.4,at[1]+19.4)/av,z=race(T1-bat,.15,q);o.first={T:T1,run:T1-z.m,m:z.m};if(z.ok)o.r='1B';return o}
 function buntP(M,posT){const E=PARK.env(M),P=M.pitEff(),k=[M.batter.p.id,M.pitcher.id,Math.round(P.vel),Math.round(P.cmd),posT,M.outs,...M.bs.map(x=>x?x.id:0),M.trust(M.batter.p)].join('|');if(M._bk===k)return M._bp;let h=M.batter.p.id?.toString().length*7919+M.outs*31|0;const q=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};let n=0;for(let i=0;i<240;i++){const r=bunt(M,P,E,posT,q).r;if(r==='SAC'||r==='1B'||r==='ALL')n++}M._bk=k;return M._bp=cl(n/240,.05,.97)}
 return{race,thr,pitT,steal,d13,adv,push,gb,sacFly,tagUp,bunt,buntP,K,sg}})();
