// 투타 정보: 손과 팔 높이, 스위치 히터, 아홉 칸 스트라이크 존의 핫존과 콜드존
const ARM_=['오버핸드','스리쿼터','사이드암','언더핸드'],armN=p=>`${p.th==='좌'?'좌완':'우완'} ${ARM_[p.fm||0]}`,armS=p=>`${p.th==='좌'?'좌완':'우완'} ${['오버','스리쿼터','사이드','언더'][p.fm||0]}`;
// 스위치 히터는 투수의 반대 손 타석에 선다
const btS=(p,q)=>p.bt==='양'?(q&&q.th==='좌'?'우':'좌'):p.bt,batN=p=>p.bt==='양'?'스위치 히터':p.bt==='좌'?'좌타자':'우타자',thBt=p=>`${p.th}투${p.bt}타`;
// 칸 번호: 위에서 아래로 세 줄, 몸쪽에서 바깥쪽으로 세 칸. 값은 -2(콜드)에서 2(핫)
const ZR=['높은','가운데 높이','낮은'],ZC=['몸쪽','한가운데','바깥쪽'],znN=i=>i===4?'한복판':`${ZC[i%3]==='한가운데'?'가운데':ZC[i%3]} ${['높은 공','','낮은 공'][i/3|0]}`.trim()+(i===3||i===5?' 가운데 높이':'');
function hzOf(p){if(p.hz)return p.hz;const r=seeded('hz'+p.id+p.n),g=()=>(r()+r()+r()-1.5)*1.55,c=p.st.con??28,w=p.st.pow??24,e=p.st.eye??30;const v=[...Array(9)].map((_,i)=>{const y=i/3|0,x=i%3;return(c-50)*.018+(w-c)*(x===0?.012:x===2?-.012:0)+(w-c)*(y===2?-.008:.006)+(i===4?.75:0)+(x===2&&y===2?-.55+(e-50)*.012:0)+(x===0&&y===0?-.35:0)+g()});p.hz=v.map(q=>Math.max(-2,Math.min(2,Math.round(q))));return p.hz}
const zV=(p,left,i)=>hzOf(p)[left?(i/3|0)*3+2-i%3:i],zIn=(left,i)=>left?(i/3|0)*3+2-i%3:i;
const zAvg=(p,v)=>Math.max(.05,Math.min(.6,.255+v*.055+((p.st.con??28)-50)*.0019));
// 상대 타자의 존은 전력분석실 수준만큼, 그리고 상대할수록 더 보인다
function zKnow(m,p){if(!m||S.pl.includes(p))return null;const n=Math.min(9,3+(S.fac.data||0)+(mk('sc')?2:0)+(m.bs_.get(p.id)?.pa_||0)*2),h=hzOf(p),L=h.map((v,i)=>[Math.abs(v)*10+(i*7%9)*.5,i]).sort((a,b)=>b[0]-a[0]).slice(0,n).map(x=>x[1]);return new Set(L)}
// 존 그림. 포수 뒤에서 본 모습이라 왼쪽이 우타자의 몸쪽이다
function zBox(p,o={}){const l=o.left??btS(p,o.pit)==='좌',K=o.know;return`<div class="zb ${o.c||''} ${l?'lf':''}" role="${o.pick?'group':'img'}" aria-label="${p.n} 핫존과 콜드존">${[...Array(9)].map((_,i)=>{const j=zIn(l,i),v=hzOf(p)[j],un=K&&!K.has(j),t=o.num?(un?'?':zAvg(p,v).toFixed(3).slice(1)):'';return`<${o.pick?'button':'i'} data-zi="${i}" class="z${un?'x':v+2} ${o.sel===i?'on':''}" ${o.pick?`aria-label="${znN(j)}${un?'':v>0?' 핫존':v<0?' 콜드존':''}"`:''}>${t}</${o.pick?'button':'i'}>`}).join('')}</div>`}
const zSum=p=>{const h=hzOf(p),b=h.map((v,i)=>[v,i]).sort((x,y)=>y[0]-x[0]),A=b.filter(x=>x[0]>0).slice(0,2),B=b.filter(x=>x[0]<0).slice(-2).reverse();return`${A.length?`<b class="zh">강한 코스</b> ${A.map(x=>znN(x[1])).join(', ')}`:'<b class="zh">강한 코스</b> 아직 없음'}<br><b class="zc">약한 코스</b> ${B.length?B.map(x=>znN(x[1])).join(', '):'없음'}`};
const zFix=(p,n=1)=>{const h=hzOf(p),L=h.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]).slice(0,n);for(const[,i]of L)h[i]=Math.min(2,h[i]+1);return L.map(x=>znN(x[1]))};
// 승부 코스 정하기: 투수는 콜드존을 노리고, 제구가 좋을수록 그 자리에 던진다
function zPitch(m,b,pit,P){const l=btS(b,pit)==='좌',cm=P.cmd,mine=m.def.me,h=i=>zV(b,l,i);let t,look=null;
 if(mine&&m.aim!=null){t=m.aim;m.aimN=m.aimL===t?(m.aimN||0)+1:1;m.aimL=t;if(m.aimN>3&&R()<Math.min(.7,(m.aimN-3)*.16))look=t}
 else{const w=[...Array(9)].map((_,i)=>Math.exp(-h(i)*Math.max(.05,.34+(cm-45)*.011))*(i===4?.5:zIn(l,i)===8?1.35:1));let x=R()*sum(w);t=0;for(;t<8;t++){x-=w[t];if(x<=0)break}if(mine){m.aimL=null;m.aimN=0}}
 let c=t;if(R()>=cl(.44+(cm-50)*.0068,.2,.86)){const N=[...Array(9).keys()].filter(i=>i!==t&&Math.abs((i/3|0)-(t/3|0))<=1&&Math.abs(i%3-t%3)<=1);c=R()<.28?4:pick(N)}
 if(m.off.me&&m.look!=null)look=m.look;const v=h(c);let q=v*.011+(c===4?.006:0)-.002,pw=v*2.6,k=-v*.012,hit=0;
 if(look!=null){const d=Math.max(Math.abs((look/3|0)-(c/3|0)),Math.abs(look%3-c%3)),d1=Math.abs((look/3|0)-(c/3|0))+Math.abs(look%3-c%3);if(!d){q+=.055;pw+=8;k-=.035;hit=1}else if(d1===1){q+=.010;pw+=1}else{q-=.014;pw-=2;k+=.013}}
 const f=btS(b,pit)===pit.th?1:-1;q-=.010*f;pw-=1.4*f;k+=.007*f;m.look=null;return{c,v,q,pw,k,hit,aim:mine&&m.aim!=null&&c===t}}
