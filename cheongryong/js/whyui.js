/* 경기를 가른 숫자를 화면에 보여 주는 조각들. 계산은 park.js·contest.js·why.js가 하고 여기서는 그리기만 한다
   WHYV.park(m)     경기 전: 구장 그림(담장 거리, 바람)과 오늘의 조건 한 줄
   WHYV.show(ev,el) 플레이 뒤: 타구 정보 줄에 바람·담장을 더하고, 결과를 가른 까닭 한 문장을 붙인다. 도루는 투구·송구·주자 시간을 견준다
   WHYV.rep(m)      경기 뒤: 무엇이 경기를 갈랐는지 */
const WHYV=(()=>{
 const f1=x=>(Math.round(x*10)/10).toFixed(1),sec=x=>`${(+x).toFixed(2)}<i>초</i>`;
 function tip(m,p){const w=m.wd||[0,0],out=-w[1],O=[];
  if(p.wet>.35)O.push('젖은 바닥이라 땅볼이 느리고 바운드가 고르지 않습니다');
  if(p.dome)O.push('돔구장이라 바람이 없습니다');else if(out>2.4)O.push('바깥으로 부는 바람에 뜬공이 멀리 갑니다');else if(out<-2.4)O.push('맞바람이라 큰 타구가 잘 넘어가지 않습니다');
  if(p.d[2]<=116)O.push('담장이 가까워 한 방을 조심해야 합니다');else if(p.d[2]>=121&&!O.length)O.push('외야가 넓어 발 빠른 외야수가 빛납니다');
  if(p.s==='흙')O.push('흙바닥이라 불규칙 바운드가 잦습니다');
  return O.slice(0,2)}
 function park(m){if(typeof PARK==='undefined')return'';let p;try{p=PARK.info(m)}catch(e){return''}
  const K=.5,pk=PARK.env(m).pk,P=[];for(let i=0;i<=16;i++){const a=-Math.PI/4+Math.PI/2*i/16,r=PARK.fence(a,pk)*K;P.push([48+Math.sin(a)*r,66-Math.cos(a)*r])}
  const w=m.wd||[0,0],s=Math.hypot(w[0],w[1]),q=v=>v.toFixed(1),ln=Math.min(17,5+s*3.2),ux=s?w[0]/s:0,uy=s?w[1]/s:0,cx=48,cy=29,x2=cx+ux*ln/2,y2=cy+uy*ln/2,x1=cx-ux*ln/2,y1=cy-uy*ln/2,T=tip(m,p);
  return`<div class="pkv_"><svg viewBox="0 0 96 72" role="img" aria-label="담장 왼쪽 ${Math.round(p.d[0])}, 가운데 ${Math.round(p.d[2])}, 오른쪽 ${Math.round(p.d[4])}미터"><path class="g" d="M48 66L${P.map(v=>q(v[0])+' '+q(v[1])).join('L')}Z"/><path class="i" d="M48 66l9.700-9.700-9.700-9.700-9.700 9.700z"/><path class="f" d="M${P.map(v=>q(v[0])+' '+q(v[1])).join('L')}"/>${!p.dome&&s>=.8?`<path class="w" d="M${q(x1)} ${q(y1)}L${q(x2)} ${q(y2)}M${q(x2-ux*4-uy*3)} ${q(y2-uy*4+ux*3)}L${q(x2)} ${q(y2)}L${q(x2-ux*4+uy*3)} ${q(y2-uy*4-ux*3)}"/>`:''}</svg>
<div><b>${p.d.length>4?`${Math.round(p.d[0])} / ${Math.round(p.d[2])} / ${Math.round(p.d[4])}<i>m</i>`:''}</b><span>${p.s}, 파울 지역 ${p.foul}</span><span>${p.dome?'돔구장':`${p.temp}도, ${p.wind||'바람 없음'}`}</span></div>${T.length?`<p>${T.join('. ')}.</p>`:''}</div>`}
 function show(ev,el){if(!el||!ev)return;const W=ev.why;let box=el.querySelector('.tmk_');
  if(W&&W.steal&&!box&&/^(SB|CS)$/.test(ev.res)){const s=W.steal;el.insertAdjacentHTML('beforeend',`<div class="tmk_"><span>투구<b>${sec(s.tp)}</b></span><span>포수 송구<b>${sec(s.pop)}</b></span><span>주자<b>${sec(s.run)}</b></span><span>${ev.res==='SB'?'주자가 빨랐던':'송구가 빨랐던'} 차이<b>${sec(Math.abs(s.gap))}</b></span></div>`);box=el.querySelector('.tmk_')}
  else if(W&&box&&ev.EV){const X=[];if(W.wind&&Math.abs(W.wind)>=2)X.push(`<span>바람<b>${W.wind>0?'+':'-'}${Math.round(Math.abs(W.wind))}<i>m</i></b></span>`);if(W.fence&&ev.dist>W.fence-20)X.push(`<span>그 방향 담장<b>${Math.round(W.fence)}<i>m</i></b></span>`);if(X.length)box.insertAdjacentHTML('beforeend',X.join(''))}
  // 결정적인 문장은 이미 중계 글 끝에 붙어 있다(whyV 3.4 이상). 나머지만 따로 보여 준다
  if(ev.whyT&&!(ev.whyV>=3.4)&&!el.querySelector('.tmw_')){if(box)box.insertAdjacentHTML('beforeend',`<p class="tmw_">${ev.whyT}</p>`);else el.insertAdjacentHTML('beforeend',`<div class="tmk_"><p class="tmw_">${ev.whyT}</p></div>`)}}
 function rep(m){if(typeof WHY==='undefined')return'';let L=[];try{L=WHY.report(m)||[]}catch(e){}return L.length?`<p><b>경기를 가른 것</b></p><ul class="whr_">${L.map(x=>`<li><b>${x.k}</b>${x.t}</li>`).join('')}</ul>`:''}
 return{park,show,rep}})();
