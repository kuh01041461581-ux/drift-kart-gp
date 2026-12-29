// 왜 그렇게 됐는가: 플레이마다 결과를 가른 숫자를 모으고(ev.why), 그 가운데 가장 큰 까닭을 한 문장으로 옮긴다(ev.whyT)
const WHY=(()=>{const r1=x=>Math.round(x*10)/10,r2=x=>Math.round(x*100)/100,DN=a=>a<-.52?'왼쪽':a<-.17?'좌중간':a<=.17?'가운데':a<=.52?'우중간':'오른쪽',BN=['','1루','2루','3루','홈'],s2=x=>Math.max(.01,Math.abs(x)).toFixed(2);
 // 타구: 속도·발사각·비거리, 바람이 보태거나 깎은 거리, 그 방향 담장, 수비가 닿는 데 걸린 시간과 여유
 function hit(M,ev,O,h){const E=PARK.env(M),w=O.fl?.w||[0,0],W={EV:Math.round(O.EV),LA:Math.round(O.LA),dist:Math.round(O.dist||0),hang:r2(O.hang||0),park:E.pk.k,temp:E.temp,wet:E.wet,surf:PARK.SN[E.pk.s]};
  if(O.tc!==undefined)W.glove=r2(O.tc);if(O.mg!==undefined)W.spare=r2(O.mg);if(O.off!==undefined)W.ran=r1(O.off);if(O.tm!==undefined){W.throw1=r2(O.tm);W.run1=r2(O.rt);W.gap1=r2(O.g1??O.tm-O.rt)}
  if(O.LA>14&&!O.foulfly&&O.dist>72){W.fence=r1(SIM.fence(O.dir,E.pk));W.wall=r1(PARK.wh(O.dir,E.pk));if(w[0]||w[1]){const e0=SIM.env;SIM.env=E;const r=SIM.flight({...O.fl,w:[0,0]});SIM.env=e0;const d0=Math.hypot(r.xl,r.zl);W.wind=r1(O.dist-d0);if(!O.hr&&r.hr)W.held=1;if(O.hr&&!r.hr)W.pushed=1}
   // 다른 구장이었다면: 가운데 118m, 좌우 98m, 높이 3m의 보통 구장과 견준다
   if(!O.hr&&O.dist>=SIM.fence(O.dir,'sinwol')+1)W.big=1;if(O.hr&&O.dist<SIM.fence(O.dir,'mount')-.5)W.small=1}
  if(O.hop)W.hop=1;return W}
 const ps=(M,p)=>M.ps.get(p.id);
 // 한 문장. 결정적인 까닭이 없으면 빈 문자열
 function line(M,ev){const W=ev.why;if(!W)return'';const r=ev.res,b=ev.bat.n,X=[],P=(v,t)=>X.push([v,t]);
  if(W.steal&&(r==='SB'||r==='CS')){const s=W.steal,g=s.gap;if(Math.abs(g)<.06)P(4,`송구와 주자가 거의 동시에 닿았습니다. ${s2(g)}초 차`);else if(r==='CS')P(3,s.pop<1.95&&s.to===2?`포수가 받아서 2루까지 ${s.pop.toFixed(2)}초, 빨랐습니다`:s.tp<1.36?`투구 동작이 빨라 틈이 없었습니다`:`송구가 ${s2(g)}초 먼저 닿았습니다`);else P(3,s.tp>1.48?`투구 동작이 ${s.tp.toFixed(2)}초로 컸습니다`:s.pop>2.12?`포수 송구가 늦었습니다`:`주자가 ${s2(g)}초 먼저 닿았습니다`)}
  if(r==='HR'){if(W.pushed)P(5,`바람을 타고 ${Math.round(W.wind)}m를 더 날아갔습니다`);else if(W.small)P(3.4,`${DN(ev.dir)} 담장이 ${Math.round(W.fence)}m로 가까운 구장입니다`);else if(W.dist-W.fence>11)P(3,`담장보다 ${Math.round(W.dist-W.fence)}m 더 멀리 떨어졌습니다`)}
  else if(ev.EV&&!ev.bunt){if(W.held)P(5,`맞바람만 아니었으면 넘어갔을 타구입니다. ${Math.abs(Math.round(W.wind))}m를 덜 날아갔습니다`);else if(W.big&&/^(FO|SF|2B|3B|LO)$/.test(r))P(4.4,`${DN(ev.dir)} 담장까지 ${Math.round(W.fence)}m, 깊은 구장이라 넘어가지 않았습니다`);else if(Math.abs(W.wind||0)>=6)P(2.6,`바람 때문에 ${Math.abs(Math.round(W.wind))}m를 ${W.wind>0?'더 날아갔습니다':'덜 날아갔습니다'}`);
   if(ev.foulfly)P(2.4,'파울 지역까지 따라가 잡았습니다');
   if(ev.hop)P(4,r==='E'?'':'바운드가 불규칙했습니다');
   if(ev.ifh)P(3.2,`송구보다 ${s2(W.gap1)}초 빨랐습니다`);else if(r==='GO'&&Math.abs(W.gap1??9)<.08)P(3.4,`${s2(W.gap1)}초 차, 접전이었습니다`)}
  const q=W.run;if(q&&q.gap!==undefined){if(q.out)P(4.6,Math.abs(q.gap)<.08?`${BN[q.to]}에서 ${s2(q.gap)}초 차로 갈렸습니다`:q.D?`${q.D}m 송구가 ${s2(q.gap)}초 먼저 닿았습니다`:'');else if(q.gap<.10&&q.to>1)P(4,`${BN[q.to]}에서 ${s2(q.gap)}초 차로 살았습니다`)}
  if(r==='DP'&&W.dp&&W.dp.gap>-.12)P(3.4,`1루에서 ${s2(W.dp.gap)}초 차였습니다`);if(r==='FC'&&W.dp&&W.dp.gap<.12)P(3,`타자가 ${s2(W.dp.gap)}초 먼저 1루를 밟아 병살을 면했습니다`);
  if(W.bunt){if(W.bunt.roll<=5.5&&r==='SAC')P(2.6,'투수와 포수 사이에 딱 멈춘 번트였습니다');else if(r==='FC'&&!ev.all)P(3,'번트가 강해 야수가 먼저 달려들었습니다');else if(r==='PO'&&W.bunt.nas>60)P(2.4,'공이 좋아 번트를 대기 어려웠습니다')}
  if(r==='K'||r==='BB'){const s=ps(M,ev.pit);if(W.tired<.93&&r==='BB')P(3,`${s.n}구째, 투수가 지쳐 제구가 흔들립니다`);if(W.press>.9&&r==='K')P(1.4,'승부처의 압박을 이겨 냈습니다')}
  if(W.seen>=3&&/^([123]B|HR)$/.test(r)&&(ev.EV>=150||W.tired<.95&&ev.EV>=135))P(2.2,'같은 투수와 세 번째 승부, 공이 눈에 익었습니다');
  X.sort((a,b)=>b[0]-a[0]);const t=X.find(x=>x[1]);if(!t)return'';ev.whyV=t[0];return t[1]}
 // 경기 뒤 분석: 무엇이 경기를 갈랐는지 두 팀을 견줘 문장으로
 function report(m){const A=[0,1].map(h=>{const L=(m.wy||[]).filter(x=>x.h===h),B=L.filter(x=>x.EV),n=B.length||1;return{n:B.length,hard:B.filter(x=>x.EV>=145).length/n,ev:B.reduce((a,x)=>a+x.EV,0)/n,risp:L.filter(x=>x.rp&&x.ab),wind:B.filter(x=>x.held).length,push:B.filter(x=>x.pushed).length,big:B.filter(x=>x.big).length,out:L.filter(x=>x.ro).length,gem:B.filter(x=>x.gem).length,tired:L.filter(x=>x.tired<.93&&x.ob).length}}),N=[0,1].map(i=>m.T[i].n),O=[],P=(v,k,t)=>O.push({v,k,t});
  const c=(a,b,f)=>a>=b?f(0,a,b):f(1,b,a);
  if(A[0].n>5&&A[1].n>5)c(A[0].hard,A[1].hard,(i,a,b)=>P((a-b)*20,'타구',`${jj(N[i],'은','는')} 145km/h가 넘는 타구가 ${Math.round(a*100)}%, 상대는 ${Math.round(b*100)}%였습니다`));
  {const g=i=>{const L=A[i].risp,h=L.filter(x=>x.hit).length;return[h,L.length]},a=g(0),b=g(1);if(a[1]+b[1]>5)P(Math.abs(a[0]-b[0])*1.1+1,'득점권',`득점권에서 ${N[0]} ${a[1]}타수 ${a[0]}안타, ${N[1]} ${b[1]}타수 ${b[0]}안타`)}
  for(const i of[0,1]){if(A[i].out>1)P(A[i].out*1.4,'주루',`${jj(N[i],'은','는')} 베이스에서 주자 ${A[i].out}명을 잃었습니다`);if(A[i].wind)P(A[i].wind*2.6,'바람',`${N[i]}의 홈런성 타구 ${A[i].wind}개를 바람이 막았습니다`);if(A[i].push)P(A[i].push*2.6,'바람',`${N[i]}의 홈런 ${A[i].push}개는 바람을 탔습니다`);if(A[i].big)P(A[i].big*2,'구장',`${N[i]}의 큰 타구 ${A[i].big}개가 깊은 담장 앞에서 멈췄습니다`);if(A[i].gem>4)P(A[i].gem*.6,'수비',`${N[1-i]} 야수들이 호수비로 안타 ${A[i].gem}개를 지웠습니다`);if(A[i].tired>1)P(A[i].tired*1.3,'투수',`${jj(N[i],'은','는')} 지친 투수를 상대로 ${A[i].tired}번 출루했습니다`)}
  return O.sort((a,b)=>b.v-a.v).slice(0,5)}
 const log=(m,ev)=>{const W=ev.why;if(!W)return;(m.wy=m.wy||[]).push({h:ev.half,EV:ev.EV&&!ev.bunt?ev.EV:0,held:W.held,pushed:W.pushed,big:W.big,gem:ev.gem,hit:/^([123]B|HR)$/.test(ev.res),ob:/^([123]B|HR|BB)$/.test(ev.res),ab:!/^(BB|IBB|HBP|SAC|SF|SB|CS|PK|PE|WP|BK)$/.test(ev.res),rp:!!(ev.bases0[1]||ev.bases0[2]),ro:ev.res==='CS'||ev.res==='PK'||ev.hout||ev.xout||ev.bout||ev.tagout,tired:W.tired??1})};
 return{hit,line,report,log}})();
