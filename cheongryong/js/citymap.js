/* ---- 도시 지도: 쉬는 턴에 갈 곳을 지도에서 고른다 ----
   await CITY.rest()      고른 결과 {k:0 숙소 | 1 외출 | 2 병원 | 3 응원단과 약속, p:장소}. 그만두면 null
   CITY.outing(p)         외출 효과를 적용하고 {n:이름, x:글, e:효과}를 돌려준다
   await CITY.show(p,o)   그 장소의 장면을 보여 준다(o = CITY.outing의 결과)
   await CITY.date(n)     졸업생 응원단 n 씨와 갈 곳을 노을 진 지도에서 고른다. 약속 장소 한 줄(DTP와 같은 꼴)을 돌려준다
   지도 그림은 img/city_day·dusk·night.webp 세 장이고 자리가 똑같아서, 장소 자리(at)는 그림에 대한 가로·세로 %로 적는다.
   장소를 더하려면 TEAM이나 DATE에 한 줄을 넣으면 된다.
   ui.js 안에만 있는 것(응원단 명단, 장면 함수, 약속 장소)은 ui.js 끝에서 CITY.use({chAd,scene,DTP})로 건네받는다. */
const CITY=(()=>{
 let U={chAd:()=>[],scene:async()=>0,DTP:[]};const use=o=>{U=o};
 const all=(k,v)=>{for(const p of S.pl)growth(p,k,v)},two=()=>{const L=shuf([...S.pl]);return[L[0]?.n||'주장',L[1]?.n||L[0]?.n||'막내']};
 const sea=()=>S.t<9?0:S.t<18?1:S.t<27?2:3,SN=['spr','sum','aut','win'],AGAIN=6; // 같은 곳을 이 턴 안에 다시 가면 특별 효과가 없다
 /* 선수단이 가는 곳. sp 특별 효과(글), go 특별 효과(계산), sea 제철(0 봄 1 여름 2 가을 3 겨울: 사기 +3), c 비용, T 있었던 일 */
 const TEAM=[
  {k:'dorm',n:'숙소',at:[42.6,11],h:'하루 종일 푹 쉬기',d:'오늘은 아무 데도 가지 않습니다. 늦잠을 자고, 밥을 먹고, 또 잡니다.',fx:['전원 피로 -38','감독 체력 +38'],r:0},
  {k:'ward',n:'병원',at:[81.2,33],h:'몸 상태 점검',d:'지친 선수부터 차례로 검사를 받습니다. 다친 선수가 있으면 여기부터 들르세요.',fx:['지친 여덟 명 피로 -49','나머지 -14','부상 회복 2턴 단축','감독 체력 +25'],r:2},
  {k:'dome',n:'야구장',at:[50.1,33.5],h:'프로야구 관람',d:'프로 선수들의 경기를 관중석에서 함께 봅니다.',bg:'bk_plaza',sp:'전원 스킬 포인트 +8',go:()=>{for(const p of S.pl)p.spt=(p.spt||0)+8},T:[()=>'관중석에서 듣는 타구 소리는 달랐습니다. 모두 말없이 그라운드만 봅니다.',(a)=>`${a}의 수첩은 3회에 벌써 반이 찼습니다. 투수가 세트에 들어갈 때마다 연필이 움직입니다.`,()=>'파울볼이 바로 옆자리에 떨어졌지만 아무도 잡지 못했습니다. 돌아오는 버스에서는 내내 그 얘기만 했습니다.']},
  {k:'cage',n:'실내 연습장',at:[25.8,25.5],h:'공 맞히기 내기',d:'쉬는 날에도 배트를 놓지 못하는 녀석들과 갑니다. 피로는 덜 풀립니다.',bg:'tw_dome',sp:'야수 컨택과 투수 제구 소폭 상승',less:10,go:()=>{for(const p of S.pl)growth(p,isP(p)?'ctl':'con',.9)},T:[()=>'진 쪽이 공을 줍기로 했습니다. 결국 모두가 주웠습니다.',(a,b)=>`${jj(a,'과','와')} ${b}의 내기가 스무 번째 공까지 이어졌습니다. 승부는 다음 쉬는 날로 미뤘습니다.`,()=>'기계가 던지는 공인데도 하나씩 이름을 붙여 부릅니다. 가장 많이 불린 이름은 다음 상대 에이스였습니다.']},
  {k:'park',n:'호수 공원',at:[24.4,47.5],h:'공원 산책',d:'정자가 있는 호수를 천천히 한 바퀴 돕니다.',bg:()=>sea()===0?'bk_cherry':'cp_park',sp:'전원 멘탈 상승',sea:0,go:()=>all('men',1.2),T:[()=>'정자에 앉아 물을 보다 보니 어느새 해가 기울었습니다. 휴대폰을 꺼낸 사람은 한 명도 없었습니다.',(a)=>`${jj(a,'이','가')} 연못의 잉어들에게 타순을 정해 주었습니다. 4번은 제일 큰 녀석입니다.`,()=>'한 바퀴를 천천히 걸었습니다. 지난 경기 얘기가 조금씩 나왔고, 끝에는 웃었습니다.']},
  {k:'river',n:'강변',at:[10,31.5],h:'강변 달리기',d:'다리에서 다리까지, 숨이 차지 않을 만큼만 뜁니다.',bg:'tw_river',sp:'전원 체력 소폭 상승',sea:2,go:()=>all('sta',1),T:[()=>'처음에는 줄을 맞춰 뛰었습니다. 마지막 다리가 보이자 줄은 사라지고 경주가 시작됐습니다.',(a,b)=>`${jj(a,'과','와')} ${jj(b,'이','가')} 자전거 도로 끝까지 나란히 뛰었습니다. 말은 한마디도 하지 않았습니다.`,()=>'강바람이 시원했습니다. 속도를 늦추라고 할 때마다 다들 조금씩 더 빨라졌습니다.']},
  {k:'fun',n:'놀이공원',at:[9.2,61],h:'놀이공원',d:'오늘 하루는 야구 생각을 하지 않기로 합니다.',bg:'cp_fun',sp:'전원 유대 상승',c:3,go:()=>{for(const p of S.pl)bdUp(p,7)},T:[()=>'롤러코스터 맨 앞자리를 두고 가위바위보가 벌어졌습니다. 이긴 쪽이 후회했습니다.',(a)=>`관람차 꼭대기에서 ${jj(a,'이','가')} 학교 운동장을 찾아냈습니다. 손바닥만 했습니다.`,(a,b)=>`${jj(a,'과','와')} ${jj(b,'은','는')} 공 던지기 매대에서 쫓겨났습니다. 상품이 남아나지 않았기 때문입니다.`]},
  {k:'shop',n:'상점가',at:[63.5,61.5],h:'분식집',d:'떡볶이와 튀김. 한 명은 꼭 주인공이 됩니다.',bg:()=>'town_'+SN[sea()],sp:'한 명의 컨디션 최고, 간식 하나',go:()=>{const p=pick(S.pl);p.cond=5;addItem('drink');return`${p.n}의 컨디션 최고, ${ITEMS.drink.n} 하나`},T:[()=>'떡볶이 마지막 한 개를 걸고 가위바위보가 시작됐습니다.',(a)=>`주인아주머니가 ${a}의 얼굴을 알아봤습니다. 튀김이 한 접시 더 나왔습니다.`,()=>'벽에 붙은 신문에 우리 학교 기사가 있었습니다. 다들 못 본 척하면서 사진을 찍었습니다.']},
  {k:'port',n:'항구',at:[41,79.5],h:'바다낚시',d:'방파제에 나란히 앉아 찌만 봅니다. 감독에게도 쉬는 날입니다.',bg:'cp_port',sp:'감독 체력 +14 추가',go:()=>{S.stam=cl(S.stam+14,0,100)},T:[(a)=>`${jj(a,'이','가')} 낚은 것은 장화 한 짝이었습니다. 감독이 오늘의 대어상을 주었습니다.`,()=>'찌만 보고 있으니 아무 생각도 들지 않았습니다. 머리가 비는 게 얼마 만인지 모릅니다.',(a)=>`모두 빈손인데 ${a}만 세 마리를 낚았습니다. 비결을 묻자 기다리는 거라고 했습니다.`]},
  {k:'beach',n:'바닷가',at:[73.5,77],h:'모래사장 달리기',d:'발이 푹푹 빠지는 모래 위에서 짧게 뜁니다.',bg:'bk_beach',sp:'전원 주루 소폭 상승',sea:1,go:()=>all('spd',.9),T:[()=>'모래사장에서 전력 질주 시합이 벌어졌습니다. 진 쪽이 아이스크림을 샀습니다.',(a,b)=>`${jj(a,'과','와')} ${jj(b,'이','가')} 파도를 피해 뛰다가 둘 다 신발을 적셨습니다. 그래도 발은 빨랐습니다.`,()=>'신발을 벗고 뛰니 발바닥이 먼저 깨어납니다. 내일은 종아리가 당길 겁니다.']},
  {k:'hotel',n:'호텔',at:[88,51.5],h:'호텔 뷔페',d:'한 달에 한 번쯤은 배가 부를 때까지 먹어도 됩니다.',bg:'cp_hotel',sp:'전원 컨디션 상승',c:8,go:()=>{for(const p of S.pl)p.cond=cl(p.cond+1,1,5)},T:[()=>'접시가 산처럼 쌓였습니다. 요리사가 주방에서 나와 구경했습니다.',(a)=>`${jj(a,'은','는')} 네 바퀴째입니다. 말릴까 하다가 그만두었습니다.`,()=>'계산서를 받은 직원이 인원수를 두 번 확인했습니다.']},
  {k:'onsen',n:'온천 여관',at:[91,17.5],h:'온천 여관',d:'산기슭 여관에서 하루를 묵습니다. 근육이 풀립니다.',bg:'dt_inn',sp:'전원 피로 추가 -14',c:4,sea:3,go:()=>{for(const p of S.pl)p.fat=cl(p.fat-14,0,100)},T:[()=>'삶은 달걀을 서로의 이마에 깨뜨리며 웃었습니다. 돌아오는 버스에서는 모두 잠들었습니다.',(a)=>`탁구대 앞에 줄이 섰습니다. 우유 내기에서 ${jj(a,'이','가')} 여덟 판을 내리 이겼습니다.`,()=>'이불을 깔자마자 코 고는 소리가 났습니다. 베개 싸움은 시작하기도 전에 끝났습니다.']}];
 /* 졸업생 응원단(어른)과 가는 곳. dt는 ui.js의 DTP와 같은 꼴: [이름, 배경, 글, 감독 체력, 사기, 돈] */
 const DATE=()=>[
  {k:'river',n:'강변',at:[10,31.5],h:'강변 산책',d:'돈은 들지 않고 머리는 맑아집니다.',dt:U.DTP[2]},
  {k:'cafe',n:'카페',at:[54.3,63.5],h:'카페에서 차 한잔',d:'야구장 조명탑이 보이는 창가 자리입니다.',dt:U.DTP[1]},
  {k:'dinner',n:'한식집',at:[71.5,54.5],h:'저녁 식사',d:'조용한 한식집에서 제대로 된 저녁을 먹습니다.',dt:U.DTP[0]},
  {k:'wheel',n:'관람차',at:[9.2,61],h:'관람차',d:'한 바퀴 도는 데 십오 분. 도시가 다 내려다보입니다.',dt:['관람차','cp_funn',n=>`관람차가 꼭대기에서 잠깐 멈췄습니다. ${n} 씨가 창밖을 가리켰습니다. "저기 학교 조명탑 보이세요? 아직 켜져 있어요."`,45,5,2]},
  {k:'park',n:'호수 공원',at:[24.4,47.5],h:sea()===0?'벚꽃길 걷기':'호수 공원 걷기',d:sea()===0?'지금이 제일 예쁠 때입니다.':'정자까지 천천히 걸으면 이십 분쯤 걸립니다.',dt:[sea()===0?'벚꽃길':'호수 공원',sea()===0?'bk_cherry':'cp_park',n=>sea()===0?`꽃잎이 눈처럼 떨어졌습니다. ${n} 씨가 어깨에 앉은 꽃잎을 떼어 주며 웃었습니다. "올해는 꼭 이 계절처럼 이겨 주세요."`:`호숫가를 한 바퀴 걸었습니다. ${n} 씨는 학교 다닐 때 이 길로 응원 연습을 하러 다녔다고 했습니다.`,45,4,0]},
  {k:'dome',n:'야구장',at:[50.1,33.5],h:'외야석에서 야구 보기',d:'응원하는 쪽이 아니라 보는 쪽으로 앉는 날입니다.',dt:['야구장','bk_plaza',n=>`${n} 씨와 외야석에 나란히 앉았습니다. "감독님, 지금 번트죠?" 정답이었습니다. 다음 이닝에는 투수 교체까지 맞혔습니다.`,40,7,2]},
  {k:'port',n:'항구',at:[41,79.5],h:'항구 야경',d:'배 불빛이 하나둘 켜질 시간입니다.',dt:['항구','cp_port',n=>`방파제 끝까지 걸었습니다. ${n} 씨가 따뜻한 캔 커피를 하나 건넸습니다. "감독님은 이기면 말이 많아지고 지면 조용해지시더라고요."`,46,3,0]},
  {k:'beach',n:'바닷가',at:[73.5,77],h:'바닷가 노을',d:'해가 지는 쪽을 보고 앉습니다.',dt:['바닷가','bk_sunset',n=>`해가 다 질 때까지 모래사장에 앉아 있었습니다. ${n} 씨가 물었습니다. "내년에도 감독님이 여기 계시면 좋겠어요."`,47,3,0]}];
 const again=p=>{const v=(S.city||{})[p.k];return v!=null&&stNow()-v<AGAIN},inSea=p=>p.sea!=null&&p.sea===sea();
 const fxOf=p=>p.fx||[`전원 피로 -${20-(p.less||0)}`,`사기 +${9+(inSea(p)?3:0)}`,'감독 체력 +20',again(p)?null:p.sp].filter(Boolean);
 function outing(p){
  const base=20-(p.less||0);for(const q of S.pl){q.fat=cl(q.fat-base,0,100);if(R()<.5)q.cond=cl(q.cond+1,1,5)}
  const m=9+(inSea(p)?3:0);S.stam=cl(S.stam+20,0,100);S.mor=cl(S.mor+m,0,100);if(p.c)S.money-=p.c;
  const old=again(p),r=old?null:p.go&&p.go(),[a,b]=two();(S.city=S.city||{})[p.k]=stNow();
  return{n:p.h===p.n?p.n:`${p.n}, ${p.h}`,x:pick(p.T)(a,b),e:[`전원 피로 -${base}`,`사기 +${m}`,'감독 체력 +20',old?null:r||p.sp].filter(Boolean).join(', ')}}
 const bgOf=p=>`img/${typeof p.bg==='function'?p.bg():p.bg}.webp`;
 const show=(p,o)=>U.scene({nm:p.n,t:p.h,bgf:bgOf(p),x:o.x,fx:o.e.split(', ')});
 /* 화면: 지도 위 마름모(루) 표시를 누르면 아래(가로 화면은 오른쪽) 종이에 그곳의 내용이 나온다 */
 function open({title,sub,L,go,dusk,extra,sel,nt}){return new Promise(done=>{
  const el=document.createElement('div');el.id='city';el.className=dusk?'dusk':'';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',title);
  el.innerHTML=`<div class="cy_top"><div><h2>${title}</h2><p>${sub}</p></div><button class="cy_x" aria-label="닫기"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
<div class="cy_map"><div class="cy_in"><img src="img/city_day.webp" alt="" draggable="false"><img class="k_dusk" src="img/city_dusk.webp" alt="" draggable="false"><img class="k_night" src="img/city_night.webp" alt="" draggable="false">${L.map((p,i)=>`<button class="cy_pin${p.nw?' new_':''}" data-i="${i}" style="left:${p.at[0]}%;top:${p.at[1]}%" aria-label="${p.n}"><i></i><span>${p.n}</span></button>`).join('')}</div></div>
<div class="cy_sheet"><div class="cy_tabs" role="tablist">${L.map((p,i)=>`<button role="tab" data-i="${i}">${p.n}</button>`).join('')}</div><div class="cy_body" aria-live="polite"></div><div class="cy_btn">${extra?`<button class="cy_ex">${extra}</button>`:''}<button class="cy_go"></button></div></div>`;
  document.body.append(el);const map=el.querySelector('.cy_map'),inn=el.querySelector('.cy_in'),body=el.querySelector('.cy_body'),goB=el.querySelector('.cy_go');let cur=-1;
  const end=v=>{document.removeEventListener('keydown',key,true);el.classList.add('out');setTimeout(()=>el.remove(),180);done(v)};
  const pickAt=(i,snd=true)=>{if(i===cur)return;cur=i;const p=L[i],c=p.dt?p.dt[5]:p.c,poor=c&&S.money<c;if(snd&&typeof SFX!=='undefined')SFX.play('tap');
   el.querySelectorAll('.cy_pin').forEach((b,j)=>b.classList.toggle('on',j===i));el.querySelectorAll('.cy_tabs button').forEach((b,j)=>{b.setAttribute('aria-selected',j===i);if(j===i){const T=b.parentNode;T.scrollTo({left:b.offsetLeft-(T.clientWidth-b.offsetWidth)/2,behavior:'smooth'})}});
   const fx=p.dt?[`감독 체력 +${p.dt[3]}`,`사기 +${p.dt[4]}`,'전원 피로 -24']:fxOf(p),note=nt?nt(p):p.dt||p.r!=null?'':again(p)?'다녀온 지 얼마 되지 않아 특별 효과가 없습니다.':inSea(p)?'지금이 제철입니다. 사기가 더 오릅니다.':'';
   body.innerHTML=`<h3>${p.h}</h3><p>${p.d}</p><ul>${fx.map(x=>`<li>${x}</li>`).join('')}</ul>${note?`<p class="cy_note">${note}</p>`:''}`;
   goB.disabled=!!poor;goB.innerHTML=poor?`운영비가 모자랍니다 <small>${won(c)}</small>`:`${go(p)}${c?` <small>${won(c)}</small>`:''}`;
   const x=inn.offsetWidth*p.at[0]/100-map.clientWidth/2,y=inn.offsetHeight*p.at[1]/100-map.clientHeight/2;map.scrollTo({left:x,top:y,behavior:snd?'smooth':'auto'})};
  const key=e=>{if(e.key==='Escape'){e.stopPropagation();end(null)}else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();pickAt((cur+(e.key==='ArrowRight'?1:L.length-1))%L.length)}};document.addEventListener('keydown',key,true);
  el.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)pickAt(+b.dataset.i)});el.querySelector('.cy_x').onclick=()=>end(null);
  if(extra)el.querySelector('.cy_ex').onclick=()=>{if(typeof SFX!=='undefined')SFX.play('go');end({extra:1})};
  goB.onclick=()=>{if(goB.disabled)return;goB.disabled=true;if(typeof SFX!=='undefined')SFX.play('go');const v=L[cur];if(v.r===0||matchMedia('(prefers-reduced-motion:reduce)').matches)return end(v);el.classList.add(dusk?'night':'dusk');setTimeout(()=>end(v),620)}; // 다녀오는 동안 해가 기운다
  // 마우스로도 끌어서 옮긴다(손가락은 브라우저의 스크롤을 그대로 쓴다)
  let dr=null;map.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.target.closest('.cy_pin'))return;dr=[e.clientX,e.clientY,map.scrollLeft,map.scrollTop];map.setPointerCapture(e.pointerId);map.classList.add('drag')});map.addEventListener('pointermove',e=>{if(dr){map.scrollLeft=dr[2]-(e.clientX-dr[0]);map.scrollTop=dr[3]-(e.clientY-dr[1])}});const up=()=>{dr=null;map.classList.remove('drag')};map.addEventListener('pointerup',up);map.addEventListener('pointercancel',up);
  requestAnimationFrame(()=>{pickAt(sel||0,false);goB.focus({preventScroll:true})})})}
 async function rest(){
  const c=U.chAd().length,tired=S.pl.reduce((a,p)=>a+p.fat,0)/Math.max(1,S.pl.length),v=await open({title:'쉬는 날, 어디로 갈까요?',sub:`<span>평균 피로 <b>${Math.round(tired)}</b></span><span>감독 체력 <b>${Math.round(S.stam)}</b></span><span>사기 <b>${Math.round(S.mor)}</b></span>`,L:TEAM,go:p=>p.r===0?'숙소에서 푹 쉰다':p.r===2?'병원에 들른다':'다 같이 간다',extra:c?'응원단과 약속':''});
  if(!v)return null;if(v.extra)return{k:3};return{k:v.r!=null?v.r:1,p:v}}
 const date=async(n,i)=>{const w=typeof EVC!=='undefined'&&i!=null?EVC.want(i):new Set(),L=DATE().map(p=>w.has(p.k)?{...p,nw:1}:p),v=await open({title:`${n} 씨와 어디로 갈까요?`,sub:'선수들은 숙소에서 쉽니다',L,go:()=>'여기로 간다',dusk:1,nt:p=>p.nw?`${n} 씨가 예전부터 가 보고 싶어 하던 곳입니다.`:''});if(!v)return null;const d=[...v.dt];d.k=v.k;return d};
 return{use,rest,outing,show,date,open,TEAM,DATE}})();
