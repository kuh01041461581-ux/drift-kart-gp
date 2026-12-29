// 구장(경기 결과에 쓰는 값): 담장 거리와 높이, 파울 지역 넓이, 바닥, 바람이 자주 부는 방향, 기온
// 수치는 게임용으로 정한 것이다(실측 자료가 아니다). d 왼쪽 폴·좌중간·가운데·우중간·오른쪽 폴(m), h 같은 자리의 담장 높이(m)
// fb 홈 뒤쪽 그물까지, fe 파울 지역이 좁아지는 정도(작을수록 좁다), s 바닥, w [자주 부는 방향(라디안, 0이 가운데 담장 쪽), 쏠림 0~1, 세기]
const PARK=(()=>{
 const Q=Math.PI/4,T={
  school:{d:[94,110,115,108,93],h:[4,4,4,4,4],fb:15,fe:.52,s:'dirt',w:[0,.1,2.2]},
  local:{d:[97,113,118,113,97],h:[2.8,2.8,2.8,2.8,2.8],fb:17,fe:.57,s:'turf',w:[.6,.3,2.3]},
  sinwol:{d:[98,114,119,114,98],h:[3,3,3,3,3],fb:18,fe:.60,s:'turf',w:[0,.1,2.3]},
  sea:{d:[97,114,120,117,99],h:[3,3,3,3,3],fb:18.5,fe:.62,s:'grass',w:[2.6,.55,3.6]},
  mount:{d:[99,116,121,116,99],h:[2.8,2.8,2.8,2.8,2.8],fb:20,fe:.64,s:'grass',w:[.3,.45,3]},
  port:{d:[98,115,120,115,98],h:[3.4,3.4,3.4,3.4,3.4],fb:19,fe:.62,s:'grass',w:[-1.4,.5,3.6]},
  field:{d:[97,113,116,113,97],h:[3,3,3,3,3],fb:19,fe:.62,s:'grass',w:[0,.1,2.3]},
  pohang:{d:[99,117,122,117,99],h:[2.8,2.8,2.8,2.8,2.8],fb:18,fe:.60,s:'turf',w:[2.2,.4,2.8]},
  mokdong:{d:[98,113.5,118,113.5,98],h:[3,3,3,3,3],fb:17,fe:.56,s:'turf',w:[-.4,.35,2.4]},
  landers:{d:[95,113,120,113,95],h:[2.8,2.8,2.8,2.8,2.8],fb:16.5,fe:.55,s:'grass',w:[.4,.3,2.6]},
  gocheok:{d:[99,116,121,116,99],h:[3.6,3.6,3.6,3.6,3.6],fb:20,fe:.64,s:'turf',dome:1},
  tokyo:{d:[100,111,122,111,100],h:[4.2,4.2,4.2,4.2,4.2],fb:18,fe:.58,s:'turf',dome:1},
  taipei:{d:[99,115,122,115,99],h:[3,3,3,3,3],fb:20,fe:.64,s:'turf',dome:1},
  // 옛 고정 담장(구장 자료가 없을 때)
  std:{d:[98,114.68,120,114.68,98],h:[3.12,3.12,3.12,3.12,3.12],fb:19,fe:.62,s:'grass',w:[0,0,2.3]}};
 T.mokdongn=T.mokdong;T.final=T.mokdong;for(const k in T)if(!T[k].k)T[k].k=k;
 const SN={grass:'천연잔디',turf:'인조잔디',dirt:'흙'},
  // e 튀는 정도, mu 첫 바운드의 마찰, ro 구를 때의 감속(m/s²), hop 불규칙 바운드가 날 확률
  SF={grass:{e:.44,mu:.40,ro:3.1,hop:.013},turf:{e:.49,mu:.37,ro:2.5,hop:.005},dirt:{e:.46,mu:.41,ro:2.8,hop:.032}};
 const get=k=>k&&k.d?k:T[k]||T.std,base=a=>98+22*Math.pow(Math.max(0,Math.cos(a*2)),.8),B5=[98,114.68,120,114.68,98];
 // 다섯 자리 사이는 부드럽게 잇는다
 const mix=(L,a)=>{const u=Math.max(0,Math.min(4,(a+Q)/(Q/2))),i=Math.min(3,u|0),t=u-i,w=t*t*(3-2*t);return L[i]*(1-w)+L[i+1]*w};
 for(const k in T){const p=T[k];if(!p.dv)p.dv=p.d.map((v,i)=>v-B5[i])}
 const fence=(a,k)=>{const p=get(k),b=Math.max(-Q,Math.min(Q,a));return base(b)+mix(p.dv,b)},wh=(a,k)=>mix(get(k).h,a);
 // 파울 지역의 끝(그물·펜스). a는 홈에서 본 방향
 const foul=(a,k)=>{const p=get(k),aa=Math.abs(a),f0=fence(a<0?-Q:Q,p)-1;return f0-(f0-p.fb)*Math.pow(Math.min(1,Math.max(0,aa-Q)/(Math.PI-Q)*1.25),p.fe)};
 // 달마다의 평균 기온(1월부터)
 const TM=[0,3,8,14,19,23,26,27,22,16,9,3];
 function env(m){if(m.env&&m.env.wk===(m.wx?.k||'')+(m.wx?.lv||0)&&(!m.pk||m.env.pk===m.pk))return m.env;
  const v=venOf(m)[0],pk=m.pk||get(v),w=m.wx||{k:'sun',lv:0},wet=pk.dome?0:w.k==='rain'?w.lv:w.k==='snow'?w.lv*.8:0,mo=(2+Math.floor((S?.t||0)/3))%12,r=seeded('tp'+(S?.year||0)+'|'+m.day+'|'+v),
   temp=pk.dome?23:Math.round(TM[mo]+(r()+r()+r()-1.5)*6-(w.k==='rain'?3:w.k==='snow'?Math.max(2,TM[mo]):0)-(v==='mokdongn'||v==='landers'?3:0)),g=SF[pk.s];
  return m.env={wk:(m.wx?.k||'')+(m.wx?.lv||0),v,pk,wet,temp,rho:293/(273+temp),
   G:{e:g.e*(1-.20*wet),mu:g.mu*(1-.22*wet),ro:g.ro*(1+(pk.s==='turf'?.10:.40)*wet)},hop:g.hop*(1+.6*wet),
   dEV:Math.max(-1.6,Math.min(.6,(temp-20)*.06))-1.2*wet}}
 // 화면에 쓰는 구장 소개
 const info=m=>{const e=env(m),p=e.pk;return{n:venOf(m)[1],d:p.d,h:Math.round(Math.min(...p.h)*10)/10,s:SN[p.s],foul:p.fe<=.55?'좁음':p.fe>=.63?'넓음':'보통',temp:e.temp,wind:typeof windN==='function'?windN(m.wd||(m.wd=windOf(m))):'',dome:!!p.dome,wet:e.wet}};
 return{T,get,fence,wh,foul,env,info,SN,Q}})();
