// 게임 규칙: 선수 생성·성장, 일정, 경기 시뮬레이션, 진로
const R=()=>{if(typeof S==='undefined'||!S||S.rs===undefined)return Math.random();S.rs=S.rs+0x6D2B79F5|0;let t=S.rs;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)],cl=(v,a,b)=>Math.max(a,Math.min(b,v)),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a},sum=a=>a.reduce((x,y)=>x+y,0);
const gauss=()=>{let s=0;for(let i=0;i<6;i++)s+=R();return(s-3)/.7};
const seeded=s=>{let h=1779033703;for(const c of s)h=Math.imul(h^c.charCodeAt(0),3432918353),h=h<<13|h>>>19;return()=>{h|=0;h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const GR=v=>v>=90?'S':v>=80?'A':v>=70?'B':v>=60?'C':v>=50?'D':v>=40?'E':v>=30?'F':'G';
const kmh=v=>Math.round(112+v*.44);
let S=null;
const ret3=p=>!!S&&p.g===3&&S.t>=20,isP=p=>p.pos==='P',canBat=p=>!isP(p)||!!p.two,keys=p=>p.two?TK:isP(p)?PK:BK;
const NFACE=64,CFACE=[3];
const pitOvr=p=>{const s=p.st;return s.vel*.26+s.ctl*.2+s.cmd*.14+brkV(p)*.24+s.sta*.11+s.men*.05};
const batOvr=p=>{const s=p.st;return s.con*.25+s.pow*.22+s.eye*.11+s.spd*.12+s.arm*.08+s.fld*.16+s.men*.06};
const brkV=p=>{const v=Object.entries(p.pt||{}).filter(x=>x[0]!=='fb').map(x=>x[1]).sort((a,b)=>b-a);return v.length?p.st.brk+((v[0]+(v[1]??v[0]-4))/2)+(v.length-2)*.9:p.st.brk-6};
const ovr=p=>isP(p)?pitOvr(p):batOvr(p);
const ptV=(p,k)=>k==='fb'?(p.st.vel*.7+p.st.cmd*.3):cl(p.st.brk+p.pt[k],1,99);
const mkName=()=>{const s=pick(SUR);return s+pick(givOf(s))};
const seasonOf=()=>({g:0,ab:0,h:0,hr:0,rbi:0,bb:0,k:0,sb:0,ip:0,er:0,pk:0,w:0,l:0,pit:0});

const mkPt=(rnd,g)=>{const ks=Object.keys(PT).filter(k=>k!=='fb'),o={fb:0};const n=2+Math.floor(rnd()*2.4);for(let i=0;i<n;i++){let k=i===0&&rnd()<.45?'sl':ks[Math.floor(rnd()*ks.length)];if(PTR[k]&&rnd()>PTR[k])k=['sl','cv','ch','fk','ct'][Math.floor(rnd()*5)];o[k]=o[k]??Math.round((6-i*4+(rnd()-.5)*8)*10)/10}return o};
const usedFace=pos=>{if(typeof FX!=='undefined'){const L=FX.NW.filter(i=>!S?.pl?.some(p=>p.face===i));if(L.length&&R()<.4)return pick(L)}if(typeof FX!=='undefined'&&!(pos==='C'&&R()<.12))return FX.rnd(R());const c={};if(S)for(const p of S.pl)c[p.face]=(c[p.face]||0)+1;const L=[...Array(NFACE).keys()].filter(i=>pos==='C'?true:!CFACE.includes(i));const m=Math.min(...L.map(i=>c[i]||0));return pick(L.filter(i=>(c[i]||0)===m))};
function mkPlayer(o={}){
 const lv=o.lv??20,g=o.g||1,pos=o.pos||pick(POS);
 let star=o.star||(()=>{const x=.04+lv/100*.74+gauss()*.17;return x>.98?5:x>.72?4:x>.42?3:x>.12?2:1})();
 const capM=48+star*8.5,cur0=23+star*4.2+(g-1)*8.5,st={},cap={};
 const two=o.two??(pos==='P'&&R()<.035+star*.012);const ks=two?TK:pos==='P'?PK:BK;
 for(const k of ks){const t=gauss();cap[k]=cl(Math.round(capM+t*7+(R()<.12?9:0)),30,99);st[k]=cl(cur0+t*5+gauss()*3.5,12,cap[k]-1)}
 if(pos==='P'){st.sta=cl(st.sta+6,12,cap.sta-1)}
 if(pos==='CF'||pos==='SS'||pos==='2B'){st.spd=cl(st.spd+4,10,98);st.pow=cl(st.pow-4,8,98)}
 if(pos==='1B'||pos==='LF'||pos==='RF'){st.pow=cl(st.pow+4,8,98)}
 if(pos==='C'){st.arm=cl(st.arm+5,10,98);st.spd=cl(st.spd-5,8,98)}
 for(const k of ks)cap[k]=Math.max(cap[k],Math.ceil(st[k])+2);
 if(two)for(const k of['con','pow','eye','spd','arm'])st[k]=cl(st[k]-3,10,98);const face=o.face??(pos==='C'&&R()<.5?3:usedFace(pos));const ht=Math.round((pos==='P'?183:pos==='1B'?183:pos==='C'?179:177.5)+gauss()*4.6),big=[2,17,23,26,30,70].includes(face);const wt=Math.round((ht-100)*(big?1.18:.93)+gauss()*6.5+(st.pow?((st.pow-45)*.12):0));
 const p={id:S?S.nid++:0,n:mkName(),pos,g,star,st,cap,ks:0,from:o.from||'',rg:o.rg??0,th:R()<.27?'좌':'우',bt:(x=>x<.36?'좌':x<.41&&pos!=='P'?'양':'우')(R()),face,cond:3,fat:0,inj:0,aw:0,awn:0,sk:{},xp:0,...persRoll(),aca:cl(45+gauss()*13,15,90),sc:seasonOf(),cr:seasonOf(),no:0,rest:0,tw:0,ht,wt,fm:pos==='P'?pick([0,0,0,0,0,1,1,1,1,1,1,2,2,3]):0,bf:ri(0,2)};if(two)p.two=1,p.sk.twoway=1;if(pos==='P')p.pt=mkPt(R);
 if(pos==='C'||pos==='SS'||pos==='2B'||pos==='3B')p.th='우';
 const n=R()<.12*star?1:0;for(let i=0;i<n+(g>1&&R()<.4?1:0);i++)giveSkill(p);
giveSig(p);
 return p}
/* ---------- 전설의 계보 ---------- */
const legSid=L=>SCHOOLS.find(s=>s&&s.n===L.hs)?.id;
function inherit(p,L,born){ // 재능을 이어받는다. 처음부터 강하지는 않고 한계가 크게 열린다
 p.leg=L.i;for(const k in L.sig){if(p.st[k]===undefined)continue;p.cap[k]=Math.max(p.cap[k],L.sig[k]-ri(0,2));p.st[k]=Math.min(p.cap[k]-3,p.st[k]+(born?7:4))}
 p.star=Math.max(p.star,born?4:Math.min(4,p.star+1));for(const k of keys(p))if(!L.sig[k])p.cap[k]=Math.max(p.cap[k],70+ri(0,10));
 if(L.pt&&p.pt){if(L.pt==='all')for(const k of['sl','cv','ch','fk','ts','ct'])p.pt[k]=Math.max(p.pt[k]??-9,ri(-1,5));else p.pt[L.pt]=Math.max(p.pt[L.pt]??0,8)}if(!p.sk[L.sk])p.sk[L.sk]=1;return p}
function mkHeir(L,lv){const p=mkPlayer({lv,g:1,pos:L.pos,rg:L.r,from:home(L.r),star:4,two:!!L.two});p.n=L.sur+pick(givOf(L.sur));p.th=L.th;p.bt=L.bt;p.fm=L.fm;if(L.ht)p.ht=L.ht-ri(0,4);if(L.wt)p.wt=L.wt-ri(4,12);inherit(p,L,1);if(LEGSIG[L.i])giveSig(p);heirFace(p,L.i);return p}
// 전설 계승 선수는 저마다 정해진 사진 얼굴을 쓴다
const heirFace=(p,i)=>{if(p&&i!=null&&typeof FX!=='undefined'&&FX.HD[i]!==undefined&&!(p.face>=FX.HB))p.face=FX.HB+i};
const legOK=()=>LEG.filter(L=>!(S.legs||[]).includes(L.i));
function pickLeg(f){const a=legOK().filter(f||(()=>1));if(!a.length)return null;const w=a.map(L=>L.r===S.region?(L.hs===S.sname?9:4):.35);let x=R()*sum(w);for(let i=0;i<a.length;i++){x-=w[i];if(x<=0)return a[i]}return a[0]}
const legHint=L=>`${L.hs}가 낳은 ${L.nm}. ${L.d}, ${L.rc}. 그와 성이 같은 ${L.sur}씨 중학생이 ${REGIONS[L.r].s}에 있대요.`;
function addHeir(){const L=S.tip!=null?LEG[S.tip]:pickLeg();S.tip=null;if(!L)return;S.legs.push(L.i);const p=mkHeir(L,cl(S.fame*.4+30,20,70));S.scout.unshift({p,r:L.r,leg:L.i,local:L.r===S.region,seen:0,in:0,rec:'기록 없음'});S.rumor=L.i}
const skillPool=p=>Object.keys(SKILLS).filter(k=>{const s=SKILLS[k];if(s.x)return 0;if(s.pos&&s.pos!==p.pos)return 0;if(s.t==='X')return!!p.two;if(p.two)return s.t!=='F'||k!=='lead';return isP(p)?s.t==='P'||k==='wall':s.t!=='P'});
function giveSkill(p,k){k=k||pick(skillPool(p).filter(x=>(p.sk[x]||0)<3));if(!k)return null;p.sk[k]=Math.min(3,(p.sk[k]||0)+1);return k}
const skMax=p=>2+p.star;
// 스킬 배우기: 힌트가 있을수록 싸다. 힌트가 없어도 타고난 적성 세 가지는 배울 수 있다
const skCost=(p,k)=>Math.round((70+(p.sk[k]||0)*45)*[1,.8,.65,.5][p.hint?.[k]||0]/5)*5;
const skCan=p=>{const P=skillPool(p),r=seeded('ap'+p.id+p.n),ap=[...P].map(k=>[r(),k]).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1]),full=Object.keys(p.sk).length>=skMax(p);return[...new Set([...Object.keys(p.hint||{}),...Object.keys(p.sk),...ap])].filter(k=>SKILLS[k]&&P.includes(k)&&(p.sk[k]||0)<3&&(p.sk[k]||!full)).sort((a,b)=>(p.hint?.[b]||0)-(p.hint?.[a]||0)||skCost(p,a)-skCost(p,b))};
function skLearn(p,k){const c=skCost(p,k);if((p.spt||0)<c)return false;p.spt-=c;giveSkill(p,k);if(p.hint)delete p.hint[k];return true}
function home(ri_){const r=REGIONS[ri_];return r.s+' '+pick(r.c)}
const NEWPOS=[['P','P','P','C','SS','1B','CF','LF'],['P','P','P','C','2B','3B','CF','RF'],['P','P','P','C','SS','2B','LF','RF']];

/* ---------- 새 게임 ---------- */
function newGame(o){
 S={v:1,road:0,coach:o.coach,year:2027,t:0,nid:1,region:o.region,sid:o.sid,sname:o.sname,col:o.col||UNICOL[(o.sid*3+1)%10],mor:55,stam:100,money:350,fame:8,dev:0,pl:[],hand:[],focus:[],lineup:null,starter:null,items:{drink:1,tea:1,tonic:1},skc:[],tac:{press:1,visit:1,sign:1},
 fac:{bat:1,pen:1,wt:0,field:1,dorm:0,data:0,study:0},mgr:{i:o.mgr,g:1,bond:0,asked:0},alumni:[],hist:[],log:[],q:[],rt:{},lg:null,tour:null,scout:null,signed:[],prac:0,sp:0,trophies:{},ranks:{},seen:{},stats:{w:0,l:0,d:0},flags:{}};
 if(o.sid>=1000){SCHOOLS[95]={id:95,n:o.sname,t:1,r:o.region,mine:1};S.sid=95}
 S.custom=o.sid>=1000;S.dfv=3;S.logo=o.logo||LOGO.def(o.sname);S.uni=o.uni||{st:0,b:'#f0efe9',c2:S.logo.c2};S.club=S.custom?!!o.club:!!SCHOOLS[S.sid].club;
 const tier=S.custom?2:SCHOOLS[S.sid].t;S.fame=[0,6,14,24,36,48][tier];S.money=250+tier*60;
 if(tier>=4)S.fac.wt=1,S.fac.dorm=1;
 for(const s of SCHOOLS)if(s)S.rt[s.id]=TR(s)+gauss()*2;rtRoll(1);
 for(const g of[1,2,3])for(const pos of NEWPOS[g-1]){const p=mkPlayer({lv:S.fame*.75+18,g,pos,rg:o.region,from:home(o.region)});const b=1+tier*1.2;for(const k of keys(p)){p.st[k]=Math.min(92,p.st[k]+b);p.cap[k]=Math.min(99,Math.max(p.cap[k]+2,Math.ceil(p.st[k])+2))}addPl(p)}
 S.legs=[];S.riv=[];{const L=pickLeg(q=>q.r===S.region);if(L&&R()<(S.custom?0:.35)){const i=S.pl.findIndex(p=>p.g===1&&GRP[p.pos]===GRP[L.pos]);if(i>=0){const h=mkHeir(L,40);h.pos=S.pl[i].pos;h.no=S.pl[i].no;S.pl[i]=h;S.legs.push(L.i);S.first=h.id}}}
 drawHand();startYear();enterTurn();autoLineup();S.rs=Math.random()*2**32|0;logIt(`${S.coach} 감독이 ${S.sname} 야구부에 부임했습니다.`)}
// 금액: 1은 5만 원
const won=v=>{v=Math.round(v)*5;const a=Math.abs(v),e=Math.floor(a/10000),m=a%10000;return(v<0?'-':'')+(e?`${e}억${m?` ${m.toLocaleString('ko-KR')}만`:''}`:`${m.toLocaleString('ko-KR')}만`)+' 원'};
const wnS=v=>won(v).replace(' 원','');
// 고유 폼: 이름난 선수의 자세를 따라 하는 선수들
const NOW=()=>S.year*36+S.t,canP=p=>p.pos==='P',canB=p=>p.pos!=='P'||!!p.two;
function giveSig(p,r=R){const L=p.leg!=null&&LEGSIG[p.leg];p.sgb=p.sgp='';if(L){if(PSIG[L])p.sgp=L;else p.sgb=L}if(canB(p)&&!p.sgb&&r()<.24)p.sgb=pick(Object.keys(BSIG));if(canP(p)&&!p.sgp&&r()<.24)p.sgp=pick(Object.keys(PSIG))}
const sgE=(p,k)=>p.sgt&&S&&p.sgt>NOW()?(k==='con'||k==='ctl'?-4:0):(p.sgb&&BSIG[p.sgb]?.e[k]||0)+(p.sgp&&PSIG[p.sgp]?.e[k]||0);
function setSig(p,t,k){p[t]=k;p.sgt=NOW()+3;p.sgc=NOW()+6;p.fat=cl(p.fat+12,0,100)}
function fixCustom(){if(!S)return;S.gd=S.gd||{on:0,d:{}};if(S.mgr&&!(S.mgr.g>=1))S.mgr.g=Math.min(3,Math.max(1,(S.year||2027)-2026));
 (function w(o,d){if(!o||typeof o!=='object'||d>4)return;if(typeof o.pers==='string'&&o.st)persFix(o);for(const k in o)w(o[k],d+1)})(S,0);if(S.cap&&!CAPT[S.cap.t])S.cap=null;if(S.scout&&!S.sct){S.sct={y:S.year,n:scMax(),u:0,g:{}};for(const c of S.scout){c.r=c.leg!=null?LEG[c.leg].r:c.p.rg??S.region;c.rec=c.rec||scRec(c.p)}}if((S.dfv||0)<3){const d=(S.dfv===2?[-2,0,4]:[-5,0,4])[S.dif??1];if(d&&S.rt)for(const k in S.rt)S.rt[k]=cl(S.rt[k]-d,38,92);S.dfv=3}if(typeof coFix==='function')coFix();for(const p of S.pl||[])if(!p.s0)p.s0={...(p.sn?.[0]||p.st)};if(!S.look)S.look={f:28,b:1,h:176,no:77};if(!S.logo)S.logo=LOGO.def(S.sname);if(!S.uni)S.uni={st:0,b:'#f0efe9',c2:S.logo.c2};if(S.rs===undefined)S.rs=Math.random()*2**32|0;for(const p of[...(S.pl||[]),...(S.incoming||[]),...(S.scout||[]).map(c=>c.p)]){if(p.sgb===undefined&&p.sgp===undefined)giveSig(p);if(p.leg!=null)heirFace(p,p.leg)}for(const v of S.riv||[])heirFace(v,v.i);if(!S.legs){S.legs=[];S.riv=[];if(S.scout&&S.t<33)addHeir()}for(const s of SCHOOLS)if(s&&S.rt[s.id]===undefined)S.rt[s.id]=TR(s);if((S.rtv||0)<2)rtRoll(1);if(S.club===undefined)S.club=!S.custom&&!!SCHOOLS[S.sid]?.club;if(!S.custom&&SCHOOLS[S.sid])S.sname=SCHOOLS[S.sid].n;if(S&&S.custom)SCHOOLS[95]={id:95,n:S.sname,t:1,r:S.region,mine:1}}
function addPl(p){const used=new Set(S.pl.map(x=>x.no));let n=isP(p)?ri(1,49):ri(2,60);while(used.has(n))n=ri(1,99);p.no=n;p.s0={...p.st};S.pl.push(p)}
function logIt(t){S.log.unshift({y:S.year,t:S.t,x:t});S.log.length=Math.min(S.log.length,60)}
const facMax=()=>Math.min(7,2+Math.floor(S.dev/22));
const facCost=k=>Math.round(110*Math.pow(S.fac[k]+1,1.45)/10)*10;
// 시설 외형. 레벨 0~2는 낡은 모습, 3~5는 새로 단장한 모습, 6~7은 최신 시설이다. 그림은 img/fc_<시설><단계>.webp (tools/fac/split.py)
const FCSN=['낡은 시설','새로 단장한 시설','최신 시설'],facSt=(k,l=S.fac[k]||0)=>l>=6?2:l>=3?1:0,facIm=(k,s=facSt(k))=>`img/fc_${k}${s}.webp`;
const pros=()=>S.alumni.filter(a=>['KBO','NPB','MLB'].includes(a.to));
const morBase=()=>45+Math.min(22,pros().length*1.6)+S.fame*.08;
const tDate=t=>{const m=(2+Math.floor(t/3))%12+1;return m+'월 '+['상순','중순','하순'][t%3]};
// 올해의 목표: 큰 목표일수록 보상도 부담도 크다. 3월 하순까지 정하고 졸업식에서 평가한다
const GOAL={lg:{n:'주말리그 4위 안',d:'전반기나 후반기 중 한 번',m:60,f:2,l:1},q8:{n:'전국대회 8강',d:'어느 대회든 한 번',m:160,f:4,l:3},win:{n:'청룡기 우승',d:'우리의 진짜 목표',m:500,f:10,l:5}};
const goalOK=(k,y=S.year)=>{const H=S.hist.filter(h=>h.y===y);return k==='lg'?Object.values(S.ranks||{}).some(r=>r<=4):k==='q8'?H.some(h=>['8강전','준결승','결승','우승'].includes(h.me)):H.some(h=>h.cup==='dragon'&&h.me==='우승')};
const setGoal=k=>{S.goal={y:S.year,k}},needGoal=()=>S.t<=2&&(!S.goal||S.goal.y!==S.year);
function endGoal(){const g=S.goal;if(!g||g.y!==S.year)return null;const G=GOAL[g.k],ok=goalOK(g.k);if(ok)S.money+=G.m;S.fame=cl(S.fame+(ok?G.f:-G.l),0,100);S.mor=cl(S.mor+(ok?8:-4),0,100);logIt(`올해의 목표 '${G.n}' ${ok?'달성':'실패'}`);return{ok,k:g.k,...G}}
// 명성은 높을수록 더디게 오른다
const fameUp=x=>{S.fame=cl(S.fame+x*(1-S.fame/125),0,100)};
const mgr=()=>MGR[S.mgr.i],mk=k=>mgr().k===k;
const bondLv=()=>1+Math.min(4,Math.floor(S.mgr.bond/20));

/* ---------- 턴 ---------- */
function drawHand(){const ks=Object.keys(TRAIN);const got=shuf(ks);S.hand=[];
 const must=[pick(['free','toss','weight']),pick(['bull','spin','road'])];
 for(const k of[...must,...got]){if(S.hand.length>=5)break;if(S.hand.find(h=>h.k===k))continue;const f=S.fac[TRAIN[k].f];const r=R()+f*.045+(bondLv()-1)*.015;S.hand.push({k,lv:r>1.02?3:r>.72?2:1})}
 S.hand=shuf(S.hand);
 // 여름 합숙: 모든 훈련이 한 단계 높다
 if(SUMMER.includes(S.t))for(const h of S.hand)h.lv=Math.min(3,h.lv+1);
 // 누가 어느 훈련에 나와 있는지. 선수는 한 곳에만 있다
 const P=shuf(S.pl.filter(p=>!p.inj)).sort((a,b)=>S.focus.includes(b.id)-S.focus.includes(a.id)),fit=(h,p)=>{const c=TRAIN[h.k].c;return c==='pit'?isP(p):c==='bat'?canBat(p):Object.keys(TRAIN[h.k].e).some(k=>k==='aca'||p.st[k]!==undefined)};for(const h of S.hand)h.w=[];
 for(const p of P.slice(0,11)){const o=S.hand.filter(h=>h.w.length<3&&fit(h,p));if(o.length)pick(o).w.push(p.id)}
 for(const h of S.hand)if(h.w.length&&R()<.24)h.ht=pick(h.w);coSeat()}
const SUMMER=[13,15,17];
// 실패율: 그 훈련에 나온 선수와 집중 육성 선수의 피로, 감독 체력에서 정해진다
function failP(h,focus=S.focus){if(TRAIN[h.k].fat<=0)return 0;const L=[...new Set([...(h.w||[]),...focus])].map(i=>S.pl.find(p=>p.id===i)).filter(p=>p&&!p.inj),f=L.length?sum(L.map(p=>p.fat))/L.length:0;return Math.round(cl((f-DIFF[difI()][0])*1.05*DIFF[difI()][1]*(TRAIN[h.k].fat/9)+(S.stam<30?(30-S.stam)*.5:0)-S.fac.dorm*1.2-coOf(h).filter(c=>c.q==='care').length*10,0,75))}
function startYear(){
 S.ranks={};S.dream=null;S.lg=mkLeague(0);S.trainMul=1}
function blocTeams(b){return SCHOOLS.filter(s=>s&&REGIONS[s.r].b===b&&s.id!==S.sid)}
function mkLeague(h){const b=REGIONS[S.region].b;let near=shuf(blocTeams(b));if(near.length<6)near=near.concat(shuf(blocTeams(BLOC_NEAR[b])));
 // 명성이 낮으면 비슷한 학교들과, 이름이 알려질수록 강호들과 한 조가 된다
 const tg=44+S.fame*.42+rdI()*1.2,op=near.map(x=>({x,v:Math.abs((S.rt[x.id]??50)-tg)+R()*7})).sort((a,b)=>a.v-b.v).slice(0,6).map(q=>q.x.id),grp=S.fame<22?'C':S.fame<50?'B':'A';
 return{h,name:BLOCS[b]+' '+grp+'조',grp,op,tb:[S.sid,...op].map(id=>({id,w:0,l:0,d:0,rs:0,ra:0})),n:0}}
function enterTurn(){
 const ev=CAL[S.t];S.q=[];S.prac=0;S.sp=0;S.mgr.asked=0;S.done=0;
 if(ev?.k==='lg'){if(S.lg.h!==ev.h)S.lg=mkLeague(ev.h);for(let i=0;i<2;i++)S.q.push({ty:'lg',op:S.lg.op[S.lg.n+i],day:S.t*10+3+i,name:`${S.lg.name} ${ev.n}`})}
 if(ev?.k==='cup')startCup(ev.id);
 if(S.t===18&&!S.scout)mkScout();
 if(S.t===20)kjStart();
}
function qualified(id){const r=S.ranks;if(id==='emart'||id==='phoenix'||id==='dragonq')return true;if(id==='lion')return(r[0]||9)<=4;if(id==='dragon')return S.dq&&S.dq.y===S.year?S.dq.champ===S.sid:(r[1]||9)<=4;if(id==='pres')return Math.min(r[0]||9,r[1]||9)<=3;if(id==='natl')return(r[1]||9)<=2}
/* ---- 청룡기 권역 예선(고시엔 방식): 권역마다 지면 끝인 토너먼트를 치러 우승교만 본선 16강에 나간다. 학교가 많은 권역은 조를 나눠 대표를 여럿 낸다 ---- */
const DQB=[4,4,1,1,2,1,2,1],dqRt=id=>id===S.sid?teamRating():S.rt[id]??50;
// 권역 b의 학교를 대표 수만큼 조로 나눈다. 전력순으로 번갈아 넣어 강호가 한 조에 몰리지 않게 하고, 우리 학교는 가장 적은 조에 들어간다
function dqGroups(b,noMe){const T=SCHOOLS.filter(s=>s&&REGIONS[s.r].b===b&&s.id!==S.sid).map(s=>s.id).sort((x,y)=>S.rt[y]-S.rt[x]),G=Array.from({length:DQB[b]},()=>[]);T.forEach((id,i)=>{const r=Math.floor(i/G.length),k=i%G.length;G[r%2?G.length-1-k:k].push(id)});if(!noMe&&REGIONS[S.region].b===b){const mn=Math.min(...G.map(g=>g.length));pick(G.filter(g=>g.length===mn)).push(S.sid)}return G}
// 대진표 자리: 학교 수가 8이나 16에 못 미치면 전력 상위 팀이 1회전을 쉰다(부전승, -1). 후반기 주말리그 2위 안이면 우리도 시드를 받는다. 나머지는 추첨
function dqSlots(L){const n=L.length;if(n<2)return[...L];const P=n<=2?2:n<=4?4:n<=8?8:16,by=P-n,sd=id=>dqRt(id)+(id===S.sid&&(S.ranks[1]||9)<=2?30:0),srt=[...L].sort((a,b)=>sd(b)-sd(a)),rest=shuf(srt.slice(by)),pr=srt.slice(0,by).map(id=>[id,-1]);for(let i=0;i<rest.length;i+=2)pr.push([rest[i],rest[i+1]]);const O={1:[0],2:[0,1],4:[0,3,2,1],8:[0,7,4,3,2,5,6,1]}[P/2],out=Array(P);pr.forEach((q,k)=>{out[O[k]*2]=q[0];out[O[k]*2+1]=q[1]});return out}
const dqSim=L=>{let a=dqSlots(L);while(a.length>1){const n=[];for(let i=0;i<a.length;i+=2)n.push(a[i]<0?a[i+1]:a[i+1]<0?a[i]:aiWin(a[i],a[i+1])?a[i]:a[i+1]);a=n}return a[0]};
function startDQ(){const b=REGIONS[S.region].b,G=dqGroups(b),gi=G.findIndex(g=>g.includes(S.sid)),reps=G.map((g,i)=>i===gi?null:dqSim(g)),t=dqSlots(G[gi]);S.tour={id:'dragonq',teams:t,alive:t,rd:[],me:true,out:false,champ:null,b,gi,reps,ng:G.length};for(const p of S.pl)p.cu=seasonOf();queueCup()}
// 본선 16강에 나갈 권역 대표들. 우리 권역은 예선 결과 그대로, 다른 권역은 같은 방식으로 예선을 치른 것으로 본다
function dqField(){const mb=REGIONS[S.region].b,q=S.dq&&S.dq.y===S.year?S.dq:null,F=[];for(let b=0;b<DQB.length;b++){if(b===mb&&q)F.push(...q.reps);else{const r=dqGroups(b,1).map(dqSim);if(b===mb&&(S.ranks[1]||9)<=4)r[r.map((id,i)=>[S.rt[id],i]).sort((x,y)=>x[0]-y[0])[0][1]]=S.sid;F.push(...r)}}return F}
function startCup(id){if(id==='dragonq')return startDQ();if(id==='dragon'){const t=shuf(dqField()),me=t.includes(S.sid);S.tour={id,teams:t,alive:t,rd:[],me,out:!me,champ:null};if(me){for(const p of S.pl)p.cu=seasonOf();queueCup()}else{while(S.tour.alive.length>1)cupRound(null);S.tour.done=1;cupEnd()}return}
 const c=CUPS[id],me=qualified(id);let pool;
 if(id==='natl')pool=REGIONS.map((r,i)=>i===S.region?null:SCHOOLS.filter(s=>s&&s.r===i&&s.id!==S.sid).sort((a,b)=>S.rt[b.id]-S.rt[a.id])[ri(0,1)]||SCHOOLS.filter(s=>s&&s.r===i&&s.id!==S.sid)[0]).filter(Boolean).map(s=>s.id);
 else pool=SCHOOLS.filter(s=>s&&s.id!==S.sid).map(s=>({id:s.id,v:S.rt[s.id]+gauss()*6})).sort((a,b)=>b.v-a.v).map(x=>x.id);
 const extra=SCHOOLS.filter(s=>s&&s.id!==S.sid&&!pool.includes(s.id)).map(s=>s.id);
 let t=pool.slice(0,c.size-(me?1:0));while(t.length<c.size-(me?1:0))t.push(extra.pop());if(me)t.push(S.sid);t=shuf(t);if(me&&S.fame<50)if(S.fame<40){const i=t.indexOf(S.sid)^1,lo=[...t].filter(x=>x!==S.sid).sort((a,b)=>S.rt[a]-S.rt[b]).slice(0,S.fame<22?7:13),j=t.indexOf(pick(lo));[t[i],t[j]]=[t[j],t[i]]}
 S.tour={id,teams:t,alive:t,rd:[],me,out:!me,champ:null};if(me)for(const p of S.pl)p.cu=seasonOf();
 if(me)queueCup();else{while(S.tour.alive.length>1)cupRound(null);S.tour.done=1;cupEnd()}}
const RDN=n=>n===2?'결승':n===4?'준결승':n===8?'8강전':n+'강전';
function queueCup(){const a=S.tour.alive,i=a.indexOf(S.sid),op=a[i^1],r=S.tour.rd.length;if(op<0){cupRound(null);if(S.tour.alive.length>1)return queueCup();S.q=[];return}S.q=[{ty:'cup',op,day:S.t*10+[0,3,5,8,10][r],name:`${CUPS[S.tour.id].n} ${RDN(a.length)}`,rd:a.length}]}
function aiWin(a,b){return R()<1/(1+Math.exp((S.rt[b]-S.rt[a])/6.5))}
function cupRound(my){const a=S.tour.alive,n=[],g=[];for(let i=0;i<a.length;i+=2){let w,sc;if(a[i]<0||a[i+1]<0){w=a[i]<0?a[i+1]:a[i];n.push(w);g.push({a:a[i],b:a[i+1],sc:null,w,bye:1});continue}const mine=my&&(a[i]===S.sid||a[i+1]===S.sid);
  if(mine){const op=a[i]===S.sid?a[i+1]:a[i];w=my.win?S.sid:op;sc=a[i]===S.sid?[my.me,my.op]:[my.op,my.me]}
  else{w=aiWin(a[i],a[i+1])?a[i]:a[i+1];const x=ri(2,9),y=ri(0,x-1);sc=w===a[i]?[x,y]:[y,x]}
  n.push(w);g.push({a:a[i],b:a[i+1],sc,w})}
 S.tour.rd.push(g);S.tour.alive=n}
const cupNo=()=>S.year-1945;
function cupEnd(){const T=S.tour,ch=T.alive[0],c=CUPS[T.id];T.champ=ch;T.done=1;const nm=ch===S.sid?S.sname:SCHOOLS[ch].n;
 if(T.id==='dragonq'){T.reps[T.gi]=ch;S.dq={y:S.year,b:T.b,gi:T.gi,champ:ch,reps:[...T.reps],me:ch===S.sid?'우승':T.myEnd||''};if(ch===S.sid){fameUp(c.w);S.money+=60;S.dev+=2;S.mor=cl(S.mor+10,0,100)}logIt(`청룡기 ${BLOCS[T.b]} 예선 ${T.ng>1?'ABCD'[T.gi]+'조 ':''}우승: ${nm}`);return}
 S.hist.unshift({y:S.year,cup:T.id,champ:nm,me:ch===S.sid?'우승':T.me?S.tour.myEnd||'':'불참'});
 if(ch===S.sid){S.trophies[T.id]=(S.trophies[T.id]||0)+1;fameUp(c.w);S.money+=c.w*45;S.dev+=T.id==='dragon'?10:4;S.mor=cl(S.mor+15,0,100)}
 logIt(`${c.n} 우승: ${nm}`)}

const facMul=k=>1+S.fac[k]*.085;
// 학교 기본 전력(등급 1~5). 5.9까지는 최강 학교도 70 안팎이라 2~3년 키운 팀에게 전국대회가 쉬웠다: 강호(4·5등급)를 올리고 해마다 학년 구성에 따라 오르내리게 한다
// 난이도 [편하게, 보통, 도전]: 상대 학교 전력은 어느 난이도나 같다. 우리 선수들의 성장 속도와 훈련·특훈 성공률만 달라진다
//  DIFG 성장 배수 / DIFF 훈련이 실패하기 시작하는 피로와 실패 확률 배수 / DIFGT 대성공 확률 보탬 / DIFSP 특훈 성공 확률 보탬
const DIFG=[1.15,1,.88],DIFF=[[46,.75],[38,1],[30,1.25]],DIFGT=[.05,0,-.02],DIFSP=[.10,0,-.08],difI=()=>typeof S!=="undefined"&&S?S.dif??1:1;
const TR=s=>45+[0,4,9,16,24,30][s.t];
// 해가 바뀔 때: 지난해 전력의 절반은 이어지고, 새 학년의 운이 더해진다. 전국에서 서너 학교는 '황금 세대'를 맞아 4~6 더 강해진다
function rtRoll(init){const L=SCHOOLS.filter(s=>s&&!s.mine&&s.id!==S.sid);for(const s of L){const b=TR(s),o=S.rt[s.id];S.rt[s.id]=init||o===undefined?b+gauss()*2.5:b+(o-b)*.45+gauss()*2.2}const G=[...L].filter(s=>s.t>=3).sort(()=>R()-.5).slice(0,4);for(const s of G)S.rt[s.id]+=4+R()*2;S.gold=G.map(s=>s.id);S.rtv=2}
const GDMP=.043,GRW=.273; // 5.6: 3년 모의(훈련 34%, 합숙 29%, 주간 계획 18%, 경기 12%)를 보고 훈련 -12%
// 성격 보조: 새 선수의 성격과 MBTI 뽑기, 예전 이름 옮기기, 'ENFJ (열혈)' 표기, 지능 성장 배수
const persRoll=()=>{const K=Object.keys(PERS);let r=R()*K.reduce((a,k)=>a+PERS[k].w,0);for(const k of K){r-=PERS[k].w;if(r<=0)return{pers:k,mb:pick(PERS[k].mb)}}return{pers:'성실',mb:'ISFJ'}};
function persFix(p){if(PERSOLD[p.pers])p.pers=PERSOLD[p.pers];if(!PERS[p.pers])p.pers='성실';if(!PERS[p.pers].mb.includes(p.mb))p.mb=PERS[p.pers].mb[((p.id||0)+(p.no||0)+(p.face||0))%2];return p}
const pT=p=>{if(!p)return'';const k=PERSOLD[p.pers]||p.pers,o=PERS[k];return o?`${o.mb.includes(p.mb)?p.mb:o.mb[0]} (${k})`:k||''};
const acaMul=p=>(p.pers==='내성적'?1.2:1)*(typeof capOn==='function'&&capOn('shy')?1.25:1);
function growth(p,k,amt){ // 스탯 상승. cap에 가까울수록 느려짐
 const c=p.cap[k],v=p.st[k];if(v===undefined)return 0;const room=cl((c-v)/22,.03,1.15);
 let m=amt*room*DIFG[difI()]*(p.leg!=null&&LEG[p.leg].sig[k]?1.18:1)*(1+((p.aca??50)-50)*.0025)*(p.pers==='천재형'?1.06:p.pers==='성실'?1.08:1)*(PERS[p.pers]?.g.includes(k)?1.06:1)*(1+(p.star-3)*.05)*[0,.9,.95,1,1.05,1.12][p.cond];
 if(v>66)m*=Math.max(.22,1-(v-66)*GDMP); // 고교 수준을 넘어서면 자라는 폭이 줄어든다
 if(typeof twOn==='function'&&twOn()&&TWK[S.tw.k].k.includes(k))m*=TWK[S.tw.k].m; // 특훈 주간: 그 장소에 맞는 능력이 더 잘 오른다
 if(p.fat>70)m*=.6;const n=Math.min(c,v+m);p.st[k]=n;return n-v}
function train(ids,focus,mul=1){ // ids: hand index
 const rep={gain:{},notes:[],combo:0,fail:[],fr:[],hint:[],great:[],rb:[]},cs=ids.map(i=>S.hand[i]);
 const facs=cs.map(c=>TRAIN[c.k].c);const combo=facs.length>new Set(facs).size;rep.combo=combo;
 const eff=(S.stam<25?.7:1)*(combo?1.25:1)*(mk('tr')?1.08+bondLv()*.01:1)*(.88+S.mor/100*.24)*(S.trainMul||1)*mul;
 for(const c of cs){const T=TRAIN[c.k],w=c.w||[],bad=R()*100<failP(c,focus),W=w.map(i=>S.pl.find(p=>p.id===i)).filter(Boolean),fr=W.filter(p=>(p.bd||0)>=80),K=coOf(c),rb=K.filter(k=>coRain(c,k)),gt=!bad&&R()<.06+DIFGT[difI()]+(capOn('gen')?.05:0)+(SUMMER.includes(S.t)||S.t>=30?.62:0)+fr.length*.03+rb.length*.06,L=[0,1,1.45,2.1][c.lv]*eff*facMul(T.f)*(capOn('shy')&&['video','mental','study'].includes(c.k)?1.1:1)*(bad?.2:1)*(1+fr.length*.10)*(bad?1:coMul(c))*(gt?1.5:1);if(!bad){if(gt)rep.great.push(T.n);rep.rb.push(...rb.map(k=>k.n));for(const k of K){k.bd=cl(k.bd+8,0,100);if(k.q==='fun')S.mor=cl(S.mor+2,0,100);if(W.length&&R()<(k.q==='eye'?.40:.12)){const t=hintUp(pick(W));if(t)rep.hint.push(`${k.n} 코치의 조언. ${t}`)}}}
  if(bad){rep.fail.push(T.n);S.mor=cl(S.mor-2,0,100);const v=W.sort((a,b)=>b.fat-a.fat)[0]||S.pl.find(p=>focus.includes(p.id));if(v){v.cond=cl(v.cond-1,1,5);if(R()<.35+Math.max(0,v.fat-60)*.01){v.inj=ri(1,3);rep.notes.push(`${v.n} 부상, ${v.inj}턴 이탈`)}}}
  else{for(const p of W){bdUp(p,6);p.spt=(p.spt||0)+3}if(fr.length)rep.fr.push(...fr.map(p=>p.n));if(c.ht!=null){const p=S.pl.find(q=>q.id===c.ht),t=p&&hintUp(p);if(t)rep.hint.push(t)}}
  if(T.mor)S.mor=cl(S.mor+T.mor*L,0,100);
  for(const p of S.pl){if(p.inj>0)continue;const f=focus.includes(p.id)?1.9:1;
   for(const k in T.e){if(k==='aca'){p.aca=cl(p.aca+T.e.aca*L*(f>1?1.4:1)*.6*acaMul(p),0,100);continue}
    const d=growth(p,k,T.e[k]*L*f*GRW*(w.includes(p.id)?1.5+((p.bd||0)>=80?.35:0):1)*stV(p,'g')*capMul(p));if(d>0){(rep.gain[p.id]=rep.gain[p.id]||{})[k]=(rep.gain[p.id][k]||0)+d}}
   if(T.xp)addXp(p,T.xp*L*.6);if(T.pt&&p.pt&&f>1){const q=pick(Object.keys(p.pt).filter(k=>k!=='fb'));if(q)p.pt[q]=Math.round(Math.min(12,p.pt[q]+.7*L)*10)/10}
   p.fat=cl(p.fat+T.fat*(f>1?1.25:1)*(1-S.fac.dorm*.03)*(typeof twOn==='function'&&twOn()?TWK[S.tw.k].f:1),0,100);
   if(f>1)p.aw=cl(p.aw+1.2+(3-p.star)*.4,0,100);
  }}
 S.stam=cl(S.stam-cs.length*9,0,100);
 return rep}
function restTurn(){for(const p of S.pl){p.fat=cl(p.fat-38,0,100);if(R()<.45)p.cond=cl(p.cond+1,1,5)}S.stam=cl(S.stam+38,0,100);S.mor=cl(S.mor+3,0,100)}
function addXp(p,x){if(p.pers==='열혈')x*=1.2;p.xp+=x;p.spt=(p.spt||0)+x*.4;p.aw=cl(p.aw+x*.28*(p.star<=2?1.5:p.star===3?1.1:.8)/(1+.3*(p.aw5||0)),0,100)}
const xpLv=p=>Math.min(10,Math.floor(Math.sqrt(p.xp/14)));
// 각성: 별 다섯을 채운 뒤에도 게이지가 차면 '초월 각성'을 할 수 있다(별은 그대로, 능력 한계와 스킬이 오른다)
const canAwk=p=>p.aw>=100,AWT={pow:['힘으로 압도하는 선수',['pow','vel','arm']],tec:['기술로 승부하는 선수',['con','ctl','brk','fld','cmd']],run:['끝까지 뛰는 선수',['spd','sta','eye']],men:['흔들리지 않는 선수',['men']]};
function awaken(p,way){if(!canAwk(p))return null;if(canB(p))zFix(p,3);if(AWT[way])for(const k of AWT[way][1])if(p.st[k]!==undefined){const n=way==='men'?8:3;p.cap[k]=cl(p.cap[k]+n,0,99);p.st[k]=Math.min(p.cap[k],p.st[k]+n*.7)}const heir=p.leg!=null&&!p.legA;if(heir){p.legA=1;const L=LEG[p.leg];for(const k in L.sig)if(p.st[k]!==undefined){p.cap[k]=99;p.st[k]=Math.min(99,p.st[k]+6)}p.sk[L.sk]=3}p.aw=0;p.awn++;const up=p.star<5,bey=!up&&p.awn>5;if(up)p.star++;else p.aw5=(p.aw5||0)+1;for(const k of keys(p)){p.cap[k]=cl(p.cap[k]+(up?8:bey?2:4),0,99);p.st[k]=Math.min(p.cap[k],p.st[k]+(bey?ri(1,2):ri(1,3)))}
 let s=Object.keys(p.sk).length<skMax(p)?giveSkill(p):null,su=null;if(!s&&!up){const L=Object.keys(p.sk).filter(k=>p.sk[k]<3);if(L.length){su=pick(L);p.sk[su]++}}p.cond=5;S.mor=cl(S.mor+4,0,100);logIt(up?`${p.n} 각성! ★${p.star}`:`${p.n} 초월 각성 ${p.aw5}단계`);return{up,s,su,heir,bey:!up,cap:up?8:bey?2:4}}
function special(p,k){ // 특훈
 if(k==='zone'){S.sp=1;S.stam=cl(S.stam-18,0,100);p.fat=cl(p.fat+28,0,100);p.tw++;if(R()<.68){const z=zFix(p,1);p.aw=cl(p.aw+8,0,100);return{ok:1,z:z[0]}}p.cond=cl(p.cond-1,1,5);return{ok:0}}
 if(k.startsWith('pt:')){const q=k.slice(3);S.sp=1;S.stam=cl(S.stam-18,0,100);p.fat=cl(p.fat+28,0,100);p.tw++;if(R()<.62+S.fac.pen*.03){if(p.pt[q]===undefined){p.pt[q]=-3;return{ok:1,pt:q,nw:1}}p.pt[q]=Math.min(14,p.pt[q]+ri(3,5));return{ok:1,pt:q}}p.cond=cl(p.cond-1,1,5);return{ok:0}}
 const ok=R()<cl(.55+DIFSP[difI()]+S.fac.dorm*.03+(p.pers==='성실'?.1:0)-p.fat*.004+(p.cond-3)*.05,.15,.92);S.sp=1;S.stam=cl(S.stam-18,0,100);p.fat=cl(p.fat+32,0,100);p.tw++;
 if(ok){p.cap[k]=cl(p.cap[k]+3,0,99);const d=Math.min(p.cap[k],p.st[k]+ri(3,5))-p.st[k];p.st[k]+=d;p.aw=cl(p.aw+14+(3-p.star)*3,0,100);let s=null;if(R()<.22&&Object.keys(p.sk).length<skMax(p))s=giveSkill(p);return{ok,d,s}}
 p.cond=cl(p.cond-1,1,5);if(R()<.3){p.inj=ri(1,2)}p.aw=cl(p.aw+5,0,100);return{ok,inj:p.inj}}
/* ---------- 매니저 추천: 손이 덜 가게 ---------- */
// 포텐셜: 모든 능력이 한계까지 자랐을 때의 종합
const potO=p=>Math.max(ovr(p),ovr({...p,st:{...p.st,...p.cap}}));
// 성장 기록: 턴마다 종합을 남기고, 능력별 변화는 최근 3턴과 견준다
function snap(){for(const p of S.pl){(p.hv=p.hv||[]).push(Math.round(ovr(p)*10)/10);if(p.hv.length>72)p.hv.shift();const c={};for(const k in p.st)c[k]=Math.round(p.st[k]*10)/10;(p.sn=p.sn||[]).push(c);if(p.sn.length>4)p.sn.shift()}}
const grew=(p,k)=>p.sn&&p.sn[0][k]!==undefined?p.st[k]-p.sn[0][k]:0,grewO=p=>p.hv&&p.hv.length>1?ovr(p)-p.hv[Math.max(0,p.hv.length-4)]:0;
function label(p){const o=ovr(p),q=potO(p),G=S.pl.filter(x=>isP(x)===isP(p)),rk=G.filter(x=>ovr(x)>o).length;if(q-o<2.5)return['한계 도달','lm'];if(rk<(isP(p)?2:4)&&o>=55)return['핵심 전력','ky'];if(q>=80&&q-o>=12)return[isP(p)?'미래의 에이스':'미래의 중심 타자','ft'];if(p.g===3)return['마지막 해',''];if(q>=70&&q-o>=9)return['유망주','ft'];if(rk<(isP(p)?5:9))return['즉시 전력','ky'];return['육성 중','']}
function report(p){const o=ovr(p),q=potO(p),K=keys(p),by=[...K].sort((a,b)=>p.st[b]-p.st[a]),room=[...K].sort((a,b)=>(p.cap[b]-p.st[b])-(p.cap[a]-p.st[a])),full=K.filter(k=>p.cap[k]-p.st[k]<1.5),L=[];
 L.push(`무기는 ${STN[by[0]]}, 약점은 ${STN[by[by.length-1]]}입니다.`);
 if(q-o>=2.5)L.push(`가장 많이 자랄 수 있는 능력은 ${STN[room[0]]}(${GR(p.st[room[0]])}에서 ${GR(p.cap[room[0]])}까지)입니다.`);
 if(full.length)L.push(`${jj(full.slice(0,3).map(k=>STN[k]).join(', '),'은','는')} 한계에 닿아 특훈이나 각성이 필요합니다.`);
 const h=p.hv||[];if(h.length>=5&&p.g<=3){const n=Math.min(12,h.length-1),v=(o-h[h.length-1-n])/n,left=S.t<=12?12-S.t:36-S.t+12;if(!(p.g===3&&S.t>12)&&left>0&&v>.03)L.push(`지금 속도라면 ${S.t<=12?'올해':'내년'} 청룡기 때 종합 ${Math.round(Math.min(q,o+v*left*.8))} 안팎입니다.`)}return L}
function autoFocus(){S.focus=S.focus.filter(id=>S.pl.some(p=>p.id===id&&!p.inj&&p.fat<82));const v=p=>p.star*9+(p.aw||0)*.12+(p.leg!=null?14:0)+(p.g===2?4:p.g===3&&S.t>18?-30:2)-Math.max(0,p.fat-45)*.6,L=S.pl.filter(p=>!p.inj&&p.fat<70&&!S.focus.includes(p.id)).sort((a,b)=>v(b)-v(a));
 while(S.focus.length<3&&L.length){const P=S.focus.filter(id=>isP(S.pl.find(p=>p.id===id))).length,i=Math.max(0,L.findIndex(p=>P<2||!isP(p)));S.focus.push(L.splice(i,1)[0].id)}}
function recTrain(max){const A=S.pl.filter(p=>!p.inj),fa=sum(A.map(p=>p.fat))/Math.max(1,A.length),worn=S.pl.filter(p=>p.fat>66).length;
 if(S.stam<18||fa>46||worn>=6)return{rest:1,ids:[],why:S.stam<18?'감독 체력이 바닥입니다':'지친 선수가 많습니다'};
 const n=Math.min(max,Math.floor(S.stam/9),S.stam>=58&&fa<34?3:S.stam>=30?2:1),rm=k=>{let r=0;for(const p of S.pl)if(p.st[k]!==undefined)r+=cl((p.cap[k]-p.st[k])/22,.03,1.15)*(S.focus.includes(p.id)?1.9:1);return r},val=h=>{const T_=TRAIN[h.k];let v=T_.mor?(70-S.mor)*.5:0;for(const k in T_.e)v+=k==='aca'?5:T_.e[k]*rm(k);return v*[0,1,1.45,2.1][h.lv]*(1-failP(h)*.009)*coMul(h)*(1+(h.w||[]).length*.05+((h.w||[]).some(i=>S.focus.includes(i))?.10:0)+(h.ht!=null?.08:0))};
 const V=S.hand.map(val);let best=null;for(let b=1;b<1<<S.hand.length;b++){const ids=S.hand.map((_,i)=>i).filter(i=>b>>i&1);if(ids.length!==n)continue;const c=ids.map(i=>TRAIN[S.hand[i].k].c),q=c.length>new Set(c).size,v=sum(ids.map(i=>V[i]))*(q?1.25:1);if(!best||v>best.v)best={v,ids,combo:q}}
 return{ids:best.ids,combo:best.combo}}
// 승부의 무게: 득점권, 경기 후반, 점수 차
function leverage(m){const d=Math.abs(m.sc[0]-m.sc[1]),n=m.bs.filter(Boolean).length;return(m.risp()?1:0)+(n>1?.4:0)+(n>2?.4:0)+(m.inn>=8?1.2:m.inn>=6?.7:0)+(d<=1?1:d<=2?.6:d<=4?0:-2)}
const SCPOS=['P','C','1B','2B','3B','SS','LF','CF','RF'],scNeed=()=>{const inc=(S.scout||[]).filter(c=>c.in).map(c=>c.p).concat(S.incoming&&!S.scout?S.incoming:[]);return SCPOS.map(k=>{const f=p=>k==='P'?isP(p):p.pos===k,st=S.pl.filter(p=>p.g<3&&f(p)).length,gr=S.pl.filter(p=>p.g===3&&f(p)).length,nw=inc.filter(f).length,h=st+nw,nd=k==='P'?Math.max(0,5-h):k==='C'?Math.max(0,2-h):h===0?1:gr>0&&h<2?1:0;return{k,st,gr,nw,nd}})};
function trEv(){if(S.fame<45||S.trY===S.year||S.t<3||S.t>30||S.pl.length>=30||R()>(S.fame-45)*.0007)return null;
 const N=scNeed().filter(x=>x.nd>0).map(x=>x.k),pos=N.length&&R()<.7?pick(N):pick(POS),rg=pick(REGIONS.map((_,j)=>j).filter(j=>j!==S.region)),star=S.fame>=80&&R()<.35?5:S.fame>=60||R()<.6?4:3,g=S.t>=20||R()<.55?1:2;
 const p=mkPlayer({lv:cl(S.fame*.5+36+gauss()*6,0,100),g,pos:pos==='P'?'P':pos,star,rg,from:home(rg)});{const used=new Set(S.pl.map(x=>x.no));let n=ri(2,60);while(used.has(n))n=ri(1,99);p.no=n}{const L=S.pl.filter(x=>isP(x)===isP(p)),av=L.length?sum(L.map(ovr))/L.length:50,d=cl(av+5-ovr(p),0,16);for(const k in p.st)p.st[k]=Math.min(p.cap[k]-1,p.st[k]+d)}
 return{t:'전학생',p,x:`교무실에서 연락이 왔습니다. ${p.from} 출신 ${p.g}학년 ${POSN[p.pos]} ${p.n}. "${S.sname} 야구를 보고 전학을 결심했습니다. 테스트를 받게 해 주십시오."`,o:[['입부 테스트를 본다',()=>{S.trY=S.year;addPl(p);bdUp(p,10);S.mor=cl(S.mor+3,0,100);logIt(`${p.n}, 전학 와서 야구부에 들어오다`);return`공 몇 개로 충분했습니다. ${p.n}, ${p.star}성 ${POSN[p.pos]}. 오늘부터 우리 선수입니다. 사기 +3`}],['지금 선수들을 믿는다',()=>{S.trY=S.year;for(const x of S.pl)bdUp(x,4);S.mor=cl(S.mor+5,0,100);return'정중히 돌려보냈습니다. 선수들이 그 이야기를 전해 들었습니다. 사기 +5, 전원 유대 상승'}]]}}
/* ---- 동문 소식: 프로에 간 졸업생의 근황이 시즌 중에 뉴스로 온다 ---- */
function alNews(){const L=(S.alumni||[]).filter(a=>['KBO','NPB','MLB'].includes(a.to)&&a.y<=S.year);if(!L.length||S.t<2||S.t>31||R()>.06+Math.min(.09,L.length*.012))return null;
 const a=pick(L),P=a.pos==='P',st=a.st||'2군',ml=a.to==='MLB';let x,m,f=0;
 if(st==='2군')x=pick(P?[`${a.team} ${ml?'마이너리그':'2군'}에서 7이닝 무실점으로 첫 승을 올렸습니다`,`${a.team} ${ml?'마이너리그':'2군'}에서 삼진 열 개를 잡았습니다`,`${a.team} 1군 훈련에 처음 합류했습니다`]:[`${a.team} ${ml?'마이너리그':'2군'}에서 연타석 홈런을 쳤습니다`,`${a.team} ${ml?'마이너리그':'2군'} 타격 1위에 올랐습니다`,`${a.team} 1군 훈련에 처음 합류했습니다`]),m=2;
 else if(st==='1군 백업')x=pick(P?[`${a.team}에서 1군 데뷔전을 치렀습니다. 1이닝 무실점`,`${a.team}에서 데뷔 첫 홀드를 올렸습니다`]:[`${a.team}에서 1군 데뷔 첫 안타를 쳤습니다`,`${a.team}에서 대타로 나와 결승타를 쳤습니다`]),m=3,f=.3;
 else if(st==='1군 주전')x=pick(P?[`${a.team} 선발로 시즌 10승을 채웠습니다`,`${a.team}에서 완봉승을 거뒀습니다`]:[`${a.team}에서 시즌 20호 홈런을 쳤습니다`,`${a.team}에서 끝내기 안타를 쳤습니다`,`${a.team}의 주간 최우수선수로 뽑혔습니다`]),m=4,f=.5;
 else x=pick(P?[`${a.team}의 에이스로 올스타전 선발 마운드에 올랐습니다`,`${a.team}에서 월간 최우수선수로 뽑혔습니다`]:[`${a.team}의 중심 타자로 올스타전에 나갔습니다`,`${a.team}에서 월간 최우수선수로 뽑혔습니다`]),m=5,f=.8;
 S.mor=cl(S.mor+m,0,100);if(f)S.fame=cl(S.fame+f,0,100);const n={y:S.year,t:S.t,n:a.n,face:a.face,team:a.team,x,m,f};(S.anews=S.anews||[]).unshift(n);S.anews.length=Math.min(S.anews.length,12);S.anew=n;logIt(`동문 ${a.n}, ${x}`);return n}
// 매니저에게 맡기기: 갈 수 있는 지역을 몇 곳 돌아보고, 필요한 포지션과 재능, 성공률을 따져 남은 기회를 쓴다
function recScout(n=9){const o=[];const rs=REGIONS.map((_,r)=>r).filter(scOpen).sort((a,b)=>(REGIONS[b].b===REGIONS[S.region].b)-(REGIONS[a].b===REGIONS[S.region].b)||R()-.5).slice(0,4);for(const c of S.scout)if(c.leg!=null&&!rs.includes(c.r))rs.push(c.r);for(const r of rs)scGo(r);
 while(n-->0&&scLeft()>0&&S.stam>=8){const nd=new Set(scNeed().filter(x=>x.nd>0).map(x=>x.k));let b=null,bv=-1,bh=null;for(const c of S.scout){if(!scCan(c)||!scOpen(c.r))continue;const h=SCH.reduce((a,x)=>x.f(c)>a.f(c)?x:a,SCH[0]),v=scoutP(c,h)*((c.leg!=null?6:c.p.star)+(nd.has(isP(c.p)?'P':c.p.pos)?1:0));if(v>bv){bv=v;b=c;bh=h}}if(!b)break;o.push({c:b,ok:scTry(b,bh)})}return o}
function endTurn(){ // 턴 마감 → 다음 턴
 const care=mk('care')?4+bondLv():0;
 const capF=capOn('cool')?1.5:0;for(const p of S.pl){p.fat=cl(p.fat-13-S.fac.dorm*2.2-care-capF+stV(p,'f'),0,100);if(p.inj>0)p.inj--;
  const r=R();if(p.pers!=='냉철'||R()<.4){if(r<.22)p.cond=cl(p.cond+1,1,5);else if(r<.4+p.fat*.002)p.cond=cl(p.cond-1,1,5)}}
 S.stam=cl(S.stam+20+(mk('care')?4:0),0,100);
 const b=morBase();S.mor=cl(S.mor+(b-S.mor)*.12+(mk('mor')?1.5:0)+S.pl.filter(p=>p.pers==='분위기메이커').length*.15,0,100);
 if(S.t%3===2){const em=S.alumni.filter(a=>a.to==='취업').length;S.money+=Math.round(55+S.fame*1.3+Math.min(120,em*4)+Object.keys(SHOP).filter(k=>shLv(k)>=3).length*8+pros().length*3)}
 S.mgr.bond=Math.min(100,S.mgr.bond+.4);
 
 if(S.t===2&&needGoal())setGoal('lg');S.t++;if(S.t>35){S.t=0;S.year++;startYear();rtRoll()}
 enterTurn();drawHand();snap();for(const i of S.focus){const p=S.pl.find(q=>q.id===i);if(p)goalFor(p)}try{alNews()}catch(e){}}

/* ---------- 라인업 ---------- */
const GRP={'1B':'I','2B':'I','3B':'I',SS:'I',LF:'O',CF:'O',RF:'O',C:'C',P:'P',DH:'D'};
const SUBT={'1B':[['3B',.35],['LF',.3],['RF',.25]],'2B':[['SS',.6],['3B',.45],['1B',.3]],'3B':[['1B',.6],['SS',.35],['2B',.35],['LF',.2]],SS:[['2B',.75],['3B',.6],['CF',.15]],LF:[['RF',.7],['CF',.35],['1B',.3]],CF:[['LF',.8],['RF',.8]],RF:[['LF',.7],['CF',.35],['1B',.25]],C:[['1B',.4],['3B',.12]]},
// 부 포지션(수비 적합도): 주 포지션 말고도 볼 수 있는 자리. 2=능숙, 1=가능. 저장 자료를 건드리지 않도록 선수 번호로 정한다(내야 유틸·외야 전 포지션 선수도 가끔 나온다)
subOf=p=>{if(p.sub)return p.sub;const o={},L=SUBT[p.pos];if(L){let h=2166136261;for(const c of String(p.id)+p.pos+(p.n||''))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const r=()=>{h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296},ut=r()<.08;for(const[k,pr]of L){if(ut&&GRP[k]===GRP[p.pos]){o[k]=2;continue}const x=r();if(x<pr*.45)o[k]=2;else if(x<pr)o[k]=1}}return o},
outPos=(p,pos)=>{if(pos==='DH'||p.pos===pos)return 0;const b=p.two&&['LF','RF','1B'].includes(pos)?5:p.pos==='P'?30:GRP[p.pos]===GRP[pos]?(GRP[pos]==='O'?3:7):pos==='C'?30:pos==='1B'?10:18,s=p.pos==='P'?0:subOf(p)[pos];return s===2?Math.min(b,1.5):s===1?Math.min(b,4):b};
const batV0=p=>(p.st.con??18)*.44+(p.st.pow??18)*.34+(p.st.eye??18)*.1+(p.st.spd??25)*.12-(p.inj?99:0)+(p.cond-3)*2-p.fat*.06,batV=batV0;
// 작은 행렬용 배정(헝가리안): cost[행][열], 행 수 ≤ 열 수. 행마다 배정된 열 번호
function assignMin(cost){const n=cost.length,m=cost[0].length,u=Array(n+1).fill(0),v=Array(m+1).fill(0),p=Array(m+1).fill(0),way=Array(m+1).fill(0);
 for(let i=1;i<=n;i++){p[0]=i;let j0=0;const mv=Array(m+1).fill(Infinity),us=Array(m+1).fill(false);
  do{us[j0]=true;const i0=p[j0];let dl=Infinity,j1=0;for(let j=1;j<=m;j++)if(!us[j]){const cur=cost[i0-1][j-1]-u[i0]-v[j];if(cur<mv[j]){mv[j]=cur;way[j]=j0}if(mv[j]<dl){dl=mv[j];j1=j}}
   for(let j=0;j<=m;j++)if(us[j]){u[p[j]]+=dl;v[j]-=dl}else mv[j]-=dl;j0=j1}while(p[j0]!==0);
  do{const j1=way[j0];p[j0]=p[j1];j0=j1}while(j0)}
 const res=Array(n).fill(-1);for(let j=1;j<=m;j++)if(p[j])res[p[j]-1]=j-1;return res}
// 추천 라인업. 6.0: 자리마다 따로 고르던 방식은 잘 치는 선수를 엉뚱한 자리에 세우곤 했다.
// 이제 아홉 자리를 한꺼번에 맞춘다: 본포지션이 먼저, 그다음 능숙(◎)·가능(○)한 자리. 적합도가 없는 자리는 세울 사람이 없을 때만 쓴다
const LUPEN={0:0,1.5:1.5,3:11,4:5,5:8,7:34,10:48,18:75,30:260};
// k='lnL'이면 상대 선발이 왼손일 때 쓰는 라인업을 짠다: 오른손 타석에 서는 선수를 앞세운다
function autoLineup(k='lineup'){const LH={th:'좌'},pl_=p=>k==='lnL'?(btS(p,LH)==='좌'?-7:3):0,batV=p=>batV0(p)+pl_(p),sp0=pickStarter(S.t*10+5);const av=S.pl.filter(p=>canBat(p)&&!p.inj&&!ret3(p));const lu=[];const used=new Set();const dh=S.useDH!==false;if(!dh)used.add(sp0.id);
 const POSL=['C','SS','CF','2B','3B','LF','RF','1B',...(dh?['DH']:[])],cand=av.filter(p=>!used.has(p.id));
 if(cand.length>=POSL.length){const val=(p,pos)=>{if(p.two&&pos!=='DH'&&(p.id===sp0.id||!['LF','RF','1B'].includes(pos)))return-1e6;if(pos==='DH')return batV(p);const x=outPos(p,pos);return batV(p)*.62+p.st.fld*(GRP[pos]==='C'?.7:.45)-(LUPEN[x]??x*7)},A=assignMin(POSL.map(pos=>cand.map(p=>-val(p,pos))));POSL.forEach((pos,r)=>{const b=cand[A[r]];used.add(b.id);lu.push({id:b.id,pos})})}
 else for(const pos of POSL){let b=null,bv=-1e9;for(const p of av){if(used.has(p.id)||p.two&&pos!=='DH'&&(p.id===sp0.id||!['LF','RF','1B'].includes(pos)))continue;const w=pos==='DH'?0:GRP[pos]==='C'?.7:.45;const v=batV(p)*(pos==='DH'?1:.62)+(p.st.fld-outPos(p,pos)*3.4)*w;if(v>bv)bv=v,b=p}
  if(!b){b=S.pl.filter(p=>!used.has(p.id)&&isP(p)&&!p.inj&&!ret3(p))[0]||S.pl.find(p=>!used.has(p.id)&&!ret3(p))||S.pl.find(p=>!used.has(p.id))}used.add(b.id);lu.push({id:b.id,pos})}
 if(!dh)lu.push({id:sp0.id,pos:'P'});
 const P=x=>S.pl.find(p=>p.id===x.id),B=x=>P(x).st.con!==undefined;const rest=lu.filter(B),bad=lu.filter(x=>!B(x));const take=f=>{rest.sort((a,b)=>f(P(b).st)-f(P(a).st));return rest.shift()};
 const o=[];o[0]=take(s=>s.con+s.spd*.9+s.men*.3);o[3]=take(s=>s.pow*1.2+s.con);o[2]=take(s=>s.con*1.2+s.pow);o[1]=take(s=>s.con+s.men*.5+s.spd*.4);o[4]=take(s=>s.pow+s.con*.8);o[5]=take(s=>s.con+s.pow);rest.sort((a,b)=>batV(P(b))-batV(P(a)));o.push(...rest,...bad);
 S[k]=o.filter(Boolean)}
const luBad=L=>!L||L.length!==9||(S.useDH!==false)!==L.some(x=>x.pos==='DH')||new Set(L.map(x=>x.id)).size<9||L.some(x=>{const p=S.pl.find(q=>q.id===x.id);return!p||ret3(p)||p.inj&&x.pos!=='P'});
function checkLineup(k='lineup'){if(luBad(S[k]))autoLineup(k)}
// 이번 경기에 쓸 라인업: 상대 선발이 왼손이고 '좌완 선발용'을 따로 쓰기로 했으면 그쪽
const luFor=th=>th==='좌'&&S.lnOn?'lnL':'lineup';
const pitchers=(day)=>{const L=S.pl.filter(p=>isP(p)&&!p.inj&&!ret3(p));return L.length?L:S.pl.filter(p=>isP(p)&&!p.inj)};
// 투수 보직: S.rot 선발 순번(번호 셋까지), S.su 필승조, S.cl 마무리. 졸업하거나 빠진 선수는 알아서 지운다
const ROLE={r0:'1선발',r1:'2선발',r2:'3선발',su:'필승조',cl:'마무리','':'중간'};
function rolFix(){const ok=id=>S.pl.some(p=>p.id===id&&isP(p)&&!ret3(p));S.rot=(S.rot||[]).map(id=>ok(id)?id:null);while(S.rot.length<3)S.rot.push(null);S.su=(S.su||[]).filter(ok);if(S.cl!=null&&!ok(S.cl))S.cl=null}
const roleOf=p=>{const i=(S.rot||[]).indexOf(p.id);return i>=0?'r'+i:S.cl===p.id?'cl':(S.su||[]).includes(p.id)?'su':''};
function setRole(p,k){rolFix();const i=S.rot.indexOf(p.id);if(i>=0)S.rot[i]=null;S.su=S.su.filter(x=>x!==p.id);if(S.cl===p.id)S.cl=null;if(k[0]==='r')S.rot[+k[1]]=p.id;else if(k==='su')S.su=[...S.su,p.id].slice(-2);else if(k==='cl')S.cl=p.id}
function autoRole(){const L=pitchers(),f=p=>pitOvr(p)+(p.st.sta-50)*.35,A=[...L].sort((a,b)=>f(b)-f(a)),n=L.length>=7?3:L.length>=4?2:1,R_=A.slice(0,n),B=L.filter(p=>!R_.includes(p)).sort((a,b)=>pitOvr(b)+(b.st.men??50)*.15-pitOvr(a)-(a.st.men??50)*.15);S.rot=[0,1,2].map(i=>R_[i]?.id??null);S.cl=B[0]?.id??null;S.su=B.slice(1,L.length>=7?3:2).map(p=>p.id)}
function pickStarter(day){const L=pitchers().filter(p=>p.rest<=day);const s=L.find(p=>p.id===S.starter);if(s)return s;for(const id of S.rot||[]){const p=id!=null&&L.find(q=>q.id===id);if(p&&p.fat<72)return p}{const M=L.filter(p=>!/^(cl|su)$/.test(roleOf(p)));if(M.length&&M.length<L.length)L.splice(0,L.length,...M)}return L.sort((a,b)=>ovr(b)+b.st.sta*.15-b.fat*.12-(ovr(a)+a.st.sta*.15-a.fat*.12))[0]||pitchers().sort((a,b)=>a.rest-b.rest)[0]||S.pl.find(isP)}

/* ---------- 경기 ---------- */
const EVEN=1.6; // 전력 숫자가 같으면 승률도 반반이 되게 맞춘 값
function aiTeam(id,rating,tag){rating-=EVEN;const sd=seeded(id+'|'+S.year+'|'+(tag||'')),rg=()=>{let s=0;for(let i=0;i<6;i++)s+=sd();return(s-3)/.7},pk=a=>a[Math.floor(sd()*a.length)];
 const JN=tag==='jp'?[...JPN]:null;
 const mk_=(pos,b)=>{const st={};for(const k of pos==='P'?PK:BK)st[k]=cl(b+rg()*7,15,99);const pt=pos==='P'?mkPt(sd):undefined;const sk={};const pool=Object.keys(SKILLS).filter(k=>pos==='P'?SKILLS[k].t==='P':SKILLS[k].t==='B'||k==='wall');if(sd()<(b-48)/38)sk[pk(pool)]=1+(sd()<.3?1:0);
  return{id:'a'+Math.floor(sd()*1e9),n:JN?JN.splice(Math.floor(sd()*JN.length),1)[0]:(q=>q+pk(givOf(q)))(pk(SUR)),pos,st,sk,g:sd()<.6?3:2,no:1+Math.floor(sd()*60),pt,aca:cl(48+rg()*10,15,95),ht:Math.round(180+rg()*5.2),wt:Math.round(81+rg()*10),fm:[0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,2,2,2,3][Math.floor(sd()*20)],bf:Math.floor(sd()*3),face:(q=>typeof FX!=='undefined'?q<.24?FX.NW[Math.floor(q/.24*FX.NW.length)]:FX.rnd(q):Math.floor(q*NFACE))(sd()),th:sd()<.25?'좌':'우',bt:sd()<.33?'좌':'우',cond:3,star:cl(Math.round((b-35)/9),1,5)}};
 const bat=['CF','2B','RF','1B','3B','DH','LF','C','SS'].map((pos,i)=>({p:mk_(pos,rating+[3,1,5,6,3,1,-1,-3,-4][i]),pos}));
 const pen=[mk_('P',rating+6),mk_('P',rating+1),mk_('P',rating-2),mk_('P',rating-5)];
 for(const v of S.riv||[]){const g=S.year-v.y+1;if(v.sid!==id||g<1||g>3)continue;const L=LEG[v.i],up=[3,9,14][g-1];const boost=q=>{Object.assign(q,{n:v.n,face:v.face,no:v.no,ht:v.ht,wt:v.wt,th:L.th,bt:L.bt,fm:L.fm,g,star:5,leg:L.i});for(const k in q.st)q.st[k]=cl(q.st[k]+up*.6,20,95);for(const k in L.sig)if(q.st[k]!==undefined)q.st[k]=cl(Math.max(q.st[k],rating)+up+4,20,L.sig[k]);q.sk={[L.sk]:g};if(L.pt&&q.pt&&L.pt!=='all')q.pt[L.pt]=8};
  if(L.pos==='P')boost(pen[0]);else{const s=bat.find(b=>b.pos===L.pos)||bat[3];boost(s.p)}}
 // 벤치: 한 방이 있는 대타와 발 빠른 대주자(6.8)
 const bn=[mk_('1B',rating+3),mk_('CF',rating-2)];bn[1].st.spd=cl(bn[1].st.spd+15,20,92);bn[1].st.con=cl(bn[1].st.con-8,15,90);
 for(const q of[...bat.map(b=>b.p),...pen,...bn]){const r=seeded('sig'+q.id+q.n),L=q.leg!=null&&LEGSIG[q.leg],ks=Object.keys(q.pos==='P'?PSIG:BSIG);q[q.pos==='P'?'sgp':'sgb']=L||(r()<.26?ks[Math.floor(r()*ks.length)]:'')}
 return{bat,pen,bn}}
// 기록지에 적는 줄임말
const b0_=ev=>ev.bat.id,FPK={P:'투',C:'포','1B':'1','2B':'2','3B':'3',SS:'유',LF:'좌',CF:'중',RF:'우'};
function ab_(ev){const f=FPK[ev.fp]||'',x=ev.res;return ev.no?'낫아웃':ev.ci?'타방':ev.tp?'삼중살':x==='K'?'삼진':x==='BB'?'4구':x==='IBB'?'고4':x==='HBP'?'사구':x==='HR'?(ev.dir<-.2?'좌':ev.dir>.2?'우':'중')+'홈':x==='1B'?ev.bunt?'번안':f+'안':x==='2B'?f+'2':x==='3B'?f+'3':x==='E'?f+'실':x==='SAC'?'희번':x==='SF'?f+'희비':x==='FC'?f+'야선':x==='DP'?f+'병':x==='GO'?f+'땅':x==='LO'?f+'직':x==='PO'?'번비':ev.iff?f+'비':f+'비'}
class Match{
 constructor(o){ // o:{op:{n,rating,id,col}, home, imp, lvl, day, name, xp}
  Object.assign(this,o);this.inn=1;this.half=0;this.outs=0;this.bs=[null,null,null];this.sc=[0,0];this.line=[[],[]];this.H=[0,0];this.E=[0,0];this.over=false;this.logs=[];this.fired=new Set();this.buff={};this.xi={};
  const a=aiTeam(o.op.id??o.op.n,o.op.rating,o.op.tag);const ace=o.imp?a.pen[0]:pick([a.pen[0],a.pen[1]]);checkLineup();this.luk=luFor(ace.th);checkLineup(this.luk);const sp=pickStarter(o.day);
  const me={me:1,n:S.sname,col:S.col,bat:S[this.luk].map(x=>({p:x.pos==='P'?sp:S.pl.find(p=>p.id===x.id),pos:x.pos})),pit:sp,pen:pitchers().filter(p=>p.id!==sp.id&&p.rest<=o.day),bi:0,used:[]};
  const op={me:0,n:o.op.n,col:o.op.col,bat:a.bat,pit:ace,pen:a.pen.filter(p=>p!==ace),bn:a.bn||[],bi:0,used:[]};
  this.T=o.home?[op,me]:[me,op];this.mi=o.home?1:0;
  this.ps=new Map();for(const t of this.T){t.pit&&this.ps.set(t.pit.id,this.newP());t.used.push(t.pit)}
  this.bs_=new Map();for(const t of this.T)for(const b of t.bat)this.bs_.set(b.p.id,this.newB());
  for(const b of me.bat)if(b.pos!=='P'&&b.pos!=='DH'&&b.p.id===sp.id){const q=S.pl.find(p=>canBat(p)&&!p.inj&&!me.bat.some(z=>z.p.id===p.id));if(q)b.p=q,this.bs_.set(q.id,this.newB())}
  const own=Object.keys(S.tac);this.cards=shuf(own).slice(0,3).map(k=>({k,used:0}));
  this.line[0][0]=0}
 newB(){return{ab:0,h:0,hr:0,rbi:0,bb:0,k:0,sb:0,e:0,r:0}}
 // 작전타임: 타석 도중으로 되돌릴 수 있게 경기 상태를 담아 둔다
 hold(){const c=m=>new Map([...m].map(([k,v])=>[k,{...v}]));return{f:{inn:this.inn,half:this.half,outs:this.outs,over:this.over},a:{bs:[...this.bs],sc:[...this.sc],H:[...this.H],E:[...this.E],line:this.line.map(x=>[...x]),buff:{...this.buff},hab:{...this.hab},buff_s:this.buff_s&&[...this.buff_s],wear:this.wear||0,groom:this.groom||0,shift:this.shift||'',_sh:this._sh},xr:this.xr?JSON.stringify(this.xr):null,ps:c(this.ps),bs:c(this.bs_),bi:this.T.map(t=>t.bi),lg:this.logs.length,pa:(this.pa||[[],[]]).map(x=>x.length)}}
 back(h){Object.assign(this,h.f,h.a);this.xr=h.xr?JSON.parse(h.xr):undefined;for(const[k,v]of h.ps)Object.assign(this.ps.get(k),v);for(const[k,v]of h.bs)Object.assign(this.bs_.get(k),v);this.T.forEach((t,i)=>t.bi=h.bi[i]);this.logs.length=h.lg;if(this.pa)this.pa.forEach((x,i)=>x.length=h.pa[i])}
 newP(){return{bf:0,n:0,o:0,h:0,r:0,k:0,bb:0,dead:0}}
 get off(){return this.T[this.half]}get def(){return this.T[1-this.half]}
 get batter(){return this.off.bat[this.off.bi]}
 get pitcher(){return this.def.pit}
 risp(){return this.bs[1]||this.bs[2]}
 late(side){const d=this.sc[side]-this.sc[1-side];return this.inn>=7&&d<=0&&d>=-4}
 lateP(){return this.inn>=7&&Math.abs(this.sc[0]-this.sc[1])<=3}
 // 비·눈: 몸이 굳고 공이 미끄러워 양 팀 모두 능력이 조금 떨어진다
 wxE(){const w=this.wx;return w&&(w.k==='rain'||w.k==='snow')?.022*(w.lv||0):0}
 mod(p,side){let m=[0,.95,.975,1,1.022,1.045][p.cond||3];{const w=this.wx;if(w&&w.k==='rain')m*=1-.04*(w.lv||0);else if(w&&w.k==='snow')m*=1-.05*(w.lv||0)}if(this.T[side].me)m*=(p.fat>30?1-(p.fat-30)*.0019:1)*(1+(S.mor-55)*.0011)*(1+xpLv(p)*.006)*(1+stV(p,'m'))*(1+(this.ty==='prac'?0:S.boost||0)+(S.syn||0));return m}
 ske(p,key,ctx){let v=0;for(const k in p.sk||{}){const s=SKILLS[k];if(s.e[key]===undefined)continue;if(s.w==='risp'&&!this.risp())continue;if(s.w==='late'&&!(ctx==='P'?this.lateP():this.late(this.half)))continue;if(s.on&&ctx!=='on')continue;v+=s.e[key]*p.sk[k];if(p.sk[k]&&ctx!=='q')this.fired.add(p.n+'|'+k)}return v}
 fldAt(pos){const b=this.def.bat.find(x=>x.pos===pos);if(pos==='P')return{p:this.pitcher,v:this.pitcher.st.fld,arm:55};if(!b)return{v:45,arm:45};const side=1-this.half,m=this.mod(b.p,side);const st=b.p.st;return{p:b.p,v:(st.fld??25)*m-(this.def.me?outPos(b.p,pos):0)+this.ske(b.p,'fld','q')+(this.buff['focus'+side]||0),arm:(st.arm??30)*m+this.ske(b.p,'arm','q')}}
 pitEff(){const p=this.pitcher,side=1-this.half,s=this.ps.get(p.id),m=this.mod(p,side);const cold=(s.cold||0)*Math.max(0,1-s.bf/3);const lim=8+(p.st.sta+hb(p,'sta')+sgE(p,'sta')*2+this.ske(p,'sta','q'))*1.28;const over=Math.max(0,s.n-lim);const tired=Math.max(.6,1-over*.0085);
  const c=this.def.bat.find(b=>b.pos==='C');const lead=c?this.ske(c.p,'lead','q'):0;const sh=this.buff['noise'+this.half]?10:0;let shake=0;for(const r of this.bs)if(r)shake+=this.ske(r,'shake','on')+(r.pers==='능구렁이'&&this.off.me&&S.pl.includes(r)?1.5:0);const vC=this.buff['cheer'+side]||0,vA=this.buff['calm'+side]||0,vP=this.buff['plan'+side]||0;if(vA)shake*=.4;
  const so=this.buff['soul'+side]||0;const mn=(this.risp()||this.lateP())?((p.st.men??50)-50)*.26:0;const rk=this.def.me&&p.pers==='악동'&&this.risp()?3:0;
  const F=k=>sgE(p,k);return{vel:hb(p,'vel')+p.st.vel*m*tired+F('vel')+this.ske(p,'vel','P')+so+rk+vC*.6-cold*3,ctl:-cold*12+hb(p,'ctl')+(this.bs.some(x=>x)?hb(p,'men')*.5:0)+vC*.6+vA+p.st.ctl*m*(tired*.7+.3*tired*tired)+this.ske(p,'ctl','P')+lead-sh-shake+(this.buff['visit'+side]||0)+rk+mn+F('ctl')+F('men')*.3,cmd:hb(p,'cmd')+vC*.6+vA*.4+vP+F('cmd')+(p.st.cmd??p.st.ctl)*m*tired+this.ske(p,'ctl','P')+lead-sh-shake*.6+mn+((p.aca??50)-50)*.08,brk:hb(p,'brk')+F('brk')+brkV(p)*m*tired+this.ske(p,'brk','P')+lead+so+rk+vP*.4,tired,lim,n:s.n}}
 batEff(){const p=this.batter.p,side=this.half,m=this.mod(p,side),g=k=>(p.st[k]??22);const ra=(this.buff['rally'+side]||0)-(this.buff['awe'+(1-side)]||0),sg=this.buff['sign'+side]||0,rk=this.off.me&&p.pers==='악동'&&this.risp()?3:0;
  const mn=(this.risp()||this.lateP())?(g('men')-50)*.24:0,iq=((p.aca??50)-50)*.05,cb=this.off.me&&this.lateP()&&capOn('brat')?3:0;const F=k=>sgE(p,k);return{con:hb(p,'con')+plE(this,'con')+F('con')+g('con')*m+this.ske(p,'con','B')+ra+sg+rk+mn+iq+cb,eye:hb(p,'eye')+plE(this,'eye')+F('eye')+g('eye')*m+iq*2,pow:hb(p,'pow')+plE(this,'pow')+F('pow')+g('pow')*m+this.ske(p,'pow','B')+ra+rk+cb,spd:hb(p,'spd')+plE(this,'spd')+F('spd')+g('spd')*m,men:g('men')*m+(this.risp()?2:0)}}
 useCard(i){const c=this.cards[i];if(!c||c.used)return null;const T=TACT[c.k],need=T.s==='off'?this.mi:1-this.mi;if(this.half!==need)return null;c.used=1;const lv=S.tac[c.k]||1,s=this.mi;
  if(c.k==='press')this.buff['press'+s]=.09+lv*.035;if(c.k==='sign')this.buff['sign'+s]=14+lv*5;if(c.k==='rally')this.buff['rally'+s]=6+lv*3;if(c.k==='noise')this.buff['noise'+s]=1;
  if(c.k==='visit'){this.buff['visit'+s]=6+lv*2;const q=this.ps.get(this.pitcher.id);q.n=Math.max(0,q.n-0);this.pitcher&&(q.ease=(q.ease||0)+10+lv*4)}if(c.k==='focus')this.buff['focus'+s]=14+lv*6;if(c.k==='soul'){this.buff['soul'+s]=7+lv*3;this.ps.get(this.pitcher.id).n+=8}
  return T}
 // 수비 위치: 한 번 정하면 그 공수 동안 이어진다. 병살 수비와 전진 수비는 조건이 사라지면 풀린다
 setShift(k){this.shift=k||'';this._sh=this.inn*2+this.half}
 sh_(){const k=this.shift;if(!k)return'';if(this._sh!==this.inn*2+this.half||k==='dp'&&(!this.bs[0]||this.outs>1)||k==='infield'&&(!this.bs[2]||this.outs>1)||k==='bunt'&&(!this.bs.some(Boolean)||this.outs>1)){this.shift='';return''}return k}
 // 실제로 선 자리(6.6). 감독이 고른 위치가 먼저고, 없으면 코치가 상황과 타자 성향에 맞춰 옮긴다(우리 팀은 S.shA가 0이면 늘 제자리)
 al_(){const k=this.sh_(),l=btS(this.batter.p,this.pitcher)==='좌',sd=t=>{const q=t==='oppo'?-1:1;return(l?q:-q)<0?'sL':'sR'};if(k==='std')return'';if(k==='pull'||k==='oppo')return sd(k);if(k)return k;if(this.def.me&&S.shA===0)return'';
  const b=this.batter.p,o=this.outs,d=Math.abs(this.sc[0]-this.sc[1]),t=sprOf(b);if(this.bs[2]&&o<2&&this.inn>=7&&d<=1)return'infield';if(o===0&&this.bs[0]&&!this.bs[2]&&this.inn>=7&&d<=1&&(b.st.pow??0)<62)return'bunt';if(this.bs[0]&&o<2)return'dp';
  if((t==='pull'||t==='oppo')&&(this.def.me||(this.op?.rating??60)>=50))return sd(t);return''}
 // 불펜: 몸을 푼 투수만 제 공을 던진다. 타자 세 명쯤 지나면 다 풀린다. 한 번에 두 명까지. 덜 풀고 올리면 처음 몇 타자 동안 제구와 구속이 떨어진다
 warm(p){const t=this.T[this.mi];t.wu=t.wu||{};t.wq=(t.wq||[]).filter(x=>x!==p.id);t.wq.push(p.id);if(t.wq.length>2)t.wq.shift();if(t.wu[p.id]===undefined)t.wu[p.id]=0;return 1}
 warmV(p){const t=this.T[this.mi];return p.sk?.quick?1:t.wu?.[p.id]??0}
 warming(){const t=this.T[this.mi];return(t.wq||[]).map(id=>t.pen.find(p=>p.id===id)).filter(Boolean)}
 // 수비 위치 맞바꾸기
 swapPos(a,b){if(!a||!b||a===b||a.pos==='P'||b.pos==='P'||a.pos==='DH'||b.pos==='DH')return 0;[a.pos,b.pos]=[b.pos,a.pos];this.logs.push({i:this.inn,h:this.half,x:`수비 위치 변경: ${a.p.n} ${POSN[a.pos]}, ${b.p.n} ${POSN[b.pos]}`,r:0});return 1}
 // 고유 전술: 지금 타석의 우리 타자(수비 때는 우리 투수)가 가진 것. 경기당 한 번
 utacOf(p){if(!p||!UTAC[p.pers])return null;const u=this.ut=this.ut||{};if(!u[p.id])u[p.id]={i:R()<(p.g>=3?.5:p.g===2?.2:0)?1:0,used:0};const off=this.off.me,T=UTAC[p.pers][u[p.id].i];return{k:T.k,n:T.n,d:T.d[off?0:1],hi:u[p.id].i,used:u[p.id].used,p}}
 utacNow(){const off=this.off.me,p=off?this.batter.p:this.def.me?this.pitcher:null;return p&&S.pl.includes(p)?this.utacOf(p):null}
 useUtac(){const t=this.utacNow();if(!t||t.used)return null;const s=this.mi,off=this.off.me,B=this.buff,add=(k,v)=>{B[k]=(B[k]||0)+v},rs=this.risp()?2:1;this.ut[t.p.id].used=1;
  const O={fight:()=>add('rally'+s,6),fight2:()=>add('rally'+s,11),flash:()=>add('sign'+s,24),zone:()=>add('rally'+s,13),guts:()=>add('rally'+s,5*rs),awe:()=>{B['noise'+this.half]=1;add('sign'+s,8)},party:()=>{add('rally'+s,5);this.chg=Math.min(100,(this.chg||0)+30)},roar:()=>{add('rally'+s,9);this.chg=100},luck:()=>{add('sign'+s,12);add('luck'+s,1)},mamul:()=>{add('press'+s,.34);B['mamul'+s]=1},spirit:()=>{add('sign'+s,10);add('rally'+s,5)},soul2:()=>add('rally'+s,12),read:()=>add('sign'+s,17),prec:()=>{add('rally'+s,7);add('sign'+s,8)},shake:()=>{B['noise'+this.half]=1;add('sign'+s,4)},shake2:()=>{B['noise'+this.half]=1;add('press'+s,.14);add('sign'+s,6)}};
  const D={fight:()=>{add('soul'+s,5);add('visit'+s,5)},fight2:()=>{add('soul'+s,8);add('visit'+s,9)},flash:()=>add('visit'+s,16),zone:()=>{add('soul'+s,9);add('visit'+s,12)},guts:()=>{add('soul'+s,5*rs);add('visit'+s,4*rs)},awe:()=>{add('soul'+s,10);add('visit'+s,10)},party:()=>{add('focus'+s,10);this.chg=Math.min(100,(this.chg||0)+30)},roar:()=>{add('focus'+s,18);this.chg=100},luck:()=>{add('dluck'+s,1);add('focus'+s,14)},mamul:()=>{add('soul'+s,7);add('visit'+s,7);add('awe'+s,11)},spirit:()=>add('soul'+s,8),soul2:()=>{add('soul'+s,13);this.ps.get(this.pitcher.id).n+=6},read:()=>add('calm'+s,10),prec:()=>{add('calm'+s,16);add('visit'+s,6)},shake:()=>add('awe'+s,8),shake2:()=>{add('awe'+s,12);add('focus'+s,8)}};
  (off?O:D)[t.k]();this.logs.push({i:this.inn,h:this.half,x:`고유 전술, ${t.p.n}의 ${t.n}`,r:0});return t}
 // 코치의 마운드 방문. 같은 이닝에 같은 투수에게 두 번째, 또는 한 경기 세 번째로 가면 그 투수는 물러난다. 같은 타자 때 두 번 갈 수 없다
 visitInfo(){const p=this.pitcher,v=(this.vis=this.vis||new Map()).get(p.id)||{g:0,i:0,k:'',b:null},k=this.inn+'|'+this.half,i=v.k===k?v.i:0,bat=this.batter.p.id+'|'+this.ps.get(p.id).bf,force=i>=1||v.g>=2;return{v,k,i,bat,force,g:v.g,ok:v.b!==bat&&(!force||this.canChange()),why:v.b===bat?'같은 타자 때 두 번 갈 수 없습니다':force&&!this.canChange()?'교체할 투수가 없습니다':''}}
 visitV(kind){const p=this.pitcher,up=['열혈','분위기메이커','성실','악동'].includes(p.pers),hot=this.risp()||this.lateP()?1.25:1,lv=1+(S.fac?.pen||0)*.03;const z=(kind==='cheer'?(up?1.35:.9):kind==='calm'?(up?.9:1.35):1.05)*hot*lv;return Math.round((kind==='cheer'?5:kind==='calm'?8:6)*z)}
 visit(kind,x){const I=this.visitInfo();if(!I.ok)return null;const s=1-this.half,p=this.pitcher,v=x??this.visitV(kind);this.vis.set(p.id,{g:I.g+1,i:I.i+1,k:I.k,b:I.bat});if(I.force)return{force:1};this.buff[kind+s]=v;const q=this.ps.get(p.id);q.ease=(q.ease||0)+(kind==='calm'?8:4);return{v}}
 // 상대 코치도 위기에 올라온다
 aiVisit(){if(this.def.me)return null;const q=this.ps.get(this.pitcher.id),I=this.visitInfo();if(!I.ok||I.force||I.i||!this.risp()||q.bf<3||R()>.28)return null;const k=pick(['cheer','calm','plan']);this.visit(k,6);return k}
 // 전령: 벤치 선수를 보내 분위기를 바꾼다. 한 경기 세 번, 한 선수는 한 번
 bench(){const on=new Set([...this.T[this.mi].bat.map(b=>b.p),this.T[this.mi].pit]);this.msg=this.msg||[];return S.pl.filter(p=>!on.has(p)&&!this.msg.includes(p.id)).sort((a,b)=>this.msgV(b)-this.msgV(a))}
 msgV(p){return 3+(p.st.men||40)*.055+(p.aca||50)*.025+(p.g===3?1.2:0)+(['분위기메이커','열혈','악동'].includes(p.pers)?1.6:0)+(S.cap&&S.cap.id===p.id?2.4:0)+bondLv()*.3}
 send(p){this.msg=this.msg||[];if(this.msg.length>=3||this.msg.includes(p.id))return null;const s=this.mi,off=this.half===s,v=this.msgV(p),big=R()<.18+((p.st.men||40)-45)*.004?1.6:1,x=v*big;this.msg.push(p.id);if(off){this.buff['sign'+s]=(this.buff['sign'+s]||0)+x;if(p.pers==='분위기메이커'||big>1)this.buff['rally'+s]=(this.buff['rally'+s]||0)+x*.4}else{this.buff['visit'+s]=(this.buff['visit'+s]||0)+x;const q=this.ps.get(this.pitcher.id);q.ease=(q.ease||0)+x*1.4}addXp(p,4);return{off,x:Math.round(x),big:big>1}}
 // 선수 교체: 대타, 대주자, 대수비. 한 번 빠진 선수는 돌아오지 못한다
 subs(){const t=this.T[this.mi],g=t.gone||[];return S.pl.filter(p=>canBat(p)&&!p.inj&&!ret3(p)&&!t.bat.some(b=>b.p===p)&&!t.used.includes(p)&&!g.includes(p))}
 // 수비 자리는 손해가 가장 적은 쪽으로 서로 바꿔 선다. 바뀐 사람 수를 돌려준다
 refit(bat){const F=bat.filter(b=>b.pos!=='P'&&b.pos!=='DH'),was=F.map(b=>b.pos);for(let k=0;k<4;k++){let best=null,bv=.5;for(const a of F)for(const b of F){if(a===b)continue;const v=outPos(a.p,a.pos)+outPos(b.p,b.pos)-outPos(a.p,b.pos)-outPos(b.p,a.pos);if(v>bv)bv=v,best=[a,b]}if(!best)break;const[a,b]=best;[a.pos,b.pos]=[b.pos,a.pos]}return F.filter((b,i)=>b.pos!==was[i]).length}
 // keep: 다른 야수의 자리는 건드리지 않는다(감독이 자리를 콕 집어 넣는 대수비)
 swap(slot,p,keep){const t=this.T[this.mi];if(!slot||slot.pos==='P'||!this.subs().includes(p))return null;const old=slot.p;(t.gone=t.gone||[]).push(old);slot.p=p;this.bs_.set(p.id,this.newB());t.pen=t.pen.filter(q=>q!==p);
  const i=this.bs.indexOf(old);if(i>=0&&this.off===t)this.bs[i]=p;
  if(!keep)this.refit(t.bat);
  this.logs.push({i:this.inn,h:this.half,x:`선수 교체: ${old.n} 대신 ${p.n}`,r:0});return old}
 // 상대 벤치(6.8): 7회 뒤 따라가는 쪽이거나 접전이면 대타와 대주자를 낸다
 aiSub(){const t=this.off;if(t.me||!t.bn||!t.bn.length||this.over||this.carry||this.inn<7)return null;const i=this.half,d=this.sc[i]-this.sc[1-i];if(d>1||d<-5)return null;const V=p=>(p.st.con??18)*.44+(p.st.pow??18)*.34+(p.st.eye??18)*.1;
  const put=(s,p,k)=>{const o=s.p;(t.gone=t.gone||[]).push(o);s.p=p;this.bs_.set(p.id,this.newB());t.bn=t.bn.filter(q=>q!==p);const j=this.bs.indexOf(o);if(j>=0)this.bs[j]=p;this.logs.push({i:this.inn,h:this.half,x:`상대 ${k}: ${o.n} 대신 ${p.n}`,r:0});return{k,p,o}};
  const r=t.bn.find(p=>(p.st.spd??0)>=62);if(r&&this.inn>=8&&this.outs<2&&d<=0&&d>=-1)for(const q of[1,0]){const x=this.bs[q],s=x&&t.bat.find(b=>b.p===x);if(s&&s.pos!=='P'&&s.pos!=='C'&&(r.st.spd-(x.st.spd??40))>=14&&R()<.55)return put(s,r,'대주자')}
  const b=this.batter,h=t.bn.find(p=>V(p)-V(b.p)>=2.5);if(h&&b.pos!=='P'&&(this.bs.some(Boolean)||this.inn>=9)&&R()<.5)return put(b,h,'대타');return null}
 // 비디오 판독으로 도루 판정이 뒤집힘: 타석 전 상태로 되돌린 뒤 반대 결과로 다시 치른다
 flipSteal(h,ev){const want=ev.res==='SB'?'CS':'SB';this.back(h);this.force_=want;const e=this.play(ev.ds?'dsteal':'steal','normal');this.force_=null;e.flip=1;return e}
 canSteal(){return this.bs[0]&&!this.bs[1]||this.bs[1]&&!this.bs[2]}
 // 더블스틸: 1·2루에서 두 주자가 함께 뛴다. 포수는 앞 주자를 잡으러 3루로 던진다
 dsOK(){return!!(this.bs[0]&&this.bs[1]&&!this.bs[2])}
 dsP(){const r=this.bs[1],c=this.fldAt('C');return cl(.665+((r.st.spd??25)-c.arm)*.0062+(50-(this.pitcher.st.vel??50))*.0012+this.ske(r,'sb','q')-this.ske(this.pitcher,'sbd','q')-.13,.10,.93)}
 // 1·3루 더블스틸(6.8): 1루 주자가 먼저 뛰어 송구를 끌어내고, 그사이 3루 주자가 홈으로 뛴다. 포수가 던지지 않으면 1루 주자만 2루에 간다
 d13(){return!!(this.bs[0]&&this.bs[2]&&!this.bs[1])}
 d13P(){const r=this.bs[2],q=this.bs[0],c=this.fldAt('SS');return cl(.56+((r.st.spd??25)-c.arm)*.0058+((q.st.spd??25)-50)*.0018+((r.aca??50)-50)*.0012+this.ske(r,'sb','q')*.6,.12,.88)}
 // 태그업: 깊은 외야 뜬공이면 2루 주자는 3루로, 1루 주자는 2루로 뛴다. 홈 송구가 나오는 희생플라이 때는 더 쉽게 간다. 송구가 먼저 오면 아웃
 tagUp(ev,O,f,ps,sf){if(!O.at)return 0;const arm=30.5+(f.arm-50)*.085,go=(r,bx,bz)=>cl(1/(1+Math.exp(-(.95+Math.hypot(O.at[0]-bx,O.at[1]-bz)/arm-3.42+((r.st.spd??30)-50)*.012+(sf?.45:0))/.17)),.02,.98);let n=0;
  const one=(i,bx,bz,th)=>{const r=this.bs[i];if(!r||this.bs[i+1]||this.outs>=3)return;const p=go(r,bx,bz);if(p<=th)return;this.bs[i]=null;n++;if(sf||R()<cl(p+.25,.62,.98)){this.bs[i+1]=r;ev.moves.push({p:r,f:i+1,t:i+2,tu:1});ev.txt+=` ${r.n}, 태그업으로 ${i+2}루까지`}else{this.outs++;ps.o++;ev.moves.push({p:r,f:i+1,t:i+2,tu:1,out:1});ev.tagout=1;ev.txt+=` 태그업한 ${r.n}, ${i+2}루에서 아웃!`}};
  one(1,-19.4,-19.4,.40);one(0,0,-38.8,.50);return n}
 // 유대(신뢰)가 깊은 선수는 작전을 더 잘 해낸다: 유대 80 이상 +4%p, 50 이상 +2%p
 trust(p){const v=p&&p.bd||0;return v>=80?.04:v>=50?.02:0}
 // 번트를 제대로 대는 확률(실제 판정에 쓰는 값). 전진 수비를 만나면 12%p 떨어진다
 buntP(posT){const b=this.batter.p,P=this.pitEff();return cl(.66+((b.st.con??22)-50)*.004+this.ske(b,'bunt','B')-(P.vel-50)*.002-(q=>q==='infield'?.12:q==='bunt'?.20:0)(posT??this.al_())+this.trust(b),.18,.95)}
 // 같은 사인을 몰아 쓰면 상대가 읽는다: 이번에 그 사인을 내면 읽힐 정도(0~0.7)
 readP(t,sd='o'){if(!t||t==='swing'||t==='normal'||t==='bunt')return 0;const hb=this.hab||{},k=sd+this.half+t;return cl(((hb[k]||0)+1-(t==='dp'||t==='infield'?9:4))*.09,0,.7)}
 stealP(){const i=this.bs[0]&&!this.bs[1]?0:1,r=this.bs[i],c=this.fldAt('C');return cl(.665+((r.st.spd??25)-c.arm)*.0062+(50-(this.pitcher.st.vel??50))*.0012+this.ske(r,'sb','q')-this.ske(this.pitcher,'sbd','q')-(i===1?.1:0)+this.trust(r)+(this.off.me&&S.pl.includes(r)?(r.pers==='능구렁이'?.04:0)+(capOn('fox')?.03:0):0),.12,.95)}
 change(p){if(this.def.me&&S.pl.includes(p)){const t=this.T[this.mi],w=t.wu?.[p.id]??0;this._cold=1-w;if(t.wq)t.wq=t.wq.filter(x=>x!==p.id)}else this._cold=0;const d=this.def;const i=d.pen.indexOf(p);if(i<0)return;const cy=this.carry;if(cy){const q=this.ps.get(d.pit.id);q.n+=cy.p.length-(cy.paidN||0);cy.paidN=cy.p.length}for(const k of['cheer','calm','plan'])this.buff[k+(1-this.half)]=0;d.pen.splice(i,1);d.pit=p;d.used.push(p);{const s=d.bat.find(b=>b.pos==='P');if(s){s.p=p;if(!this.bs_.has(p.id))this.bs_.set(p.id,this.newB())}}if(!this.ps.has(p.id))this.ps.set(p.id,this.newP());this.ps.get(p.id).cold=this._cold||0;this.buff['visit'+(1-this.half)]=0}
 // 규칙: 마운드에 오른 투수는 적어도 한 타자를 상대해야 한다
 canChange(){return this.def.pen.length>0&&this.ps.get(this.pitcher.id).bf>0}
 needChange(){if(!this.canChange())return false;const d=this.def,e=this.pitEff(),s=this.ps.get(d.pit.id);if(d.me&&S.cl!=null&&this.inn>=9&&d.pit.id!==S.cl&&d.pen.some(p=>p.id===S.cl)){const v=this.sc[this.mi]-this.sc[1-this.mi];if(v>0&&v<=3&&(s.n>=60||d.used.length>1))return true}return s.n>=102||d.pen.length&&(e.tired<.86||s.r>=5&&this.inn<=5||s.n>=95&&this.lateP())}
 bestPen(){const P_=this.def.pen;if(this.def.me&&(S.cl!=null||S.su?.length)){const d=this.sc[this.mi]-this.sc[1-this.mi],V=p=>pitOvr(p)-(p.fat||0)*.12,top=L=>[...L].sort((a,b)=>V(b)-V(a))[0],cl_=P_.find(p=>p.id===S.cl),su=P_.filter(p=>(S.su||[]).includes(p.id)),re=P_.filter(p=>p!==cl_&&!su.includes(p));if(cl_&&this.inn>=9&&d>=0&&d<=3)return cl_;if(su.length&&this.inn>=6&&d>=-2&&d<=4)return top(su);if(re.length)return top(re);return top(P_)}return[...this.def.pen].sort((a,b)=>pitOvr(b)-pitOvr(a))[this.lateP()||this.imp?0:Math.min(this.def.pen.length-1,1)]||this.def.pen[0]}
 aiTac(){ // [공격, 수비] 자동 작전
  const b=this.batter.p,o=this.outs,d=this.sc[this.half]-this.sc[1-this.half],bi_=this.off.bi,lt_=this.inn>=6,wk_=(b.st.con??30)*.6+(b.st.pow??30)*.4;let off='swing';
  if(this.dsOK()&&Math.abs(d)<=4&&o<2&&this.dsP()>.64&&R()<.22)off='dsteal';
  else if(this.d13()&&o>0&&Math.abs(d)<=3&&(q=>o===2?q>.46&&R()<.13:q>.66&&R()<.10)(this.d13P()))off='dsteal';
  else if(this.canSteal()&&Math.abs(d)<=5&&(q=>q>.64&&R()<(q-.55)*(this.bs[1]?.6:2.0)*(o===2?.8:1))(this.stealP()))off='steal';
  // 고교야구다운 작전: 무사 1루에서는 하위 타선과 2번이 번트를 자주 대고, 경기 후반 한 점 승부에서는 스퀴즈도 나온다
  else if(o===0&&this.bs[0]&&!this.bs[2]&&Math.abs(d)<=2&&(b.st.pow??0)<64&&(bi_===1||bi_>=5||lt_)&&R()<cl(.82-(wk_-45)*.010+(lt_?.06:0)-(d<-1?.20:0),.14,.90))off=(b.st.con??0)>55&&R()<.20?'slash':'bunt';
  else if(o===0&&this.bs[1]&&!this.bs[0]&&!this.bs[2]&&lt_&&Math.abs(d)<=1&&wk_<54&&R()<.38)off='bunt';
  else if(this.bs[2]&&o===1&&!(this.bs[0]&&this.bs[1])&&this.inn>=6&&Math.abs(d)<=1&&wk_<55&&R()<.15)off='squeeze';
  else if(this.bs[0]&&!this.bs[1]&&o===1&&(b.st.con??0)>58&&R()<.18)off='hnr';else if(this.al_()===(btS(b,this.pitcher)==='좌'?'sR':'sL')&&R()<(sprOf(b)==='pull'?.30:.45))off='push';else if(this.pitEff().tired<.9&&R()<.3)off='wait';
  let df='normal';if(this.bs[2]&&o<2&&this.inn>=7&&Math.abs(d)<=1)df='infield';else if(this.bs[0]&&o<2)df='dp';else if(!this.bs[0]&&this.risp()&&o===2&&(b.st.pow??0)>74&&this.inn>=6&&R()<.4)df='walk';else if(this.outs===2&&this.risp())df='tempt';
  return[off,df]}
 play(offT,defT){ // 한 타석(또는 도루) 진행 → 연출용 결과
  this.fired=new Set();const M=this,bt=this.batter,b=bt.p,pit=this.pitcher,ps=this.ps.get(pit.id),bst=this.bs_.get(b.id);const posT=defT==='dp'||defT==='infield'?defT:this.al_();
  if(ps.ease){ps.n=Math.max(0,ps.n-ps.ease*.6|0);ps.ease=0}
  const ev={bat:b,pit,bases0:[...this.bs],outs0:this.outs,runs:0,moves:[],half:this.half,inn:this.inn,pitches:[],kind:'pa',skills:[],al:defT==='dp'||defT==='infield'?defT:this.al_()};
  if(offT==='dsteal'&&this.dsOK()){const r=this.bs[1],q=this.bs[0],rs=this.bs_.get(r.id),qs=this.bs_.get(q.id),x_=R(),p_=this.dsP(),ok=this.force_?this.force_==='SB':x_<p_;ev.mgn=p_-x_;ev.close=Math.abs(ev.mgn)<.075&&!this.force_?1:0;this.ske(r,'sb');ev.kind='steal';ev.ds=1;ps.n+=1;
   if(ok){this.bs[2]=r;this.bs[1]=q;this.bs[0]=null;if(rs)rs.sb++;if(qs)qs.sb++;ev.moves.push({p:r,f:2,t:3},{p:q,f:1,t:2});ev.res='SB';ev.txt=`더블스틸 성공! ${r.n} 3루, ${q.n} 2루`}
   else{this.bs[1]=q;this.bs[0]=null;this.outs++;ps.o++;ev.moves.push({p:r,f:2,t:3,out:1},{p:q,f:1,t:2});ev.res='CS';ev.txt=`더블스틸 실패. ${r.n} 3루에서 아웃, ${q.n} 2루로`}
   return this.fin(ev,false)}
  if(offT==='dsteal'&&this.d13()){const r=this.bs[2],q=this.bs[0],rs=this.bs_.get(r.id),qs=this.bs_.get(q.id),p_=this.d13P();ev.kind='steal';ev.ds=1;ev.d13=1;ev.close=0;ps.n+=1;this.bs[0]=null;this.bs[1]=q;
   if(R()<.26){ev.hold=1;if(qs)qs.sb++;ev.moves.push({p:q,f:1,t:2});ev.res='SB';ev.txt=`포수가 3루 주자를 보느라 던지지 못합니다. ${q.n}, 2루까지`}
   else if(R()<p_){this.bs[2]=null;if(rs)rs.sb++;if(qs)qs.sb++;ev.moves.push({p:r,f:3,t:4},{p:q,f:1,t:2});this.run(r,ev);ps.r++;ev.res='SB';ev.txt=`1·3루 더블스틸! 송구를 끌어낸 사이 3루 주자 ${r.n}, 홈으로 들어옵니다`}
   else{this.bs[2]=null;this.outs++;ps.o++;ev.moves.push({p:r,f:3,t:4,out:1},{p:q,f:1,t:2});ev.res='CS';ev.txt=`1·3루 더블스틸 실패. 되돌아온 송구에 3루 주자 ${r.n} 홈에서 아웃`}
   return this.fin(ev,false)}
  if(offT==='steal'&&this.canSteal()){const i=this.bs[0]&&!this.bs[1]?0:1,r=this.bs[i],x_=R(),p_=this.stealP(),ok=this.force_?this.force_==='SB':x_<p_;ev.mgn=p_-x_;ev.close=Math.abs(ev.mgn)<.075&&!this.force_?1:0;this.ske(r,'sb');const rs=this.bs_.get(r.id);ev.kind='steal';ps.n+=1;
   if(ok){if(R()<.05){}this.bs[i+1]=r;this.bs[i]=null;if(rs)rs.sb++;ev.moves.push({p:r,f:i+1,t:i+2});ev.res='SB';ev.txt=`${r.n}, ${i+2}루 도루 성공!`}
   else{this.bs[i]=null;this.outs++;ps.o++;ev.moves.push({p:r,f:i+1,t:i+2,out:1});ev.res='CS';ev.txt=`${r.n}, 도루 실패 아웃`;if(i===0&&!this.bs[2]&&!this.force_&&p_-x_<-.12&&R()<.38){ev.rd=1;ev.close=0;ev.txt=`도루가 읽혔습니다. 1루와 2루 사이에서 협살, ${r.n} 아웃`}}
   return this.fin(ev,false)}
  const P=this.pitEff(),B=this.batEff();
  const press=(this.buff['press'+this.half]||0)+(this.buff['luck'+this.half]?.10:0)-(this.buff['dluck'+(1-this.half)]?.03:0);let errS=this.ske(b,'err','B');for(const r of this.bs)if(r)errS+=this.ske(r,'err','q')*.5;
  // 보크: 주자가 있을 때 투수의 반칙 동작. 모든 주자가 한 베이스씩 간다
  if(this.bs.some(Boolean)&&R()<.0028+(50-P.ctl)*.00005){for(let i=2;i>=0;i--){const r=this.bs[i];if(!r)continue;this.bs[i]=null;ev.moves.push({p:r,f:i+1,t:i+2});if(i===2)this.run(r,ev);else this.bs[i+1]=r}ev.kind='steal';ev.res='BK';ev.txt='보크! 주자들이 한 베이스씩 진루합니다';if(ev.runs)ps.r+=ev.runs;return this.fin(ev,false)}
  // 견제: 1루 주자가 너무 많이 나갔다가 걸린다. 견제가 빠지면 한 베이스를 더 준다
  if(this.bs[0]&&!this.bs[1]&&offT!=='bunt'&&offT!=='squeeze'){const r=this.bs[0],gr=((r.st.spd??40)-50)*.00006+(r.pers==='능구렁이'?-.0015:0)+(r.pers==='악동'?.002:0)-((r.aca??50)-50)*.00004,pk=cl(.0048+gr+this.ske(pit,'sbd','q')*.05,.001,.022);
   if(R()<pk){ev.kind='steal';ps.n+=1;if(R()<.16){this.bs[0]=null;this.bs[1]=r;ev.res='PE';ev.moves.push({p:r,f:1,t:2});this.E[1-this.half]++;const q=this.bs_.get(pit.id);if(q)q.e++;ev.txt=`견제구가 뒤로 빠졌습니다! ${jj(r.n,'이','가')} 2루까지 갑니다`}
    else if(!this.bs[2]&&R()<.42){ // 협살: 견제에 걸린 주자가 2루로 뛰다 몰린다. 발이 빠르고 판단이 좋으면 가끔 살아 나간다
     const es=R()<cl(.18+((r.st.spd??40)-50)*.004+((r.aca??50)-50)*.002-(this.fldAt('SS').v-50)*.004,.05,.36);this.bs[0]=null;ev.rd=1;
     if(es){this.bs[1]=r;ev.res='SB';ev.moves.push({p:r,f:1,t:2});const q=this.bs_.get(r.id);if(q)q.sb++;ev.txt=`견제에 걸린 ${r.n}, 협살을 뚫고 2루에서 살았습니다!`}
     else{this.outs++;ps.o++;ev.res='PK';ev.moves.push({p:r,f:1,t:1,out:1});ev.txt=`견제에 걸렸습니다! 1루와 2루 사이에서 협살, ${r.n} 아웃`}}
    else{this.bs[0]=null;this.outs++;ps.o++;ev.res='PK';ev.moves.push({p:r,f:1,t:1,out:1});ev.txt=`${pit.n}의 재빠른 견제! 1루 주자 ${r.n} 아웃`}return this.fin(ev,false)}}
  // 폭투
  let wild=this.bs.some(Boolean)?cl(.013+(50-P.ctl)*.0004,.004,.035)+(this.buff['noise'+this.half]?.03:0):0;for(const r of this.bs)if(r)wild+=this.ske(r,'wild','on');
  if(wild>0&&R()<wild){for(let i=2;i>=0;i--){const r=this.bs[i];if(!r)continue;this.bs[i]=null;ev.moves.push({p:r,f:i+1,t:i+2});if(i===2)this.run(r,ev);else this.bs[i+1]=r}ev.kind='steal';ev.res='WP';ev.pb=R()<cl(.32+(50-this.fldAt('C').v)*.006,.08,.6)?1:0;ev.txt=ev.pb?'포일! 포수가 공을 빠뜨려 주자들이 진루합니다':'폭투! 주자들이 한 베이스씩 진루합니다';ps.n++;if(ev.runs)ps.r+=ev.runs;return this.fin(ev,false)}
  // 타격 방해: 방망이가 포수 미트에 닿았다. 타자는 1루로 간다
  if(!offT?.startsWith('bunt')&&offT!=='squeeze'&&defT!=='walk'&&R()<.0009){ev.res='BB';ev.ci=1;ev.pitches=['S'];ps.n+=1;this.E[1-this.half]++;const cq=this.fldAt('C').p,q=cq&&this.bs_.get(cq.id);if(q)q.e++;this.walk(b,ev);ev.txt=`타격 방해! 방망이가 포수 미트에 닿았습니다. ${b.n} 1루로`;return this.fin(ev,true)}
  if(defT==='walk'){ev.res='IBB';ev.pitches=['B'];ps.n+=1;bst.bb++;ps.bb++;this.walk(b,ev);ev.txt=`${b.n}, 고의사구로 걸어나갑니다`;return this.fin(ev,true)}
  if(offT==='bunt'||offT==='squeeze'){const third=this.bs[2],pr=this.buntP(posT);ev.pitches=pick([['X'],['X'],['F','X'],['B','X']]);ps.n+=ev.pitches.length;ev.bunt=1;ev.fp=pick(['P','3B','1B','C']);const f=this.fldAt(ev.fp);
   const e=.03-(f.v-50)*.0006+errS*1.3+press*.8;const x=R();
   if(x<pr){if(R()<e){ev.res='E';this.E[1-this.half]++;ev.err=1;ev.txt=`번트 타구 처리 실책! 모두 세이프`;bst.ab++;this.adv(1,b,ev,ps,false);return this.fin(ev,true)}
    const hit=!this.outs&&R()<cl(.05+(B.spd-55)*.004+(b.sk?.bunt||0)*.05-(posT==='bunt'?.05:0),0,.35);
    if(hit){ev.res='1B';bst.ab++;bst.h++;ps.h++;this.H[this.half]++;this.adv(1,b,ev,ps,true);ev.txt=`${b.n}, 절묘한 번트 안타!`;return this.fin(ev,true)}
    ev.res='SAC';this.outs++;ps.o++;ev.moves.push({p:b,f:0,t:1,out:1});if(this.outs<3)this.push1(ev,ps,bst);ev.txt=third&&ev.runs?`스퀴즈 성공! ${b.n}의 번트로 득점`:`${b.n}, 희생번트 성공`;return this.fin(ev,true)}
   bst.ab++;this.outs++;ps.o++;
   if(x<pr+.5*(1-pr)&&this.bs[0]){const li=this.bs[2]?2:this.bs[1]?1:0,lr=this.bs[li];this.bs[li]=null;ev.moves.push({p:lr,f:li+1,t:li+2,out:1});for(let i=li-1;i>=0;i--){if(this.bs[i]){this.bs[i+1]=this.bs[i];ev.moves.push({p:this.bs[i],f:i+1,t:i+2});this.bs[i]=null}}this.bs[0]=b;ev.moves.push({p:b,f:0,t:1});ev.res='FC';ev.txt='번트 실패, 선행 주자가 잡혔습니다'}
   else{ev.res='PO';ev.moves.push({p:b,f:0,t:1,out:1,stay:1});ev.txt='번트가 떴습니다. 아웃'}
   return this.fin(ev,true)}
  const hnr=offT==='hnr'&&this.bs[0];
  // 페이크 번트 슬래시: 번트 자세로 내야를 끌어내고 짧게 친다. 자꾸 쓰면 속지 않는다
  const sl=offT==='slash'&&(this.bs[0]||this.bs[1])&&this.outs<2;if(sl){const n=this.buff_s=this.buff_s||[0,0];ev.slash=1;ev.bite=R()<cl(.60+(posT==='infield'?.18:0)+this.ske(b,'bunt','B')-n[this.half]*.22,.08,.85);n[this.half]++}
  const c=SIM.ctx(this,offT,defT);c.lk=this.off.me?this.look??null:null;c.am=this.def.me?this.aim??null:null;if(sl){c.sl=1;c.bite=ev.bite;c.ev-=10;c.con+=ev.bite?4:-2}
  if(!this.wd)this.wd=c.wd=windOf(this);
  // 같은 코스만 거듭 요구하면 타자가 노리고 들어온다
  if(c.am!=null){this.aimN=this.aimL===c.am?(this.aimN||0)+1:1;this.aimL=c.am;if(this.aimN>3&&R()<Math.min(.7,(this.aimN-3)*.16))c.lk=c.am}else if(this.def.me){this.aimL=null;this.aimN=0}
  // 같은 지시를 되풀이하면 상대가 읽는다: 몰아 쓸수록 이득이 줄고, 다른 지시를 섞으면 풀린다
  {const hb=this.hab=this.hab||{},rd=(t,sd)=>{for(const x in hb)if(x.startsWith(sd)&&x!==sd+t)hb[x]=Math.max(0,hb[x]-.5);if(!t||t==='swing'||t==='normal'||t==='bunt')return 0;const k=sd+t;hb[k]=(hb[k]||0)+1;return cl((hb[k]-(t==='dp'||t==='infield'?9:4))*.09,0,.7)},ro=rd(offT,'o'+this.half),rf=rd(defT,'d'+this.half);if(ro){c.guess=ro*.55;ev.read=ro>.5}if(rf){c.con+=9*rf;c.ev+=4*rf}}
  const cy=this.carry,cnt=cy?{b:Math.min(3,cy.p.filter(x=>x==='B').length),s:Math.min(2,cy.p.filter(x=>x==='S'||x==='F').length),n:cy.p.length,t:cy.pd?.at(-1)?.t,v:cy.pd?.at(-1)?.v}:null;
  const h=SIM.pa(c,cnt);this.look=null;bst.pa_=(bst.pa_||0)+1;ev.pitches=h.pit;ev.pd0=h.pd;ev.sim=1;ps.n+=h.pit.length;{const T_=this.tk=this.tk||{p:[],b:[]};h.pd.forEach((d,i)=>T_.p.push([pit.id,d.t,d.v,d.rpm,d.ivb,d.hb,d.lx,d.ly,h.pit[i],d.sw?1:0]))}ev.zc=h.c;ev.zz={c:h.c,hit:h.lk,aim:c.am!=null&&h.c===c.am};
  if(h.r==='K'){ev.res='K';bst.ab++;bst.k++;ps.k++;
   if((!this.bs[0]||this.outs===2)&&!hnr&&!h.look&&h.pd.at(-1).ly<-1&&R()<cl(.05+(50-this.fldAt('C').v)*.002,.01,.16)){ev.no=1;this.walk(b,ev,ps);ev.txt=`${b.n}, 삼진이지만 포수가 공을 뒤로 빠뜨렸습니다. 낫아웃으로 출루!`;return this.fin(ev,true)}
   ps.o++;this.outs++;ev.look=!!h.look;ev.moves.push({p:b,f:0,t:0,out:1,stay:1});ev.txt=`${b.n}, ${ev.look?'루킹':'헛스윙'} 삼진!`;
   if(hnr&&this.outs<3&&R()<.5){const r=this.bs[0];this.bs[0]=null;this.outs++;ps.o++;ev.moves.push({p:r,f:1,t:2,out:1});ev.txt+=' 주자까지 잡혀 더블아웃'}
   return this.fin(ev,true)}
  if(h.r!=='X'){ev.res=h.r;bst.bb++;ps.bb++;this.walk(b,ev,ps);ev.txt=h.r==='HBP'?`${b.n}, 몸에 맞는 공으로 출루`:`${b.n}, 볼넷으로 출루`;if(h.r==='HBP'){/* 헤드샷과 벤치클리어링: 사구 가운데 일부는 머리 쪽 공이고, 머리 쪽이거나 같은 팀이 또 맞으면 양 팀이 몰려나올 수 있다 */const X_=this.hbx=this.hbx||[0,0];X_[this.half]++;ev.head=R()<.12?1:0;ev.bc=R()<.05+(ev.head?.28:0)+(X_[this.half]>1?.15:0)?1:0;ev.txt=`${ev.head?'머리 쪽으로 향한 위험한 공! ':''}${b.n}, 몸에 맞는 공으로 출루${ev.bc?'. 벤치클리어링! 양 팀 선수들이 몰려나옵니다':''}`;if(ev.bc&&this.ty!=='prac')S.mor=cl(S.mor+3,0,100)}return this.fin(ev,true)}
  bst.ab++;if(this.live)ev.xba=SIM.xba(this,c,h);const O=SIM.field(this,c,h);ev.bt=O.bt;ev.dir=O.dir;ev.dist=Math.round(O.dist);ev.EV=Math.round(O.EV);ev.LA=Math.round(O.LA);ev.at=O.at;ev.rest=O.rest;ev.hang=O.hang;ev.tm=O.tm;ev.tg=O.tg;ev.rt=O.rt;this.tk.b.push([b.id,ev.EV,ev.LA,ev.dist,O.hr?4:O.hit?O.b:0,O.dir,pit.id]);ev.off=O.off;ev.fp=O.fp;ev.wall=O.wall;ev.fl=O.fl;ev.tc=O.tc;ev.mg=O.mg;ev.gem=O.gem&&!O.hit?1:0;this._O=O;
  if(O.hr){ev.res='HR';ev.bt='FB';bst.h++;bst.hr++;ps.h++;this.H[this.half]++;const on=this.bs.filter(Boolean).length;this.adv(4,b,ev,ps,true);ev.txt=on===3?`${b.n}, 만루 홈런!!`:`${b.n}, ${['솔로','투런','쓰리런'][on]} 홈런! 비거리 ${ev.dist}m`;return this.fin(ev,true)}
  const inf=!['LF','CF','RF'].includes(O.fp);
  const iff=inf&&!O.hit&&ev.bt==='FB'&&this.outs<2&&this.bs[0]&&this.bs[1];if(iff){this.outs++;ps.o++;ev.res='FO';ev.iff=1;ev.moves.push({p:b,f:0,t:1,out:1,stay:1});ev.txt=`인필드플라이 선언! ${b.n} 아웃, 주자는 제자리`;return this.fin(ev,true)}
  const f=O.f||this.fldAt(ev.fp);this.ske(f.p||{},'fld');
  if(O.hit){const n=O.b;ev.res=n+'B';ev.through=O.thr;ev.ifh=O.inf;bst.h++;ps.h++;this.H[this.half]++;this.adv(n,b,ev,ps,true,hnr);const z=Math.abs(ev.dir);ev.luck=n===1&&b.sk?.lucky&&O.EV<132?1:0;ev.txt=O.inf?`${b.n}, ${POSN[ev.fp]} 앞 내야 안타!`:`${b.n}, ${n===1?(({LF:'좌전',CF:'중전',RF:'우전'}[ev.fp]||'빗맞은')+' 안타'):n===2?(ev.wall?'담장을 맞히는 2루타':z>.6?`${ev.dir<0?'좌':'우'}익선상 2루타`:z>.18&&z<.48?`${ev.dir<0?'좌':'우'}중간을 가르는 2루타`:'외야를 넘기는 2루타'):'외야 깊숙한 3루타'}!`;if(ev.runs)ev.txt+=` ${ev.runs}타점`;if(ev.dash&&ev.runs)ev.txt+=`. ${ev.dash}, 빠른 발로 2루에서 홈까지!`;if(ev.hout){const fa=ev.asst&&this.fldAt(ev.asst);ev.txt+=fa&&fa.p&&fa.p.n?` 그러나 ${POSN[ev.asst]} ${fa.p.n}의 강한 송구에 주자는 홈에서 아웃! 보살`:' 그러나 주자는 홈에서 아웃!'}return this.fin(ev,true)}
  const pe=cl((ev.bt==='GB'?.068+Math.min(.05,(O.off||0)*.008)+Math.max(0,O.EV-140)*.0007:.011)-(f.v-50)*.0013+(ev.bt==='GB'?errS+press+(this.wear||0)*.03+this.wxE():(errS+press)*.35+this.wxE()*.4),.004,.45);
  if(R()<pe){ev.res='E';ev.err=1;ev.press=errS+press>.02;this.E[1-this.half]++;const fs=f.p&&this.bs_.get(f.p.id);if(fs)fs.e++;this.adv(1,b,ev,ps,false);ev.mamul=this.buff['mamul'+this.half]?1:0;ev.hop=ev.bt==='GB'&&!ev.mamul&&(this.wear||0)>.2&&R()<(this.wear||0)*1.2?1:0;ev.wet=!ev.hop&&!ev.mamul&&this.wxE()>0&&R()<.5?1:0;ev.txt=`${ev.hop?'파인 땅에 공이 튀었습니다. ':ev.wet?(this.wx.k==='snow'?'언 손에서 공이 빠졌습니다. ':'젖은 공이 손에서 미끄러졌습니다. '):''}${POSN[ev.fp]} 실책!${ev.mamul?' 구장의 마물이 깨어났습니다.':ev.press?' 압박이 통했습니다.':''} ${b.n} 출루`;return this.fin(ev,true)}
  // 전진 수비에서 3루 주자가 뛰면 홈에서 승부한다. 만루면 홈은 포스 상황이라 태그가 필요 없다
  if(ev.bt==='GB'&&posT==='infield'&&this.bs[2]&&this.outs<2&&!hnr&&ev.fp!=='C'&&O.at){const r=this.bs[2],fc=!!(this.bs[0]&&this.bs[1]),go=fc||R()<cl(.40+((r.st.spd??40)-50)*.006-((r.aca??50)-50)*.004+(offT==='contact'?.25:0),.10,.85);
   if(go){const D=Math.hypot(O.at[0],O.at[1]),th=O.tc+.70+D/(30.5+(f.arm-50)*.06)+(fc?0:.16)+Math.min(.3,(O.off||0)*.05),rn=3.30-((r.st.spd??40)-50)*.014+(fc?.05:0),x_=R(),q_=1/(1+Math.exp(-(rn-th)/.15));ev.close=Math.abs(q_-x_)<.06?1:0;ev.home=1;this.bs[2]=null;
    const on=this.bs[1],fr=this.bs[0];if(x_<q_){this.outs++;ps.o++;ev.moves.push({p:r,f:3,t:4,out:1})}else{ev.moves.push({p:r,f:3,t:4});this.run(r,ev);bst.rbi++;ps.r++}
    if(on&&fr){this.bs[2]=on;ev.moves.push({p:on,f:2,t:3});this.bs[1]=null}if(fr){this.bs[1]=fr;ev.moves.push({p:fr,f:1,t:2})}this.bs[0]=b;ev.moves.push({p:b,f:0,t:1});ev.res='FC';
    const who=`${POSN[ev.fp]}${f.p&&f.p.n?' '+jj(f.p.n,'이','가'):'가'}`;ev.txt=ev.runs?`${who} 홈으로 던졌지만 세이프! ${r.n} 득점, 타자도 1루에 삽니다`:`전진 수비 성공! ${who} 홈으로, 3루 주자 ${r.n} 아웃`;return this.fin(ev,true)}}
  this.outs++;ps.o++;
  if(ev.bt==='GB'){
   if(this.bs[0]&&this.outs<3&&!hnr&&R()<cl(1/(1+Math.exp(-(O.rt-(O.tc+.98+Math.min(.3,(O.off||0)*.045)+Math.hypot(O.at[0],O.at[1]+38.8)/28+.66+27.4/(30.5+(f.arm-50)*.05))+.02)/.22))-(sl?(ev.bite?.22:-.06):0)+(posT==='dp'?.06:0),.03,.92)){const r=this.bs[0];this.bs[0]=null;this.outs++;ps.o++;ev.moves.push({p:r,f:1,t:2,out:1},{p:b,f:0,t:1,out:1});ev.res='DP';if(this.outs===2&&ev.outs0===0&&this.bs[1]&&!this.bs[2]&&ev.fp==='3B'&&(ev.off||0)<2.6&&R()<.16){const r2=this.bs[1];this.bs[1]=null;this.outs++;ps.o++;ev.tp=1;ev.moves.unshift({p:r2,f:2,t:3,out:1});ev.txt='3루를 밟고, 2루로, 다시 1루로! 삼중살! 단숨에 이닝이 끝났습니다';return this.fin(ev,true)}if(this.outs<3)this.push1(ev,ps,null);ev.txt=`${POSN[ev.fp]} 앞 병살타`;return this.fin(ev,true)}
   if(this.bs[0]&&this.outs<3&&!hnr&&R()<.45){const r=this.bs[0];this.bs[0]=null;ev.moves.push({p:r,f:1,t:2,out:1});if(this.bs[2]){const h=this.bs[2];this.bs[2]=null;ev.moves.push({p:h,f:3,t:4});this.run(h,ev);bst.rbi++;ps.r++}if(this.bs[1]){this.bs[2]=this.bs[1];ev.moves.push({p:this.bs[1],f:2,t:3});this.bs[1]=null}this.bs[0]=b;ev.moves.push({p:b,f:0,t:1});ev.res='FC';ev.txt=`${POSN[ev.fp]} 땅볼, 선행 주자 아웃`;return this.fin(ev,true)}
   // 6.0 상황 판단: 주자 2루(1·3루는 비어 있음)에 타구가 3루수·유격수 앞이면 2루 주자는 뛰면 안 된다.
   // 학업이 높은 주자는 타구를 보고 멈추고, 낮은 주자는 3루로 뛰다 걸린다. 수비도 학업이 높을수록 뛰는 주자를 먼저 태그하고 1루까지 노린다
   if(this.outs<3&&this.bs[1]&&!this.bs[0]&&!this.bs[2]&&!hnr&&!ev.bunt&&(ev.fp==='3B'||ev.fp==='SS')){const r=this.bs[1],ra=r.aca??50,fa=f.p?(f.p.aca??50):50;
    if(R()<cl(.34-(ra-50)*.007,.05,.62)){if(R()<cl(.62+(fa-50)*.008,.25,.95)){this.bs[1]=null;ev.t3=1;
      if(R()<cl(.42+((f.arm??50)-50)*.004-((b.st.spd??50)+hb(b,'spd')-50)*.007,.12,.72)){this.outs++;ps.o++;ev.moves.push({p:r,f:2,t:3,out:1,t3:1},{p:b,f:0,t:1,out:1});ev.res='DP';ev.txt=`${POSN[ev.fp]}, 3루로 뛰던 주자를 먼저 태그하고 1루까지! 병살`}
      else{this.bs[0]=b;ev.moves.push({p:r,f:2,t:3,out:1,t3:1},{p:b,f:0,t:1});ev.res='FC';ev.txt=`${POSN[ev.fp]} 땅볼, 3루로 뛰던 2루 주자를 태그 아웃`}
      return this.fin(ev,true)}}
    else{ev.res='GO';ev.moves.push({p:b,f:0,t:1,out:1});ev.txt=`${b.n}, ${POSN[ev.fp]} 땅볼 아웃. 2루 주자는 타구를 보고 움직이지 않았습니다`;return this.fin(ev,true)}}
   ev.res='GO';ev.moves.push({p:b,f:0,t:1,out:1});
   if(this.outs<3){const h=this.bs[2];if(posT==='infield'&&h&&!this.bs[0]){ev.txt=`${POSN[ev.fp]} 땅볼 아웃, 3루 주자는 묶였습니다`;return this.fin(ev,true)}this.push1(ev,ps,bst)}
   {const far_=(ev.off||0)>3.4&&ev.fp!=='P'&&ev.fp!=='C'&&ev.fp!=='1B';if(far_)ev.gem=1;ev.txt=far_?`${b.n}의 깊은 타구, ${POSN[ev.fp]}${f.p&&f.p.n?' '+jj(f.p.n,'이','가'):'가'} 걷어내 1루로! 호수비${ev.runs?'. 그사이 3루 주자 득점':''}`:`${b.n}, ${POSN[ev.fp]} 땅볼 아웃${ev.runs?' 사이 3루 주자 득점':''}`}return this.fin(ev,true)}
  ev.res=ev.bt==='LD'?'LO':'FO';ev.moves.push({p:b,f:0,t:1,out:1,stay:ev.fp.length>1&&inf?1:0});
  if(!inf&&this.outs<3&&this.bs[2]&&R()<cl(1/(1+Math.exp(-(.95+Math.hypot(O.at[0],O.at[1])/(30.5+(f.arm-50)*.085)-3.42+((this.bs[2].st.spd??30)-50)*.012)/.17)),.03,.97)&&(ev.bt==='FB'||ev.dist>70)){const r=this.bs[2];this.bs[2]=null;ev.moves.push({p:r,f:3,t:4,tag:1});this.run(r,ev);bst.rbi++;bst.ab--;ps.r++;ev.res='SF';ev.txt=`${b.n}의 희생플라이! 3루 주자 득점`;this.tagUp(ev,O,f,ps,1);return this.fin(ev,true)}
  if(hnr&&this.outs<3&&ev.bt==='LD'&&R()<.5){const r=this.bs[0];this.bs[0]=null;this.outs++;ps.o++;ev.moves.push({p:r,f:1,t:1,out:1});ev.res='DP';ev.txt='직선타! 귀루하지 못한 주자까지 아웃';return this.fin(ev,true)}
  ev.txt=ev.gem?`${b.n}의 ${ev.bt==='LD'?'직선타':'타구'}, ${POSN[ev.fp]}${f.p&&f.p.n?' '+jj(f.p.n,'이','가'):'가'} 몸을 날려 잡아냅니다! 호수비`:`${b.n}, ${POSN[ev.fp]} ${ev.bt==='LD'?'직선타':'뜬공'} 아웃`;if(!inf&&this.outs<3&&ev.bt!=='LD')this.tagUp(ev,O,f,ps,0);return this.fin(ev,true)}
 pd(p,k,i){const ks=Object.keys(p.pt||{fb:0});const w=ks.map(q=>q==='fb'?1.5:Math.max(.2,1+p.pt[q]*.08));let x=R()*sum(w),t='fb';for(let j=0;j<ks.length;j++){x-=w[j];if(x<=0){t=ks[j];break}}const T=PT[t],f=p.fm||0,z=t==='fb'||t==='ts'||t==='si'||t==='ct',X=T.x*(T.x>0?[.8,1,1.3,1.15][f]:[.75,1,1.25,1.1][f])+(z?[.03,-.03,-.13,-.12][f]:f===2?.08:0),Y=t==='fb'?[-.14,-.07,.08,-.16][f]:T.y*(z?[.9,1,1.25,1.35][f]:[1.12,1,.7,.42][f]);return{t,n:T.n,f,v:Math.round(kmh(p.st.vel)-R()*4+T.v+(R()-.5)*3),x:X*(p.th==='좌'?-1:1),y:Y,q:t==='fb'?p.st.vel:p.st.brk+(p.pt[t]||0)}}
 seq(r,n){const o=[];let b=0,s=0;const mid=n=>{for(let i=0;i<n;i++){if(R()<.5&&b<3){b++;o.push('B')}else if(s<2){s++;o.push(R()<.5?'S':'F')}else if(b<3){b++;o.push('B')}else o.push('F')}};
  if(r==='K'){const e=ri(0,3);const a=shuf(['S','F',...Array(e).fill('B')]);return[...a,'K']}if(r==='BB'){const s_=ri(0,2);return[...shuf(['B','B','B',...Array(s_).fill('F')]),'B4']}mid(Math.max(0,n-2));return[...o,'X']}
 run(r,ev){ev.runs++;this.sc[this.half]++;const x=this.bs_.get(r.id);if(x)x.r++}
 walk(b,ev,ps){if(this.bs[0]){if(this.bs[1]){if(this.bs[2]){ev.moves.push({p:this.bs[2],f:3,t:4});this.run(this.bs[2],ev);this.bs_.get(b.id).rbi++;if(ps)ps.r++}ev.moves.push({p:this.bs[1],f:2,t:3});this.bs[2]=this.bs[1]}ev.moves.push({p:this.bs[0],f:1,t:2});this.bs[1]=this.bs[0]}this.bs[0]=b;ev.moves.push({p:b,f:0,t:1})}
 push1(ev,ps,bst){for(let i=2;i>=0;i--){const r=this.bs[i];if(!r)continue;if(i<2&&this.bs[i+1])continue;this.bs[i]=null;ev.moves.push({p:r,f:i+1,t:i+2});if(i===2){this.run(r,ev);ps.r++;if(bst)bst.rbi++}else this.bs[i+1]=r}}
 adv(n,b,ev,ps,hit,hnr){const O=this._O,sp_=r=>((r.st.spd??30)-50),go=(x,z,tr,k)=>{const r=this.bs[x?0:n===2?0:1];if(!hit||!O||!O.rest||O.inf||O.get===undefined)return hit?.1:.3;const f=this.fldAt(O.fp),tt=O.get+k+Math.hypot(O.rest[0]-x,O.rest[1]-z)/(30.5+(f.arm-50)*.085);return 1/(1+Math.exp(-(tt-(tr-sp_(r)*.032-(this.outs===2?.35:0)))/.32))};const nb=[null,null,null];for(let i=2;i>=0;i--){const r=this.bs[i];if(!r)continue;let t=i+1+n;if(n===1&&hit){if(i===1&&R()<go(0,0,7.15,1.15))t=4;if(i===0&&(hnr||R()<go(-19.4,-19.4,7.05,1.25))&&!nb[2])t=3}if(n===2&&i===0&&R()<go(0,0,11.2-(hnr?.7:0),1.9))t=4;
   // 두 베이스를 노리다 외야 송구에 홈에서 잡히기도 한다
   if(t===4&&hit&&!ev.hout&&(n===1&&i===1||n===2&&i===0)&&O&&O.rest&&!O.inf&&R()<cl(.05+(this.fldAt(O.fp).arm-50)*.0034-sp_(r)*.0016,.012,.27)){this.outs++;ps.o++;ev.hout=1;ev.asst=O.fp;ev.moves.push({p:r,f:i+1,t:4,out:1});continue}
   if(t===4&&hit&&n===1&&i===1&&(r.st.spd??30)>=66)ev.dash=r.n;
   if(t>=4){ev.moves.push({p:r,f:i+1,t:4});this.run(r,ev);if(hit)this.bs_.get(b.id).rbi++;ps.r++}else{while(nb[t-1])t--;nb[t-1]=r;if(t!==i+1)ev.moves.push({p:r,f:i+1,t})}}
  this.bs=nb;if(n>=4){this.run(b,ev);this.bs_.get(b.id).rbi++;ps.r++;ev.moves.push({p:b,f:0,t:4})}else{this.bs[n-1]=b;ev.moves.push({p:b,f:0,t:n})}}
 fin(ev,pa){const cy=this.carry;this.carry=null;if(cy&&pa&&ev.kind!=='steal'){const b=Math.min(3,cy.p.filter(x=>x==='B').length),s=Math.min(2,cy.p.filter(x=>x==='S'||x==='F').length),R_=ev.res,t=R_==='K'?[...Array(2-s).fill('S'),'K']:R_==='BB'?[...Array(3-b).fill('B'),'B4']:R_==='HBP'?['H']:R_==='IBB'?['B']:['X'];ev.pitches=ev.sim?[...cy.p,...ev.pitches]:[...cy.p,...t];ev.skip=cy.p.length;ev.cy=cy.pd;const q=this.ps.get(ev.pit.id);if(q)q.n+=cy.p.length-(cy.paidN||0)}
  {const q=this.ps.get(ev.pit.id);if(q){if(pa)q.bf++;if(q.n>105&&this.def.pen.length)q.n=105}}
  if(this.half===1&&this.inn>=9&&ev.res!=='HR'&&ev.runs>1&&this.sc[1]-ev.runs<=this.sc[0]&&this.sc[1]>this.sc[0]+1){const x=this.sc[1]-this.sc[0]-1;this.sc[1]-=x;ev.runs-=x;const q=this.ps.get(ev.pit.id);if(q)q.r-=x} // 끝내기는 결승점까지만 센다(홈런은 예외)
 ev.pd=ev.sim?[...(ev.cy||[]),...ev.pd0]:(ev.pitches.length?ev.pitches:['B']).map((k,i)=>ev.cy?.[i]||this.pd(ev.pit,k,i));if(!ev.sim&&ev.zc!=null&&ev.pd.length)ev.pd[ev.pd.length-1]={...ev.pd[ev.pd.length-1],zc:ev.zc};ev.outs=this.outs;ev.skills=[...this.fired].map(x=>{const[n,k]=x.split('|');return{n,k}});const L=this.line[this.half];L[this.inn-1]=(L[this.inn-1]||0)+ev.runs;ev.sc=[...this.sc];ev.who=this.off.me;
  // 기록: 연속 타자 홈런(백투백), 연타석 홈런, 사이클링 히트, 연속 안타, 4안타, 두 자릿수 탈삼진
  if(pa){const X=this.xr=this.xr||{t:[{run:0,hr:0},{run:0,hr:0}],b:{}},T=X.t[ev.half],B_=X.b[ev.bat.id]=X.b[ev.bat.id]||{h:{},lhr:0,cy:0,h4:0},r=ev.res,hit=/^([123]B|HR)$/.test(r),F=[],free=/^(BB|IBB|HBP|SAC|SF)$/.test(r);
   if(hit){T.run++;B_.h[r]=1;if(T.run>=4)F.push(['run',T.run]);if(!B_.cy&&B_.h['1B']&&B_.h['2B']&&B_.h['3B']&&B_.h.HR){B_.cy=1;F.push(['cycle',1])}const hs=this.bs_.get(ev.bat.id);if(hs&&hs.h>=4&&hs.h>B_.h4){B_.h4=hs.h;F.push(['h4',hs.h])}}else if(!free)T.run=0;
   if(r==='HR'){T.hr++;B_.lhr++;if(T.hr>=2)F.push(['b2b',T.hr]);if(B_.lhr>=2)F.push(['chr',B_.lhr])}else{T.hr=0;B_.lhr=0}
   if(r==='K'){const q=this.ps.get(ev.pit.id);if(q&&q.k>=10&&q.k%5===0&&q.kf!==q.k){q.kf=q.k;F.push(['k10',q.k])}}
   if(F.length)ev.feat=F}
  if(pa){const t=this.T[this.mi];if(t.wq)for(const id of t.wq)t.wu[id]=Math.min(1,(t.wu[id]||0)+.34)}
  // 파인 땅: 땅볼과 주루가 내야를 판다. 3회와 7회 뒤에 고르고, 5회 뒤 클리닝 타임에 말끔히 정리한다
  this.wear=Math.min(1,(this.wear||0)+(ev.bt==='GB'?.02:0)+(ev.kind==='steal'||ev.moves.length>1?.008:0));
  if(pa){this.off.bi=(this.off.bi+1)%9;this.buff['sign'+this.half]=0;this.buff['luck'+this.half]=0;this.buff['dluck'+(1-this.half)]=0}
  if(pa)(this.pa=this.pa||[[],[]])[this.half].push({id:b0_(ev),i:ev.inn,t:ab_(ev),r:ev.runs});
  ev.bases=[...this.bs];ev.endHalf=0;
  const walkoff=this.half===1&&this.inn>=9&&this.sc[1]>this.sc[0];
  if(walkoff){this.over=1;this.wo=1;ev.walkoff=1}
  else if(this.outs>=3||this.mercy()&&this.half===1&&this.sc[1]>this.sc[0]){ev.endHalf=1;this.next()}
  if(ev.slash)ev.txt=(ev.bite?'페이크 번트에 내야가 달려들었습니다! ':'페이크 번트 슬래시. ')+ev.txt;
  this.logs.push({i:ev.inn,h:ev.half,x:ev.txt,r:ev.runs});return ev}
 mercy(){const d=Math.abs(this.sc[0]-this.sc[1]);return this.inn>=5&&d>=10||this.inn>=7&&d>=7}
 next(){this.bs=[null,null,null];this.outs=0;for(const k in this.buff)this.buff[k]=0;this.shift='';if(this.half===1&&!this.over){if(this.inn===3||this.inn===7){this.wear=(this.wear||0)*.4;this.groom=1}else if(this.inn===5){this.wear=0;this.groom=2}}
  if(this.half===0){if((this.mercy()||this.inn>=9)&&this.sc[1]>this.sc[0]){this.over=1;return}this.half=1}
  else{if(this.mercy()||this.inn>=9&&this.sc[0]!==this.sc[1]||this.inn>=15){this.over=1;this.cold=this.inn<9;return}this.half=0;this.inn++}
  this.line[this.half][this.inn-1]=0;
  if(this.inn>=10){const t=this.off;this.bs[0]=t.bat[(t.bi+8)%9].p;this.bs[1]=t.bat[(t.bi+7)%9].p}}
 // 교체 계획(S.pp): 평소에 정해 둔 대타·대주자·대수비를 때에 맞춰 낸다. 켜 둔 경우에만 움직인다
 planSub(){const P=S.pp,t=this.T[this.mi];if(!P||!P.on||this.over||this.carry)return null;const d=this.sc[this.mi]-this.sc[1-this.mi],A=this.subs(),G=id=>A.find(p=>p.id===id);
  if(this.off===t){const r=P.pr!=null&&G(P.pr);if(r&&this.inn>=8&&d<=0&&d>=-1&&this.outs<2)for(const i of[1,0]){const x=this.bs[i],s=x&&t.bat.find(z=>z.p===x);if(s&&s.pos!=='P'&&s.pos!=='C'&&(r.st.spd??25)-(x.st.spd??25)>=12){const o=this.swap(s,r);if(o)return{k:'대주자',p:r,o}}}
   const b=this.batter;if(this.inn>=7&&d<=0&&d>=-4&&b.pos!=='P'&&(this.bs.some(Boolean)||this.outs===0||this.inn>=9)){const c=(P.ph||[]).map(G).find(Boolean);if(c&&batV(c)-batV(b.p)>=4){const o=this.swap(b,c);if(o)return{k:'대타',p:c,o}}}}
  else if(this.def===t&&this.inn>=8&&d>0&&d<=3){const c=P.df!=null&&G(P.df);if(c){let s=null,v=7;for(const x of t.bat){if(x.pos==='P'||x.pos==='DH')continue;const g=(c.st.fld??25)-outPos(c,x.pos)-(x.p.st.fld??25)+outPos(x.p,x.pos);if(g>v)v=g,s=x}if(s){const o=this.swap(s,c,1);if(o)return{k:'대수비',p:c,o}}}}
  return null}
 autoStep(){const mine=this.def.me;this.planSub();this.aiSub();this.aiVisit();if(this.needChange()&&this.def.pen.length)this.change(this.bestPen());const[a,b]=this.aiTac();return this.play(a,b)}
 ko(){return this.ty==='cup'||this.ty==='kj'}
 result(){const m=this.mi,win=this.sc[m]>this.sc[1-m],d=this.sc[0]===this.sc[1];return{win:win||d&&this.ko()&&(this.tb_=this.tb_??R())<.5,draw:d&&!this.ko(),me:this.sc[m],op:this.sc[1-m]}}
}
// 경기가 끝난 뒤의 투수 기록: 혼자 끝까지 던졌으면 완투, 무실점이면 완봉, 안타가 없으면 노히트노런, 아무도 못 나갔으면 퍼펙트
function gameFeats(m){const F=[];for(const i of[0,1]){const t=m.T[i];if(!t.used||t.used.length!==1||m.inn<5)continue;const p=t.used[0],h=m.H[1-i],r=m.sc[1-i],win=m.sc[i]>r,on=(m.pa?.[1-i]||[]).some(x=>/4구|고4|사구|실|낫아웃|야선|타방/.test(x.t));F.push({i,p,k:!h&&!r&&!on&&!m.E[i]&&m.inn>=7?'perfect':!h&&!r&&m.inn>=7?'nohit':!r&&win?'shutout':'cg',win})}return F}
// 팀 조합: 선발 아홉 명의 공통점이 모이면 경기 능력이 오른다. 하나에 1%, 셋까지
const SYN=[['gr','동급생','같은 학년',5],['home','동네 친구','같은 동네',3],['left','왼손 타선','왼손 타자',4],['batt','찰떡 배터리','유대 40 투수·포수',2],['one','한마음','유대 40 이상',5]];
function synL(){checkLineup();const L=S.lineup.map(x=>S.pl.find(p=>p.id===x.id)).filter(Boolean),mx=f=>{const c={};for(const p of L){const k=f(p);c[k]=(c[k]||0)+1}return Math.max(0,...Object.values(c))},A=S.pl.filter(isP).sort((a,b)=>pitOvr(b)-pitOvr(a))[0],C=S.pl.find(p=>p.id===S.lineup.find(x=>x.pos==='C')?.id),v={gr:mx(p=>p.g),home:mx(p=>p.from),left:L.filter(p=>p.bt!=='우').length,batt:[A,C].filter(p=>p&&(p.bd||0)>=40).length,one:L.filter(p=>(p.bd||0)>=40).length};return SYN.map(([k,n,d,q])=>({k,n,d,q,v:Math.min(q,v[k]),ok:v[k]>=q}))}
const synM=()=>Math.min(3,synL().filter(x=>x.ok).length)*.01;
// 라이벌: 첫 리그에서 가장 강한 학교 하나와 끝까지 맞붙는다
function rival(){const ok=S.rv&&S.rv.id!==S.sid&&SCHOOLS[S.rv.id];if(!ok){const L=(S.lg?.tb||[]).map(x=>x.id).filter(i=>i!==S.sid&&SCHOOLS[i]).sort((a,b)=>S.rt[b]-S.rt[a]);if(!L.length)return null;const r=seeded('rv'+L[0]+S.sname);S.rv={id:L[0],w:0,l:0,s:0,ace:{n:'강태백 서이준 윤도하 백승현 차은강 임시후'.split(' ')[Math.floor(r()*6)],face:Math.floor(r()*24),pos:'P'}}}return S.rv}
const rvIs=m=>!!S.rv&&m.op?.id===S.rv.id;
// 첫 해 주말리그의 상대는 조금 약하게 시작한다. 로비의 전력 숫자와 경기 준비 화면이 같은 값을 쓰게 한곳에 둔다
const opRt=(id,ty)=>S.rt[id]-(S.year===2027&&ty==='lg'?Math.max(0,4-S.t*.18):0);
function mkMatch(f){rival();S.syn=synM();let op;if(f.team)op=f.team;else{const s=SCHOOLS[f.op];op={id:s.id,n:s.n,rating:opRt(s.id,f.ty),col:UNICOL[(s.id*3+1)%10]}}
 if(op.col===S.col)op={...op,col:'#3c4250'};
 return new Match({...f,op,home:R()<.5,imp:f.ty==='cup'||f.ty==='kj',day:f.day??S.t*10+5,wx:f.wx||wxOf(f)})}
// 날씨: 경기 날짜로 정해진다(같은 경기는 다시 만들어도 같다). 6~8월은 비가 잦고 12~2월은 눈이 온다. lv는 세기(0~1)
function wxOf(f){const t=S.t,mo=(2+Math.floor(t/3))%12+1,d=f.day??t*10+5;let h=2166136261;for(const c of S.year+'|'+d+'|'+(f.name||f.ty||''))h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const r=h/4294967296,r2=((Math.imul(h,1664525)+1013904223)>>>0)/4294967296,win=mo===12||mo<=2,rp=mo===7?.30:mo===6||mo===8?.20:mo===9?.14:.10;if(f.ty==='prac'&&r<.5)return{k:'sun',lv:0};if(win)return r<.22?{k:'snow',lv:+(.4+.6*r2).toFixed(2)}:r<.5?{k:'cloud',lv:.6}:{k:'sun',lv:0};return r<rp?{k:'rain',lv:+(.35+.65*r2).toFixed(2)}:r<rp+.22?{k:'cloud',lv:.6}:{k:'sun',lv:0}}
const WXN={sun:'맑음',cloud:'흐림',rain:'비',snow:'눈'};
// 수상. 공식 경기 기록(p.of)과 대회 기록(p.cu)은 연습경기를 빼고 따로 쌓는다
const recs=(m,p)=>m.ty==='prac'?[p.sc,p.cr]:[p.sc,p.cr,p.of=p.of||seasonOf(),...(m.ty==='cup'?[p.cu=p.cu||seasonOf()]:[])];
const batS=o=>o.h*1.2+o.hr*2.5+o.rbi*.9+o.sb*.5+o.bb*.4,pitS=o=>o.ip*.32+o.pk*.35-o.er*.9+o.w*1.5;
function giveAw(p,n,big,t){(p.aws=p.aws||[]).push({y:S.year,n,big:big?1:0});p.aw=cl(p.aw+(big?30:12),0,100);addXp(p,big?40:15);fameUp(big?3:.8);S.mor=cl(S.mor+(big?5:2),0,100);(S.aws=S.aws||[]).unshift({y:S.year,n,p:p.n,g:p.g,face:p.face,t,big:big?1:0});S.aws.length=Math.min(S.aws.length,60);logIt(`${p.n}, ${n} 수상`);return{p,n,t,big}}
function cupAwards(ch,ru){const L=S.pl.filter(p=>p.cu),c=CUPS[S.tour.id].n,O=[],by=(f,k)=>L.filter(f).sort((a,b)=>k(b.cu)-k(a.cu)),B=by(p=>p.cu.ab>=6,batS),P=by(p=>p.cu.ip>=9,pitS),bt=o=>`타율 ${(o.h/Math.max(1,o.ab)).toFixed(3).replace(/^0/,'')} ${o.hr?o.hr+'홈런 ':''}${o.rbi}타점`,pt=o=>`${Math.floor(o.ip/3)}이닝 ${o.er}실점 ${o.pk}탈삼진`,G=(p,n,t,b)=>O.push(giveAw(p,`${c} ${n}`,b,t));
 if(ch){const pm=P[0]&&(!B[0]||pitS(P[0].cu)>batS(B[0].cu)*.95),mv=pm?P[0]:B[0];if(mv)G(mv,'최우수선수상',pm?pt(mv.cu):bt(mv.cu),1);const gp=P.find(p=>p!==mv);if(gp)G(gp,'우수투수상',pt(gp.cu));const sb=B.find(p=>p!==mv);if(sb)G(sb,'수훈상',bt(sb.cu))}
 else if(ru){const x=P[0]&&(!B[0]||pitS(P[0].cu)>batS(B[0].cu))?P[0]:B[0];if(x)G(x,'감투상',x===P[0]?pt(x.cu):bt(x.cu))}
 const rd=S.tour.rd.length,lead=(k,n,rv,u)=>{const x=[...L].sort((a,b)=>b.cu[k]-a.cu[k])[0];if(x&&x.cu[k]>=rv)G(x,n,x.cu[k]+u)};lead('h','최다안타상',ri(7,10),'안타');lead('rbi','최다타점상',ri(7,10),'타점');lead('hr','최다홈런상',ri(2,4),'홈런');lead('sb','최다도루상',ri(4,7),'도루');
 {const x=L.filter(p=>p.cu.ab+p.cu.bb>=rd*3&&p.cu.ab>=9).sort((a,b)=>b.cu.h/b.cu.ab-a.cu.h/a.cu.ab)[0];if(x&&x.cu.h/x.cu.ab>=.46+R()*.10)G(x,'타격상',bt(x.cu))}
 return O}
// 한 해의 개인상. 이영민 타격상: 공식전 15경기 60타석 이상 타자 가운데 타율 1위. 고교 최동원상: 후보 기준을 하나라도 넘긴 투수를 투표로 뽑는다
function yearAwards(){const f3=x=>x.toFixed(3).replace(/^0/,''),rv=()=>{const a=SCHOOLS.filter(q=>q&&q.id!==S.sid).map(q=>[q,Math.exp((S.rt[q.id]-60)/7)]);let x=R()*sum(a.map(q=>q[1]));for(const q of a){x-=q[1];if(x<=0)return q[0]}return a[0][0]},O=[];
 {const Q=S.pl.filter(p=>p.of&&p.of.g>=15&&p.of.ab+p.of.bb>=60).sort((a,b)=>b.of.h/b.of.ab-a.of.h/a.of.ab),x=Q[0],o=x?.of,t=YM_A+Math.abs(gauss())*YM_B,me=x&&o.h/o.ab>=t,q=rv();O.push({n:'이영민 타격상',d:'공식전 15경기 60타석 이상 타자 중 타율 1위',me:me?giveAw(x,'이영민 타격상',1,`타율 ${f3(o.h/o.ab)}, ${o.g}경기 ${o.ab+o.bb}타석`):null,ot:me?null:{n:mkName(),s:q.n,t:`타율 ${f3(t)}`},near:x&&!me?`우리 팀 1위 ${x.n} ${f3(o.h/o.ab)}`:x?'':'우리 팀에는 15경기 60타석을 채운 타자가 없었습니다'})}
 {const C=S.pl.filter(p=>p.of&&p.of.ip>=60).filter(p=>{const o=p.of;return o.g>=15||o.ip>=150||o.w>=4||o.er*27/o.ip<=2.6||o.pk>=55}).sort((a,b)=>pitS(b.of)-pitS(a.of)),x=C[0],me=x&&pitS(x.of)>=CD_A+Math.abs(gauss())*CD_B,q=rv(),o=x?.of;O.push({n:'고교 최동원상',d:'한 해 최고의 고교 투수. 스카우트 투표로 선정',me:me?giveAw(x,'고교 최동원상',1,`${Math.floor(o.ip/3)}이닝 평균자책 ${(o.er*27/o.ip).toFixed(2)} ${o.pk}탈삼진 ${o.w}승`):null,ot:me?null:{n:mkName(),s:q.n,t:`${ri(52,82)}이닝 평균자책 ${(1+R()*1.1).toFixed(2)} ${ri(62,110)}탈삼진`},near:x&&!me?`우리 팀 후보 ${x.n} ${Math.floor(o.ip/3)}이닝 ${(o.er*27/o.ip).toFixed(2)}`:x?'':'우리 팀에는 후보 기준을 넘긴 투수가 없었습니다'})}
 return O}
const YM_A=.445,YM_B=.03,CD_A=120,CD_B=40;
function settle(m){ // 경기 종료 후 경험·기록·보상
 if((S.rot||[]).some(x=>x!=null))S.starter=null; // 선발 순번을 정해 두었으면 다음 경기는 순번대로
 const r=m.result(),me=m.T[m.mi],rep={r,xp:[],items:[],mvp:null,er:{}};S.boost=0;if(rvIs(m)&&!r.draw){S.rv[r.win?'w':'l']++;const o=m.ty!=='prac';if(r.win){S.mor=cl(S.mor+(o?6:2),0,100);if(o)fameUp(1);rep.up=[...(rep.up||[]),`라이벌전 승리! ${S.rv.w}승 ${S.rv.l}패`]}}for(const b of[...me.bat,...(me.gone||[]).map(p=>({p}))])if(m.bs_.get(b.p.id)?.e)rep.er[b.p.id]=1;const _0=0,mul=(m.xpm||1)*(m.imp?1.35:1)*(mk('xp')?1.2+bondLv()*.02:1);
 let bestV=-9;
 for(const b of[...me.bat,...(me.gone||[]).map(p=>({p}))]){const s=m.bs_.get(b.p.id),p=b.p;const perf=s.h*1.2+s.hr*2.2+s.rbi*.7+s.bb*.5+s.sb*.6-s.k*.25-s.e*.6;const x=(5+perf)*mul;addXp(p,x);p.fat=cl(p.fat+(p.two&&me.used.includes(p)?(p.sk.twoway?3:6):7),0,100);
  const ks=shuf(p.two?BK:keys(p)).slice(0,2);const g={};for(const k of ks)g[k]=growth(p,k,(.35+Math.max(0,perf)*.13)*mul);
  for(const o of recs(m,p)){o.g++;for(const k of['ab','h','hr','rbi','bb','k','sb'])o[k]+=s[k]}
  if(perf>1.8)p.cond=cl(p.cond+(R()<.4?1:0),1,5);if(perf>bestV)bestV=perf,rep.mvp={p,t:`${s.ab}타수 ${s.h}안타${s.hr?` ${s.hr}홈런`:''}${s.rbi?` ${s.rbi}타점`:''}`};rep.xp.push({p,x,g})}
 me.used.forEach((p,i)=>{const s=m.ps.get(p.id);if(!s||(!s.o&&!s.n))return;const perf=s.o*.32+s.k*.35-s.r*.7-s.bb*.2;const x=(4+Math.min(s.o,27)*.35+Math.max(-2,perf)*.6)*mul;addXp(p,x);const g={};for(const k of shuf(PK).slice(0,2))g[k]=growth(p,k,(.4+Math.max(0,perf)*.1)*mul);
  p.fat=cl(p.fat+s.n*.33,0,100);p.rest=(m.day||0)+(s.n>90?5:s.n>75?4:s.n>60?3:s.n>45?2:1);
  for(const o of recs(m,p)){if(!p.two)o.g++;o.ip+=s.o;o.er+=s.r;o.pk+=s.k;o.pit+=s.n}if(i===0&&!r.draw)for(const o of recs(m,p))o[r.win?'w':'l']++;
  if(perf>bestV)bestV=perf,rep.mvp={p,t:`${Math.floor(s.o/3)}${s.o%3?` ${s.o%3}/3`:''}이닝 ${s.r}실점 ${s.k}탈삼진`};const ex=rep.xp.find(z=>z.p===p);if(ex){ex.x+=x;Object.assign(ex.g,g)}else rep.xp.push({p,x,g})});
 rep.up=[...rep.xp.map(x=>fanUp(x.p,x.x/7,m.imp)).filter(Boolean),...glCheck()];
 if(m.ty!=='prac')S.lose=r.win||r.draw?0:(S.lose||0)+1;
 if(r.win)S.stats.w++;else if(r.draw)S.stats.d++;else S.stats.l++;
 const df=m.op.rating-teamRating();
 if(r.win){S.mor=cl(S.mor+4+(df>5?3:0),0,100);fameUp((m.ty==='prac'?.12:.4)+(df>5?.5:0));if(m.ty!=='prac')S.money+=15}else if(!r.draw)S.mor=cl(S.mor-(df>5?1.5:3.5)*(capOn('fire')?.5:1),0,100);
 if(m.ty==='lg'){const L=S.lg,row=L.tb[0],o=L.tb.find(x=>x.id===m.op.id);row.rs+=r.me;row.ra+=r.op;o.rs+=r.op;o.ra+=r.me;if(r.draw)row.d++,o.d++;else if(r.win)row.w++,o.l++;else row.l++,o.w++;
  const oth=L.op.filter(i=>i!==m.op.id);const sh=shuf(oth);for(let i=0;i+1<sh.length;i+=2){const w=aiWin(sh[i],sh[i+1])?0:1,x=ri(2,9),y=ri(0,x-1),A=L.tb.find(t=>t.id===sh[i+w]),B=L.tb.find(t=>t.id===sh[i+1-w]);A.w++;B.l++;A.rs+=x;A.ra+=y;B.rs+=y;B.ra+=x}
  L.n++;if(L.n===6){L.done=1;S.ranks[L.h]=sortTb(L).findIndex(x=>x.id===S.sid)+1;rep.rank=S.ranks[L.h];if(rep.rank<=4)S.rd4=(S.rd4||0)+1;if(rep.rank===1){fameUp(3);S.money+=80}logIt(`${L.name} ${L.h?'후반기':'전반기'} ${rep.rank}위`)}}
 if(m.ty==='cup'){S.tour.myEnd=r.win?null:RDN(m.rd);cupRound(r);if(r.win)fameUp(.5);if(r.win&&S.tour.alive.length>1)queueCup();else{S.q=[];S.tour.out=1;while(S.tour.alive.length>1)cupRound(null);cupEnd();rep.cupDone=1;rep.champ=S.tour.champ===S.sid;rep.awards=S.tour.id==='dragonq'?[]:cupAwards(rep.champ,S.tour.myEnd==='결승')}}else S.q.shift();
 if(m.ty==='kj')rep.kj=kjSettle(r,m,rep);
 if(r.win&&R()<(m.imp?.55:.3)){rep.skc=pick(Object.keys(SKILLS));S.skc.push(rep.skc)}
 if(r.win&&R()<.22){const k=pick(Object.keys(TACT));S.tac[k]=Math.min(3,(S.tac[k]||0)+1);rep.tac=k}
 rep.pln=planRep(m);if(rep.pln&&rep.pln.ok){S.eye=(S.eye||0)+1;S.mor=cl(S.mor+2,0,100)}rep.aw=S.pl.filter(p=>p.aw>=100);S.last=null;return rep}
const teamRating=()=>{checkLineup();const b=S.lineup.map(x=>ovr(S.pl.find(p=>p.id===x.id)));const p=S.pl.filter(isP).map(pitOvr).sort((a,b)=>b-a).slice(0,3);return sum(b)/9*.55+sum(p)/Math.max(1,p.length)*.45};
const sortTb=L=>[...L.tb].sort((a,b)=>b.w-a.w||a.l-b.l||(b.rs-b.ra)-(a.rs-a.ra));

/* ---------- 연습경기 ---------- */
function practiceList(){const base=teamRating();const sch=SCHOOLS.filter(s=>s&&s.id!==S.sid);const near=(rival()&&SCHOOLS[S.rv.id])||pick(sch.filter(s=>REGIONS[s.r].b===REGIONS[S.region].b).concat(sch.slice(0,1)));const top=pick([...sch].filter(s=>s.id!==near.id).sort((a,b)=>S.rt[b.id]-S.rt[a.id]).slice(0,12));
 return[{k:'near',l:S.rv?.id===near.id?'라이벌':'인근 고교',op:near.id,cost:10,fame:0,xpm:.9,n:near.n,rating:S.rt[near.id]},{k:'top',l:'전국 강호',op:top.id,cost:40,fame:10,xpm:1.2,n:top.n,rating:S.rt[top.id]},
 {k:'univ',l:'대학팀',cost:60,fame:20,xpm:1.55,n:pick(UNIV),rating:70+gauss()*2},{k:'pro',l:'프로 3군',cost:100,fame:40,xpm:2,n:pick(KBO).split(' ')[0]+' 3군',rating:77+gauss()*2}]
 .map(x=>({...x,team:x.op===undefined?{n:x.n,rating:x.rating,col:x.k==='pro'?'#222630':'#5b2a86',tag:x.k}:undefined}))}

/* ---------- 스카우트 ---------- */
// 6.6: '흰공의 기적'처럼 지역을 고르고, 그 지역 유망주 한 명을 골라, 정해진 횟수만 찾아간다. 기본 세 번, 명성이 60을 넘으면 네 번
// S.scout 만난 유망주 전체(c.r 지역 번호), S.sct={y,n 기회,u 쓴 횟수,g 명단을 만든 지역}
const RGT=['A','P','B','P','B','D','B','A','A','P','D','S','S','P','B','S'],RGN=[6,5,5,5,5,4,4,3,6,4,4,5,4,5,5,4],
 RGTX={A:['고른 지역','포지션이 고르게 나온다'],P:['투수 산지','투수가 많고 공이 좋다'],B:['거포 산지','힘 있는 타자가 많다'],D:['수비 명문','수비와 어깨가 좋은 선수가 많다'],S:['준족의 고장','발 빠른 선수가 많다']};
const scMax=()=>S.fame>=60?4:3,scLeft=()=>S.sct?Math.max(0,S.sct.n-S.sct.u):0;
// 갈 수 있는 지역: 우리 권역은 늘, 명성 35부터 이웃 권역, 55부터 전국. 전설의 소문이 난 곳은 언제나
const scOpen=r=>{const b=REGIONS[S.region].b,c=REGIONS[r].b;return c===b||S.fame>=55||S.fame>=35&&(BLOC_NEAR[b]===c||BLOC_NEAR[c]===b)||(S.scout||[]).some(x=>x.leg!=null&&x.r===r)};
function mkScout(){S.scout=[];S.signed=[];S.sct={y:S.year,n:scMax(),u:0,g:{}};S.rumor=null;if(S.tip!=null||R()<cl(.10+S.fame*.0045,.10,.5))addHeir()}
// 지역에 처음 가면 그 지역 명단이 만들어진다. 지역마다 한 명은 눈에 띄는 유망주다
const SCB={P:['sta','ctl','vel','brk'],B:['pow','con'],D:['fld','arm'],S:['spd','fld']};
function scGo(r){if(!S.sct)S.sct={y:S.year,n:scMax(),u:0,g:{}};if(S.sct.g[r])return;S.sct.g[r]=1;const loc=REGIONS[r].b===REGIONS[S.region].b,T_=RGT[r],lvs=S.fame+(rdI()>=4?10:0),nd=scNeed().filter(x=>x.nd>0).map(x=>x.k);
 for(let i=0;i<RGN[r];i++){const pos=T_==='P'?(R()<.62?'P':undefined):T_==='A'?(i%3===0?'P':undefined):R()<.2?'P':T_==='B'?pick(['1B','3B','LF','RF','C']):T_==='D'?pick(['C','SS','2B','3B','CF']):pick(['CF','SS','2B','LF','RF']);
  const p=mkPlayer({lv:cl(lvs*.5+21+(loc?0:7)+(i===0?20:0)+gauss()*9,0,100),g:1,pos:i===1&&nd.length&&R()<.6?pick(nd):pos,rg:r,from:home(r)});
  if(T_!=='A')for(const k of SCB[T_])if(p.st[k]!==undefined){const v=ri(2,5);p.cap[k]=Math.min(99,p.cap[k]+v);p.st[k]=Math.min(p.cap[k]-1,p.st[k]+v)}
  S.scout.push({p,r,local:r===S.region,seen:0,in:0,rec:scRec(p)})}}
// 중학교 때 성적. 별이 많을수록 큰 무대를 밟아 봤을 때가 많지만 꼭 그렇지는 않다
const scRec=p=>{const x=p.star+gauss()*.8;return x>4.6?'전국대회 우승':x>3.7?'전국대회 4강':x>2.9?'시·도 대회 우승':x>1.9?'시·도 대회 4강':'지역 예선'};
// 능력 평가. 관찰하기 전에는 눈대중이라 조금씩 빗나간다
const SCW=[[86,'특급'],[76,'우수'],[66,'좋음'],[54,'보통'],[0,'부족']],scEv=c=>{const p=c.p,k=c.seen>=2||S.fac.data>=5,K=isP(p)?['vel','ctl','brk','sta']:['con','pow','spd','fld'];return K.filter(q=>p.cap[q]!==undefined).map((q,i)=>{const w=k?0:((p.n.charCodeAt(i%2)*7+i*13)%15-7)*(c.seen?.5:1);return{k:q,t:SCW.find(z=>p.cap[q]+w>=z[0])[1]}})};
// 설득하는 방법 셋. 성격에 맞는 말이면 더 잘 통한다
const SCH=[{k:'play',n:'바로 뛸 수 있다고 약속한다',f:c=>{const nd=scNeed().some(x=>x.nd>0&&x.k===(isP(c.p)?'P':c.p.pos));return(nd?.10:-.06)+(['열혈','악동','능구렁이'].includes(c.p.pers)?.08:0)}},
 {k:'fac',n:'학교로 데려와 시설을 보여 준다',f:c=>Object.values(S.fac).reduce((a,b)=>a+b,0)/7*.028-.02+(['성실','냉철','내성적'].includes(c.p.pers)?.08:0)},
 {k:'talk',n:'캐치볼을 하며 꿈을 묻는다',f:c=>.03+Math.min(.10,pros().length*.025)+(['천재형','분위기메이커','내성적'].includes(c.p.pers)?.08:0)}];
const scoutP=(c,h)=>cl(.64+S.fame*.0068-(c.p.star-1)*.15+(c.leg!=null?-.28+(LEG[c.leg].hs===S.sname?.2:0):0)+(c.r===S.region||c.local?.14:0)+c.seen*.04+(mk('sc')?.07+bondLv()*.015:0)+Math.min(.10,pros().length*.008)+(c.fail||0)*.14+(h?h.f(c):0),.05,.96);
// 찾아가 설득한다. 기회를 한 번 쓴다. 거절해도 마음이 조금 열려 다음에는 성공하기 쉽다
const scCan=c=>!c.in&&scLeft()>0&&S.stam>=8&&S.scout.filter(x=>x.in).length<8;
function scTry(c,h){if(!scCan(c))return null;const q=scoutP(c,h);S.sct.u++;S.stam=Math.max(0,S.stam-8);c.th=(c.th||0)+1;if(R()<q){c.in=1;return true}c.fail=(c.fail||0)+1;return false}
const scoutStar=c=>{if(c.leg!=null&&c.seen<2)return'★★★~?';if(c.seen>=2||S.fac.data>=5)return'★'.repeat(c.p.star);const e=c.seen?0:1;return'★'.repeat(Math.max(1,c.p.star-1))+'~'+'★'.repeat(Math.min(5,c.p.star+e))};
function ensurePos(L){ // 포지션마다 최소 1명: 겹치는 야수를 전향시킨다
 const out=[];for(const pos of POS.slice(1)){if(L.some(p=>p.pos===pos))continue;const cnt=q=>L.filter(p=>p.pos===q).length;const d=L.filter(p=>!isP(p)&&cnt(p.pos)>1).sort((a,b)=>(GRP[b.pos]===GRP[pos])-(GRP[a.pos]===GRP[pos])||(pos==='C'?b.st.arm-a.st.arm:b.st.fld-a.st.fld))[0];if(d){out.push(`${d.n}: ${d.pos}에서 ${pos}로`);d.pos=pos}}return out}
const WLK=16; // 연고지 지원자의 수준. 신입 8명의 평균 잠재력이 6.5까지와 같게 맞춘 값(tools/tests/rcbal.py)
function finalRecruit(){ // 신입 8명 확정
 const got=(S.scout||[]).filter(c=>c.in).map(c=>c.p).slice(0,8);for(const p of got)p.sct=1;const need=[...NEWPOS[S.year%3]];for(const p of got){const i=need.findIndex(x=>x===p.pos||GRP[x]===GRP[p.pos]);need.splice(i<0?need.length-1:i,1)}
 const left=S.pl.filter(p=>p.g<3),have=pos=>[...left,...got].filter(p=>p.pos===pos).length;const miss=POS.filter(x=>have(x)<(x==='P'?5:x==='C'?2:1));need.unshift(...miss);while(need.length<8)need.push('P');
 while(got.length<8)got.push(mkPlayer({lv:S.fame*.5+WLK,g:1,pos:need.shift(),rg:S.region,from:home(S.region)}));
 ensurePos([...left,...got]);for(const c of S.scout||[])if(c.leg!=null&&!c.in){const L=LEG[c.leg];let sid=legSid(L);if(sid===undefined||sid===S.sid)sid=pick(SCHOOLS.filter(q=>q&&q.r===L.r&&q.id!==S.sid)||[SCHOOLS[0]])?.id??0;S.riv.push({sid,i:L.i,n:c.p.n,y:S.year+1,face:c.p.face,no:ri(1,30),ht:c.p.ht,wt:c.p.wt});S.rnews=`${c.p.n} 선수는 ${SCHOOLS[sid].n}에 입학합니다. 대회에서 만나게 될지도 모릅니다.`;logIt(`${c.p.n}, ${SCHOOLS[sid].n} 진학`)}
 S.incoming=got;S.scout=null;S.sct=null;return got}

/* ---------- 진로 ---------- */
function draftScore(p){const o=p.two?Math.max(pitOvr(p),batOvr(p))+Math.max(0,Math.min(pitOvr(p),batOvr(p))-45)*.25:ovr(p),top=Math.max(...keys(p).map(k=>p.st[k]));const c=p.cr;let perf=0;if(isP(p)){if(c.ip>60){const era=c.er*27/c.ip;perf=cl((4-era)*1.1,-2,4)}}else if(c.ab>60)perf=cl((c.h/c.ab-.28)*22+c.hr*.12,-2,5);
 return o+Math.max(0,top-72)*.28+perf+Math.min(3.5,(p.aws||[]).reduce((q,a)=>q+(a.big?1.6:.6),0))+Math.min(3,S.fame*.03)+(p.star-3)*.8}
function runDraft(){const out=[];for(const p of S.pl.filter(p=>p.g===3)){const s=draftScore(p);p.ds=s;p.to=null;const of=[];
  if(s>=90&&R()<.5)of.push({to:'MLB',team:pick(MLB),d:'국제 계약 제안'});if(s>=85&&R()<.45)of.push({to:'NPB',team:pick(NPB),d:'육성 계약 제안'});
  const rd=cl(Math.ceil((89-s)/2),1,99);if(rd<=11)of.push({to:'KBO',team:pick(KBO),rd,d:`${rd}라운드 지명`});
  out.push({p,of})}
 return out.sort((a,b)=>b.p.ds-a.p.ds)}
function setCareer(p,o){p.to=o;p.toDone=1}
function careerOffers(p){const s=p.ds??draftScore(p),j=()=>gauss()*2,o=[];
 if(s+j()>=66)o.push({to:'일본사회인',team:pick(JSH)+' 야구부',d:'일본 사회인 야구. 몇 년 뒤 일본 프로 지명을 노림'});
 if(s+j()>=60)o.push({to:'대학야구',team:pick(UNIV)+' 야구부',d:'대학 진학. 졸업 후 프로 재도전'});
 if(s+j()>=59)o.push({to:'독립리그',team:pick(INDY),d:'독립야구단 경기도리그. 해마다 프로 입단 기회'});
 if(p.aca>=80)o.push({to:'대학',team:pick(UNIV)+' '+pick(MAJORS),d:'일반 학생으로 진학'});
 if(!o.length||s<58)o.push(shJob(p));if(!o.length||s<46)o.push({to:'취업',team:pick(JOBS),d:'사회로 첫걸음'});return o}
function restCareer(){const out=[];for(const p of S.pl.filter(p=>p.g===3&&!p.to))out.push({p,of:careerOffers(p)});return out}
const DEVP={KBO:6,NPB:12,MLB:18,일본사회인:6,대학야구:4,독립리그:3,대학:3,취업:2};
const ERA_A=4,ERA_B=1.2,ERA_M=26;
function graduate(){const goal=endGoal();const g=S.pl.filter(p=>p.g===3);let dv=0,mo=0;for(const p of g){const o=p.to=p.to||shJob(p);const d=DEVP[o.to]+(o.rd&&o.rd<=2?4:0);dv+=d;mo+={KBO:60,NPB:120,MLB:200,일본사회인:45,대학야구:20,독립리그:15,대학:20,취업:25}[o.to];
  S.alumni.push({n:p.n,pos:p.pos,y:S.year+1,to:o.to,team:o.team,sh:o.sh,rd:o.rd,ov:Math.round(ovr(p)),face:p.face,star:p.star,leg:p.leg,ht:p.ht,wt:p.wt,no:p.no,aws:(p.aws||[]).filter(a=>a.big).map(a=>a.n).slice(-2),lv:0,st:o.to==='KBO'||o.to==='NPB'||o.to==='MLB'?'2군':'',go:S.year+1})}
 S.hof=[...(S.hof||[]),...g.map(p=>({n:p.n,y:S.year+1,pos:p.pos,v:gradV(p),face:p.face,to:(p.to||{}).team||'',fan:p.fan||0}))].sort((a,b)=>b.v-a.v).slice(0,10);S.news=[];for(const a of S.alumni){const n=S.year+1-(a.go||a.y);if(!n)continue;const up=(to,t,x)=>{S.news.push(`${a.n}: ${a.team} → ${t} ${x}`);logIt(`동문 ${a.n}, ${t} ${x}`);a.via=a.team;a.to=to;a.team=t;a.st='2군';a.go=S.year+1;S.dev+=3;S.fame=cl(S.fame+.6,0,100)};const q=(a.ov-52)*.008;
  if(a.to==='독립리그'){if(R()<.05+q)up('KBO',pick(KBO),'입단');else if(n>=4){S.news.push(`${a.n}: 독립리그 은퇴, 지도자의 길로`);a.to='취업';a.team='유소년 야구교실 코치'}}
  else if(a.to==='대학야구'&&n===4){if(R()<.18+q*2)up('KBO',pick(KBO),'지명');else if(R()<.18){a.to='독립리그';a.team=pick(INDY);a.go=S.year+1}else{a.to='취업';a.team=pick(JOBS)}}
  else if(a.to==='일본사회인'&&n>=2&&R()<.07+q)up('NPB',pick(NPB),'지명')}
 S.dev+=dv;S.money+=mo;const n=g.filter(p=>['KBO','NPB','MLB'].includes(p.to?.to)).length;S.fame=cl(S.fame*.8+n*1.1,0,100);S.mor=cl(S.mor+n*3,0,100);
 S.pl=S.pl.filter(p=>p.g<3);S.ch={};for(const p of S.pl){(p.yr=p.yr||[]).push({g:p.g,s:p.sc});p.g++;p.sc=seasonOf();p.of=seasonOf();p.rest=0}
 for(const p of S.incoming||finalRecruit())addPl(p);S.incoming=null;S.lineup=null;S.lnL=null;S.starter=null;rolFix();S.focus=[];
 // 우리가 우승을 쌓으면 강호들도 투자를 늘린다. 숨은 보정이 아니라 전력 숫자에 그대로 보인다
 {const w=S.hist.filter(h=>h.y===S.year&&h.me==='우승').length,e0=S.era||0;S.era=cl(e0+(w?ERA_A+w*ERA_B:-2.5),Math.min(9,(S.year-2026)*5),ERA_M);if(S.era>e0+.5)S.news.push('우리를 넘으려는 전국 강호들이 전력을 끌어올리고 있습니다');else if(S.era<e0-1)S.news.push('강호들의 견제가 조금 느슨해졌습니다')}
 for(const s of SCHOOLS)if(s)S.rt[s.id]=cl(S.rt[s.id]*.42+(TR(s)+(S.era||0)*(s.t>=4?1:s.t===3?.75:.45))*.58+gauss()*2.4+(R()<.06?ri(6,12):0),42,90);
 for(const a of S.alumni){if(!a.st)continue;const c=.2+(a.ov-60)*.012,s0=a.st;if(a.st==='2군'&&R()<c+.1)a.st='1군 백업';else if(a.st==='1군 백업'&&R()<c)a.st='1군 주전';else if(a.st==='1군 주전'&&R()<c*.55)a.st='올스타';
  if(a.st!==s0&&a.st!=='1군 백업')S.news.push(`${a.n}: ${a.team} ${a.st==='올스타'?'올스타로 뽑혔습니다':'주전 자리를 잡았습니다'}`);
  // 국내나 일본에서 정상급이 되면 메이저리그의 문이 열린다
  if((a.to==='KBO'||a.to==='NPB')&&S.year+1-(a.go||a.y)>=3&&(a.st==='올스타'&&R()<.22||a.st==='1군 주전'&&a.ov>=80&&R()<.06)){const t=pick(MLB);S.news.push(`${a.n}: ${a.team} → ${t} 메이저리그 진출!`);logIt(`동문 ${a.n}, ${t}에 입단해 메이저리그로`);a.via=a.team;a.to='MLB';a.team=t;a.st='1군 백업';a.go=S.year+1;S.dev+=5;S.fame=cl(S.fame+1.5,0,100)}}
 const mg=S.mgr.g>=3;S.mgr.g++;return{dv,mo,n,mgrOut:mg,g,goal}}
// 등번호 물려주기: 졸업생 한 명의 재능과 기술이 후배에게 이어진다
const gradV=p=>Math.round(ovr(p)*11+(p.aws||[]).reduce((q,a)=>q+(a.big?90:30),0)+Object.values(p.sk).reduce((a,b)=>a+b,0)*14+p.cr.h*1.1+p.cr.hr*6+p.cr.w*12+p.cr.pk*.8),gradR=v=>v>=1500?'S':v>=1250?'A':v>=1050?'B':v>=880?'C':v>=720?'D':'E';
// 물려줄 것: st 능력, sk 기술, men 마음
function inheritNo(g,p,md='st'){const q=Math.round((g.star>=4?6:4)*(md==='st'?1.5:.5)),ks=keys(g).filter(k=>p.st[k]!==undefined).sort((a,b)=>g.st[b]-g.st[a]).slice(0,md==='st'?3:2);for(const k of ks){p.cap[k]=cl(p.cap[k]+q+2,0,99);p.st[k]=Math.min(p.cap[k],p.st[k]+q)}const sk=Object.keys(g.sk).filter(k=>skillPool(p).includes(k)).sort((a,b)=>g.sk[b]-g.sk[a])[0];let lv=0;if(sk){if(md==='sk')lv=giveSkill(p,sk)?1:0;hintUp(p,sk,md==='sk'?3:1)}if(md==='men'){p.cap.men=cl((p.cap.men||60)+12,0,99);p.st.men=Math.min(p.cap.men,(p.st.men||30)+12);p.aw=cl(p.aw+45,0,100);bdUp(p,25)}for(const x of S.pl)if(x.no===g.no&&x!==p)x.no=p.no;p.no=g.no;p.inh={n:g.n,no:g.no,y:S.year,md};bdUp(p,20);logIt(`${jj(p.n,'이','가')} ${g.n}의 ${g.no}번을 물려받음`);return{ks,q,sk,lv,md}}
function newMgr(i){S.mgr={i,g:1,bond:0,asked:0}}

/* ---------- 아이템·매니저 ---------- */
const addItem=(k,n=1)=>{S.items[k]=(S.items[k]||0)+n};
function useItem(k,p){if(!S.items[k])return'';const I=ITEMS[k];let t='';const up=(q,v)=>{if(p.st[q]===undefined)return;p.cap[q]=Math.min(99,p.cap[q]+v);p.st[q]=Math.min(p.cap[q],p.st[q]+v)};
 if(I.eq==='bat'&&!canBat(p))return'타자에게만 쓸 수 있습니다';if(I.eq&&p.eq?.[I.eq]===I.lk)return`${jj(p.n,'은','는')} 이미 쓰고 있습니다`;if(k==='ball'&&!isP(p))return'투수에게만 쓸 수 있습니다';if(k==='tape'&&!p.inj)return'부상 중인 선수가 아닙니다';
 if(k==='drink')S.pl.forEach(q=>q.fat=cl(q.fat-15,0,100)),t='팀 전체 피로가 풀렸습니다';if(k==='tea')S.stam=cl(S.stam+35,0,100),t='감독 체력이 회복됐습니다';if(k==='flag')S.mor=cl(S.mor+12,0,100),t='팀 사기가 올랐습니다';
 if(k==='tonic')p.fat=cl(p.fat-50,0,100),p.cond=cl(p.cond+1,1,5),t=`${p.n}의 몸이 가벼워졌습니다`;if(k==='tape')p.inj=Math.max(0,p.inj-3),t=`${p.n}의 회복이 빨라졌습니다`;if(k==='charm')p.aw=cl(p.aw+40,0,100),t=`${p.n}의 각성 게이지가 올랐습니다`;
 if(I.eq){(p.eq=p.eq||{})[I.eq]=I.lk;for(const[q,v]of({bat:[['con',2],['pow',2]],maple:[['pow',4]],dragonb:[['con',4],['pow',4],['eye',4]],glove:[['fld',3]],glovep:[['fld',5],['men',2]],spike:[['spd',3],['sta',3]],spikep:[['spd',5],['sta',5]]}[k]))up(q,v);t=`${p.n}, ${jj(I.n,'을','를')} 받았습니다`}if(k==='ball')up('vel',2),up('brk',2),t=`${p.n} 구속·변화구 상승`;
 S.items[k]--;if(!S.items[k])delete S.items[k];return t}
function askMgr(w){S.mgr.asked=1;const b=bondLv();S.mgr.bond=Math.min(100,S.mgr.bond+3);
 if(w==='item'){const good=R()<(mk('luck')?.42:.16)+b*.04;const k=good?pick(['charm','bat','ball','glove','spike']):pick(['drink','tonic','tea','tape','flag']);addItem(k);let t=`${jj(ITEMS[k].n,'을','를')} 구해 왔어요. 잘 쓰셨으면 좋겠어요!`;if(mk('luck')&&R()<.3){const j=pick(['drink','tonic','tea']);addItem(j);t+=` 덤으로 ${ITEMS[j].n}까지!`}return t}
 if(w==='mor'){const v=(5+b*1.5)*(mk('mor')?2:1);S.mor=cl(S.mor+v,0,100);return`다들 웃는 얼굴이 됐어요. 사기 +${Math.round(v)}이에요!`}
 const v=(16+b*3)*(mk('care')?1.5:1);S.stam=cl(S.stam+v,0,100);return`조금은 편해지셨어요? 체력 +${Math.round(v)}이에요.`}

/* ---------- 이벤트 ---------- */
const anyP=f=>{const a=S.pl.filter(p=>!p.inj&&(!f||f(p)));return a.length?pick(a):null};
const EVENTS=[
()=>{const p=anyP(p=>p.star<=3);return p&&{t:'한밤의 배트 소리',p,x:`소등 시간이 지난 실내 연습장. ${jj(p.n,'이','가')} 혼자 훈련하고 있습니다.`,o:[['함께 남아 봐준다',()=>{S.stam=cl(S.stam-15,0,100);p.aw=cl(p.aw+25,0,100);p.fat+=10;const k=pick(keys(p));growth(p,k,2.5);return`${p.n}의 눈빛이 달라졌습니다. 각성 게이지 +25`}],['오늘은 쉬라고 한다',()=>{p.fat=cl(p.fat-25,0,100);p.cond=cl(p.cond+1,1,5);return`${jj(p.n,'이','가')} 푹 자고 컨디션을 되찾았습니다.`}]]}},
()=>{const p=anyP();return p&&{t:'슬럼프',p,x:`${p.n}: "감독님, 요즘 뭘 해도 안 됩니다."`,o:[['기본기로 돌아가자',()=>{const k=pick(keys(p));p.cond=cl(p.cond-1,1,5);p.cap[k]=Math.min(99,p.cap[k]+2);growth(p,k,2);return`${STN[k]}의 한계가 조금 높아졌습니다.`}],['며칠 공을 놓게 한다',()=>{p.cond=cl(p.cond+2,1,5);return`${p.n}의 표정이 밝아졌습니다.`}],[`맛있는 걸 사준다 (${won(20)})`,()=>{if(S.money<20)return'운영비가 모자라 다음으로 미뤘습니다.';S.money-=20;S.mor=cl(S.mor+4,0,100);p.cond=cl(p.cond+1,1,5);return'온 팀이 따라와서 회식이 됐습니다. 사기 +4'}]]}},
()=>({t:'갑작스러운 비',x:'훈련 중에 소나기가 쏟아집니다.',o:[['빗속 러닝을 이어간다',()=>{let i=0;for(const p of S.pl){growth(p,'sta',1);growth(p,'spd',1);growth(p,'men',1);if(R()<.05){p.inj=1;i++}}return'체력과 멘탈이 올랐습니다.'+(i?` ${i}명이 감기에 걸렸습니다.`:'')}],['실내에서 전력 분석',()=>{for(const p of S.pl)growth(p,'men',1.2);return'경기 보는 눈이 넓어졌습니다. 멘탈 상승'}]]}),
()=>{const p=anyP(),q=anyP(x=>x.id!==p.id&&isP(x)===isP(p));return q&&{t:'라이벌',p,q,x:`${jj(p.n,'과','와')} ${jj(q.n,'이','가')} 서로 지지 않으려고 경쟁합니다.`,o:[['경쟁을 부추긴다',()=>{for(const x of[p,q]){for(const k of keys(x))growth(x,k,.8);x.fat=cl(x.fat+14,0,100)}return'두 선수 모두 전 능력이 올랐습니다. 피로도 쌓였습니다.'}],['함께 자율훈련을 시킨다',()=>{S.mor=cl(S.mor+5,0,100);p.cond=cl(p.cond+1,1,5);q.cond=cl(q.cond+1,1,5);return'둘은 좋은 파트너가 됐습니다.'}]]}},
()=>({t:'학부모회 방문',x:'학부모회가 야구부 운영을 돕고 싶어 합니다.',o:[['시설 후원을 부탁한다',()=>{const v=ri(60,110);S.money+=v;return`운영비 +${won(v)}`}],['간식 지원을 부탁한다',()=>{for(const p of S.pl)p.fat=cl(p.fat-15,0,100);S.mor=cl(S.mor+4,0,100);return'든든한 간식 덕에 피로가 풀렸습니다.'}]]}),
()=>({t:'중간고사 기간',x:'교감 선생님이 야구부 성적을 걱정하십니다.',o:[['훈련을 줄이고 공부시킨다',()=>{for(const p of S.pl){p.aca=cl(p.aca+5,0,100);p.fat=cl(p.fat-10,0,100)}return'전원 지능 +5'}],['야구에 집중한다',()=>{for(const p of S.pl){p.aca=cl(p.aca-2,0,100);growth(p,pick(keys(p)),1.2)}return'훈련은 했지만 지능이 조금 떨어졌습니다.'}]]}),
()=>{const a=pros();if(!a.length)return null;const x=pick(a);return{t:'프로 선배의 방문',al:x,x:`${x.team}의 ${x.n} 선배가 모교를 찾아왔습니다.`,o:[['원포인트 레슨을 부탁한다',()=>{const same=S.pl.filter(p=>(p.pos==='P')===(x.pos==='P'));for(const p of same){for(const k of keys(p))growth(p,k,1.1)}const p=pick(same);const s=p&&giveSkill(p);return`${x.pos==='P'?'투수진':'야수진'} 전 능력 상승!`+(s?` ${jj(p.n,'이','가')} 스킬 '${SKILLS[s].n}'을(를) 배웠습니다.`:'')}],['장비 후원을 받는다',()=>{const k=pick(['bat','ball','glove','spike','charm']);addItem(k);S.money+=40;return`${jj(ITEMS[k].n,'과','와')} 후원금 200만 원을 받았습니다.`}],['후배들에게 한마디',()=>{S.mor=cl(S.mor+12,0,100);return'"나도 여기서 시작했다." 사기 +12'}]]}},
()=>{const p=anyP(isP);return p&&{t:'새 구종',p,x:`${jj(p.n,'이','가')} 새 변화구 그립을 들고 왔습니다.`,o:[['끝까지 가다듬는다',()=>{if(R()<.6){p.cap.brk=Math.min(99,p.cap.brk+4);p.st.brk=Math.min(p.cap.brk,p.st.brk+4);const nk=pick(Object.keys(PT).filter(k=>p.pt[k]===undefined));if(nk)p.pt[nk]=2;return nk?`새 구종 '${PT[nk].n}'을(를) 익혔습니다! 변화구 +4`:'결정구가 날카로워졌습니다. 변화구 +4'}p.fat=cl(p.fat+20,0,100);return'손가락에 물집만 잡혔습니다.'}],['직구를 더 갈고닦는다',()=>{const d=growth(p,'vel',3);return`구속이 올랐습니다. 현재 최고 ${kmh(p.st.vel)}km/h`}]]}},
()=>({t:'방송사 취재',x:'고교야구 다큐멘터리 촬영팀이 찾아왔습니다.',o:[['적극 협조한다',()=>{S.fame=cl(S.fame+2,0,100);S.stam=cl(S.stam-10,0,100);return'학교 이름이 알려졌습니다. 명성 +2'}],['훈련에 집중한다',()=>{for(const p of S.pl)growth(p,'men',1);return'흔들림 없이 훈련했습니다. 멘탈 상승'}]]}),
()=>{const p=anyP(p=>p.g===1);return p&&{t:'포지션 고민',p,x:`신입생 ${p.n}: "제 장점이 뭔지 모르겠습니다."`,o:[['장점을 하나 짚어준다',()=>{const k=keys(p).sort((a,b)=>p.cap[b]-p.cap[a])[0];p.cap[k]=Math.min(99,p.cap[k]+4);growth(p,k,3);return`"너는 ${STN[k]}가 무기다." ${STN[k]} 한계 +4`}],['약점부터 메운다',()=>{const k=keys(p).sort((a,b)=>p.st[a]-p.st[b])[0];const d=growth(p,k,6);return`${STN[k]} +${d.toFixed(1)}`}]]}},
()=>({t:'동네 어르신의 응원',x:'오래된 팬이 직접 담근 매실청을 들고 오셨습니다.',o:[['감사히 받는다',()=>{addItem('tonic');S.stam=cl(S.stam+10,0,100);return'보양식을 얻었습니다. 감독 체력 +10'}]]}),
()=>({t:'주장 회의',x:'주장이 선수단만의 회의를 열고 싶다고 합니다.',o:[['맡긴다',()=>{const g=R()<.7;S.mor=cl(S.mor+(g?10:-5),0,100);return g?'선수들끼리 목표를 다시 세웠습니다. 사기 +10':'말다툼이 있었습니다. 사기 -5'}],['함께 들어간다',()=>{S.mor=cl(S.mor+4,0,100);S.stam=cl(S.stam-6,0,100);return'차분한 회의가 됐습니다. 사기 +4'}]]}),
()=>{const p=anyP();return{t:'낡은 노트',p,x:`부실 정리 중 ${jj(p.n,'이','가')} 옛 감독의 비법 노트를 발견했습니다.`,o:[['기술 부분을 읽는다',()=>{const k=pick(skillPool(p));S.skc.push(k);return`스킬 카드 '${SKILLS[k].n}'을(를) 얻었습니다.`}],['작전 부분을 읽는다',()=>{const k=pick(Object.keys(TACT));S.tac[k]=Math.min(3,(S.tac[k]||0)+1);return`작전 카드 '${TACT[k].n}' Lv.${S.tac[k]}`}]]}},
()=>{const c=[];for(const p of S.pl)if(p.leg==null&&p.g<3)for(const L of legOK())if(p.n[0]===L.sur&&p.rg===L.r&&(L.pos==='P')===isP(p)&&!L.two)c.push([p,L]);if(!c.length||R()<.5)return null;const[p,L]=pick(c);return{t:'닮은 폼',p,leg:1,x:`오래된 경기 영상을 정리하던 매니저가 놀란 얼굴로 달려옵니다. "${L.hs} 출신으로 ${L.d}. 그 선수와 우리 ${p.n} 선수, 성도 고향도 같은데 폼까지 닮았어요."`,o:[['그 영상을 함께 연구한다',()=>{S.legs.push(L.i);inherit(p,L,0);S.stam=cl(S.stam-15,0,100);p.aw=cl(p.aw+20,0,100);return`${jj(p.n,'이','가')} 전설의 재능에 눈떴습니다. ${Object.keys(L.sig).map(k=>STN[k]).join(', ')}의 한계가 크게 열렸습니다.`}],['자기 폼을 지키게 한다',()=>{p.cond=cl(p.cond+1,1,5);for(const k of keys(p))growth(p,k,1);return`${jj(p.n,'은','는')} 자기 야구를 하기로 했습니다. 전 능력 소폭 상승`}]]}},
()=>{if(S.scout||S.tip!=null||R()>.08+S.fame*.004)return null;const L=pickLeg();return L&&{mgr:1,t:'스카우트의 전화',x:legHint(L),o:[['가을에 찾아가 보겠다고 한다',()=>{S.tip=L.i;S.stam=cl(S.stam-6,0,100);return`9월에 스카우트가 시작되면 ${REGIONS[L.r].s}에서 만날 수 있습니다.`}],['우리 선수들에게 집중한다',()=>{S.mor=cl(S.mor+4,0,100);return'선수들이 감독님의 믿음을 느꼈습니다. 사기 +4'}]]}},
()=>({mgr:1,t:'매니저의 제안',x:pick(mgr().like),o:[['고맙다고 전한다',()=>{S.mgr.bond=Math.min(100,S.mgr.bond+8);S.mor=cl(S.mor+3,0,100);return'매니저와의 신뢰가 깊어졌습니다.'}],['함께 다음 계획을 세운다',()=>{S.mgr.bond=Math.min(100,S.mgr.bond+5);const k=pick(['drink','tonic','tea']);addItem(k);return`${jj(ITEMS[k].n,'을','를')} 챙겨 줬습니다.`}]]})];
function rollEvent(){if(R()>.5)return null;for(let i=0;i<6;i++){const e=(R()<.12?EVENTS[EVENTS.length-1]:pros().length&&R()<.12?EVENTS[6]:pick(EVENTS))();if(e)return e}return null}
