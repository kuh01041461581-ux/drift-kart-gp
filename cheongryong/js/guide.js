// 매니저 안내(튜토리얼): 처음 온 감독 옆에서 매니저가 화면을 짚어 가며 알려 준다
// S.gd={on:1|0,d:{본 안내:1}}는 저장 파일에 들어간다. 새 게임에서 '처음이에요'를 고르면 켜지고, 예전 저장 파일은 꺼진 채로 둔다
// 안내 하나는 {k 이름, at 자리, when 조건, L 걸음들}. 조건이 맞는 화면이 그려지면 한 번만 나온다
// 걸음: s 짚을 곳(고르개 또는 함수), t 말, a 직접 눌러야 넘어감(1이면 짚은 곳 전체, 글이면 그 안의 고르개), w 눌린 뒤 기다릴 조건, e 표정(0 웃음 1 놀람 2 걱정 3 말하기 4 파이팅)
const GUIDE=(()=>{
const $=s=>document.querySelector(s),vis=e=>{if(!e||!e.isConnected)return false;const r=e.getBoundingClientRect();return r.width>2&&r.height>2&&getComputedStyle(e).visibility!=='hidden'};
let H={},R=null,tm=0,lastT=-1,pm=null,am=null,arc=()=>null;
const has=()=>typeof S!=='undefined'&&S&&S.gd,on=()=>!!(has()&&S.gd.on),dn=k=>!!(has()&&S.gd.d[k]),mark=k=>{if(has()){S.gd.d[k]=1;H.save?.()}};
const M=i=>MGR[i??S?.mgr?.i??0],pic=(i,e)=>`img/mc${i}${e===undefined||e===''?'':'_'+e}.webp`;
const HAND='<svg viewBox="0 0 48 58" aria-hidden="true"><path d="M17 4c3 0 5 2 5 5v15l1-1c1.500-1.500 5-1.300 6 1 1.600-1.300 4.800-1 5.800 1.200 1.900-1 5 .1 5 3.300V38c0 9-5.500 15-14 15-6.500 0-10-2.500-13-7.500L5.500 34c-1.300-2.300-.5-4.500 1.200-5.500 1.800-1 3.900-.4 5.300 1.300V9c0-3 2-5 5-5z" fill="#fff" stroke="#17211c" stroke-width="3" stroke-linejoin="round"/></svg>';
const find=s=>{const e=typeof s==='function'?s():$(s);return vis(e)?e:null};
/* ---- 짚어 주는 판 ---- */
function stop(v=1){const r=R;if(!r)return;R=null;if(!v&&r.st?.x)r.st.x();cancelAnimationFrame(r.raf);document.removeEventListener('click',r.cap,true);document.removeEventListener('keydown',r.key,true);r.w.classList.add('off');setTimeout(()=>r.w.remove(),220);r.res(v)}
function play(L,o={}){if(R)return Promise.resolve(0);return new Promise(res=>{const w=document.createElement('div'),mi=o.mi??S.mgr.i;w.id='gd_';w.className='wait';
 w.innerHTML=`<i class="gb_"></i><i class="gb_"></i><i class="gb_"></i><i class="gb_"></i><i class="gc_"></i><i class="gh_">${HAND}</i><div class="gp_" role="dialog" aria-label="매니저 안내"><img class="gi_" alt=""><div class="gx_"><b class="gn_">${M(mi).n}</b><p class="gt_" aria-live="polite"></p><div class="ga_"><button class="gs_">안내 그만 보기</button><span class="gc2_"></span><em>빛나는 곳을 눌러 주세요</em><button class="btn hot sm gk_">다음</button></div></div></div>`;
 document.body.append(w);for(const e of['',0,1,3])new Image().src=pic(mi,e);
 const q=s=>w.querySelector(s),r=R={w,L,mi,res,i:-1,st:null,el:null,t0:0,ls:0,cx:performance.now(),ok:0,busy:0,q,bx:[...w.querySelectorAll('.gb_')],cv:q('.gc_'),h:q('.gh_'),p:q('.gp_'),im:q('.gi_'),tx:q('.gt_'),no:q('.gc2_'),nx:q('.gk_'),sk:q('.gs_')};
 r.im.onerror=()=>{r.im.onerror=null;r.im.src=pic(mi)};
 const nxt=()=>{if(R!==r||r.busy||!r.ok||!r.st||r.st.a||performance.now()-r.t0<320)return;SFX.play('tap');go(r.i+1)};
 r.cv.onclick=nxt;r.nx.onclick=e=>{e.stopPropagation();if(r.ask){r.ask=0;return go(r.i)}nxt()};r.p.onclick=e=>{if(!r.ask&&e.target.closest('button')==null)nxt()};
 // 그만 보기: 한 번 더 묻는다
 r.sk.onclick=e=>{e.stopPropagation();if(r.ask){SFX.play('off');if(has()){S.gd.on=0;H.save?.()}H.toast?.('언제든 로비에서 매니저를 누르면 다시 알려 드려요');return stop(0)}SFX.play('sel');r.ask=1;w.classList.add('ask_');r.im.src=pic(mi);r.tx.innerHTML='여기까지만 할까요? 나중에 <b>로비에서 저를 누르면</b> 다시 알려 드릴게요.';r.nx.textContent='계속 볼게요';r.sk.textContent='그만 볼게요'};
 r.bx.forEach(b=>b.onclick=()=>{r.h.classList.remove('bump');void r.h.offsetWidth;r.h.classList.add('bump')});
 // 직접 눌러야 하는 걸음: 짚은 곳을 누르면 다음으로
 r.cap=e=>{const s=r.st;if(!s?.a||r.ask||r.busy||w.contains(e.target))return;const t=e.target,k=typeof s.a==='string'?t.closest(s.a):r.el?.contains(t);if(!k||t.closest('button:disabled'))return;r.busy=1;r.bz=performance.now()};
 r.key=e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.key==='Tab')return;const K=e.key;if(w.contains(document.activeElement)&&(K==='Enter'||K===' ')&&document.activeElement.tagName==='BUTTON'){e.stopPropagation();return}e.preventDefault();e.stopPropagation();if(e.repeat)return;if(K==='Escape')r.sk.click();else if(K==='Enter'||K===' '||K==='ArrowRight'){if(r.ask)r.nx.click();else if(r.st?.a){const t=typeof r.st.a==='string'?r.el?.querySelector(r.st.a):r.el;if(r.ok)t?.click()}else nxt()}};
 document.addEventListener('click',r.cap,true);document.addEventListener('keydown',r.key,true);
 const go=i=>{if(R!==r)return;if(i!==r.i&&r.st?.x)r.st.x();w.classList.remove('ask_');r.sk.textContent='안내 그만 보기';if(i>=L.length)return stop(1);const s=L[i];if(s.if&&!s.if())return go(i+1);r.i=i;r.st=s;r.el=null;r.ok=0;r.busy=0;r.ls=performance.now();r.cv.style.display='';w.classList.add('wait')};r.go=go;
 const show=()=>{const s=r.st;r.ok=1;r.t0=performance.now();r.tx.innerHTML=typeof s.t==='function'?s.t():s.t;r.nx.textContent=s.b||(r.i===L.length-1?'알겠어요':'다음');const n=L.filter(x=>!x.if||x.if()).length;r.no.textContent=n>1?`${Math.min(n,r.i+1)}/${n}`:'';r.im.onerror=()=>{r.im.onerror=null;r.im.src=pic(mi)};r.im.src=pic(mi,s.e??3);w.classList.toggle('act_',!!s.a);w.classList.toggle('non_',!s.s);r.cv.style.display=s.a?'none':'';w.classList.remove('wait');if(!s.a&&matchMedia('(hover:hover)').matches)r.nx.focus({preventScroll:true});SFX.play('card',.35)};
 // 짚은 곳이 화면 밖이면 데려온다
 // 고정된 띠(위 막대, 아래 탭, 창의 단추줄)에 가리지 않는 세로 범위
 const safe=e=>{let a=3,z=innerHeight-3;if(e.closest('#match,#bar,#nav,#dock,.btns'))return[a,z];const M_=e.closest('#modal'),B_=q=>$(q)?.getBoundingClientRect();if(M_){const m=B_('#modal .mb'),b=B_('#modal .btns');if(m)a=Math.max(a,m.top);if(b?.height&&b.top>innerHeight*.4)z=Math.min(z,b.top-2)}else{const n=B_('#nav'),b=B_('#bar');if(n?.height&&n.top>innerHeight*.5)z=Math.min(z,n.top-2);if(b?.height&&b.bottom<innerHeight*.4)a=Math.max(a,b.bottom+2)}return[a,z]};
 const box=(e,u)=>{if(!u)return e.getBoundingClientRect();const L=[...e.querySelectorAll(u)].map(x=>x.getBoundingClientRect()).filter(r=>r.width);return L.length?{left:Math.min(...L.map(r=>r.left)),top:Math.min(...L.map(r=>r.top)),right:Math.max(...L.map(r=>r.right)),bottom:Math.max(...L.map(r=>r.bottom))}:e.getBoundingClientRect()};
 const into=e=>{const b=e.getBoundingClientRect(),[a,z]=safe(e);if(b.top>=a-2&&b.bottom<=z+2||b.height>(z-a)*.92&&b.top<a+60)return 0;e.scrollIntoView({block:b.height>(z-a)*.7?'start':'center',inline:'nearest'});return 1};
 let last='';const loop=()=>{if(R!==r)return;r.raf=requestAnimationFrame(loop);const now=performance.now(),s=r.st;if(!s)return;if(o.ok&&!r.busy&&!o.ok()){if(now-r.cx>350)return stop(r.i||r.ok?1:2)}else r.cx=now;w.classList.toggle('free',!r.ok&&now-r.ls>700);
  const md=$('#modal')?.hidden===false,wm=typeof s.s==='string'&&s.s.startsWith('#modal')||s.md;if(md!==!!wm&&!r.busy&&(md||s.s)){w.classList.add('hold');if(md){r.ls=now;return}}else w.classList.remove('hold');
  if(r.busy){if((!s.w||s.w())&&now-r.bz>(s.d??140))return go(r.i+1);if(now-r.bz>2600){r.busy=0}}
  if(!s.s){if(!r.ok)show();place(null);return}
  const e=find(s.s);if(!e){if(now-r.ls>(r.ok?900:s.wt||2600))go(r.i+1);return}r.ls=now;if(e!==r.el){r.el=e;if(!s.ns)into(e)}if(!r.ok)show();if(s.a&&e.matches('button:disabled')&&now-r.t0>1500)return go(r.i+1);
  const b=box(e,s.u),p=s.p??6,m=3,[a,z]=safe(e);place({l:Math.max(m,b.left-p),t:Math.min(z-20,Math.max(a,b.top-p)),r:Math.min(innerWidth-m,b.right+p),b:Math.max(a+20,Math.min(z,b.bottom+p))})};
 // 말풍선 자리: 짚은 곳의 위아래 가운데 넓은 쪽, 없으면 옆, 그래도 없으면 화면 아래
 const place=c=>{const W=innerWidth,h=innerHeight,pw=r.p.offsetWidth,ph=r.p.offsetHeight,g=12,m=8,cl_=(v,a,b)=>Math.max(a,Math.min(b,v));let x=(W-pw)/2,y=h-ph-Math.max(18,h*.08);
  if(c){const cx=(c.l+c.r)/2,cy=(c.t+c.b)/2,F={b:h-m-c.b-g,t:c.t-g-m,r:W-m-c.r-g,l:c.l-g-m},k=(cy>h*.52?['t','b','r','l']:['b','t','r','l']).find(k=>k==='t'||k==='b'?F[k]>=ph:F[k]>=pw)||(F.t>F.b?'T':'B');
   if(k==='b')x=cl_(cx-pw/2,m,W-m-pw),y=c.b+g;else if(k==='t')x=cl_(cx-pw/2,m,W-m-pw),y=c.t-g-ph;else if(k==='r')x=c.r+g,y=cl_(cy-ph/2,m,h-m-ph);else if(k==='l')x=c.l-g-pw,y=cl_(cy-ph/2,m,h-m-ph);else{x=cl_(cx-pw/2,m,W-m-pw);y=k==='T'?m:h-m-ph}}
  const key=[c&&[c.l,c.t,c.r,c.b].map(v=>Math.round(v)),Math.round(x),Math.round(y),W,h].join();if(key===last)return;last=key;r.p.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;
  r.h.classList.toggle('lo_',!!c&&c.b>h-34);const z=c||{l:W/2,t:h*.4,r:W/2,b:h*.4},S_=(e,l,t,w_,h_)=>{e.style.left=l+'px';e.style.top=t+'px';e.style.width=Math.max(0,w_)+'px';e.style.height=Math.max(0,h_)+'px'};S_(r.h,z.l,z.t,z.r-z.l,z.b-z.t);S_(r.bx[0],0,0,W,z.t);S_(r.bx[1],0,z.t,z.l,z.b-z.t);S_(r.bx[2],z.r,z.t,W-z.r,z.b-z.t);S_(r.bx[3],0,z.b,W,h-z.b)};
 go(0);loop()})}
/* ---- 안내 목록 ---- */
const op=()=>S.q[0]&&H.qT(S.q[0]).n,off=()=>!!am?.off.me,home=()=>H.tab()==='home',free=()=>home()&&!S.q.length&&!H.ev(),gms=()=>(S.stats?.w||0)+(S.stats?.l||0)+(S.stats?.d||0),won1=()=>gms()>0,best=()=>{const f=pm&&planFit(pm);return f?Object.keys(PLN).sort((a,b)=>f[b]-f[a])[0]:null},sgn=()=>find('#cmd .rcw')||find('#cmd .bs .oc.h')||find('#cmd .bs .oc:not([disabled])');
const pan=t=>[...document.querySelectorAll('#view .pan')].find(e=>e.querySelector('h3')?.textContent.trim().startsWith(t));
const LES=[
 // 첫날
 {k:'goal',at:'home',when:()=>needGoal()&&$('#gl'),L:()=>[
  {t:'저희 꿈은 <b>7월 청룡기 우승</b>이에요. 차근차근 가 볼까요?<ol class="gst_"><li><b>훈련</b>으로 선수를 키우고</li><li><b>주말리그</b>에서 상위권에 들고</li><li><b>청룡기</b> 정상까지!</li></ol>',e:0},
  {s:'#yr',t:'훈련하거나 쉴 때마다 <b>열흘</b>이 지나가요. 다음 일정까지 몇 턴이 남았는지 여기에 나와요.'},
  {s:'#gl',a:1,t:'먼저 <b>올해 목표</b>를 정해 주세요. 이루면 운영비와 명성을 받아요.'},
  {s:'#modal .gcs_',a:'[data-g]',w:()=>$('#modal').hidden,t:'첫해에는 <b>주말리그 4위 안</b>이 알맞아 보여요. 물론 감독님 마음이에요!',e:''}]},
 {k:'train',at:'home',when:()=>free()&&H.hm()==='main'&&vis($('#gt')),L:()=>[
  {s:'#gt',a:1,w:()=>H.hm()==='train',t:'이제 선수들을 키워 볼까요? <b>훈련하기</b>를 눌러 주세요.'},
  {s:'.hand',u:'.card',p:9,t:'오늘 할 수 있는 훈련이에요. 카드에 <b>얼굴이 있는 선수</b>가 더 많이 자라고, <b>별</b>이 많을수록 효과가 커요.'},
  {s:()=>$('.hand .card.rec')||$('.hand .card'),a:1,w:()=>H.sel().length>0,t:'뭘 고를지 모르겠으면 <b>추천</b> 카드가 좋아요. 한 장 눌러 볼까요?'},
  {s:'#pv',wt:450,t:'숫자가 뜬 능력이 그만큼 올라요. 글자는 등급이에요. <b>S가 가장 높고 G가 가장 낮아요.</b>'},
  {s:()=>{const I=H.sel(),c=I.map(i=>TRAIN[S.hand[i].k].c),C=[...document.querySelectorAll('.hand .card:not(.on)')];return C.find(e=>c.includes(TRAIN[S.hand[+e.dataset.c].k].c))||C[0]},if:()=>H.max()>1&&H.sel().length<H.max(),a:1,w:()=>H.sel().length>1,t:()=>`한 턴에 <b>${H.max()}장</b>까지 고를 수 있어요. 한 장 더 골라 주세요. 같은 종류를 두 장 고르면 <b>콤보</b>로 효과가 더 커져요.`},
  {s:'#tr',a:1,w:()=>H.hm()==='main'||$('#tfx')||!$('#modal').hidden,t:'한 장마다 <b>감독님 체력</b>이 9씩 줄어요. 실패 확률도 여기 나오고요. 그럼, 훈련 시작!',e:0}]},
 // 첫 경기 날
 {k:'match',at:'home',when:()=>home()&&S.q.length&&!won1()&&vis($('#mg')),L:()=>[
  {s:'#rs_',ns:1,if:()=>$('#rs_').classList.contains('on'),x:()=>{$('#rs_').className=''},t:'훈련 결과가 나왔어요. 누가 얼마나 자랐는지 턴마다 여기서 알려 드려요.',e:0},
  {s:'.vsb',t:()=>`드디어 첫 경기예요! 상대는 <b>${op()}</b>. 아래 숫자가 두 팀의 전력이에요.`,e:1},
  {s:'#sq',a:1,w:()=>H.tab()==='team',t:'경기 전에 <b>타순</b>부터 볼까요?'},
  {s:'.lcg_, .tbo_',t:'제가 미리 짜 둔 타순이에요. 이대로도 괜찮아요. 바꾸고 싶을 때는 <b>두 선수를 차례로</b> 누르세요.'},
  {s:'.lutab_',t:'<b>수비 위치</b>와 <b>선발 투수</b>도 여기서 바꿀 수 있어요.'},
  {s:()=>find('#nxb')||$('#nav [data-t="home"]'),a:1,w:home,t:'다 보셨으면 <b>로비</b>로 돌아가요. 이제 경기하러 가야죠!'},
  {s:'#mg',a:1,w:()=>!$('#modal').hidden,t:'준비됐어요. <b>플레이볼</b>! 바쁠 때는 왼쪽 <b>결과만</b>을 누르면 바로 끝나요.',e:0}]},
 {k:'pre',at:'modal',when:()=>pm&&$('#modal .brd .pln'),L:()=>[
  {s:'#modal .cld_',t:'상대를 조사해 왔어요. 투수의 버릇이 적혀 있어요.'},
  {s:`#modal .pln [data-k="${best()}"]`,a:1,w:()=>$('#modal .pln .on'),t:()=>`단서에 맞는 작전을 고르면 타격이 좋아져요. 오늘은 <b>${PLN[best()][0]}</b> 작전을 추천해요.`},
  {s:'#modal .btns .hot',a:1,w:()=>$('#modal').hidden,t:'이제 정말 시작이에요. <b>플레이볼</b>을 눌러 주세요!',e:0}]},
 {k:'field',at:'call',L:()=>[
  {s:'#opt',t:'<b>승부처</b>가 오면 제가 작전을 여쭤볼게요. 더 자주 지시하고 싶으면 <b>매번</b>을 누르세요.'},
  {s:'#opt .tmb',t:'투수를 바꾸거나 대타를 내고 싶을 때는 언제든 <b>타임</b>이에요.'},
  {s:'#match .fld',p:-6,ns:1,t:'장면이 길면 <b>야구장을 눌러</b> 넘길 수 있어요.',b:'경기 시작'}]},
 {k:'d1',at:'ask',when:()=>!off(),L:()=>[
  {s:'#vs',t:'수비 차례예요. 왼쪽이 우리 투수, 오른쪽이 상대 타자예요. <b>초록 막대</b>는 투수에게 남은 힘이에요.'},
  {s:sgn,a:1,p:3,w:()=>!$('#match').classList.contains('ask'),t:'투수에게 낼 <b>사인</b>을 골라 주세요. 어려우면 <b>제 추천</b>을 누르면 돼요.'}]},
 {k:'o1',at:'ask',when:()=>off(),L:()=>[
  {s:'#cmd .bs',p:3,t:'우리 공격이에요! 타자에게 작전을 내려요. 숫자가 붙어 있으면 <b>이길 확률</b>이 그만큼 달라진다는 뜻이에요.'},
  {s:sgn,a:1,p:3,w:()=>!$('#match').classList.contains('ask'),t:'저는 이게 좋아 보여요. 눌러서 지시해 주세요!',e:0}]},
 {k:'tired',at:'ask',when:()=>!off()&&arc()==='chg'&&$('#cmd [data-cv="t"]'),L:()=>[
  {s:'#cmd [data-cv="t"]',a:1,w:()=>$('#cmd [data-o="chg"]'),t:'투수가 많이 지쳤어요. <b>타임</b>을 눌러 주세요.',e:2},
  {s:'#cmd [data-o="chg"]',t:'<b>투수 교체</b>에서 다음 투수를 고르면 돼요. 조금 더 믿고 맡겨도 괜찮고요.'}]},
 {k:'cheer',at:'ask',when:()=>$('#chr button:not([disabled])'),L:()=>[{s:'#chr',t:'응원 게이지가 다 찼어요! <b>응원</b>을 누르면 이번 이닝이 끝날 때까지 우리 팀에 힘이 실려요.',e:0}]},
 // 첫 경기 뒤
 {k:'after',at:'home',when:()=>home()&&S.q.length&&won1()&&vis($('#qk')),L:()=>[{s:'#qk',t:()=>`${S.q.length>1?`오늘은 <b>${S.q.length}경기</b>가 있어요.`:'오늘 경기가 <b>하나</b> 남았어요.'} 직접 지휘해도 되고, 바쁘면 <b>결과만</b> 봐도 돼요.`}]},
 {k:'dock2',at:'home',when:()=>free()&&won1()&&H.hm()==='main'&&vis($('#gt')),L:()=>[
  {s:'#gt',t:()=>(S.year===2027&&gms()<4?'첫 경기 날, 고생하셨어요! ':'')+(S.gm?'경기를 치른 턴에도 훈련할 수 있어요. 대신 <b>두 장</b>까지예요.':'다음 경기까지는 또 훈련이에요.'),e:0},
  {s:'#rs',t:'선수나 감독님이 지치면 <b>쉬기</b>를 눌러 주세요. 지친 채로 훈련하면 실패하거나 다칠 수 있어요.'},
  {s:'#au',t:'바쁘실 땐 <b>자동</b>도 있어요. 다음 경기까지 제가 알아서 훈련시켜 둘게요.'},
  {s:'#ms',t:'궁금한 게 생기면 언제든 <b>저를 눌러</b> 물어보세요. 이제부터는 감독님 차례예요!',e:''}]},
 {k:'ev',at:'home',when:()=>home()&&H.ev()&&vis($('#evb')),L:()=>[{s:'#evb',t:()=>`오늘은 <b>${H.ev().n}</b> 날이에요. 누르면 시작해요.`,e:1}]},
 // 새 단추가 생기거나 상황이 달라질 때: 한 턴에 하나씩만
 {k:'scn',at:'mini',when:()=>S.scout&&S.t<33&&scLeft()>0&&vis($('#nav [data-t="scout"]')),L:()=>[{s:'#nav [data-t="scout"]',t:'<b>스카우트</b> 철이 왔어요. 내년에 들어올 신입생을 찾으러 가요.',e:1}]},
 {k:'low',at:'mini',when:()=>S.stam<30&&vis($('.enr')),L:()=>[{s:'.enr',t:'감독님, 안색이 안 좋으세요. 체력이 <b>25</b>보다 낮으면 훈련 효과가 뚝 떨어져요. 오늘은 쉬는 게 어때요?',e:2}]},
 {k:'clb',at:'mini',when:()=>vis($('#clb')),L:()=>[{s:'#clb',t:'다른 <b>부활동</b>에서 초대장이 왔어요. 선수를 데려가면 깨달음을 얻어 한계가 오르기도 해요.'}]},
 {k:'nb',at:'mini',when:()=>vis($('#nb.nw')),L:()=>[{s:'#nb',t:'눈에 띄는 선수가 있으면 <b>수첩</b>에 적혀요. 빨간 점이 뜨면 살펴봐 주세요.'}]},
 {k:'fcs',at:'mini',when:()=>S.t>2&&vis($('.fcs')),L:()=>[{s:'.fcs',t:'왼쪽 세 명은 <b>집중 육성</b> 선수예요. 어떤 훈련을 해도 거의 두 배로 자라요. 누르면 바꿀 수 있어요.'}]},
 {k:'twb',at:'mini',when:()=>vis($('#twb.nw')),L:()=>[{s:'#twb',t:'<b>특훈 주간</b>을 떠날 수 있어요. 세 턴 동안 한곳에서 집중해서 훈련해요. 큰 대회 전에 좋아요.'}]},
 {k:'rdb',at:'mini',when:()=>S.t>3&&vis($('#rdb')),L:()=>[{s:'#rdb',t:'다음에 뭘 할지 모르겠으면 <b>도전 과제</b>를 보세요. 하나씩 이루면 학교가 커져요.'}]},
 // 처음 여는 화면
 {k:'lu',at:'tab',when:()=>H.tab()==='team'&&H.seg()==='lu'&&$('.lutab_'),L:()=>[{s:'.lutab_',t:'<b>수비 위치</b>, <b>타순</b>, <b>투수</b> 순서를 정하는 곳이에요. 카드를 끌어 놓으면 서로 바뀌어요.'},{s:'[data-au]',t:'복잡하면 <b>자동 편성</b>을 누르세요. 코치님이 가장 좋은 자리로 다시 짜 줘요.',wt:700}]},
 {k:'team',at:'tab',when:()=>H.tab()==='team'&&H.seg()!=='lu'&&$('#tv [data-p]'),L:()=>[{s:'.tsum',t:'우리 팀 전력이에요. 등급이 낮은 칸이 지금 가장 약한 곳이에요.',wt:900},{s:'#tv [data-p]',t:'선수를 누르면 <b>특훈</b>을 시키거나 <b>스킬</b>을 가르칠 수 있어요.'}]},
 {k:'cup',at:'tab',when:()=>H.tab()==='cup',L:()=>[{s:'.tbs_, #view .seg, #view',t:'대회 일정과 순위를 보는 곳이에요. <b>연습경기</b>는 한 턴에 한 번 할 수 있고, 이기면 선수들이 빨리 자라요.'}]},
 {k:'school',at:'tab',when:()=>H.tab()==='school'&&$('.cmap'),L:()=>[{s:'.cmap .cwx',t:'건물을 누르면 <b>운영비로 증축</b>해요. 빨간 점이 있는 곳이 지금 올릴 수 있는 시설이에요.',wt:900},{s:'.tbs_, #view .seg',t:'<b>사람</b>에서 코치를 부르고, <b>상점</b>에서 장비와 간식을 사요.',wt:700}]},
 {k:'scout',at:'tab',when:()=>H.tab()==='scout'&&S.scout&&S.t<33,L:()=>[{s:()=>pan('스카우트'),t:()=>`지역을 고르면 그곳의 유망주를 볼 수 있어요. 설득할 기회는 올해 <b>${scLeft()}번</b>이에요. 회색 지역은 명성이 오르면 열려요.`},{s:()=>pan('내년'),t:'3학년이 졸업하면 생길 <b>빈자리</b>예요. 빨간 칸부터 채워 주세요.',wt:900}]},
 {k:'pd',at:'modal',when:()=>$('#modal .pc_ .pcp_'),L:()=>[{s:'#modal .pcp_',t:'왼쪽이 <b>지금 실력</b>, 오른쪽이 이 선수가 자랄 수 있는 <b>한계</b>예요.'},{s:'#modal .btns',t:'<b>특훈</b>은 한 턴에 한 번, 감독님 체력을 써서 한 선수를 따로 가르쳐요. <b>스킬</b>은 모은 점수로 배워요.'}]}
];
/* ---- 때가 되면 꺼내기 ---- */
const busyV=()=>['#tfx','#gfx','#crd','#opn_','#ld8_'].some(s=>vis($(s)));
function tick(ms=380){if(!on())return;clearTimeout(tm);tm=setTimeout(()=>{try{check()}catch(e){console.warn('안내 건너뜀',e)}},ms)}
function check(){if(R||!on()||document.hidden)return;if(busyV())return tick(500);const md=$('#modal')?.hidden===false,mt=$('#match')?.hidden===false,ask=mt&&$('#match').classList.contains('ask'),app=$('#app')?.hidden===false;
 for(const l of LES){if(dn(l.k)||l.at==='call')continue;if(l.at==='modal'?!md:md)continue;if(l.at==='ask'?!ask:mt)continue;if(!app)continue;if(l.at==='mini'&&(!dn('dock2')||!free()||H.hm()!=='main'||lastT===stNow()))continue;if(!l.when())continue;if(l.k!=='match'&&!mt&&!md&&$('#rs_')?.classList.contains('on'))return tick(700);start(l);return}}
const mtV=()=>$('#match')?.hidden===false,mdV=()=>$('#modal')?.hidden===false,CTX={modal:mdV,ask:()=>mtV()&&$('#match').classList.contains('ask'),call:mtV};
async function start(l){const T=S,t0=H.tab(),v=await play(l.L(),{ok:l.at==='tab'?()=>H.tab()===t0&&!mtV():CTX[l.at]||(()=>!mtV())});if(S!==T||!has())return v;if(v===2)return v;mark(l.k);if(l.at==='mini')lastT=stNow();if(l.k==='match')mark('lu');if(v&&!R)tick(500);return v}
// 경기 시작 직전처럼 기다려야 하는 자리에서 부른다
async function call(k){const l=LES.find(x=>x.k===k);if(!l||!on()||dn(k)||R)return;try{await start(l)}catch(e){console.warn('안내 건너뜀',e)}}
/* ---- 첫인사와 새 게임 화면의 귀띔 ---- */
const HI=['오늘부터 기록은 제가 맡을게요. 첫 장에 감독님 성함부터 적어 뒀어요.','어제부터 교문만 보고 있었어요. 우리, 진짜 잘할 수 있어요!','훈련 계획은 세워 뒀습니다. 감독님은 고르기만 하시면 돼요.','우리 권역 팀들 자료는 다 읽었어요. 해 볼 만해요.','오시느라 힘드셨죠? 따뜻한 차부터 드세요.','아침에 네잎클로버를 주웠는데, 감독님 오시는 날이었네요. 시작이 좋아요!','운동장 정리는 끝냈어요. 바로 공을 던져도 돼요!','웬만한 건 제가 다 조사해 뒀어요. 궁금한 건 뭐든 물어보세요.','무리하지 않게 제가 옆에서 챙길게요. 감독님도, 선수들도요.','다들 인사! …아, 선수들은 아직 안 왔네요. 제가 먼저 인사드릴게요!'];
const hi=(i,c)=>`${c} 감독님, 어서 오세요! 매니저 ${jj(M(i).n,'이에요','예요')}. ${HI[i]||HI[1]}`;
const tip=(i,t,e=3)=>`<div class="gds_"><img src="${pic(i,e)}" alt=""><p><b>${M(i).n}</b>${t}</p></div>`;
/* ---- 매니저에게 물어보기 ---- */
function now(){const rc=recTrain(H.max()),ev=H.ev(),w=S.pl.filter(p=>p.fat>65).length;
 if(S.q.length)return[`오늘은 <b>${op()}</b>${jj(op(),'과','와').slice(op().length)} 경기하는 날이에요.`,'로비에서 <b>플레이볼</b>을 누르면 직접 지휘하고, <b>결과만</b>을 누르면 바로 끝나요.','#mg'];
 if(ev)return[`오늘은 <b>${ev.n}</b> 날이에요.`,'로비에서 <b>진행하기</b>를 눌러 주세요.','#evb'];
 if(needGoal())return['올해 목표를 아직 안 정하셨어요.','로비 오른쪽 위의 <b>올해 목표 정하기</b>를 눌러 주세요.','#gl'];
 if(rc.rest||w>=4)return[`지친 선수가 <b>${w}명</b>이에요.`,'지금 훈련하면 실패하기 쉬워요. <b>쉬기</b>를 추천해요.','#rs'];
 if(S.stam<30)return['감독님 체력이 많이 떨어졌어요.','체력이 낮으면 훈련 효과도 줄어요. <b>쉬기</b>를 추천해요.','#rs'];
 if(S.scout&&S.t<33&&scLeft()>0)return[`스카우트 기회가 <b>${scLeft()}번</b> 남았어요.`,'<b>스카우트</b>에서 내년 신입생을 찾아가 볼까요?','#nav [data-t="scout"]'];
 if(H.rdOK())return['도전 과제를 이뤘어요!','로비의 <b>도전 과제</b>에서 보상을 받으세요.','#rdb'];
 return['이번 턴은 훈련하기 좋은 때예요.','<b>훈련하기</b>를 누르고 <b>추천</b>이 붙은 카드를 골라 보세요.','#gt']}
const QA=[
 ['훈련은 어떻게 골라요?',()=>['<b>추천</b>이 붙은 카드가 지금 우리 팀에 맞는 훈련이에요. 카드를 안 고르고 <b>추천 훈련</b>을 눌러도 돼요.','카드에 얼굴이 있는 선수는 1.5배, <b>집중 육성</b> 선수는 1.9배로 자라요.','같은 종류를 두 장 넘게 고르면 <b>콤보</b>로 25% 더 자라요.','보통 한 턴에 세 장, 경기를 치른 턴은 두 장까지예요.'],'훈련하러 가기',()=>H.go('home')],
 ['언제 쉬어야 해요?',()=>['훈련 카드에 뜬 <b>%</b>가 실패할 확률이에요. 25%를 넘으면 쉬는 게 좋아요.','푹 쉬면 모두의 피로가 38 풀리고 감독님 체력이 38 돌아와요.','감독님 체력이 25보다 낮으면 훈련 효과가 30% 줄어요.'],'로비로 가기',()=>H.go('home')],
 ['경기 중에는 뭘 눌러요?',()=>['승부처가 오면 제가 사인을 여쭤봐요. <b>추천</b>을 고르면 무난해요.','투수 교체, 대타, 마운드 방문은 <b>타임</b>에서 해요.','화면 아래에서 <b>매번</b>을 고르면 타석마다, <b>자동</b>을 고르면 끝까지 맡아서 진행해요.','<b>결과만</b>을 누르면 남은 이닝이 바로 끝나요.']],
 ['타순과 수비는 어디서 바꿔요?',()=>['<b>선수단</b>의 <b>라인업</b>에서 바꿔요. 카드를 끌거나 두 선수를 차례로 누르면 돼요.','어려우면 <b>자동 편성</b>을 누르세요.','경기 중에는 <b>타임</b>에서 바꿀 수 있어요.'],'라인업 열기',()=>H.lu()],
 ['선수는 어떻게 키워요?',()=>['훈련이 기본이고, 선수를 누르면 턴마다 한 번 <b>특훈</b>을 할 수 있어요.','경기에 나가면 경험이 쌓여요. <b>스킬 점수</b>가 모이면 선수 화면에서 배우게 해 주세요.','각성 게이지가 다 차면 한계를 넘어 크게 자라요.'],'선수단 보기',()=>H.go('team')],
 ['큰 대회에는 어떻게 나가요?',()=>[`주말리그 전반기 <b>4위 안</b>이면 5월 ${CUPS.lion.n}에 나가요.`,'<b>청룡기</b>는 6월 권역 예선에서 우승해야 본선에 나가요.',`${CUPS.emart.n}와 ${CUPS.phoenix.n}는 모든 팀이 나가요.`],'대회 보기',()=>H.go('cup')],
 ['신입생은 어떻게 데려와요?',()=>['9월이 되면 <b>스카우트</b>가 열려요. 지역을 고르고 선수를 찾아가 설득해요.','기회는 한 해에 세 번이에요. 명성이 60을 넘으면 네 번으로 늘어요.','명성이 높을수록 좋은 선수가 찾아와요.']],
 ['운영비는 어디에 써요?',()=>['<b>학교</b>에서 시설을 올리면 훈련 효과가 커져요. 자주 하는 훈련의 시설부터 올려 보세요.','<b>사람</b>에서 코치를 부르고, <b>상점</b>에서 장비와 간식을 살 수 있어요.','경기에 이기거나 목표를 이루면 운영비가 들어와요.'],'학교 보기',()=>H.go('school')],
 ['숫자와 글자는 무슨 뜻이에요?',()=>['능력은 100점 만점이에요. 90점부터 <b>S</b>, 80점부터 <b>A</b>, 70점부터 <b>B</b>처럼 10점마다 한 등급이고 <b>G</b>가 가장 낮아요.','<b>현재</b>는 지금 실력, <b>포텐셜</b>은 그 선수가 자랄 수 있는 한계예요.','별은 타고난 재능이에요. 많을수록 한계가 높아요.']]];
async function help(){const i=S.mgr.i,L=['지금 뭘 하면 돼요?',...QA.map(q=>q[0]),'처음부터 다시 알려 주세요'];
 for(;;){const z=await H.modal(`<div class="ghh_"><img src="${pic(i)}" alt=""><div><h2>${M(i).n}에게 물어보기</h2><p>"뭐가 궁금하세요, 감독님?"</p></div></div><div class="ghl_">${L.map((t,j)=>`<button data-h="${j}" class="${j===0?'fst':j===L.length-1?'lst':''}">${t}</button>`).join('')}</div>`,[['닫기','w']],{x:1,on:(b,d)=>b.querySelectorAll('[data-h]').forEach(e=>e.onclick=()=>{SFX.play('sel');d(10+ +e.dataset.h)})});if(z<10)return;const j=z-10;
  if(j===L.length-1){S.gd={on:1,d:won1()?{match:1}:{}};lastT=-1;H.save();H.hmain();H.go('home');return}
  const q=j?QA[j-1]:null,w=q?null:now(),A=q?q[1]():w.slice(0,2),k=await H.modal(`<div class="ghh_"><img src="${pic(i,3)}" alt="" onerror="this.onerror=null;this.src='${pic(i)}'"><div><h2>${L[j]}</h2></div></div><ul class="gha_">${A.map(t=>`<li>${t}</li>`).join('')}</ul>`,[...(q?q[2]?[[q[2],'hot']]:[]:[['거기로 가기','hot']]),['다른 질문','w']],{x:1});
  const n=q&&!q[2]?-1:0;if(k===n){if(q)return q[3]();H.hmain();H.go('home');setTimeout(()=>play([{s:w[2],t:'여기예요!',e:0,b:'알겠어요'}]),420);return}if(k<0)return}}
const swBox=()=>S?.gd?`<div class="set"><b>매니저 안내</b><div class="seg3"><button data-gd="1" class="${S.gd.on?'on':''}">켜기</button><button data-gd="0" class="${S.gd.on?'':'on'}">끄기</button></div><span class="sub">처음 보는 화면에서 매니저가 설명해 줍니다.</span><button class="btn sm ghb_" data-gh="1">게임 방법 물어보기</button></div>`:'',swOn=(b,dn)=>{const h=b.querySelector('[data-gh]');if(h)h.onclick=()=>{SFX.play('sel');dn(77)};b.querySelectorAll('[data-gd]').forEach(z=>z.onclick=()=>{S.gd.on=+z.dataset.gd;SFX.play('sel');H.save();b.querySelectorAll('[data-gd]').forEach(y=>y.classList.toggle('on',y===z))})};
return{hook(o){H=o},tick,call,play,stop,hi,tip,help,swBox,swOn,pre(m){pm=m},ask(m,rc){am=m;arc=rc;tick(420)},want(m){return on()&&!m.carry&&(m.off.me?!dn('o1'):!dn('d1'))},get run(){return R},LES,_find:find}})();
