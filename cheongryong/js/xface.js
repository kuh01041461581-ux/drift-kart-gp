// 표정과 말하는 입: 표정 사진을 한 장으로 묶어 대화창 초상화와 프로필에서 통째로 바꿔 끼운다(얼굴을 합성하지 않는다). 사진은 tools/xface/face.py가 묶는다
/* img/xe{단원}.webp 12칸, img/xf{관중}.webp 12칸 또는 4칸, img/xp{단원}_{칸}.webp 프로필의 큰 사진
   칸: 0 미소 1 웃음 2 활짝 3 놀람 4 울상 5 삐짐 6 화남 7 수줍음 8 아 9 이 10 우 11 오. 관중 4칸은 웃음, 활짝, 놀람, 울상
   XFACE.html(종류 'e'|'f', 번호)  초상화 태그     XFACE.run(초상화, 글)  글의 따옴표 안을 소리 내어 읽듯 입을 움직이고 문장마다 표정을 고른다
   XFACE.prof(상자, 단원, 한마디)  프로필의 표정 화면  */
const XFACE=(()=>{
 const NM=['미소','웃음','활짝','놀람','울상','삐짐','화남','수줍음'],FULL=new Set([0,1,14,15,16,17]),B4=[0,0,1,2,3,3,3,0];
 const full=(k,i)=>k==='e'||FULL.has(i),calm=()=>typeof OP!=='undefined'&&OP.r;
 // 칸 → 배경 자리. 옆 칸이 비치지 않게 칸마다 0.5% 안쪽을 쓴다
 const at=(c,f)=>{if(!f)c=c>7?0:B4[c];const x=c%4,y=c/4|0;return`${((x*1.01+.005)/3.04*100).toFixed(3)}% ${f?((y*1.01+.005)/2.03*100).toFixed(3):50}%`};
 const html=(k,i)=>{const f=full(k,i),s=`background-image:url(img/x${k}${i}.webp);background-size:404% ${f?303:101}%;background-position:${at(0,f)}`;return`<i class="pt_ xe_${f?' full_':''}"><b style="${s}"></b><b class="on" style="${s}"></b></i>`};
 // 문장의 기분. 앞에서부터 먼저 맞는 것
 const MOOD=[[6,/화났|화가 나|버럭|혼낼|그만하세요|용서 (안|못)/],[5,/찾았잖아요|(^|[^무])서운|삐졌|삐친|삐침|치사|왜 이제|너무해|잊으신|장난칠 거|흥[,!]|이러기/],[4,/아쉽|아쉬|속상|눈물|울먹|울었|훌쩍|미안|죄송|걱정|아깝게|패배|끊어졌|삐끗|아파|다쳤|모자라|지갑이 비|떠나|헤어|하락|(사기|명성|컨디션|체력|유대) -\d/],[3,/어머|깜짝|놀라|놀랐|세상에|진짜요\?|정말요\?|어떻게 (아|알)|아무한테도|헉|!\?|\?!|늦는대요|비명|갑자기|몰랐|뭐예요|벌써/],[7,/부끄|쑥스|수줍|떨리|떨려|두근|얼굴을 들지|얼굴을 묻|빨개|붉어|고마워|감사해|어깨에 머리|등 뒤에 숨|작은 목소리|비밀|좋아해|보고 싶/],[2,/하하|신나|신났|최고|이겼|우승|축하|만세|박수|손뼉|파이팅|대박|꽃가루|웃음이|한참을 웃|맛있|재밌|재미있|일어섰|좋아했습니다|사기 \+([89]|\d\d)/],[1,/!|웃었|웃으|웃기|좋아요|좋네요|좋겠|기뻐|즐거|상승|회복|\+\d/]];
 const mood=s=>{for(const[m,r]of MOOD)if(r.test(s))return m;return 0};
 const VW=[8,9,8,9,8,9,8,9,11,11,11,11,11,10,10,11,10,10,9,9,9],vis=c=>{const n=c.charCodeAt(0)-0xAC00;return n>=0&&n<11172?VW[(n/28|0)%21]:-1},shut=c=>{const n=(c.charCodeAt(0)-0xAC00)%28;return n===16||n===17||n===18||n===26};
 // 글 → [시각(초), 칸] 순서표. 말하는 동안에는 웃는 얼굴이나 입 모양만 오가고, 울상·삐짐·화남·수줍음은 그 표정을 지킨 채 말한다
 function plan(t,f){const L=[];let k=0,q=0,last=-1;const put=(s,c)=>{if(c!==last){L.push([s,c]);last=c}};
  const S=String(t||'').replace(/<[^>]*>/g,'').match(/[^.!?…]*(?:[.!?…]+["”']?|$)/g)?.filter(x=>x.trim())||[];
  for(const s of S){const m=mood(s),hold=!f||m>3,rest=m===2||m===3?1:m;put(k,m);if(m===2||m===3)k+=hold?0:.55;
   for(const c of s){if(c==='"'||c==='“'||c==='”'){q=c==='“'?1:c==='”'?0:1-q;continue}if(!q){k+=.018;continue}const v=vis(c);
    if(v<0){if(/[,.!?…]/.test(c)){put(k,hold?m:rest);k+=c===','?.16:.26}else k+=.035;continue}
    if(!hold){if(v===last)put(k-.04,rest);put(k,v)}k+=.105;if(!hold&&shut(c)){put(k-.03,rest);k+=.02}}
   put(k,m);k+=.12;if(k>14)break}
  return{L,end:k}}
 const show=(el,c,f,soft)=>{if(el._c===c)return;el._c=c;const[a,b]=el.children,on=a.classList.contains('on')?a:b,off=on===a?b:a;if(soft){off.style.backgroundPosition=at(c,f);off.classList.add('on');on.classList.remove('on')}else on.style.backgroundPosition=at(c,f)};
 // put(칸, 부드럽게): 그리는 쪽이 정한다
 function drive(live,t,f,put){const P=plan(t,f),t0=performance.now()+140;let i=0,cur=-1,bl=0,nb=t0+P.end*1000+1200+Math.random()*2200;const go=(c,s)=>{if(c===cur)return;const lip=c>7||cur>7;cur=c;put(c,s??!lip)};go(P.L[0]?.[1]??0,1);if(calm())return;
  const iv=setInterval(()=>{if(!live()){clearInterval(iv);return}const n=performance.now(),s=(n-t0)/1000;let c=-1;while(i<P.L.length&&P.L[i][0]<=s)c=P.L[i++][1];if(c>=0)go(c);else if(i>=P.L.length&&f&&(cur===0||bl)){if(bl&&n>bl){bl=0;go(0,0);nb=n+2400+Math.random()*3400}else if(!bl&&n>nb){bl=n+115;go(7,0)}}},33);return()=>clearInterval(iv)}
 const run=(el,t)=>{if(!el)return;const f=el.classList.contains('full_');drive(()=>el.isConnected,t,f,(c,s)=>show(el,c,f,s))};
 /* 프로필: 큰 사진 열두 장을 겹쳐 두고 켜고 끈다 */
 const pq=t=>(/"([^"]+)"/.exec(t||'')||[])[1]||'';
 function prof(x,i,line){if(!x||x._on)return;x._on=1;const say=pq(line);x.innerHTML=`<div class="xph_">${Array.from({length:12},(_,k)=>`<img alt="" src="img/xp${i}_${k}.webp"${k?'':' class="on"'}>`).join('')}<p class="xsay_"></p></div><div class="xmd_">${NM.map((n,k)=>`<button data-xm="${k}" class="${k?'':'on'}">${n}</button>`).join('')}${say?'<button data-xs="1" class="hot_">말 걸기</button>':''}</div>`;
  const I=[...x.querySelectorAll('img')],B=[...x.querySelectorAll('[data-xm]')],p=x.querySelector('.xsay_');let stop=null,tk=0;const put=c=>{I.forEach((m,k)=>m.classList.toggle('on',k===c));if(c<8)B.forEach((b,k)=>b.classList.toggle('on',k===c))};
  x.onclick=e=>{const b=e.target.closest('button');if(!b){const k=B.findIndex(z=>z.classList.contains('on'));B[(k+1)%8].click();return}e.stopPropagation();if(typeof SFX!=='undefined')SFX.play('tap');stop?.();const id=++tk;p.textContent='';
   if(b.dataset.xs){const t=`"${say}"`;Promise.all(I.map(m=>m.decode?.().catch(()=>{}))).then(()=>{if(id!==tk||!x.isConnected)return;stop=drive(()=>x.isConnected&&id===tk,t,1,put);p.textContent=say})}else put(+b.dataset.xm)}}
 return{html,run,prof,mood,plan,NM}})();
