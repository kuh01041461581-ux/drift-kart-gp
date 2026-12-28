// 교가·응원가: 학교 이름과 고장이 들어간 가사를 짓고, 곡을 붙여 취주악대와 합창으로 부른다. 모든 소리는 기기 안에서 만든다
const SONG=(()=>{
const rg=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
// 고장마다 산과 물
const LAND=[['북악산','한강물'],['금정산','남해 물결'],['팔공산','금호강'],['계양산','서해 물결'],['무등산','영산강'],['계룡산','금강물'],['태화산','동해 물결'],['전월산','금강물'],['광교산','한강물'],['설악산','동해 물결'],['속리산','남한강'],['칠갑산','서해 물결'],['모악산','만경강'],['월출산','남해 물결'],['소백산','낙동강'],['지리산','남해 물결'],['한라산','푸른 바다']];
const jo=(w,a,b)=>w+((w.charCodeAt(w.length-1)-0xAC00)%28?a:b);
const MOOD={hymn:['장엄하게',86],march:['행진곡으로',106],bright:['경쾌하게',120],grad:['졸업',80]};
function lyrics(kind,name,region,seed){const R=rg(seed),p=a=>a[Math.floor(R()*a.length)],[mt,wt]=LAND[region]||LAND[0],nm=name;
 if(kind==='g')return['벚꽃 흩날리던 그 봄날 우리','흙 묻은 유니폼 함께 웃었지','울고 웃던 세 번의 여름',`잊지 않으리 ${nm}`,'불 꺼진 운동장 돌아보면서','못다 한 인사를 바람에 싣고','다시 만날 그날까지 달려가자','안녕 나의 친구여 안녕'];
 if(kind==='a')return[
  p([`${mt} 푸른 정기 가슴에 안고`,`${mt} 솟은 아래 터를 잡으니`,`동트는 ${mt} 우러러보며`]),
  p([`${wt} 굽이치는 배움의 언덕`,`${wt} 바라보며 뜻을 모으네`,`${wt} 흘러흘러 꿈을 키우네`]),
  p(['진리의 등불 아래 서로 손잡고','땀방울 구슬 되어 빛나는 그날','비바람 불어와도 굽힘이 없이']),
  p([`빛나라 그 이름 ${nm}`,`영원히 푸르러라 ${nm}`,`나가자 내일로 ${nm}`])];
 return[
  p([`오 오 오 ${nm}`,`일어나라 ${nm}`,`함께 가자 ${nm}`]),
  p(['날려라 저 하늘 끝까지','달려라 저 홈을 향하여','던져라 이 한 공 온 힘을']),
  p([`오 오 오 ${nm}`,`포기는 없다 ${nm}`,`우리는 하나 ${nm}`]),
  p(['오늘의 승리는 우리 것','푸른 용 우리가 오른다','끝까지 외치자 이겨라'])]}
const DIG='영일이삼사오육칠팔구';const clean=s=>s.replace(/[0-9]/g,d=>DIG[d]).replace(/[^가-힣 ]/g,'');
// 작곡: 음 길이와 높이
const RH={1:[[8]],2:[[3,5],[4,4]],3:[[2,2,4],[1.5,.5,6]],4:[[2,2,1,3],[1.5,.5,2,4],[1,1,2,4]],5:[[1.5,.5,1,1,4],[1,1,1,1,4],[2,1,1,1,3]],6:[[1.5,.5,1,1,2,2],[1,1,1.5,.5,1,3],[1,1,2,1,1,2]],7:[[1.5,.5,1,1,1.5,.5,2],[1,1,1,1,1,1,2],[1,.5,.5,1,1,2,2]],8:[[1.5,.5,1,1,1,1,1,1],[1,1,.5,.5,1,1,1,2],[1,.5,.5,1,1,.5,.5,3]],9:[[.5,.5,1,1,1,1,.5,.5,2]],10:[[.5,.5,.5,.5,1,1,1,.5,.5,2]],11:[[.5,.5,.5,.5,1,.5,.5,1,.5,.5,2]],12:[[.5,.5,.5,.5,1,1,.5,.5,.5,.5,1,1]]};
const SC=[0,2,4,5,7,9,11],deg=d=>12*Math.floor(d/7)+SC[(d%7+7)%7],CH={I:[0,2,4],ii:[1,3,5],iii:[2,4,6],IV:[3,5,7],V:[4,6,8],vi:[5,7,9]};
function compose(kind,ly,mood,seed){const R=rg(seed^0x5bd1),p=a=>a[Math.floor(R()*a.length)],bpm=kind==='c'?p([132,138,144]):(MOOD[mood]||MOOD.march)[1],key=kind==='c'?p([57,58,60]):p([56,57,58,60]),b=60/bpm,N=[],C=[],LN=[];
 const prog=[p([['I','IV','I','V'],['I','vi','IV','V'],['I','V','vi','V']]),p([['I','IV','V','I'],['vi','IV','V','I'],['I','ii','V','I']]),p([['IV','I','ii','V'],['vi','iii','IV','V'],['IV','V','iii','vi']]),p([['I','IV','V','I'],['I','vi','V','I'],['IV','ii','V','I']])];
 const c1=p([[0,2,4,4],[4,2,0,2],[0,4,5,4],[2,3,4,2]]),c2=p([[4,3,2,1],[5,4,2,1],[2,4,3,1]]),cf=[[c1,c2],[c1,p([[4,2,1,0],[3,4,1,0]])],[p([[5,7,6,4],[4,5,7,7],[7,6,5,4]]),p([[5,4,3,4],[7,5,3,1]])],[p([[7,6,5,4],[4,5,7,4]]),p([[4,2,1,0],[5,3,1,0]])]];
 let T0=2*4;// 전주 두 마디
 const phrase=(txt,L,t0,up)=>{let ws=txt.split(' ').filter(Boolean),syl=ws.join(''),tot=syl.length,h=0,k=0;while(k<ws.length-1&&h+ws[k].length<=Math.ceil(tot*.62)){h+=ws[k].length;k++}if(!h)h=Math.min(tot,7);const parts=tot>1&&h<tot?[syl.slice(0,h),syl.slice(h)]:[syl];LN.push([t0*b,(t0+16)*b,txt]);
  parts.forEach((s,q)=>{const n=Math.min(12,s.length),span=parts.length===1?2:1,rh=RH[n]?p(RH[n]):Array(n).fill(8/n);let t=t0+q*8;[...s].slice(0,12).forEach((ch,i)=>{const du=rh[i]*span,bar=Math.floor((t-t0)/4+1e-6),ct=cf[L][parts.length===1?1:q],u=(t-t0-q*8)/8/span*3,a=Math.floor(u),d=ct[a]+((ct[a+1]??ct[a])-ct[a])*(u-a),cd=CH[prog[L][Math.min(3,bar)]],strong=Math.abs(t%2)<.01||du>=1.5;let g=Math.round(d);if(strong){let best=99;for(const o of[-7,0,7])for(const c of cd){const e=Math.abs(c+o-d);if(e<best){best=e;g=c+o}}}
    if(L===3&&q===parts.length-1&&i===n-1)g=g>3?7:0;N.push({t:t*b,d:du*b-(i===n-1?.22:0),m:key+deg(g)+up,s:ch,L});t+=du})});
  prog[L].forEach((c,i)=>C.push({t:(t0+i*4)*b,d:4*b,c:CH[c].map(x=>key+deg(x)+up),r:key+deg(CH[c][0])+up}))};
 const SH=[];
 if(kind==='a'||kind==='g'){ly.forEach((l,i)=>phrase(l,kind==='g'?i%4:Math.min(3,i),T0+i*16,0));T0+=ly.length*16}
 else{const nm=ly.nm;ly.forEach((l,i)=>phrase(l,Math.min(3,i),T0+i*16,0));T0+=ly.length*16;
  for(let k=0;k<4;k++){const w=k%2?'이겨라 '+nm:'최강 '+nm,s=w.replace(' ',''),st=w.indexOf(' ');[...s].slice(0,8).forEach((ch,i)=>SH.push({t:(T0+k*4+(i<st?i*.5:Math.max(1,st*.5)+(i-st)*.5))*b,d:.42*b,s:ch}));LN.push([(T0+k*4)*b,(T0+k*4+4)*b,w+'!'])}T0+=16;
  ly.forEach((l,i)=>phrase(l,Math.min(3,i),T0+i*16,2));T0+=ly.length*16}
 return{kind:kind==='g'?'a':kind,b,key,N,C,SH,LN,len:(T0+4)*b,beats:T0,mood}}
/* ---------- 소리 만들기: 작업 스레드에서도 돌도록 바깥을 참조하지 않는다 ---------- */
function DSP(P){const fs=24000,n=Math.ceil((P.len+1.6)*fs),L=new Float32Array(n),R=new Float32Array(n),VL=new Float32Array(n),VR=new Float32Array(n),TP=Math.PI*2,hz=m=>440*Math.pow(2,(m-69)/12);let sd=12345;const rnd=()=>{sd=Math.imul(sd,1664525)+1013904223|0;return(sd>>>0)/4294967296},nz=()=>rnd()*2-1;
 const V={a:[760,1250,2600],E:[540,1850,2550],v:[590,960,2600],e:[480,1950,2600],o:[400,720,2550],u:[340,780,2450],U:[360,1380,2450],i:[285,2250,3000]},J=['a','E','ia','iE','v','e','iv','ie','o','oa','oE','oe','io','u','uv','ue','ui','iu','U','Ui','i'];
 // 앞소리: 종류, 소음 높이, 길이
 const CO=[['k',1900],['kk',1900],['n',1500],['t',3800],['tt',3800],['r',1300],['m',1000],['p',900],['pp',900],['s',6500],['ss',6800],['-',0],['j',4200],['jj',4400],['ch',4000],['kh',1900],['th',3800],['ph',900],['h',0]];
 function seq(notes){const o=notes.map(x=>{const c=x.s.charCodeAt(0)-0xAC00;return{...x,c:Math.floor(c/588),v:Math.floor(c%588/28),f:c%28}});
  const LK={1:0,4:2,7:3,8:5,16:6,17:7,19:9,20:10,22:12,23:14,24:15,25:16,26:17};
  o.forEach((x,i)=>{const y=o[i+1];if(!y||y.t-(x.t+x.d)>.35)return;if(y.c===11&&LK[x.f]!==undefined){y.c=LK[x.f];x.f=0}else if((y.c===2||y.c===6)&&[1,2,24].includes(x.f))x.f=21;else if((y.c===2||y.c===6)&&[7,19,20,22,23,25].includes(x.f))x.f=4;else if((y.c===2||y.c===6)&&[17,26].includes(x.f))x.f=16;else if(y.c===18&&[1,7,17].includes(x.f)){y.c={1:15,7:16,17:17}[x.f];x.f=0}else if(y.c===5&&[4,8].includes(x.f))x.f=8});return o}
 // 한 사람의 노래: 성대 펄스를 모음 공명에 통과시킨다
 function sing(notes,o){const sc=o.sc,S=[0,0,0,0,0].map(()=>[0,0]),F=[500,1500,2600,3500,4500],TG=[...F],B=[80,95,130,220,320];let ph=0,f0=hz(notes[0].m+o.oct),amp=0,na=0,ns1=0,ns2=0,tilt=0,asp=0,vp=rnd()*6,nf=4000,bright=o.br;const pan=o.pan,gl=Math.cos((pan+1)*Math.PI/4)*o.g,gr=Math.sin((pan+1)*Math.PI/4)*o.g;const co=S.map(()=>[0,0,0]);o._g=o._h=o._z=0;
  for(let q=0;q<notes.length;q++){const x=notes[q],nx=notes[q+1],t0=x.t+o.dl+(rnd()-.5)*o.jt,end=Math.min(x.t+x.d,nx?nx.t-.004:1e9)+o.dl,vw=J[x.v],a=V[vw[0]],b=V[vw[vw.length-1]],dip=vw.length>1,C=CO[x.c],k=C[0],pre={n:.085,m:.085,r:.05,s:.11,ss:.12,h:.075,ch:.10,j:.075,jj:.07,k:.055,t:.055,p:.055,kk:.075,tt:.075,pp:.075,kh:.095,th:.095,ph:.095,'-':0}[k]||0,cl=['k','t','p','j'].includes(k)?.04:['kk','tt','pp','jj'].includes(k)?.06:['kh','th','ph','ch'].includes(k)?.035:0;
   const fin=x.f,nas=[4,5,6,16,21,10].includes(fin),lat=[8,9,11,12,13,14,15].includes(fin),stp=fin&&!nas&&!lat,fl=nas?Math.min(.13,x.d*.3):lat?Math.min(.12,x.d*.28):stp?Math.min(.07,x.d*.2):0;
   const i0=Math.max(0,Math.round((t0-pre)*fs)),i1=Math.min(n,Math.round((end+(nx&&nx.t-end<.1?0:.07))*fs)),m1=x.sh?0:hz(x.m+o.oct)*o.dt,dur=end-t0;let pb=nx&&notes[q-1]?0:0;
   for(let i=i0;i<i1;i++){const t=i/fs-t0;
    if((i&31)===0){let g,h=0,z=0,w;// 목표 공명과 세기
     if(t<0){const u=(t+pre)/pre,ta=t+pre;w=0;
      if(k==='n'||k==='m'){TG[0]=270;TG[1]=C[1];TG[2]=2400;g=.42}
      else if(k==='r'){TG[0]=350;TG[1]=1350;TG[2]=2350;g=.34}
      else if(k==='h'){for(let j=0;j<3;j++)TG[j]=a[j];g=.05;h=.55}
      else if(k==='s'||k==='ss'){g=0;z=.55*Math.sin(Math.min(1,u*1.15)*Math.PI);nf=vw[0]==='i'?4600:C[1]}
      else if(ta<cl){g=['k','t','p'].includes(k)?.10:0;TG[0]=220;TG[1]=(a[1]+C[1])/2}
      else{const r=(ta-cl)/(pre-cl);g=0;z=(k==='j'||k==='jj'||k==='ch'?.5:.62)*Math.exp(-r*(k.length>1&&k!=='ch'&&k[1]==='h'?1.6:3));nf=C[1];if(k[1]==='h')h=.34*(1-r*.3);TG[1]=(a[1]+C[1])/2;TG[0]=300}
     }else{w=dip?Math.min(1,Math.max(0,(t-.02)/Math.min(.11,dur*.4))):1;for(let j=0;j<3;j++)TG[j]=a[j]+(b[j]-a[j])*w;g=1;const r=end-(i/fs);
      if(r<fl){if(nas){TG[0]=270;TG[1]=fin===16||fin===10?1000:fin===21?850:1500;TG[2]=2300;g=.45}else if(lat){TG[0]=380;TG[1]=1250;TG[2]=2800;g=.55}else{g=r<fl*.75?0:.6}}
      if(r<.05&&!(nx&&nx.t-end<.03))g*=Math.max(0,r/.05);if(x.sh)h=.10}
     o._g=g;o._h=h;o._z=z;const kf=t<0?.30:.16;for(let j=0;j<3;j++)F[j]+=(TG[j]*sc-F[j])*kf;F[3]=3450*sc;F[4]=4400*sc;
     for(let j=0;j<5;j++){const c=-Math.exp(-TP*B[j]/fs),bb=2*Math.exp(-Math.PI*B[j]/fs)*Math.cos(TP*Math.min(F[j],11000)/fs);co[j][0]=1-bb-c;co[j][1]=bb;co[j][2]=c}}
    amp+=(o._g-amp)*.006;asp+=(o._h-asp)*.01;na+=(o._z-na)*.03;
    if(x.sh){const u=Math.max(0,Math.min(1,t/x.d));f0=o.shf*(1.16-u*.34+Math.sin(q*1.7)*.05)}else{f0+=(m1-f0)*.0011;}
    vp+=TP*(5.1+o.vr)/fs;const dep=x.sh?0:Math.min(1,Math.max(0,(t-.22)/.3))*.0085,ff=f0*(1+Math.sin(vp)*dep);ph+=ff/fs;if(ph>=1)ph-=1;
    // KLGLOTT88 꼴의 성대 파형
    const oq=.62;let s=0;if(ph<oq){const u=ph/oq;s=(2*u-3*u*u)*1.9}tilt+=(s-tilt)*bright;const nn=nz();let y=tilt*amp+nn*(asp*.13+amp*.012);
    for(let j=4;j>=0;j--){const st=S[j],c=co[j],v=c[0]*y+c[1]*st[0]+c[2]*st[1];st[1]=st[0];st[0]=v;y=v}
    const kk=2*Math.sin(Math.PI*Math.min(nf,9500)/fs);ns2+=kk*ns1;const hp=nn*na-ns2-.55*ns1;ns1+=kk*hp;y=y*.9+ns1*.22;
    VL[i]+=y*gl;VR[i]+=y*gr}}}
 // 악기
 const add=(i,v,p)=>{if(i<n){L[i]+=v*(1-p*.5);R[i]+=v*(1+p*.5)}};
 function brass(t,d,m,g,p,br){const f=hz(m),a=Math.round(t*fs),e=Math.min(n,Math.round((t+d+.08)*fs));let p1=rnd(),p2=rnd(),p3=rnd(),l1=0,l2=0;for(let i=a;i<e;i++){const u=(i-a)/fs,en=Math.min(1,u/.035)*(u<.12?1-.25*(u/.12):.75)*Math.min(1,Math.max(0,(d+.08-u)/.08)),v=1+Math.sin(u*31+m)*.004*Math.min(1,u*2);p1=(p1+f*v/fs)%1;p2=(p2+f*1.0035*v/fs)%1;p3=(p3+f*.9968*v/fs)%1;const s=(p1+p2+p3)*2/3-1,c=Math.min(.9,(br*(.35+.65*en)+f*2)/fs*4);l1+=(s-l1)*c;l2+=(l1-l2)*c;add(i,l2*en*g,p)}}
 function tuba(t,d,m,g){const f=hz(m),a=Math.round(t*fs),e=Math.min(n,Math.round((t+d)*fs));let q=0,l=0;for(let i=a;i<e;i++){const u=(i-a)/fs,en=Math.min(1,u/.02)*Math.exp(-u*2.2)*Math.min(1,(d-u)/.03);q=(q+f/fs)%1;l+=((q*2-1)*.6+Math.sin(q*TP)*.7-l)*.16;add(i,l*en*g,0)}}
 function drum(t,k,g,p=0){const a=Math.round(t*fs),D={b:.42,s:.17,c:1.6,h:.05,p:.085}[k],e=Math.min(n,a+Math.round(D*fs));let l=0,q=0,h=0;for(let i=Math.max(0,a);i<e;i++){const u=(i-a)/fs,w=nz();let v=0;if(k==='b'){q+=(52+95*Math.exp(-u*32))/fs;v=Math.sin(q*TP)*Math.exp(-u*9)*1.2+w*Math.exp(-u*90)*.2}else if(k==='s'){q+=190/fs;l+=(w-l)*.5;v=(w-l)*Math.exp(-u*24)*.8+Math.sin(q*TP)*Math.exp(-u*30)*.45}else if(k==='c'){l+=(w-l)*.62;v=(w-l)*Math.exp(-u*2.6)*.5}else if(k==='h'){l+=(w-l)*.75;v=(w-l)*Math.exp(-u*80)*.5}else{const j=u*1000%9;l+=(w-l)*.34;h+=(l-h)*.09;v=(l-h)*Math.exp(-u*46)*(u<.018?.5+.5*Math.sin(j*2):1)*1.7}add(i,v*g,p)}}
 const b=P.b,ch=P.kind==='c',mar=P.mood!=='hymn'||ch;
 const mel=seq(P.N),shw=seq(P.SH.map(x=>({...x,sh:1,m:60})));
 // 합창: 남녀 여덟 사람. 조금씩 다른 목소리와 박자
 const CR=ch?[[0,1.0,-.7],[0,.95,.6],[0,1.04,-.2],[0,.98,.9],[12,1.16,-.9],[12,1.19,.3],[0,.92,.1],[12,1.13,.75]]:[[0,1.0,-.6],[0,.94,.5],[0,1.05,-.15],[12,1.17,.7],[12,1.14,-.8],[12,1.20,.2],[0,.97,.85]];
 CR.forEach(([oc,sc,pan],i)=>{const o={oct:oc,sc,pan,g:.20*(oc?.8:1),dt:Math.pow(2,(rnd()-.5)*18/1200),dl:rnd()*.022,jt:ch?.03:.018,vr:rnd()*.9,br:.30+rnd()*.12,shf:(oc?310:165)*(1+rnd()*.16)};if(mel.length)sing(mel,o);if(shw.length)sing(shw,{...o,g:o.g*1.5,jt:.045,br:.6})});
 // 반주
 const bt=k=>k*b;P.C.forEach(c=>{const up=c.c.map(m=>m<62?m+12:m>74?m-12:m);if(mar){for(let k=0;k<4;k++){if(k%2===0)tuba(c.t+bt(k),b*.85,(k?c.c[2]:c.r)-24+(c.r-24<33?12:0),.34);else up.forEach((m,j)=>brass(c.t+bt(k),b*.42,m,.045,j-1,1500));if(ch&&k%2)up.forEach((m,j)=>brass(c.t+bt(k+.5),b*.3,m,.035,j-1,1700))}}else{tuba(c.t,b*1.9,c.r-24+(c.r-24<33?12:0),.32);tuba(c.t+bt(2),b*1.9,c.c[2]-24,.26);up.forEach((m,j)=>brass(c.t,b*3.85,m,.045,j-1,1100))}});
 mel.forEach(x=>{brass(x.t,x.d*.95,x.m+12,ch?.05:.038,.3,2400);if(x.L>=2||ch)brass(x.t,x.d*.95,x.m+(x.L===3?4:3)+0,.022,-.4,1800)});
 // 전주와 끝맺음
 const K=P.key,fan=[[0,1,0],[1,.5,4],[1.5,.5,7],[2,2,12],[4,1,9],[5,1,7],[6,.5,4],[6.5,.5,2],[7,1,7]];fan.forEach(([t,d,m])=>{brass(bt(t),d*b*.9,K+12+m,.085,.2,3200);brass(bt(t),d*b*.9,K+m+(m===12?-5:4),.05,-.3,2200)});tuba(0,b*1.8,K-12,.34);tuba(bt(4),b*1.8,K-12+5,.34);tuba(bt(6),b*1.8,K-12-5+0,.34);
 const E=bt(P.beats);[0,4,7,12].forEach((m,j)=>brass(E,b*2.6,K+12+m+(ch?2:0),.075,j/2-.7,2600));tuba(E,b*2.6,K-12+(ch?2:0),.4);drum(E,'c',.35);drum(E,'b',.7);
 for(let k=0;k<P.beats;k++){const t=bt(k),q=k%4;if(mar){if(q%2===0)drum(t,'b',.62);if(ch){if(q%2)drum(t,'s',.34);drum(t+b/2,'h',.16,.4);drum(t,'h',.12,.4)}else{drum(t,'s',q%2?.26:.10,.2);drum(t+b*.5,'s',.09,.2);if(q===3){drum(t+b*.25,'s',.08,.2);drum(t+b*.75,'s',.10,.2)}}}else if(q===0)drum(t,'b',.35);if(k%16===0)drum(t,'c',.20,-.3)}
 // 응원 박수: 짝짝 짝짝짝
 if(ch){const cp=(t,g)=>{for(let j=0;j<9;j++)drum(t+(rnd()-.35)*.035,'p',g*(.5+rnd()*.5),rnd()*2-1)};for(let k=0;k<P.beats;k+=4){const sh=P.SH.some(s=>s.t>=bt(k)-.01&&s.t<bt(k+4)-.01);if(k<8){[0,1,2,2.5,3].forEach(x=>cp(bt(k+x),.24))}else if(sh)[3,3.5].forEach(x=>cp(bt(k+x),.26));else[1,3].forEach(x=>cp(bt(k+x),.17))}
  let l=0,h=0;for(let i=0;i<n;i++){const w=nz();l+=(w-l)*.12;h+=(l-h)*.02;const v=(l-h)*.022*(1+.4*Math.sin(i/fs*.9));L[i]+=v;R[i]+=v*.9}}
 // 잔향: 강당과 구장
 const wet=ch?.20:.27,rv=(X,ds)=>{const O=new Float32Array(n);for(const[d,g]of ds){const D=Math.round(d*fs),bf=new Float32Array(D);let p=0,lp=0;for(let i=0;i<n;i++){const y=bf[p];lp+=(y-lp)*.45;bf[p]=X[i]+lp*g;p=p+1===D?0:p+1;O[i]+=y*.25}}for(const d of[.0051,.0017]){const D=Math.round(d*fs),bf=new Float32Array(D);let p=0;for(let i=0;i<n;i++){const y=bf[p],v=O[i]+y*.6;bf[p]=v;O[i]=y-v*.6;p=p+1===D?0:p+1}}return O};
 const vg=ch?.95:1.05;let e1=0,e2=0;for(let i=0;i<n;i++){VL[i]*=vg;VR[i]*=vg;e1+=VL[i]*VL[i];e2+=L[i]*L[i]}const rt=Math.sqrt(e1/Math.max(e2,1e-9)),bg=Math.min(3,Math.max(.25,rt/(ch?1.15:1.35)));for(let i=0;i<n;i++){L[i]=L[i]*bg+VL[i];R[i]=R[i]*bg+VR[i]}
 const z=ch?1.35:1,rl=rv(L,[[.0353*z,.80],[.0411*z,.78],[.0467*z,.76],[.0531*z,.74]]),rr=rv(R,[[.0367*z,.80],[.0397*z,.78],[.0481*z,.76],[.0517*z,.74]]);let pk=1e-6;for(let i=0;i<n;i++){L[i]+=rl[i]*wet;R[i]+=rr[i]*wet;const a=Math.abs(L[i]),c=Math.abs(R[i]);if(a>pk)pk=a;if(c>pk)pk=c}
 // 부드러운 눌림으로 소리를 고르게
 const g=2.1/pk;for(let i=0;i<n;i++){const f=Math.min(1,(n-i)/(fs*.5));L[i]=Math.tanh(L[i]*g)*.86*f;R[i]=Math.tanh(R[i]*g)*.86*f}
 return{L,R,fs}}
function render(P){return new Promise(res=>{let u;try{const w=new Worker(u=URL.createObjectURL(new Blob([`const DSP=${DSP.toString()};onmessage=e=>{const r=DSP(e.data);postMessage(r,[r.L.buffer,r.R.buffer])}`],{type:'text/javascript'})));const fb=()=>{w.terminate();URL.revokeObjectURL(u);setTimeout(()=>res(DSP(P)),30)};w.onmessage=e=>{res(e.data);w.terminate();URL.revokeObjectURL(u)};w.onerror=fb;w.postMessage(P)}catch(e){setTimeout(()=>res(DSP(P)),30)}})}
/* ---------- 재생 ---------- */
let ac=null,cur=null,vol=1;const BUF=new Map();const ctx=()=>{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{});return ac};
const make=(kind,name,region,s)=>{const nm=clean(name)||'우리 학교',ly=(s.ly&&s.ly.length?s.ly:lyrics(kind,name,region,s.seed)).map(clean).filter(x=>x.trim());ly.nm=nm;return compose(kind,ly,s.mood||'march',s.seed)};
async function buffer(id,mk){if(BUF.has(id))return BUF.get(id);const P=mk(),r=await render(P),c=ctx(),b=c.createBuffer(2,r.L.length,r.fs);b.copyToChannel(r.L,0);b.copyToChannel(r.R,1);b.LN=P.LN;if(BUF.size>3)BUF.delete(BUF.keys().next().value);BUF.set(id,b);return b}
function stop(f=.25){if(!cur)return;const x=cur;cur=null;try{x.g.gain.cancelScheduledValues(ac.currentTime);x.g.gain.setTargetAtTime(0,ac.currentTime,f/3);x.s.stop(ac.currentTime+f+.05)}catch(e){}x.end?.()}
async function play(id,mk,o={}){const my={};stop(.1);play.tk=my;const b=await buffer(id,mk);if(play.tk!==my)return null;const c=ctx(),s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=!!o.loop;g.gain.value=(o.vol??1)*vol;s.connect(g);g.connect(c.destination);const t0=c.currentTime;s.start(0,o.from||0);cur={s,g,id,t0:t0-(o.from||0),b,end:o.end};s.onended=()=>{if(cur&&cur.s===s){cur=null;o.end?.()}};return b}
const now=()=>cur?{id:cur.id,t:ac.currentTime-cur.t0,LN:cur.b.LN}:null;
// 직접 만든 음원(수노 등)을 이 기기에 보관
const DB=()=>new Promise((r,j)=>{const q=indexedDB.open('cheongryong-song',1);q.onupgradeneeded=()=>q.result.createObjectStore('f');q.onsuccess=()=>r(q.result);q.onerror=()=>j(q.error)});
const put=async(k,v)=>{const d=await DB();return new Promise((r,j)=>{const t=d.transaction('f','readwrite');v===null?t.objectStore('f').delete(k):t.objectStore('f').put(v,k);t.oncomplete=()=>r();t.onerror=()=>j(t.error)})},get=async k=>{const d=await DB();return new Promise(r=>{const q=d.transaction('f').objectStore('f').get(k);q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)})};
async function own(k,file){const ab=await file.arrayBuffer(),b=await ctx().decodeAudioData(ab.slice(0));b.LN=[];await put(k,ab).catch(()=>{});BUF.set('own|'+k,b);return b}
async function ownBuf(k){if(BUF.has('own|'+k))return BUF.get('own|'+k);const ab=await get(k).catch(()=>null);if(!ab)return null;const b=await ctx().decodeAudioData(ab.slice(0));b.LN=[];BUF.set('own|'+k,b);return b}
const prompt=(kind,name,s,ly)=>kind==='a'?`[스타일] Korean high school alma mater anthem, ${s.mood==='hymn'?'solemn, slow, orchestral':s.mood==='bright'?'bright, uplifting':'marching band, brass, snare drum'}, mixed student choir, unison singing, major key, Korean lyrics\n\n[Verse]\n${ly.join('\n')}`:`[스타일] Korean baseball cheering song, energetic stadium chant, brass band, big drums, crowd claps, male and female crowd vocals, 138 bpm, call and response, Korean lyrics\n\n[Chorus]\n${ly.join('\n')}\n\n[Chant]\n최강 ${name}! 이겨라 ${name}!\n\n[Chorus]\n${ly.join('\n')}`;
return{lyrics,compose,make,DSP,play,stop,now,own,ownBuf,put,prompt,hash,rg,MOOD,LAND,ctx,set vol(v){vol=v;if(cur)cur.g.gain.setTargetAtTime(v,ac.currentTime,.1)},get on(){return!!cur}}})();
