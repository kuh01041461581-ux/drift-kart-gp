// 중계석: 캐스터가 상황을 전하고 해설위원이 까닭을 짚는다. 문장은 엔진이 계산한 실제 투구, 타구, 기록에서 만든다
const CAST=(()=>{
const NM=['캐스터 한석주','해설 고명섭'];
const bat_=c=>{const k=c.charCodeAt(c.length-1);if(k>=0xac00&&k<=0xd7a3)return(k-0xac00)%28;return/[LMNR013678]/i.test(c.at(-1))?(/[LR178]/i.test(c.at(-1))?8:1):0};
const J=(w,p)=>{const[a,b]=p.split('/'),f=bat_(String(w));return w+(a==='으로'?(f&&f!==8?a:b):f?a:b)};
let last=new Map();const one=(k,a)=>{a=a.filter(Boolean);if(!a.length)return'';const u=last.get(k)||[];let c=a.filter((x,i)=>!u.includes(i));if(!c.length){u.length=0;c=a}const x=c[Math.floor(Math.random()*c.length)];u.push(a.indexOf(x));if(u.length>Math.max(1,a.length-2))u.shift();last.set(k,u);return x};
const hal=v=>{const n=Math.round(v*1000),d=['','일','이','삼','사','오','육','칠','팔','구'],h=n/100|0,p=(n/10|0)%10,r=n%10;return n>=1000?'10할':`${h?h+'할':''}${p?' '+p+'푼':''}${r?' '+r+'리':''}`.trim()||'0할'};
// 어림수: 열 단위(투구 수), 다섯 단위(비거리·속도)
const ten=v=>Math.floor(v/10)*10,five=v=>Math.round(v/5)*5;
const OUT=['노아웃','원아웃','투아웃','쓰리아웃'],ORDN=['첫','두','세','네','다섯','여섯'];
const on_=b=>{const l=[0,1,2].filter(i=>b[i]).map(i=>i+1);return l.length===3?'주자 만루':l.length?`주자 ${l.map(i=>i+'루').join('와 ')}`:''};
const lr=(b,d,th)=>{const s=b.bt==='양'?(th==='좌'?'우':'좌'):b.bt;return s==='좌'?-1:1};
// 공이 들어온 자리를 타자 쪽에서 본 말로 바꾼다
const spot=(b,p,d)=>{if(!d||d.lx==null)return'';const x=d.lx*lr(b,d,p.th),y=d.ly,H=x<-.34?'몸쪽':x>.34?'바깥쪽':'',V=y>.34?'높은':y<-.34?'낮은':'';return H&&V?`${H} ${V} 코스`:H?`${H} 코스`:V?`${V} 코스`:'한가운데'};
const outz=d=>d&&(Math.abs(d.lx)>1.04||Math.abs(d.ly)>1.04);
const WAY=ev=>{const d=ev.dir||0,a=Math.abs(d);return a>.62?`${d<0?'좌':'우'}측 선상`:a>.36?`${d<0?'좌':'우'}익수 쪽`:a>.14?`${d<0?'좌':'우'}중간`:'가운데'};
// ── 목소리
let on=2,sp=1,Q=[],cur=null,tm=0,V=null,box=null;
const synth=()=>typeof window!=='undefined'&&window.speechSynthesis&&typeof SpeechSynthesisUtterance!=='undefined'?window.speechSynthesis:null;
const nat=()=>{try{return window.ATTS&&window.ATTS.ok()?window.ATTS:null}catch(e){return null}};
const voices=()=>{if(V&&V.length)return V;const s=synth();if(!s)return V=[];const a=s.getVoices().filter(v=>/^ko/i.test(v.lang)),q=v=>(/Natural|Online|Neural|Premium|Enhanced|Google/i.test(v.name)?0:2)+(/InJoon|Hyunsu|남성|Male|Minsu/i.test(v.name)?0:1);V=a.sort((x,y)=>q(x)-q(y));return V};
// 녹음해 둔 중계 음성(6.8 새 목소리): 음성 AI(Qwen3-TTS)로 만든 가상의 캐스터와 해설위원. 되도록 문장째 녹음했고, 이름·점수·팀만 따로 녹음해 문장 사이에 잇는다
const VO=(()=>{let ix=null,ld=0,bad=0;const F=new Map(),B=new Map(),B_='snd/vc/';
 const load=()=>{if(ld)return ld;return ld=fetch(B_+'i.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{ix=j;return 1}).catch(()=>{bad=1;return 0})};
 const file=f=>{let p=F.get(f);if(p){F.delete(f);F.set(f,p);return p}p=fetch(B_+f+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>{F.delete(f);return null});F.set(f,p);if(F.size>80)F.delete(F.keys().next().value);return p};
 const nameAt=n=>ix.c[n+'.']||null;
 const find=(w,c)=>{const I=w?ix.a:ix.c;let me='';try{me=S.sname}catch(e){}const T_=me&&c.includes(me)?c.replace(me,'우리학교'):c;for(const x of[T_,T_.replace(/[.,!?]?$/,'.'),T_.replace(/[.,!?]?$/,'!'),T_.replace(/[.,!?]?$/,',')])if(I[x])return I[x];return null};
 const buf=async e=>{const k=e[0]+'_'+e[1];let b=B.get(k);if(b)return b;const f=await file('p'+e[0]);if(!f)return null;try{b=await SFX.ac.decodeAudioData(f.slice(e[1],e[1]+e[2]))}catch(x){return null}trim(b);B.set(k,b);if(B.size>160)B.delete(B.keys().next().value);return b};
 // 조각 앞뒤의 무음(MP3 지연)을 재 둔다. 소리가 있는 구간만 튼다
 const trim=b=>{try{const d=b.getChannelData(0),n=d.length,sr=b.sampleRate;let pk=0;for(let i=0;i<n;i+=3){const v=d[i]<0?-d[i]:d[i];if(v>pk)pk=v}const th=pk*.022;let a=0,z=n-1;while(a<n&&(d[a]<0?-d[a]:d[a])<th)a++;while(z>a&&(d[z]<0?-d[z]:d[z])<th)z--;b._a=Math.max(0,a/sr-.012);b._z=Math.min(b.duration,z/sr+.05)}catch(e){b._a=0;b._z=b.duration}};
 const cut=t=>(t.match(/[^.,!?]+[.,!?]?/g)||[]).map(x=>x.trim()).filter(Boolean);
 return{load,get ok(){return!!ix&&!bad},get bad(){return bad},find,cut,name:async n=>{await load();if(!ix)return null;const e=nameAt(n);return e?buf(e):null},
  // 부를 수 있는 이름인가. 예전 저장에서 온 선수는 녹음이 없을 수 있어, 이름 없이도 자연스러운 문장을 고른다
  has:n=>!ix||!!nameAt(n),
  // 경기 전에 두 팀 이름과 선수 이름, 자주 쓰는 문장을 받아 둔다
  warm(m){if(!ix)return;const Z=new Set();for(const t of m.T){for(const x of['의 공격입니다.',', 점수를 냅니다!','.']){const e=find(0,t.n+x);e&&Z.add(e[0])}for(const p of[...t.bat.map(b=>b.p),t.pit])if(p){const e=nameAt(p.n);e&&Z.add(e[0])}}for(let i=0;i<4;i++)Z.add(i);let i=0;for(const f of Z)setTimeout(()=>file('p'+f),i++*70)},
  // 이어진 문장을 되도록 길게 묶어 찾는다. 조각이 모자라면 0을 돌려준다
  talk(l,done){if(!ix)return 0;const X=cut(l.t),C=[],E=[];for(let i=0;i<X.length;){let e=null,j=X.length;for(;j>i;j--){e=find(l.w,X.slice(i,j).join(' '));if(e)break}if(!e)j=i+1;C.push(X.slice(i,j).join(' '));E.push(e);i=j}let hit=0,all=0;C.forEach((c,i)=>{all+=c.length;if(E[i])hit+=c.length});if(hit<all*.55)return 0;let dead=0,src=[],to=0;const lim=performance.now()+(l.p>2?700:1400);
   (async()=>{const L=await Promise.all(E.map(e=>e?buf(e):null));if(dead)return;if(performance.now()>lim)return done();const ac=SFX.ac,g=ac.createGain(),hp=ac.createBiquadFilter(),pk=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=l.w?80:95;pk.type='peaking';pk.frequency.value=2800;pk.Q.value=.7;pk.gain.value=2;g.gain.value=l.w?1.35:l.p>2?1.6:1.4;const cp=ac.createDynamicsCompressor();cp.threshold.value=-18;cp.knee.value=12;cp.ratio.value=2.4;cp.attack.value=.005;cp.release.value=.18;hp.connect(pk);pk.connect(cp);cp.connect(g);g.connect(ac.destination);const rt=sp>1?1.12:1;let t=ac.currentTime+.03;
    // 쉼표 뒤는 짧게, 문장 끝은 길게 쉰다
    L.forEach((b,i)=>{if(!b)return;const s=ac.createBufferSource(),a=b._a||0,d=Math.max(.05,(b._z||b.duration)-a);s.buffer=b;s.playbackRate.value=rt;s.connect(hp);s.start(t,a,d);src.push(s);t+=d/rt+(/,$/.test(C[i])?.10:/!$/.test(C[i])?.14:.24)});to=setTimeout(done,Math.max(60,(t-ac.currentTime)*1000))})();
   return()=>{dead=1;clearTimeout(to);for(const s of src)try{s.stop()}catch(e){}}}}})();
const hasV=()=>!VO.bad||!!nat()||voices().length>0;
const talk=(l,done)=>{const vo=VO.talk(l,done);if(vo)return vo;if(VO.ok)return null;const x=l.t.replace(/(\d+)km\/h/g,'$1킬로').replace(/(\d+)m\b/g,'$1미터').replace(/(\d+(?:\.\d+)?)%/g,'$1퍼센트').replace(/(\d+) 대 (\d+)/g,'$1대 $2'),hot=l.p>2,rate=(l.w?1.06:hot?1.26:1.16)*(sp>1?1.18:1),pitch=l.w?.74:hot?1.14:1,n=nat();
 if(n){try{n.say(x,pitch,rate);const t0=performance.now(),f=setInterval(()=>{if(performance.now()-t0<450)return;let b=0;try{b=n.busy()}catch(e){}if(!b){clearInterval(f);done()}},160);return()=>{clearInterval(f);try{n.stop()}catch(e){}}}catch(e){}}
 const s=synth(),v=voices();if(!s||!v.length)return null;const u=new SpeechSynthesisUtterance(x);u.lang='ko-KR';u.voice=l.w&&v[1]?v[1]:v[0];u.rate=rate;u.pitch=pitch;u.volume=1;u.onend=u.onerror=()=>done();s.speak(u);return()=>{u.onend=u.onerror=null;s.cancel()}};
const show=l=>{const f=document.querySelector('#match .fld');if(!f)return;if(!box||!box.isConnected){box=document.createElement('div');box.className='cst_';box.setAttribute('aria-live','off');box.innerHTML='<small></small><p></p><button aria-label="해설 음성 켜고 끄기"></button>';box.lastChild.onclick=e=>{e.stopPropagation();on=on===2?1:2;if(on===1){try{cur&&cur.k&&cur.k()}catch(_){}}ico();if(api.onTog)api.onTog(on)};f.append(box)}box.classList.toggle('an',!!l.w);box.classList.toggle('hot',l.p>2);ico();box.firstChild.textContent=NM[l.w];box.children[1].textContent=l.t;box.hidden=false;box.style.animation='none';box.offsetWidth;box.style.animation=''};
const ico=()=>{const b=box&&box.lastChild;if(!b)return;b.hidden=!hasV();const h=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/>${on===2?'<path d="M16 9c1.6 1.6 1.6 4.4 0 6M18.6 6.5c3 3 3 8 0 11"/>':'<path d="M16.5 9.5l5 5M21.500 9.500l-5 5"/>'}</svg>`;if(b.dataset.o!==String(on)){b.dataset.o=on;b.innerHTML=h}};
const hide=()=>{if(box)box.hidden=true};
// l.g: 말하기 전에 비워 두는 시간. 홈런이나 끝내기 뒤에는 캐스터가 말을 멈추고 함성을 들려준다
const next=()=>{clearTimeout(tm);cur=null;const now=performance.now();while(Q.length){const l=Q.shift();if(l.x&&now>l.x)continue;if(l.g){const g_=l.g/(sp>1?1.6:1);l.g=0;l.x+=g_;Q.unshift(l);cur={t:'',p:l.p,w:l.w,k:null};tm=setTimeout(next,g_);return}cur=l;show(l);const need=(l.t.length/7.2+.55)/(sp>1?1.4:1)*1000;let fin=0;const d=()=>{if(fin||cur!==l)return;fin=1;clearTimeout(tm);tm=setTimeout(next,l.p>2?120:220)};l.k=on===2?talk(l,d):null;tm=setTimeout(d,l.k?need*2.2+1800:need);return}tm=setTimeout(hide,900)};
// p 3: 지금 바로(하던 말을 끊는다), 2: 순서대로, 1: 조용할 때만. ttl 안에 못 하면 버린다
let rec=[];const say=(w,t,p=2,ttl=6500,gap=0)=>{if(!on||!t||sp>=4)return;
 // 해설위원은 조금 전에 한 말을 되풀이하지 않는다
 if(w&&p<3){const k=t.replace(/[가-힣]{2,4} 선수|\d+/g,'');if(rec.includes(k))return;rec.push(k);if(rec.length>22)rec.shift()}const l={w,t,p,g:gap,x:performance.now()+ttl};if(p===1&&(cur||Q.length))return;if(p>2){Q=Q.filter(x=>x.p>2);if(cur&&cur.p<3){const c=cur;cur=null;try{c.k&&c.k()}catch(e){}clearTimeout(tm);Q.push(l);return next()}}else if(Q.length>2)return;Q.push(l);if(!cur)next()};
const stop=()=>{Q=[];const c=cur;cur=null;clearTimeout(tm);try{c&&c.k&&c.k()}catch(e){}hide()};
let pr=0;const prime=()=>{if(pr||on!==2)return;pr=1;const s=synth();if(!s)return;try{s.getVoices();const u=new SpeechSynthesisUtterance(' ');u.volume=0;s.speak(u)}catch(e){}};
if(typeof document!=='undefined'){document.addEventListener('pointerup',prime,{once:false,passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});const s=synth();if(s)try{s.onvoiceschanged=()=>{V=null}}catch(e){}}
// 말이 끝나기를 잠깐 기다린다. 경기를 오래 붙잡지 않는다
const wait=ms=>new Promise(r=>{const t0=performance.now(),f=()=>{if(!on||sp>=4||performance.now()-t0>ms||!(cur&&cur.p>2||Q.some(x=>x.p>2)))return r();setTimeout(f,90)};f()});

// ── 이야기
let g={};
const tn=(m,i)=>m.T[i].n,sc_=(m,sc=m.sc)=>{const[a,b]=sc;return`${Math.max(a,b)} 대 ${Math.min(a,b)}`};
const lead=(m,sc=m.sc)=>sc[0]===sc[1]?null:sc[0]>sc[1]?0:1;
const open=(m,ven,tt)=>{if(on===2)VO.load().then(()=>VO.warm(m));g={said:new Set(),b:null,n:0,mv:0};last=new Map();rec=[];const big=m.ty==='cup'||m.ty==='kj';
 say(0,one('op',[`고교야구 팬 여러분, 안녕하십니까. 여기는 ${ven}입니다. ${tt}, 지금 시작합니다.`,`전국의 야구 팬 여러분, 반갑습니다. 여기는 ${ven}입니다. ${tt}, 지금 시작합니다.`]),2,15000);
 say(0,`오늘 맞붙는 두 팀입니다. ${tn(m,0)}. 그리고, ${tn(m,1)}. ${big?'지면 짐을 싸야 하는 승부입니다.':one('op2',['두 학교의 자존심이 걸린 한판입니다.','오늘은 어떤 이야기가 나올까요.'])}`,2,18000);
 const P=[0,1].map(i=>m.T[i].pit),v=i=>P[i].st.vel,A=[0,1].map(i=>m.T[i].bat.reduce((s,b)=>s+(b.p.st.con||30)+(b.p.st.pow||30),0)),k=Math.abs(v(0)-v(1))>7?(v(0)>v(1)?0:1):-1,h=A[0]>A[1]?0:1;
 say(1,k>=0?`네, 저는 ${k?'홈팀':'원정팀'} 선발의 빠른 공을 보고 싶습니다. 타자들이 초반에 타이밍을 맞춰야 해요.`:Math.abs(A[0]-A[1])>45?`네, 방망이는 ${h?'홈팀':'원정팀'}이 앞서요. 상대 선발이 얼마나 길게 버티느냐, 그게 중요합니다.`:'네, 두 팀 전력이 비슷하거든요. 이런 경기는 볼넷 하나, 실책 하나에서 갈립니다.',2,24000)};
// 경기 밖의 장면(6.8): 벤치클리어링, 우천 중단, 클리닝 타임, 연장, 선수 교체, 비디오 판독, 마운드 방문
const SIT={brawl:['양 팀 선수들이 몰려나옵니다! 벤치클리어링입니다!','서로 흥분을 가라앉혀야 합니다. 다치면 안 되죠.',3],rain:['빗줄기가 굵어집니다. 심판진이 경기를 잠시 멈춥니다.','어깨가 식을 수 있어요. 투수들은 계속 몸을 풀어 둬야 합니다.'],rain2:['비가 잦아들었습니다. 경기를 다시 시작합니다.'],rainc:['비가 그치지 않습니다. 강우 콜드게임이 선언됩니다.'],clean:['5회가 끝나고 클리닝 타임입니다. 그라운드를 정비합니다.'],cheer:['응원단이 그라운드로 나옵니다. 함께 즐겨 보시죠.'],ext:['연장전으로 갑니다. 주자 1루와 2루에 두고 시작하는 승부치기입니다.','이런 상황에서는 번트로 주자를 보내는 팀이 많습니다.'],ph:['대타가 나옵니다.','벤치가 승부를 걸었네요. 여기가 고비라고 본 겁니다.'],pr:['대주자로 바꿉니다.'],df:['수비를 바꿉니다.'],var:['비디오 판독을 요청합니다.','화면으로 봐도 정말 아슬아슬합니다.'],varX:['판정이 뒤집혔습니다!',0,3],varO:['원심 그대로 갑니다.'],visit:['코치가 마운드로 올라갑니다.','투수를 달래러 올라갔을 겁니다. 한 템포 쉬어 가는 거죠.']};
const sit=(k,pr=.6)=>{const q=SIT[k],t=performance.now();if(!q||g['s_'+k]>t-9000)return;g['s_'+k]=t;say(0,q[0],q[2]||2,5200);if(q[1]&&Math.random()<pr)say(1,q[1],2,9000)};
const inn=m=>{const h=m.half;if(m.inn===10&&!h)sit('ext',1);say(0,`${m.inn}회${h?'말':'초'}입니다. ${tn(m,h)}의 공격입니다.${m.inn>=7||m.inn>1&&Math.random()<.5?m.sc[0]+m.sc[1]===0?' 아직 점수가 없습니다.':` ${sc_(m)}.${lead(m)!=null?(lead(m)?' 홈팀이 앞서 있습니다.':' 원정팀이 앞서 있습니다.'):' 팽팽한 동점입니다.'}`:''}`,2,7000);
 const p=m.pitcher,s=m.ps.get(p.id);if(m.inn>1&&s)say(1,one('inn',[s.n>=70&&`이 투수가 벌써 ${ten(s.n)}개를 넘겼습니다. 불펜을 준비할 때예요.`,s.k>=5&&`이 투수, 오늘 삼진이 ${s.k}개입니다. 결정구가 말을 듣는 날이에요.`,s.h===0&&s.o>=9&&`공격 팀은 아직 안타가 없습니다. 초구부터 방망이를 내 볼 필요가 있어요.`,s.bb>=3&&`이 투수는 볼넷이 ${s.bb}개예요. 기다리는 것도 방법입니다.`,m.inn>=8&&Math.abs(m.sc[0]-m.sc[1])<=1&&'이제부터는 한 점 싸움입니다. 주자가 나가면 벤치가 바빠지겠네요.',m.inn===7&&Math.abs(m.sc[0]-m.sc[1])>=4&&'점수 차가 있습니다만, 고교야구는 분위기 한 번에 뒤집힙니다.']),1)};
// 타석 소개: 기록, 상성, 숨은 이야기
const bat=(m,W)=>{const b=m.batter.p,nv=on!==2||VO.has(m.batter.p.n),p=m.pitcher,k=b.id+'|'+m.inn+'|'+m.half;if(g.b===k)return;g.b=k;g.n++;const h=m.bs_.get(b.id)||{},s=b.sc||{},r=on_(m.bs),n=m.off.bi+1,mine=m.off.me,risp=m.bs[1]||m.bs[2],sit=[OUT[m.outs],r].filter(Boolean).join(', ');
 say(0,one('bat',[`${r||m.outs?sit+'. ':''}타석에는 ${n}번 타자, ${b.n}.`,`${n}번 타자, ${b.n}. ${b.bt==='좌'?'왼쪽':b.bt==='우'?'오른쪽':lr(b,0,p.th)<0?'왼쪽':'오른쪽'} 타석에 들어섭니다.${r?` ${sit}.`:''}`,nv&&`이어지는 타자, ${b.n}.${r?` ${sit}.`:''}`,h.ab>0&&`${b.n}. 오늘 ${h.ab}타수 ${h.h?h.h+'안타':'무안타'}입니다.${r?` ${sit}.`:''}`]),2,3600);
 const A=[],P=(id,t,w=1)=>{if(!g.said.has(id))A.push([id,t,w])},pw=b.st.pow??20,co=b.st.con??20,ey=b.st.eye??20,q=m.ps.get(p.id)||{};
 if(m.bs.every(Boolean))P('full'+m.inn+m.half,m.outs===2?'만루인데 투아웃입니다. 볼넷도 점수예요. 투수는 도망갈 곳이 없습니다.':'만루입니다. 배터리는 땅볼로 병살을 노리고 싶을 겁니다.',4);
 else if(risp&&m.outs<2&&m.bs[2])P('sf'+m.inn+m.half,'3루에 주자가 있으니 외야 뜬공 하나면 됩니다. 큰 스윙보다 정확하게 띄우는 게 중요해요.',3);
 else if(m.bs[0]&&!m.bs[1]&&m.outs<2&&(b.st.spd??40)<42)P('dp'+m.inn+m.half,`이 타자가 발이 빠른 편이 아니라서 병살을 조심해야 합니다.`,2);
 if(m.bs[0]&&!m.bs[1]&&(m.bs[0].st.spd??0)>=64)P('run'+m.bs[0].id,`1루 주자, 발이 아주 빠릅니다. 투수가 신경이 쓰이겠는데요.`,3);
 if(h.h>=2)P('hot'+b.id+h.h,`오늘 벌써 ${h.h}안타입니다. 공이 크게 보이는 날이 있거든요.`,3);if(h.k>=2)P('cold'+b.id+h.k,`오늘 삼진이 ${h.k}개예요. 마음이 급할 텐데, 공을 끝까지 봐야 합니다.`,2);
 if(s.ab>=20){const v=s.h/s.ab;if(v>=.32)P('avg'+b.id,`올해 타율이 ${hal(Math.round(v*100)/100)}입니다. 상대 배터리가 가장 까다로워하는 타자예요.`,2);else if(v<.2)P('avl'+b.id,`올해 타율이 ${J(hal(Math.round(v*100)/100),'으로/로')} 고민이 있습니다. 이런 선수가 하나 쳐 주면 팀이 살아나죠.`,2)}
 if(s.hr>=3)P('hr'+b.id,`올해 홈런이 ${s.hr}개입니다. 가운데로 몰리면 넘어갑니다.`,2);
 if(pw>=66)P('pow'+b.id,'한 방이 있는 타자입니다. 장타를 피하려면 낮게 던져야 해요.',1.5);if(ey>=66)P('eye'+b.id,'선구안이 좋습니다. 유인구에 잘 따라 나오지 않아요.',1.2);if(co>=68)P('con'+b.id,'방망이 중심에 맞히는 재주가 있습니다. 삼진 잡기가 어려워요.',1.2);
 if(b.bt!=='양'&&b.bt===p.th)P('lr'+p.id+b.bt,`${b.bt==='좌'?'왼손':'오른손'} 투수 대 ${b.bt==='좌'?'왼손':'오른손'} 타자입니다. 바깥으로 달아나는 공이 무섭죠.`,.6);
 if(q.n>=80)P('tire'+p.id+(q.n/12|0),`이 투수, 투구 수가 ${ten(q.n)}개를 넘었습니다. 공 끝이 조금씩 무뎌지고 있어요.`,2.4);
 if(mine&&(g.bio||0)<3&&typeof BIO==='function')try{const B=BIO(b),K=bioK(b);for(const i of[0,1])if(K>=B[i][2])P('bio'+b.id+i,one('bio',[`이 선수 이야기를 들었는데요. ${B[i][1]}.`,`이 선수에게는 이런 이야기가 있습니다. ${B[i][1]}.`,`경기 전에 감독님께 들은 이야기입니다. ${B[i][1]}.`]),i?1.4:2.2)}catch(e){}
 if(!A.length||Math.random()<.18)return;let z=A.reduce((s,x)=>s+x[2],0)*Math.random(),c=A[0];for(const x of A){z-=x[2];if(z<=0){c=x;break}}g.said.add(c[0]);if(/^bio/.test(c[0]))g.bio=(g.bio||0)+1;say(1,c[1],W?2:1,5200)};
const tac=(m,k,ev)=>{if(!k){const a=ev?.al||'',id=(ev?.bat?.id??'')+'|'+a;if((a==='sL'||a==='sR'||a==='bunt')&&!g.said.has('al'+id)&&Math.random()<.55){g.said.add('al'+id);say(1,a==='bunt'?one('alb',['1루수와 3루수가 많이 나와 있습니다. 번트를 대비하고 있어요.','내야가 번트를 예상하고 있습니다.']):one('als',[`야수들이 ${a==='sL'?'왼쪽':'오른쪽'}으로 치우쳤습니다. 이 타자의 타구 방향을 보고 움직였네요.`,`시프트가 걸렸습니다. ${a==='sL'?'오른쪽':'왼쪽'}이 비어 있는데, 밀어칠 수 있을까요.`]),2,4200)}return}const x={steal:'주자가 뜁니다!',bunt:'번트 자세를 취합니다.',slash:'번트 자세입니다.',hnr:'주자, 스타트를 끊습니다!',infield:'내야가 앞으로 나와 있습니다. 홈에서 잡겠다는 뜻입니다.',walk:'포수가 일어섰습니다. 거르고 갑니다.'}[k];if(!x)return;if(k==='steal'||k==='hnr')setTimeout(()=>say(0,x,3,1200),1000/sp);else say(0,x,2,2500)};
// 투구: 모든 공에 말을 붙이지 않는다
const pitch=(k,d,c,ev,lastP)=>{if(!d)return;const b=ev.bat,p=ev.pit,s=spot(b,p,d),v=d.v;
 if(k==='X'){if(ev.bunt)return say(0,'번트를 댔습니다!',3,1500);const w=WAY(ev),t=ev.bt;return say(0,t==='GB'?one('gb',['때렸습니다! 땅볼 타구!','쳤습니다, 내야 땅볼!','받아쳤습니다! 바닥으로 깔립니다!']):t==='LD'?ev.dist<48?one('lds',['받아쳤습니다! 낮고 빠른 타구!','강한 직선타!']):one('ld',[`받아쳤습니다! ${w}!`,`잘 맞았습니다! ${w}!`,`날카로운 타구! ${w}!`]):ev.dist>=84||ev.res==='HR'?one('fb',[`쳤습니다! ${w}, 큽니다!`,`퍼 올렸습니다! ${w} 깊은 곳!`,`높이 떴습니다! ${w}, 멀리 날아갑니다!`]):one('pf',['떠올랐습니다. 높이 떴습니다.',`${w}, 높이 뜬 공입니다.`]),3,1400)}
 if(lastP)return;
 if(c.b===3&&c.s===2)return k!=='F'&&say(0,one('fc',['풀카운트입니다!','쓰리 볼 투 스트라이크, 풀카운트!','이제 공 하나로 결정됩니다. 풀카운트.']),2,1500);
 if(v>=148&&!g.said.has('v'+p.id)){g.said.add('v'+p.id);return say(0,`${v}킬로! 빠릅니다.`,2,1500)}
 if(k==='S'&&c.s===2)return say(0,one('s2',[`${d.n}, 투 스트라이크!`,d.sw?`${d.n}에 방망이가 헛돕니다. 투 스트라이크.`:`꼼짝 못 했습니다. 투 스트라이크.`]),2,1500);
 if(k==='B'&&c.b===3)return Math.random()<.5&&say(0,one('b3',['볼 셋이 됐습니다.','또 빠집니다. 쓰리 볼.','크게 벗어납니다. 쓰리 볼.']),2,1400);
 if(k==='F'&&c.s===2&&Math.random()<.35)return say(0,'걷어 냅니다. 파울.',1,1200)};
const over=()=>say(0,one('hr',['담장 밖으로! 홈런! 홈런입니다!','계속 날아갑니다! 넘어갔습니다! 홈런!','외야수가 지켜봅니다! 담장, 넘어갔습니다! 홈런!','이 타구는 돌아오지 않습니다! 홈런!']),3,2500);
// 결과와 해설
const res=(ev,m,x)=>{const b=ev.bat,p=ev.pit,d=ev.pd?.at(-1),e=ev.pd?.at(-2),s=spot(b,p,d),r=ev.res,F=POSN[ev.fp]||'수비수',T0=x.mine,q=m.ps.get(p.id)||{},h=m.bs_.get(b.id)||{};let c='',hot=2;
 if(r==='HR'){const n=ev.runs;c=n===4?`만루 홈런입니다! 한꺼번에 넉 점!${on!==2||VO.has(b.n)?` 오늘의 주인공, ${b.n}.`:''}`:`${['','솔로 홈런입니다!','투런 홈런입니다!','쓰리런 홈런입니다!'][n]} 비거리 ${five(ev.dist)}미터!${on!==2||VO.has(b.n)?` 홈런의 주인공, ${b.n}.`:''}`;hot=3}
 else if(r==='K')c=ev.no?'삼진인데 공이 빠졌습니다! 1루로 뛰어서, 살았습니다!':ev.look?one('kl',['지켜봅니다. 삼진 아웃!','스트라이크 아웃! 얼어붙었습니다.']):one('ks',['헛스윙 삼진!','방망이가 허공을 가릅니다. 삼진 아웃!',`${d?.n||'결정구'}에 속았습니다. 삼진!`]);
 else if(r==='BB')c=ev.ci?'방망이가 미트에 닿았습니다. 타격 방해, 타자는 1루로 갑니다.':one('bb',['골라냈습니다. 볼넷.','볼넷입니다. 걸어 나갑니다.']);else if(r==='HBP')c='몸에 맞았습니다. 1루로 걸어 나갑니다.';else if(r==='IBB')c='고의사구로 1루를 채웁니다.';
 else if(r==='1B')c=ev.bunt?'번트 안타입니다! 절묘했습니다!':ev.bt==='FB'?one('hf',['수비 사이에 떨어집니다! 안타!','아무도 잡을 수 없는 곳에 떨어집니다! 안타!']):ev.ifh?'1루에서, 세이프! 내야 안타입니다!':one('h1',[`${{LF:'좌익수',CF:'중견수',RF:'우익수'}[ev.fp]||F} 앞에 떨어집니다. 안타!`,'빠져나갑니다! 안타입니다!',`안타입니다! ${b.n}.`]);
 else if(r==='2B')c=ev.wall?'담장을 직접 맞힙니다! 2루까지, 2루타!':one('h2',['그 사이 2루까지! 2루타입니다!','가르는 타구! 타자 주자 2루에 서서 들어갑니다!']);else if(r==='3B')c='2루를 돌아 3루까지! 3루타입니다!';
 else if(r==='DP')c=ev.tp?'3루 밟고, 2루, 그리고 1루까지! 삼중살입니다! 믿기지 않는 장면이 나왔습니다!':ev.bt==='GB'?one('dp',[`${F} 잡아서 2루, 1루로! 병살타입니다!`,'더블 플레이! 두 명이 한꺼번에 물러납니다!']):'직선타! 주자까지 잡혔습니다. 더블 아웃!';
 else if(r==='E')c=ev.bunt?'송구가 흔들렸습니다! 모두 살았습니다!':`아, 놓쳤습니다! ${F}의 실책!`;else if(r==='SF')c='외야로 떴고, 3루 주자 들어옵니다! 희생플라이!';else if(r==='SAC')c=ev.runs?'스퀴즈! 들어왔습니다! 성공입니다!':'주자를 보내고 타자는 아웃. 희생번트 성공입니다.';
 else if(r==='FC')c=ev.home?ev.runs?'홈으로 던졌습니다! 세이프! 점수가 들어옵니다!':'홈 승부! 태그, 아웃! 점수를 막아 냅니다!':'선행 주자를 잡습니다. 타자는 1루에.';else if(r==='PO')c='번트가 떴습니다. 잡혔습니다.';else if(r==='SB'&&ev.rd)c='살았습니다! 협살을 빠져나와 2루까지 갑니다!';else if(ev.d13)c=ev.hold?'포수가 던지지 못합니다. 주자 2루에 들어갑니다.':r==='SB'?'홈으로 뜁니다! 세이프! 더블스틸 성공입니다!':'홈으로 던집니다! 태그, 아웃! 더블스틸을 막아 냈습니다!';else if(ev.rd)c=one('rd',['런다운에 걸렸습니다! 1루와 2루 사이, 아웃!','몰아갑니다! 태그, 아웃입니다!']);else if(r==='SB')c=one('sb',['세이프! 도루 성공입니다!','들어갔습니다! 도루 성공!']);else if(r==='CS')c='태그, 아웃! 도루 실패입니다.';else if(r==='WP')c='공이 뒤로 빠졌습니다! 주자들이 움직입니다!';else if(r==='BK')c='보크가 선언됐습니다. 주자들이 한 베이스씩 갑니다.';else if(r==='PK')c=one('pk',['견제! 1루에서, 아웃! 주자가 걸렸습니다!','돌아서며 1루에! 태그, 아웃입니다!']);else if(r==='PE')c='견제구가 빠졌습니다! 주자는 2루로 갑니다!';
 else if(r==='GO')c=one('go',[`${F} 잡아서 1루에, 아웃.`,`${F} 앞 땅볼. 여유 있게 아웃입니다.`]);else if(r==='LO')c=ev.off>12?`${J(F,'이/가')} 따라가서, 낚아챕니다!`:one('lo',[`${F} 정면! 잡혔습니다.`,`잘 맞았는데 ${F}에게 걸립니다.`]);else if(r==='FO')c=ev.iff?'인필드플라이가 선언됩니다. 타자 아웃.':ev.off>24?`${J(F,'이/가')} 달려가서, 잡아냅니다! 멋진 수비!`:one('fo',[`${J(F,'이/가')} 잡아냅니다.`,`${F}에게 잡혔습니다. 아웃.`]);
 say(0,c,hot===3||ev.runs||r==='K'||/[123]B/.test(r)||r==='DP'||r==='SB'||r==='CS'||r==='PK'||r==='PE'||ev.home?3:2,3200);
 // 점수가 나면 흐름을 정리한다
 if(ev.walkoff&&ev.runs)say(0,r==='HR'?'끝내기 홈런입니다! 경기가 그대로 끝납니다!':'끝내기입니다! 주자가 홈을 밟았습니다!',3,7000);
 else if(ev.runs){const a=ev.half,s0=x.s0,s1=ev.sc,l0=lead(m,s0),l1=lead(m,s1),t=tn(m,a),d=Math.abs(s1[0]-s1[1]);const z_=`${Math.max(...s1)} 대 ${Math.min(...s1)}`;say(0,s0[0]+s0[1]===0?`${t}, 점수를 냅니다! 먼저 앞서갑니다! ${z_}.`:l1==null?`동점입니다! 승부를 원점으로 돌립니다! ${z_}.`:l1===a&&l0!==a?`역전입니다! 경기를 뒤집습니다! ${z_}.`:l1===a?`${t}, 점수를 냅니다! 더 달아납니다! ${z_}.`:`${t}, 점수를 냅니다! 따라붙습니다! ${z_}.`,3,7000)}
 if(ev.feat&&!ev.walkoff)for(const[k,n]of ev.feat){const t=k==='b2b'?(n>2?'세 타자 연속 홈런입니다! 믿을 수가 없습니다!':'두 타자 연속 홈런입니다!'):k==='chr'?'연타석 홈런입니다! 오늘 방망이가 뜨겁습니다!':k==='cycle'?'사이클링 히트! 대기록이 나왔습니다!':k==='h4'&&n===4?'네 번째 안타입니다! 오늘은 막을 수가 없습니다!':k==='run'&&n===4?'안타가 멈추지 않습니다! 또 이어집니다!':k==='k10'&&n===10?'오늘 탈삼진이 두 자릿수를 넘었습니다!':'';if(t)say(0,t,/b2b|chr|cycle/.test(k)?3:2,7000)}
 if(m.over)return;
 // 해설: 가장 할 말이 있는 것 하나만
 const A=[],P=(w,...t)=>A.push([w+Math.random()*.6,t]),dv=d&&e?Math.abs(d.v-e.v):0,w1=x.w1,dw=Math.abs(w1-x.w0);
 if(ev.zz?.hit&&T0&&/^(\dB|HR)$/.test(r))P(6,`${s||'그 코스'}, 노리고 있었습니다. 벤치에서 준비를 잘해서 내보냈네요.`,'저건 우연이 아닙니다. 기다리던 공이 온 거예요.');
 if(ev.zz?.aim&&!T0&&/^(K|GO|FO|DP|LO)$/.test(r))P(4,'포수가 요구한 자리에 정확히 들어갔습니다. 배터리 호흡이 좋아요.');
 if(ev.slash&&/[123]B/.test(r))P(6,'번트 자세로 내야를 끌어내고 쳤어요. 작전이 제대로 통했습니다.');if(x.a==='hnr'&&/[123]B/.test(r))P(5,'주자가 뛰면서 내야에 구멍이 생겼습니다. 히트앤드런의 교과서네요.');
 if(ev.read)P(3.5,'같은 작전이 되풀이되니까 상대가 읽고 있습니다. 한 번 섞어 줘야 해요.');
 if(r==='HR')P(5,s==='한가운데'?`${d.n} 실투입니다. 한가운데로 몰렸어요. 저 공은 놓치지 않죠.`:`${s} 공인데 저걸 넘깁니다. 힘과 기술이 다 있어야 가능한 타구예요.`,`맞는 순간 알았습니다. 타구 속도가 ${five(ev.EV)}킬로 가까이 나왔어요.`,'홈런이 나오는 각도로 정확히 떴습니다. 소리부터 달랐어요.');
 if(r==='K'&&!ev.no){if(ev.look)P(3,`${s} 꽉 찬 공입니다. 저건 손이 안 나가죠.`,'타자가 노린 공이 아니었어요. 허를 찔렸습니다.');else if(outz(d))P(3.4,`스트라이크 존을 벗어난 공인데 방망이가 따라 나왔습니다. ${d.n}의 각이 좋았어요.`);if(dv>=13)P(3.6,`앞 공과 속도 차이가 ${five(dv)}킬로쯤 됩니다. 타이밍을 완전히 빼앗았어요.`);if(q.k>=5)P(2.6,`오늘 삼진만 ${q.k}개째입니다.`);P(1.2,`${J(d?.n||'결정구','이/가')} 오늘 좋습니다.`)}
 if(/BB|HBP/.test(r)){if(q.bb>=3)P(3.4,`볼넷이 ${q.bb}개째입니다. 제구가 흔들리고 있어요.`);P(1.3,'공짜 주자가 가장 아픕니다. 이런 주자가 꼭 들어오거든요.','타자가 잘 참았습니다. 나쁜 공에 손대지 않았어요.')}
 if(/^[123]B$/.test(r)&&!ev.bunt){if(ev.xba<.22)P(3,'잘 맞은 타구는 아니었는데 코스가 좋았습니다. 야구가 이래서 어렵죠.');else if(ev.EV>=150)P(2.8,`타구 속도가 ${five(ev.EV)}킬로쯤 됩니다. 수비가 움직일 틈이 없었어요.`);if(s==='한가운데')P(2.4,`${d.n}, 가운데로 몰렸습니다. 투수가 아쉬워하네요.`);else if(s)P(1.6,`${s}, 어려운 공을 잘 받아쳤습니다.`);if(h.h>=3)P(4,`오늘 ${h.h}안타입니다. 막을 방법이 안 보여요.`)}
 if(r==='LO'||r==='FO'||r==='GO'){if(ev.xba>.55)P(3,'타자는 억울하겠습니다. 저 정도로 맞으면 보통은 안타예요.');if(ev.dist>=96&&r==='FO')P(3,`${five(ev.dist)}미터쯤 날아갔습니다. 조금만 더 뻗었으면 넘어갔어요.`);if(ev.off>24)P(3.2,'첫발이 빨랐습니다. 저건 수비가 안타 하나를 지운 겁니다.','타구 판단이 정확했어요. 낙구 지점을 미리 알고 뛰었습니다.');if(r==='GO'&&d?.ly<-.4)P(1.4,'낮게 던져서 땅볼을 끌어냈습니다. 투수가 원하던 그림이에요.')}
 if(r==='DP')P(3.5,'투수에게는 가장 고마운 결과입니다. 공 하나로 위기를 정리했어요.','타자가 땅볼을 의식했어야 합니다. 저 상황에서는 띄워야죠.');if(r==='E')P(3.4,ev.press?'압박을 받으니 손이 급해졌습니다.':'고교야구에서는 이런 실책 하나가 경기를 바꿉니다. 빨리 잊어야 해요.');
 if(r==='SAC')P(2.4,'번트는 쉬워 보여도 어렵습니다. 연습량이 보이네요.');if(r==='PO')P(2.6,'번트는 띄우면 안 됩니다. 무릎으로 높이를 맞춰야 해요.');if(ev.rd)P(5,...(r==='SB'?['던질 때를 놓쳤어요. 끝까지 뛰어가서 몰았어야 합니다.']:['수비가 공을 적게 던졌습니다. 협살은 빨리 끝내야 이기는 겁니다.','주자가 스타트를 너무 일찍 끊었어요. 투수가 보고 있었습니다.']));else if(ev.d13)P(5,ev.hold?'3루 주자가 신경 쓰여서 못 던진 거예요. 이러면 병살도 없어집니다.':r==='SB'?'1루 주자가 송구를 끌어냈어요. 약속된 작전입니다.':'중간에서 끊은 판단이 좋았습니다. 준비된 수비네요.');else if(r==='SB')P(3,'투수 동작을 완전히 읽었습니다. 스타트에서 이미 승부가 났어요.');if(r==='CS'&&!ev.rd&&!ev.d13)P(3,'포수 송구가 좋았습니다. 무리한 시도였을 수도 있겠네요.');if(r==='SF')P(2,'욕심내지 않고 자기 일을 했습니다. 이런 타격이 팀을 이기게 하죠.');if(r==='WP')P(2.4,'떨어지는 공은 몸으로 막아 줘야 합니다. 포수가 아쉬워하겠어요.');
 if(dw>=.16)P(3.3,`이 장면 하나로 흐름이 움직입니다. ${T0===(w1>x.w0)?'공격':'수비'} 쪽으로 분위기가 넘어왔어요.`);
 if(ev.endHalf&&ev.bases0.filter(Boolean).length>=2&&!ev.runs)P(3.6,`주자를 두고 물러납니다. 이런 기회가 자주 오지 않거든요.`);
 A.sort((a,b)=>b[0]-a[0]);const z=A[0];if(z&&(z[0]>2.2||Math.random()<.5)){if(z[0]>3.2&&Math.random()<.3)say(0,one('ask',r==='HR'?['지금 타구, 어떻게 보셨습니까?','정말 완벽한 타구였는데요.']:['지금 장면, 어떻게 보셨습니까?','이번 승부는 어떻게 보셨습니까?','쉽지 않은 장면이었는데요.']),2,5200,r==='HR'?1700:0);say(1,one('an'+r,z[1]),2,r==='HR'?9000:6000,r==='HR'?1500:0)}};
const chg=(m,n,me)=>{const p=typeof n==='string'?m.pitcher:n;say(0,`여기서 투수를 바꿉니다.${on!==2||VO.has(p.n)?` 마운드에 오르는 투수, ${p.n}.`:''}`,2,5000);say(1,one('chg',[`${five(kmh(p.st.vel))}킬로 안팎을 던지는 투수입니다. 앞 투수와 공이 다르니 타자들이 적응해야 해요.`,'주자가 있는 상황에서 올라오면 첫 공이 가장 중요합니다.',`${p.th==='좌'?'왼손':'오른손'} 투수로 바꿔서 흐름을 끊어 보겠다는 생각이네요.`]),2,7000)};
const end=(m,win,draw,champ)=>{stop();const w=lead(m);if(m.cold&&!m.rainc)say(0,'점수 차가 벌어져 여기서 경기가 끝납니다. 콜드게임입니다.',3,9000);say(0,draw?`경기 끝났습니다! ${sc_(m)}. 승부를 가리지 못했습니다.`:champ&&win?`경기 끝났습니다! 우승입니다! 전국의 정상에 섰습니다!`:`경기 끝났습니다! ${tn(m,w)}, 승리합니다! ${sc_(m)}.`,3,9000);
 if(m.tp)say(1,`오늘 승부처는 ${m.tp.x.split(' ')[0]}, 그 장면이었습니다.`,3,12000);say(1,champ&&win?'이야, 우리 선수들 정말 고생 많았습니다. 평생 잊지 못할 하루가 될 거예요.':win?'준비한 야구를 했습니다. 표정이 참 좋네요.':draw?'두 팀 모두 물러서지 않았습니다. 좋은 경기였어요.':'고개 숙일 필요 없습니다. 이런 경기가 선수를 키웁니다.',3,18000,champ&&win?2600:900)};
const api={VO,onTog:null,open,inn,sit,bat,tac,pitch,over,res,chg,end,say,stop,wait,prime,set on(v){on=v;if(!v)stop()},get on(){return on},set speed(v){if(v>=4)stop();sp=v},hasV,_:{J,hal,spot,one,Q:()=>[cur,...Q]}};return api})();
