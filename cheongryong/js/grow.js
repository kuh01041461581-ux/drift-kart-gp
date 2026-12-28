// 성장과 운영: 타 부활동 참관, 치어부, 도전 과제, 창단 테스트
/* ---- 타 부활동 참관. 다른 부의 몸놀림과 마음가짐에서 야구의 벽을 넘을 실마리를 얻는다 ---- */
// 배움은 [이름, 타자에게 이어지는 능력, 투수에게 이어지는 능력, 깨달음]
const CLUB={
 arch:{n:'궁도부',rm:'range',h:'부장 심서린',a:'쏘기 전에 이미 맞았는지 알아요. 화살은 그걸 확인하러 갈 뿐이죠.',w:'과녁의 눈',L:[['숨을 멈추는 순간','eye','ctl','숨을 멈추자 소리가 사라지고, 공의 실밥이 하나씩 보이기 시작했습니다'],['과녁 한 점만 보는 눈','con','cmd','과녁 전체가 아니라 바늘구멍만 한 한 점. 그 점에 몸이 저절로 맞춰졌습니다'],['시위를 놓는 손끝','arm','brk','놓는 게 아니라 떠나보내는 것. 손끝의 감각이 완전히 달라졌습니다']]},
 math:{n:'수학부',rm:'class',h:'부장 오태윤',a:'타율 3할이요? 그럼 세 번 연속 못 칠 확률이 34퍼센트네요. 슬럼프가 아니라 산수예요.',w:'확률의 지배자',L:[['공의 궤적을 식으로 푼다','eye','brk','칠판의 포물선이 머릿속에서 살아 움직입니다. 공이 휘기 전에 도착점이 보입니다'],['확률로 고르는 한 구','con','cmd','모든 공을 잘할 필요는 없다. 가장 확률 높은 한 구를 고르면 된다'],['풀릴 때까지 놓지 않는 끈기','men','men','네 시간 만에 풀린 한 문제. 막힌 벽 앞에서 더는 조급하지 않습니다']]},
 baduk:{n:'바둑부',rm:'class',h:'부장 류하진',a:'제가 이 돌을 왜 여기 뒀는지, 상대는 스무 수 뒤에 알게 될 거예요.',w:'스무 수 앞',L:[['몇 수 앞을 읽는다','eye','cmd','지금 이 공은 세 번째 공을 위한 돌이었습니다. 승부 전체가 한눈에 들어옵니다'],['불리한 판을 버티는 법','men','men','집이 모자라도 돌을 던지지 않는다. 끝내기에서 뒤집힌 판이 가슴에 남았습니다'],['초읽기 속의 침착함','con','ctl','하나, 둘, 셋. 초읽기가 오히려 느리게 들립니다. 서두를 이유가 없습니다']]},
 track:{n:'육상부',rm:'track',h:'부장 배지후',a:'빨라지고 싶어? 먼저 발소리를 줄여 봐.',w:'바람의 출발',L:[['첫 세 걸음','spd','sta','땅을 차는 게 아니라 미는 것. 첫 세 걸음에서 몸이 앞으로 쏟아졌습니다'],['팔이 다리를 끈다','arm','vel','팔을 바꾸자 온몸의 순서가 바뀌었습니다. 어깨가 훨씬 가볍습니다'],['마지막 바퀴의 호흡','men','sta','숨이 끊어질 것 같은 자리에서 한 걸음 더. 그 너머가 있었습니다']]},
 judo:{n:'유도부',rm:'mat',h:'부장 천무영',a:'힘으로 넘기는 거 아니야. 상대가 무너지는 자리에 내가 서 있는 거지.',w:'뿌리내린 하체',L:[['중심을 낮추는 법','fld','ctl','아무리 밀어도 흔들리지 않는 자리. 배꼽 아래에 무거운 추가 생겼습니다'],['등으로 당기는 힘','pow','vel','팔이 아니라 등이었습니다. 온몸의 힘이 한 줄로 이어졌습니다'],['넘어지는 법','men','men','백 번 넘어지고 백한 번 일어났습니다. 넘어지는 게 더는 무섭지 않습니다']]},
 dance:{n:'무용부',rm:'stage',h:'부장 하유나',a:'멈춰 있는 것도 춤이에요. 다음 동작이 이미 그 안에 있거든요.',w:'흐르는 몸',L:[['발끝의 균형','fld','ctl','발가락 열 개를 처음으로 따로 느꼈습니다. 어디로든 갈 수 있는 자세입니다'],['끊기지 않는 선','con','brk','힘이 발끝에서 손끝까지 한 번도 끊기지 않고 흘러갔습니다'],['부드러운 어깨','arm','vel','굳어 있던 어깨가 처음으로 끝까지 돌아갔습니다']]},
 orch:{n:'관현악부',rm:'stage',h:'악장 서이안',a:'지휘자를 보지 마세요. 옆 사람의 숨소리를 들으세요.',w:'박자의 주인',L:[['몸속의 메트로놈','con','cmd','하나, 둘, 셋에 공이 옵니다. 투구에는 박자가 있었습니다'],['강하게, 여리게','pow','brk','줄곧 세게만 연주하면 소음일 뿐. 힘을 뺀 뒤의 한 번이 천둥 같았습니다'],['함께 숨 쉬는 법','men','sta','예순 명이 한꺼번에 숨을 들이쉬는 순간, 혼자가 아니라는 걸 알았습니다']]},
 star:{n:'천문부',rm:'roof',h:'부장 유한별',a:'희미한 별은 똑바로 보면 안 보여요. 살짝 옆을 봐야 해요.',w:'별을 쫓는 눈',L:[['어둠에 눈을 맞추는 법','eye','cmd','가장자리로 보는 눈. 투수의 손 전체가 한꺼번에 들어오기 시작했습니다'],['움직이는 점을 따라간다','fld','ctl','인공위성을 놓치지 않고 끝까지 따라간 눈에, 뜬공은 너무 느립니다'],['오래 기다리는 마음','men','men','구름이 걷히기까지 세 시간. 기다림 끝의 별빛이 머릿속을 비웠습니다']]},
 kendo:{n:'검도부',rm:'mat',h:'부장 강도현',a:'치려고 마음먹은 순간 이미 늦습니다.',w:'일도양단',L:[['한 번에 베는 빠르기','con','vel','생각과 동작 사이의 틈이 사라졌습니다'],['상대의 어깨를 읽는다','eye','cmd','칼이 아니라 어깨가 먼저 말한다. 상대의 다음 동작이 보입니다'],['뱃속에서 나오는 기합','men','men','체육관이 울리는 기합 한 번에 망설임이 떨어져 나갔습니다']]},
 art:{n:'미술부',rm:'art',h:'부장 민채원',a:'사과를 그리지 말고, 보이는 걸 그리세요. 거기 사과는 없어요.',w:'색을 보는 눈',L:[['보이는 대로 그리는 눈','eye','ctl','직구라고 믿고 보던 공이 사라지고, 정말로 날아오는 공이 보입니다'],['덩어리로 보는 법','fld','cmd','선 하나하나가 아니라 전체의 모양. 그라운드가 한 폭의 그림처럼 들어옵니다'],['붓에서 힘을 빼는 법','con','brk','세게 쥐면 선이 죽습니다. 힘을 빼자 손목이 살아났습니다']]},
 ssir:{n:'씨름부',rm:'mat',h:'주장 마대웅',a:'샅바 잡아 봐. 3초면 네가 어떤 녀석인지 다 알아.',w:'천하장사의 허리',L:[['샅바를 쥐는 악력','pow','vel','손아귀에 모래판의 무게가 실렸습니다. 배트가 이쑤시개처럼 가볍습니다'],['버티는 다리','spd','sta','백 킬로그램을 버틴 다리가 용수철이 되어 돌아왔습니다'],['한순간의 배지기','con','brk','기다리고, 기다리고, 지금! 힘을 쓰는 때는 단 한순간입니다']]},
 swim:{n:'수영부',rm:'pool',h:'주장 은가람',a:'물은 힘으로 밀면 밀려나요. 잡아서 뒤로 보내는 거예요.',w:'물을 잡는 손',L:[['물을 잡는 손바닥','arm','brk','손바닥으로 물을 움켜쥐는 감각. 공의 실밥이 손끝에 걸리는 느낌이 달라졌습니다'],['숨이 남는 턴','spd','sta','벽을 차고 나올 때 숨을 아끼는 법을 배웠습니다. 마지막 이닝에도 숨이 남습니다'],['어깨를 길게 쓰는 법','pow','vel','팔이 아니라 등에서 뻗는 스트로크. 어깨가 한 뼘 길어진 것 같습니다']]},
 robo:{n:'로봇부',rm:'lab',h:'부장 고은찬',a:'선수님 스윙, 초당 천 프레임으로 찍어 봤는데요. 여기 0.02초가 놀고 있어요.',w:'회전의 설계자',L:[['회전축을 맞추는 법','arm','brk','모터축이 1도만 틀어져도 로봇은 넘어집니다. 손목의 1도가 보이기 시작했습니다'],['느린 화면으로 보기','con','cmd','천 배로 느려진 내 몸. 고쳐야 할 0.02초를 찾았습니다'],['힘이 전해지는 순서','pow','vel','발, 골반, 가슴, 팔. 톱니바퀴 네 개가 차례로 맞물렸습니다']]}};
const clF=k=>(S.clb=S.clb||{})[k]||0,clLv=k=>clF(k)>=6?3:clF(k)>=3?2:1,CLG=3;
const clWait=()=>Math.max(0,(S.clT??-9)+CLG-stNow());
// 이번에 초대해 준 세 곳
function clList(){const w=Math.floor(stNow()/CLG);if(S.clW!==w||!S.clL){S.clW=w;const K=Object.keys(CLUB),o=S.clL||[];S.clL=shuf(K.filter(k=>!o.includes(k))).slice(0,3)}return S.clL}
const clSt=(p,l)=>isP(p)&&!(p.two&&R()<.5)?l[2]:l[1];
// 한계에 막힌 능력일수록 깨달음이 크게 온다
function clP(p,k,i){const l=CLUB[k].L[i],s=isP(p)?l[2]:l[1],room=p.cap[s]-p.st[s];return cl(.12+(room<4?.22:room<9?.12:.03)+(clLv(k)-1)*.05+(p.aw||0)*.0012+(p.pers==='냉철'&&s==='men'?.05:0)+(p.clb?-.10:0),.04,.6)}
const clHint=q=>q>=.42?['가슴이 두근거린다','h3']:q>=.28?['뭔가 잡힐 듯하다','h2']:['눈에 들어온다','h1'];
function clVisit(p,k,i){const C=CLUB[k],l=C.L[i],s=isP(p)?l[2]:l[1],r=R(),q=clP(p,k,i);S.clT=stNow();S.clN=(S.clN||0)+1;S.clb[k]=clF(k)+1;S.stam=cl(S.stam-8,0,100);bdUp(p,8);const o0=Math.round(ovr(p)),q0=Math.round(potO(p)),lv0=clF(k)-1>=6?3:clF(k)-1>=3?2:1,up=clLv(k)>lv0?` ${jj(C.n,'과','와')} 부쩍 가까워졌습니다.${clLv(k)===3?' 이제 큰 경기마다 응원을 와 주기로 했습니다.':''}`:'';
 if(r<q){const o2=isP(p)?['vel','ctl','cmd','brk','sta','men']:['con','pow','eye','spd','fld','arm','men'];const c0=p.cap[s];p.cap[s]=cl(p.cap[s]+ri(9,13),0,99);for(const z of shuf(o2.filter(z=>z!==s)).slice(0,3))p.cap[z]=cl(p.cap[z]+ri(4,6),0,99);p.st[s]=Math.min(p.cap[s],p.st[s]+ri(3,5));p.aw=cl(p.aw+15,0,100);p.cond=5;p.clb={k,w:C.w,y:S.year};if(canB(p))zFix(p,2);S.clA=(S.clA||0)+1;logIt(`${p.n}, ${C.n}에서 깨달음을 얻다. '${C.w}'`);return{r:2,s,c0,c1:p.cap[s],o0,q0,q1:Math.round(potO(p)),t:l[3],up}}
 if(r<q+.62){p.cap[s]=cl(p.cap[s]+2,0,99);const d=growth(p,s,3.4);p.spt=(p.spt||0)+10;p.aw=cl(p.aw+8,0,100);return{r:1,s,d,t:`${jj(p.n,'은','는')} 돌아오는 내내 배운 동작을 따라 했습니다. ${STN[s]} ${d>.05?'+'+d.toFixed(1)+', ':''}한계 +2, 각성 게이지 +8, 스킬 포인트 +10.`,up}}
 p.cond=cl(p.cond+1,1,5);S.mor=cl(S.mor+4,0,100);return{r:0,s,t:pick([`${jj(p.n,'은','는')} 구경하다 그만 졸았습니다. 그래도 푹 쉬었습니다. 컨디션 상승, 사기 +4.`,`체험을 해 보겠다고 나섰다가 모두를 웃겼습니다. 얻은 건 친구 여럿. 컨디션 상승, 사기 +4.`,`감탄만 하다 시간이 다 갔습니다. 그래도 표정이 밝습니다. 컨디션 상승, 사기 +4.`]),up}}

/* ---- 특훈 주간: 학교를 떠나 몇 턴 동안 한곳에서 훈련한다. 그동안 장소에 맞는 능력이 더 잘 오르고(평소 훈련의 효율이 달라진다) 배경이 그 장소로 바뀐다 ---- */
const TWK={
 beach:{n:'해변 특훈',im:'tw_beach',sc:'dusk',d:'새벽 모래사장을 달립니다',k:['spd','sta','men'],m:1.35,f:1.15,tx:'주루·체력·멘탈'},
 stairs:{n:'계단 특훈',im:'tw_stairs',sc:'day',d:'솔숲 돌계단을 오르내립니다',k:['pow','arm','vel'],m:1.35,f:1.15,tx:'장타·어깨·구속'},
 dome:{n:'실내 연습장 특훈',im:'tw_dome',sc:'day',d:'비바람 없는 실내에서 공만 봅니다',k:['con','eye','ctl','cmd'],m:1.3,f:1,tx:'컨택·선구·제구·커맨드'},
 river:{n:'강변 특훈',im:'tw_river',sc:'dusk',d:'강바람을 맞으며 천천히 오래 달립니다',k:['fld','brk','men'],m:1.25,f:.75,tx:'수비·변화구·멘탈'}};
const TWLEN=3,TWCD=9,twOn=()=>!!(S&&S.tw&&TWK[S.tw.k]&&S.tw.t>stNow()),twCost=()=>24+S.pl.length,twOK=()=>!twOn()&&(S.twn||0)<=stNow()&&S.money>=twCost()&&S.stam>=15&&CAL[S.t]?.k!=='cup'&&!S.q.length;
function twStart(k){if(!twOK()||!TWK[k])return 0;S.money-=twCost();S.stam=cl(S.stam-15,0,100);S.tw={k,t:stNow()+TWLEN};S.twn=stNow()+TWLEN+TWCD;S.mor=cl(S.mor+3,0,100);logIt(`${TWK[k].n} 주간을 떠나다`);return 1}
const twFx=T_=>`${T_.tx} 훈련 효과 +${Math.round((T_.m-1)*100)}%${T_.f>1?`, 피로 +${Math.round((T_.f-1)*100)}%`:T_.f<1?`, 피로 ${Math.round((T_.f-1)*100)}%`:''}`;

/* ---- 치어부: 함께 연습할수록 새 응원을 익히고, 경기 중 응원 게이지가 차면 터뜨린다 ---- */
const CHR=[
 {n:'삼삼칠 박수',d:'타자는 컨택과 장타, 투수는 모든 구위가 조금 오른다',o:{rally:6},f:{cheer:6}},
 {n:'파도타기',d:'상대 투수의 제구가 흔들린다. 수비 때는 우리 투수의 제구가 안정된다',o:{noise:1,rally:3},f:{calm:10}},
 {n:'이름 부르기',d:'타자의 컨택과 장타, 투수의 구위가 크게 오른다',o:{rally:11},f:{cheer:11}},
 {n:'역전의 함성',d:'지고 있을 때 가장 큰 힘이 된다',o:{rally:17},f:{cheer:15},b:1},
 {n:'청룡의 춤',d:'팀 전체가 하나가 된다. 모든 효과를 한꺼번에',o:{rally:15,noise:1},f:{cheer:13,calm:8}},
 {n:'승리의 군무',d:'타자와 투수가 함께 살아나고 상대 투수는 흔들린다',o:{rally:17,noise:1},f:{cheer:15,calm:9}},
 {n:'불꽃 릴레이',d:'지고 있을 때 폭발한다. 이기고 있을 때는 절반쯤 남는다',o:{rally:21},f:{cheer:18},b:1},
 {n:'청룡 승천',d:'전국 최고 응원단의 마지막 무대. 모든 효과가 가장 크다',o:{rally:19,noise:1},f:{cheer:16,calm:11}}];
const CSX=[0,8,20,38,62,92,128,170],csq=()=>S.cs||(S.cs={x:0,n:pick(['윤하람','조은설','백아린','채다온','신가을']),t:-9,use:0}),csLv=()=>{if(LT)return cl(1+rdI()+Math.floor((S.fame||0)/22),1,8);const x=csq().x;return CSX.filter(v=>x>=v).length},csNo=()=>Math.min(24,6+csLv()*3);
function csUp(n){const a=csLv();csq().x+=n;return csLv()>a?csLv():0}
const csCost=()=>14+csLv()*8;
// 합동 연습: 돈을 쓸 때마다 사기, 선수단 피로, 감독 체력이 함께 좋아지고 단계가 높을수록 폭이 커진다. 세 번에 한 번은 깜짝 공연
const csFx=()=>{const l=csLv();return{mo:3+(l>=4?1:0)+(l>=7?1:0),ft:2+l,st:3+(l>>1)}};
function csTrain(){const c=csq();if(c.t===stNow()||S.money<csCost())return null;const l=csLv(),e=csFx(),fx=[];S.money-=csCost();c.t=stNow();c.k=(c.k||0)+1;S.mor=cl(S.mor+e.mo,0,100);fx.push(`사기 +${e.mo}`);for(const p of S.pl)p.fat=cl((p.fat||0)-e.ft,0,100);fx.push(`선수단 피로 -${e.ft}`);S.stam=cl(S.stam+e.st,0,100);fx.push(`감독 체력 +${e.st}`);let sp='';if(c.k%3===0){const L=S.pl.filter(p=>!p.inj&&p.cond<5).sort((a,b)=>a.cond-b.cond).slice(0,3);for(const p of L)p.cond=cl(p.cond+1,1,5);S.mor=cl(S.mor+3,0,100);sp=`깜짝 공연! 사기 +3${L.length?`, ${L.map(p=>p.n).join(' · ')} 컨디션 상승`:''}`}return{up:csUp(3+(l>=5?1:0)),fx,sp}}
const chOK=m=>fnOn()&&m.off&&(m.chg||0)>=100&&!m.over,chBuffs=(m,i)=>{const c=CHR[i],b=m.off.me?c.o:c.f,d=m.sc[m.mi]-m.sc[1-m.mi],k=c.b&&d>=0?.45:1;return Object.fromEntries(Object.entries(b).map(([q,v])=>[q,q==='noise'?1:v*k]))};
const chBest=m=>{let b=0,v=-1;for(let i=0;i<csLv();i++){const x=sum(Object.entries(chBuffs(m,i)).map(([k,v])=>k==='noise'?6:v));if(x>v)v=x,b=i}return b};
function chUse(m,i){if(!chOK(m))return null;m.chg=0;if(!LT)csq().use++;const s=m.mi,B=chBuffs(m,i);m.chB=m.chB||[];for(const k in B){const q=k+s;m.buff[q]=(m.buff[q]||0)+B[k];m.chB.push([q,B[k]])}S.mor=cl(S.mor+1,0,100);return CHR[i]}
function chGain(m,ev){if(m.chg===undefined)m.chg=m.ty==='prac'?0:20;const on=ev.off?.me??m._o;let g=2;if(on)g+={HR:34,'3B':22,'2B':17,'1B':11,BB:5,HBP:5,SB:9}[ev.res]||0,g+=ev.runs*7;else g+=ev.res==='K'?12:ev.res==='DP'?18:/O$|SF/.test(ev.res)?3:0;m.chg=Math.min(100,m.chg+g*(.8+csLv()*.09)*(m.imp?1.15:1));if(ev.endHalf&&m.chB){for(const[q,v]of m.chB)m.buff[q]=Math.max(0,(m.buff[q]||0)-v);m.chB=null}}
{const p0=Match.prototype.play,a0=Match.prototype.autoStep;Match.prototype.play=function(a,d){this._o=this.off.me;const e=p0.call(this,a,d);chGain(this,e);return e};Match.prototype.autoStep=function(){if(chOK(this)&&(this.risp()||this.inn>=7))chUse(this,chBest(this));return a0.call(this)}}

/* ---- 도전 과제: 이름 없는 야구부가 명문이 되기까지 ---- */
const cupBest=()=>{const V={우승:5,결승:4,준결승:3,'8강전':2,'16강전':1};return Math.max(0,...(S.hist||[]).map(h=>V[h.me]||0))},cupN=v=>(S.hist||[]).filter(h=>({우승:5,결승:4,준결승:3,'8강전':2}[h.me]||0)>=v).length,facN=l=>Object.values(S.fac).filter(v=>v>=l).length,potN=v=>S.pl.filter(p=>potO(p)>=v).length;
const ROAD=[
 {n:'이름 없는 야구부',d:'빈 운동장에 스물네 명이 모였습니다. 모든 이야기는 여기서 시작합니다.',c:[['첫 승리를 거둔다',()=>S.stats.w,1],['다른 부활동을 참관한다',()=>S.clN||0,1],['시설 하나를 Lv.2로 올린다',()=>facN(2),1]],m:60,dv:4,g:'치어부 창단. 경기에서 응원을 쓸 수 있습니다'},
 {n:'동네의 자랑',d:'분식집 사장님이 경기 결과를 묻기 시작했습니다.',c:[['통산 6승',()=>S.stats.w,6],['주말리그 4위 안에 든다',()=>S.rd4||0,1],['치어부 Lv.2',()=>csLv(),2]],m:90,dv:6,g:'코치 자리 하나 추가'},
 {n:'지역의 다크호스',d:'대진표를 본 상대 감독이 우리 이름 옆에 동그라미를 칩니다.',c:[['전국대회 8강',()=>cupBest()>=2?1:0,1],['포텐셜 75가 넘는 선수 4명',()=>potN(75),4],['부활동 참관으로 깨달음을 얻는다',()=>S.clA||0,1]],m:140,dv:8,g:'관중석 증축. 더 많은 관중이 찾아옵니다'},
 {n:'전국구 강호',d:'스카우트들이 우리 학교 버스 시간표를 외웁니다.',c:[['전국대회 4강',()=>cupBest()>=3?1:0,1],['프로 선수 2명 배출',()=>pros().length,2],['시설 셋을 Lv.4로 올린다',()=>facN(4),3]],m:220,dv:10,g:'좋은 신입생이 찾아옵니다'},
 {n:'우승을 아는 팀',d:'트로피 장식장을 새로 맞췄습니다. 빈칸이 아직 많습니다.',c:[['전국대회 우승',()=>cupN(5),1],['명성 60',()=>Math.floor(S.fame),60],['치어부 Lv.4',()=>csLv(),4]],m:320,dv:12,g:'코치 자리 하나 추가'},
 {n:'청룡의 학교',d:'푸른 용이 우리 운동장 위를 한 바퀴 돌았습니다.',c:[['청룡기 우승',()=>S.trophies.dragon||0,1],['프로 선수 6명 배출',()=>pros().length,6]],m:500,dv:16,g:'명문의 기운. 모든 훈련 효과 +5%'},
 {n:'왕조',d:'아이들이 우리 유니폼을 입고 동네 골목에서 캐치볼을 합니다.',c:[['청룡기 우승 3회',()=>S.trophies.dragon||0,3],['전국대회 우승 6회',()=>cupN(5),6]],m:900,dv:22,g:'전설이 된 야구부'}];
if(LT){Object.assign(CHR[4],{n:'청룡 박수',d:'관중석이 한 박자로 뭉친다. 모든 효과를 한꺼번에'});Object.assign(CHR[5],{n:'승리의 합창'});Object.assign(CHR[7],{d:'관중이 모두 일어선다. 모든 효과가 가장 크다'});ROAD[0].g='응원석 개방. 경기에서 관중 응원을 터뜨릴 수 있습니다';ROAD[1].c[2]=['시설 둘을 Lv.3으로 올린다',()=>facN(3),2];ROAD[4].c[2]=['시설 넷을 Lv.5로 올린다',()=>facN(5),4]}
const rdI=()=>S.road||0,rdC=()=>ROAD[rdI()]?.c.map(([t,f,n])=>({t,v:Math.min(n,f()),n,ok:f()>=n}))||[],rdOK=()=>rdC().length&&rdC().every(x=>x.ok);
function rdClear(){const r=ROAD[rdI()];if(!r||!rdOK())return null;S.road=rdI()+1;S.money+=r.m;S.dev+=r.dv;S.fame=cl(S.fame+2,0,100);S.mor=cl(S.mor+12,0,100);if(rdI()===4)for(const c of S.scout||[])if(!c.in)c.p.cap&&Object.keys(c.p.cap).forEach(k=>c.p.cap[k]=Math.min(99,c.p.cap[k]+3));logIt(`도전 과제 ${S.road}단계, '${ROAD[S.road]?.n||'전설'}'`);return r}
const fnOn=()=>rdI()>=1||S.year>2027,csOn=()=>!LT&&fnOn(); // fnOn: 경기장 관중 응원, csOn: 치어부와 졸업생 응원단(라이트판에는 없다)

/* ---- 등급 돌파: 훈련 전후를 견줘 벽을 넘은 순간을 골라낸다 ---- */
const grSnap=()=>new Map(S.pl.map(p=>[p.id,{...p.st}]));
function grUps(a){const O=[];for(const p of S.pl){const b=a.get(p.id);if(!b)continue;for(const k in p.st){const x=b[k],y=p.st[k];if(x===undefined||GR(x)===GR(y)||y<=x)continue;const v0=kmh(x),v1=kmh(y);O.push({p,k,a:GR(x),b:GR(y),v:y+(S.focus.includes(p.id)?22:0)+(p.star-3)*3,x:k==='vel'?`${v0} → ${v1}km/h`:`${Math.round(x)} → ${Math.round(y)}`})}}return O.filter(o=>'CBAS'.includes(o.b)).sort((x,y)=>y.v-x.v).filter((o,i,A)=>A.findIndex(z=>z.p===o.p)===i).slice(0,2)}

/* ---- 창단 테스트: 첫 선수 셋을 감독이 직접 고른다 ---- */
const TRYT=['중학교 야구부가 사라져서 혼자 벽에 공을 던졌습니다.','형이 쓰던 글러브를 들고 첫차를 타고 왔습니다.','키가 작다고 두 번 떨어졌습니다. 세 번째 도전입니다.','축구부 주장이었는데 어제 야구부 가입서를 냈습니다.','새벽마다 우유를 배달하며 다리를 키웠습니다.','다른 학교 제안을 거절하고 집에서 가까운 이곳에 왔습니다.','사회인 야구를 하는 아버지에게 배웠습니다. 폼이 조금 특이합니다.','말수가 적습니다. 대신 배트 손잡이가 다 닳았습니다.','다친 뒤 1년을 쉬었습니다. 다시 던질 수 있어서 웃고 있습니다.'];
function tryList(){const o=[],x=shuf(TRYT);for(const[i,pos]of['P','P','P','C','SS','2B','1B','CF','RF'].entries()){const s=[4,3,4,3,4,3,3,4,3][i],p=mkPlayer({lv:44,g:i%2?1:2,pos,star:s,two:false,rg:S.region,from:home(S.region)});p.tx=x[i];o.push(p)}return o}
function tryPick(L){S.focus=[];for(const p of L){const c=S.pl.filter(q=>q.g===p.g&&GRP[q.pos]===GRP[p.pos]&&q.leg==null&&!L.includes(q)).sort((a,b)=>potO(a)-potO(b))[0]||S.pl.filter(q=>q.g===p.g&&q.leg==null&&!L.includes(q)&&isP(q)===isP(p))[0];if(!c)continue;const i=S.pl.indexOf(c);p.no=c.no;p.fd=1;bdUp(p,25);S.pl[i]=p;S.focus.push(p.id)}autoLineup();drawHand()}

/* ---- 신입생 카드: 지금 실력과 잠재력을 따로, 그것도 어림으로 보여 준다. 성향은 3년 동안 이어진다 ---- */
const TEN={heir:['전설의 후계자','이름난 선수의 재능을 이어받았습니다. 모든 훈련 효과 +6%'],pro:['프로 지향','일찍부터 프로를 목표로 삼았습니다. 모든 훈련 효과 +6%'],gen:['천재 신입생','배우지 않은 동작을 따라 합니다. 1학년 훈련 효과 +10%'],now:['즉시 전력','올봄부터 경기에 내보낼 수 있습니다'],late:['대기만성','더디게 피지만 크게 핍니다. 3학년 훈련 효과 +16%'],two:['투타 겸업','마운드와 타석 모두 욕심냅니다'],sw:['스위치 히터','어느 투수를 만나도 반대 손 타석에 섭니다'],hard:['노력파','가장 늦게 불을 끕니다. 훈련 피로가 덜 쌓입니다'],fun:['팀의 활력소','부실 분위기가 달라집니다'],raw:['미완의 원석','아직 아무도 모릅니다']};
function tenOf(p){if(p.ten&&TEN[p.ten])return p.ten;const s=p.s0?ovr({...p,st:{...p.st,...p.s0}}):ovr(p),q=potO(p);return p.ten=p.leg!=null?'heir':q>=82?'pro':p.two?'two':p.pers==='천재형'&&q>=70?'gen':p.bt==='양'?'sw':s>=46+(S?S.fame*.12:0)?'now':q-s>=33&&q>=68?'late':p.pers==='성실'?'hard':p.pers==='분위기메이커'?'fun':'raw'}
const tenMul=p=>{if(!p)return 1;const t=tenOf(p);return t==='pro'||t==='heir'?1.06:t==='gen'?(p.g===1?1.10:1):t==='late'?(p.g===3?1.16:.97):1};
// 어림 등급: 전력분석실이 좋을수록 폭이 좁아진다. 진짜 값은 늘 그 안에 있다
function estR(p,v,k){const r=seeded('es'+k+p.id+p.n)(),w=Math.max(2,11-(S.fac.data||0)*1.3-(mk('sc')?2:0)),c=v+(r-.5)*w*1.1;return[Math.max(5,Math.round(c-w)),Math.min(99,Math.round(c+w))]}
const estT=([a,b])=>GR(a)===GR(b)?GR(a):`${GR(a)}~${GR(b)}`;
const tierOf=p=>p.leg!=null?4:potO(p)>=80?3:potO(p)>=70?2:1,TIR=['','동','은','금','무지개'];
const frTx=p=>{const K=keys(p),h=[...K].sort((a,b)=>p.cap[b]-p.cap[a])[0],n=[...K].sort((a,b)=>p.st[b]-p.st[a])[0],W={vel:'손을 떠난 공이 유난히 빨리 옵니다',ctl:'미트가 좀처럼 움직이지 않습니다',cmd:'구석만 골라 던집니다',brk:'공이 타자 앞에서 사라집니다',sta:'백 개를 던지고도 숨이 고릅니다',men:'눈빛이 흔들리지 않습니다',con:'어떤 공에도 배트가 나옵니다',pow:'타구 소리가 남다릅니다',eye:'볼은 거들떠보지도 않습니다',spd:'발소리가 들리지 않습니다',fld:'어려운 타구를 쉽게 잡습니다',arm:'송구가 빨랫줄 같습니다'};return`${W[n]||''}. ${n===h?'그 재능이 어디까지 갈지 궁금합니다':`다듬으면 ${STN[h]}도 크게 자랄 것 같습니다`}.`};

/* ---- 구장: 2026년에 실제로 열린 곳을 따른다. 초반 라운드는 신월, 결승 무렵은 본 구장 ---- */
const LGV=[['sinwol','신월야구공원'],['local','탄천야구장'],['sea','강릉야구장'],['mount','공주시립야구장'],['port','군산 월명야구장'],['sea','기장 드림볼파크'],['mount','경주베이스볼파크'],['field','마산야구장']],
 HOST=[['mount','경기'],['sea','강원'],['field','충남'],['port','전북'],['sea','부산'],['mount','경북'],['field','경남'],['local','서울']];
function venOf(m){if(m.ty==='kj')return['tokyo','도쿄돔'];if(m.ty==='nat')return['taipei','타이베이돔'];if(m.ty==='prac')return m.op.tag==='pro'?['gocheok','고척스카이돔']:['school',`${S.sname} 운동장`];if(m.ty==='lg')return LGV[REGIONS[S.region].b];const id=S.tour?.id,r=m.rd||32;
 if(id==='dragonq')return LGV[REGIONS[S.region].b];if(id==='pres')return['pohang','포항야구장'];if(id==='natl'){const h=HOST[(S.year-2027+8)%8];return[h[0],`${h[1]} 전국체전 야구장`]}if(id==='emart')return r<=2?['landers','인천 SSG랜더스필드']:['sinwol','신월야구공원'];if(r>16)return['sinwol','신월야구공원'];return[r<=4?'mokdongn':'mokdong','목동야구장']}
/* ---- 청소년 국가대표: 7월에 명단, 8월 말 합숙, 9월 상순 대회. 국내 대회와 겹치지 않는다 ---- */
const natCup=()=>S.year%2?'세계청소년야구선수권대회':'아시아청소년야구선수권대회',natCand=()=>S.pl.filter(p=>p.g>=2&&!p.inj&&ovr(p)>=64).sort((a,b)=>ovr(b)+(b.g===3?2:0)-ovr(a)-(a.g===3?2:0)).slice(0,S.fame>=70?3:S.fame>=40?2:1);
const natDue=()=>S.t===13&&S.flags.nat!==S.year?1:S.t===18&&S.nat&&S.nat.y===S.year&&!S.nat.done?2:0;
const NATM=p=>isP(p)?[['가장 빠른 공으로 이긴다','vel'],['아껴 둔 변화구를 던진다','brk'],['구석에 붙이고 기다린다','ctl']]:[['한 방을 노린다','pow'],['짧게 밀어 친다','con'],['끝까지 공을 고른다','eye']];
function natPlay(p,k){const o=S.nat,s=p.st[k]??45,win=R()<cl(.30+(s-58)*.011+o.ids.length*.03,.14,.86),m=win?'금':R()<.72?'은':'동';o.done=1;o.m=m;const F={금:[5,3200,40,30],은:[3,1700,26,18],동:[2,1100,20,12]}[m];S.fame=cl(S.fame+F[0],0,100);S.money+=F[0]*22;for(const id of o.ids){const q=S.pl.find(x=>x.id===id);if(!q)continue;q.fan=(q.fan||0)+F[1];q.spt=(q.spt||0)+F[2];q.aw=cl(q.aw+F[3],0,100);for(const z of shuf(keys(q)).slice(0,3)){q.cap[z]=cl(q.cap[z]+(m==='금'?4:2),0,99);growth(q,z,2.5)}q.nat=(q.nat||0)+1;(q.aws=q.aws||[]).unshift({y:S.year,n:`${S.year%2?'세계':'아시아'}청소년 ${m}메달`,t:'청소년 국가대표',big:m==='금'?1:0})}logIt(`${natCup()} ${m}메달`);return{win,m}}
/* ---- 졸업 카드: 새로 시작해도 남는다. 나중에 프로 구단에서 뛸 수 있도록 능력을 모두 담아 둔다 ---- */
const HALL={K:'cheongryong-cards',L:null,get(){if(!this.L){try{this.L=JSON.parse(localStorage.getItem(this.K))||[]}catch(e){this.L=[]}}for(const c of S?.cards||[])if(!this.L.some(x=>x.id===c.id))this.L.push(c);return this.L},put(){try{localStorage.setItem(this.K,JSON.stringify(this.L))}catch(e){}},
 make(p,y){const r=o=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k,Math.round(v*10)/10]));return{v:1,id:`${S.sname}|${y}|${p.n}|${p.no}`,n:p.n,face:p.face,pos:p.pos,th:p.th,bt:p.bt,fm:p.fm,bf:p.bf,ht:p.ht,wt:p.wt,no:p.no,two:p.two,star:p.star,leg:p.leg??null,pers:p.pers,mb:p.mb,ten:tenOf(p),aca:Math.round(p.aca),st:r(p.st),cap:r(p.cap),sk:{...p.sk},pt:p.pt&&{...p.pt},sgb:p.sgb,sgp:p.sgp,hz:canB(p)?hzOf(p):null,eq:p.eq,sch:{n:S.sname,col:S.col,logo:S.logo,uni:S.uni,r:S.region},y,to:p.to&&{to:p.to.to,team:p.to.team,rd:p.to.rd},gv:gradV(p),ov:Math.round(ovr(p)),yr:yrOf(p).map(({g,s})=>({g,s:Object.fromEntries(Object.entries(s).filter(([,v])=>v))})),aws:(p.aws||[]).slice(0,6).map(a=>({y:a.y,n:a.n,big:a.big})),nat:p.nat||0,fan:p.fan||0,clb:p.clb?.w,coach:S.coach}},
 add(L){const A=this.get(),N=L.filter(c=>!A.some(x=>x.id===c.id));A.push(...N);S.cards=[...(S.cards||[]),...N].slice(-80);this.put();return N}};
const cTier=c=>c.leg!=null&&c.gv>=1250||c.gv>=1500?4:c.gv>=1250?3:c.gv>=1000?2:1,CTN=['','브론즈','실버','골드','레전드'];

/* ---- 한일 시리즈: 청룡기 우승교와 여름 고시엔 우승교가 9월 하순 도쿄돔에서 만나는 3전 2승제. 학교와 선수 이름은 모두 지어낸 것이다 ---- */
const JPS=[['시라나미고','오사카','#1d3f8f','파도처럼 밀어붙이는 강타선','白波'],['쓰키시로고','효고','#5a2a7a','한 점을 지키는 야구','月城'],['하야카제고','가나가와','#0f7a6a','쉬지 않고 뛰는 발야구','疾風'],['아마기리고','도호쿠','#23364f','눈 덮인 산에서 단련한 투수력','天霧'],['호시노오고','아이치','#b5651d','초구부터 휘두르는 공격 야구','星ノ尾'],['류센고','후쿠오카','#17603a','끝까지 포기하지 않는 끈기','龍泉']],
 JPN=['다나카','사토','스즈키','야마모토','고바야시','나카무라','이토','가토','요시다','기무라','하야시','시미즈','모리','이케다','하시모토','아베','이시카와','마에다','후지타','오가와','고토','오카다','하세가와','무라카미','곤도','이시이','사카모토','엔도','아오키','후지이'];
const kjIn=()=>{const h=(S.hist||[]).find(h=>h.y===S.year&&h.cup==='dragon');return!!h&&h.me==='우승'&&S.t>=12&&S.t<=20};
const kjTeam=()=>{const i=(S.year*7+(S.rs||0)%97)%JPS.length,J=JPS[i];return{i,id:'kj'+i,n:J[0],col:J[2],tag:'jp',rating:cl(teamRating()+2+(S.year%3),70,94)}};
const kjQ=()=>{const K=S.kj,g=K.w+K.l+1;S.q=[{ty:'kj',team:K.t,g,day:S.t*10+[0,3,6,9][g],name:`한일 시리즈 ${g}차전`}]};
function kjStart(){const h=(S.hist||[]).find(h=>h.y===S.year&&h.cup==='dragon');if(!h||S.kj?.y===S.year)return;const t=kjTeam();
 if(kjIn()){S.kj={y:S.year,t,w:0,l:0,g:[]};kjQ();return}
 const kr=R()<.48,x=R()<.5?'2승':'2승 1패';S.kj={y:S.year,t,end:1,nw:1};S.hist.unshift({y:S.year,cup:'kj',champ:kr?h.champ:t.n,me:'불참'});logIt(`도쿄돔 한일 시리즈: ${kr?h.champ:t.n} ${x} 우승`)}
function kjSettle(r,m,rep){const K=S.kj;if(!K||K.end)return{};K[r.win?'w':'l']++;K.g.push([r.me,r.op]);if(K.w<2&&K.l<2){kjQ();return{w:K.w,l:K.l}}
 K.end=1;S.q=[];const win=K.w===2;S.hist.unshift({y:S.year,cup:'kj',champ:win?S.sname:K.t.n,me:win?'우승':'준우승'});
 for(const p of S.pl){p.fan=(p.fan||0)+(win?900:300);(p.aws=p.aws||[]).unshift({y:S.year,n:win?'한일 시리즈 우승':'한일 시리즈 출전',t:'도쿄돔',big:win?1:0})}
 const v=rep.mvp?.p;if(win&&v){v.aws.unshift({y:S.year,n:'한일 시리즈 최우수선수',t:'도쿄돔',big:1});v.fan+=2500;v.aw=cl(v.aw+30,0,100)}
 if(win){S.trophies.kj=(S.trophies.kj||0)+1;fameUp(10);S.money+=500;S.dev+=6;S.mor=cl(S.mor+15,0,100)}else{fameUp(3);S.money+=150;S.mor=cl(S.mor+3,0,100)}
 logIt(`도쿄돔 한일 시리즈 ${K.w}승 ${K.l}패, ${win?'우승':'준우승'}`);return{end:1,win,w:K.w,l:K.l,mvp:v}}
