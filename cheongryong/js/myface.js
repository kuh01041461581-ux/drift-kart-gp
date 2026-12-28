// 내 사진으로 감독 얼굴 만들기(6.8). 사진 위에서 눈·코·입·턱·볼 자리를 맞추면 3D 머리를 펼친 그림 위에 그 얼굴을 옮겨 그린다. 사진은 이 기기 밖으로 나가지 않는다
const MYF=(()=>{
const TW=768,CP=800,NM=['왼쪽 눈','오른쪽 눈','코끝','입','턱 끝','왼쪽 볼','오른쪽 볼'];
// 처음 자리(정사각형 틀에서의 비율). 눈 사이 거리를 1로 볼 때 코끝 .57, 입 1.08, 턱 1.78 아래, 볼은 옆으로 1.07
const E0=.42,D0=.125,P0=()=>[[.5-D0,E0],[.5+D0,E0],[.5,E0+.57*2*D0],[.5,E0+1.08*2*D0],[.5,E0+1.78*2*D0],[.5-1.07*2*D0,E0+.55*2*D0],[.5+1.07*2*D0,E0+.55*2*D0]];
const cvs=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h||w;return c},sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
// 얇은 판 휘기: 기준점은 정확히 지나고 그 사이는 매끄럽게 옮긴다
function tps(A,B){const n=A.length,N=n+3,U=(p,q)=>{const r=(p[0]-q[0])**2+(p[1]-q[1])**2;return r<1e-12?0:r*Math.log(r)},M=[];for(let i=0;i<N;i++){const r=new Float64Array(N+2);if(i<n){for(let j=0;j<n;j++)r[j]=U(A[i],A[j]);r[n]=1;r[n+1]=A[i][0];r[n+2]=A[i][1];r[N]=B[i][0];r[N+1]=B[i][1]}else for(let j=0;j<n;j++)r[j]=i===n?1:A[j][i-n-1];M.push(r)}
 for(let c=0;c<N;c++){let p=c;for(let r=c+1;r<N;r++)if(Math.abs(M[r][c])>Math.abs(M[p][c]))p=r;[M[c],M[p]]=[M[p],M[c]];const d=M[c][c]||1e-12;for(let r=0;r<N;r++){if(r===c)continue;const f=M[r][c]/d;if(f)for(let k=c;k<N+2;k++)M[r][k]-=f*M[c][k]}}
 const X=M.map((r,i)=>[r[N]/(r[i]||1e-12),r[N+1]/(r[i]||1e-12)]);return p=>{let x=X[n][0]+X[n+1][0]*p[0]+X[n+2][0]*p[1],y=X[n][1]+X[n+1][1]*p[0]+X[n+2][1]*p[1];for(let i=0;i<n;i++){const u=U(p,A[i]);x+=X[i][0]*u;y+=X[i][1]*u}return[x,y]}}
const loadI=s=>new Promise((ok,no)=>{const m=new Image();m.onload=()=>ok(m);m.onerror=no;m.src=s});
// C: 800x800으로 오린 사진, P: 기준점 7개(0~1), b: 머리 모양과 목을 빌릴 얼굴 번호
async function build(C,P,b,put){await M3.load();const g=M3._t.headG('b0_0_0_0_0','hi',b),p=g.attributes.position,uv=g.attributes.uv,nm=g.attributes.normal,ix=g.index.array,G=g.groups[0]||{start:0,count:ix.length},on=new Set(),TR=[],Z=new Map(),ce=(x,y)=>(x/.004|0)*4096+(y/.004|0);
 // 입안과 눈구멍 안쪽 면은 같은 그림 자리를 함께 쓴다. 앞에서 보이는 겉면만 남긴다
 for(let t=G.start;t<G.start+G.count;t+=3){const I=[ix[t],ix[t+1],ix[t+2]],a=q=>(q(I[0])+q(I[1])+q(I[2]))/3,nz=a(i=>nm.getZ(i));if(nz<.08)continue;const x=a(i=>p.getX(i))+.5,y=a(i=>p.getY(i)),z=a(i=>p.getZ(i)),c=ce(x,y);TR.push([I,nz,c,z]);if(!(Z.get(c)>z))Z.set(c,z)}
 const OT=TR.filter(([I,nz,c,z])=>z>Z.get(c)-.013-.004*Math.min(6,Math.sqrt(1-Math.min(1,nz*nz))/nz));for(const[I]of OT)for(const i of I)on.add(i);const V=[...on].filter(i=>nm.getZ(i)>.05);
 const at=(u,v)=>{let k=V[0],m=9;for(const i of V){const d=(uv.getX(i)-u)**2+(1-uv.getY(i)-v)**2;if(d<m){m=d;k=i}}return[p.getX(k)*10,p.getY(k)*10]};
 const A=[at(.378,.352),at(.612,.352),at(.5,.525),at(.504,.664),at(.506,.838)];let xl=9,xr=-9;for(const i of V)if(Math.abs(p.getY(i)*10-A[2][1])<.07&&nm.getZ(i)>.12){xl=Math.min(xl,p.getX(i)*10);xr=Math.max(xr,p.getX(i)*10)}A.push([xl,A[2][1]],[xr,A[2][1]]);
 const f=tps(A,P.map(q=>[q[0]*CP,q[1]*CP])),S={},s=i=>S[i]=S[i]||f([p.getX(i)*10,p.getY(i)*10]),B=cvs(TW),c=B.getContext('2d',{willReadFrequently:true});c.imageSmoothingQuality='high';
 OT.sort((a,b)=>a[3]-b[3]);for(const[I]of OT){const d=I.map(i=>[uv.getX(i)*TW,(1-uv.getY(i))*TW]);if(d.some(q=>q[1]>TW*.90||q[1]<TW*.14))continue;if(Math.max(...d.map(q=>q[0]))-Math.min(...d.map(q=>q[0]))>TW*.2)continue;const q=I.map(s),[x0,y0]=q[0],[x1,y1]=q[1],[x2,y2]=q[2],D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);if(Math.abs(D)<1e-3)continue;
  const a=((d[1][0]-d[0][0])*(y2-y0)-(d[2][0]-d[0][0])*(y1-y0))/D,e=((d[2][0]-d[0][0])*(x1-x0)-(d[1][0]-d[0][0])*(x2-x0))/D,h=((d[1][1]-d[0][1])*(y2-y0)-(d[2][1]-d[0][1])*(y1-y0))/D,k=((d[2][1]-d[0][1])*(x1-x0)-(d[1][1]-d[0][1])*(x2-x0))/D;
  const mx=(d[0][0]+d[1][0]+d[2][0])/3,my=(d[0][1]+d[1][1]+d[2][1])/3;c.save();c.beginPath();d.forEach((z,i)=>{const l=Math.hypot(z[0]-mx,z[1]-my)||1,w=1+.9/l;c[i?'lineTo':'moveTo'](mx+(z[0]-mx)*w,my+(z[1]-my)*w)});c.closePath();c.clip();c.transform(a,h,e,k,d[0][0]-a*x0-e*y0,d[0][1]-h*x0-k*y0);c.drawImage(C,0,0);c.restore()}
 const O=cvs(TW);O.getContext('2d',{willReadFrequently:true}).drawImage(await loadI(b<78?`img/f${b}.webp`:FX.skf(b)),0,0,TW,TW);
 // 얼굴 테두리와 목은 바탕을, 생김새는 사진을 따른다
 FX.part(O,B,TW,TW*.2,TW*.17,TW*.8,TW*.9,(x,y)=>{const u=x/TW,v=y/TW,d=Math.hypot((u-.5)/.285,(v-.50)/.40);return(1-sm(.76,1,d))*sm(.192,.245,v)*(1-sm(.835,.872,v))},128);
 // 증명사진: 눈 사이 80, 눈높이 173에 맞춘다
 const Q=cvs(400),z=Q.getContext('2d'),dx=(P[1][0]-P[0][0])*CP,dy=(P[1][1]-P[0][1])*CP,k=80/Math.hypot(dx,dy);z.fillStyle='#e6eaf2';z.fillRect(0,0,400,400);z.translate(200,173);z.rotate(-Math.atan2(dy,dx));z.scale(k,k);z.translate(-(P[0][0]+P[1][0])/2*CP,-(P[0][1]+P[1][1])/2*CP);z.imageSmoothingQuality='high';put?put(z):z.drawImage(C,0,0);
 return{t:O.toDataURL('image/jpeg',.88),p:Q.toDataURL('image/jpeg',.88)}}
// 사진 고르기. 그만두면 아무 일도 일어나지 않는다(부르는 쪽 화면은 그대로 열려 있다)
const pick=()=>new Promise(r=>{const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=()=>i.files[0]&&r(i.files[0]);i.click()});
// 맞추는 화면을 연다. 다 만들면 새 얼굴 번호를, 그만두면 0을 돌려준다
async function open(file,b){const u=URL.createObjectURL(file);let im;try{im=await loadI(u)}catch(e){UIT('읽을 수 없는 사진입니다');URL.revokeObjectURL(u);return 0}return edit(im,b).finally(()=>URL.revokeObjectURL(u))}
async function edit(im,b){const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;let P=P0(),z=1,ox=0,oy=0,own=new Set(),out=0,busy=0;const fit=()=>Math.max(1/iw,1/ih);
 const r=await modal(`<h2>내 사진으로 감독 만들기</h2><p>사진을 끌고 키워 얼굴을 틀에 맞춘 다음, 점을 눈·코·입·턱·볼 끝으로 옮기세요. 정면을 보고 밝게 찍은 사진이 잘 됩니다.</p><div class="myf_"><canvas width="${CP}" height="${CP}"></canvas><i class="mg_"></i>${NM.map((n,i)=>`<button data-m="${i}" aria-label="${n}"><b>${n}</b></button>`).join('')}</div><label class="myz_"><span>크기</span><input type="range" min="100" max="700" value="100" aria-label="사진 크기"></label><p class="sub">사진은 이 기기 안에만 저장됩니다.</p>`,[['이 얼굴로 만들기','hot'],['취소','w']],{on:B=>{const w=B.querySelector('.myf_'),c=w.querySelector('canvas'),g=c.getContext('2d'),R=B.querySelector('input'),M=[...w.querySelectorAll('[data-m]')];
  const cl_=()=>{const s=fit()*z,W=iw*s,H=ih*s;ox=Math.max(.35-W,Math.min(.65,ox));oy=Math.max(.35-H,Math.min(.65,oy))},dr=()=>{cl_();const s=fit()*z*CP;g.fillStyle='#1a2234';g.fillRect(0,0,CP,CP);g.imageSmoothingQuality='high';g.drawImage(im,ox*CP,oy*CP,iw*s,ih*s);M.forEach((m,i)=>{m.style.left=P[i][0]*100+'%';m.style.top=P[i][1]*100+'%'})};
  const s0=fit();ox=(1-iw*s0)/2;oy=(1-ih*s0)/2;dr();
  const zoom=(n,cx=.5,cy=.5)=>{n=Math.max(1,Math.min(7,n));const k=n/z;ox=cx-(cx-ox)*k;oy=cy-(cy-oy)*k;z=n;R.value=z*100;dr()};R.oninput=()=>zoom(R.value/100,.5,.52);
  const pt=e=>{const q=w.getBoundingClientRect();return[(e.clientX-q.left)/q.width,(e.clientY-q.top)/q.height]},A=new Map();let m=-1,pd=0;
  w.onpointerdown=e=>{e.preventDefault();w.setPointerCapture(e.pointerId);const q=pt(e);A.set(e.pointerId,q);if(A.size===1){m=-1;let d=.075;P.forEach((p,i)=>{const l=Math.hypot(p[0]-q[0],p[1]-q[1]);if(l<d){d=l;m=i}});w.classList.toggle('mv_',m>=0);M.forEach((x,i)=>x.classList.toggle('on',i===m))}else{m=-1;const[a,b_]=[...A.values()];pd=Math.hypot(a[0]-b_[0],a[1]-b_[1])}};
  w.onpointermove=e=>{const o=A.get(e.pointerId);if(!o)return;const q=pt(e);A.set(e.pointerId,q);if(A.size>1){const[a,b_]=[...A.values()],d=Math.hypot(a[0]-b_[0],a[1]-b_[1]);if(pd)zoom(z*d/pd,(a[0]+b_[0])/2,(a[1]+b_[1])/2);pd=d;return}
   if(m>=0){P[m]=[Math.max(.02,Math.min(.98,P[m][0]+q[0]-o[0])),Math.max(.02,Math.min(.98,P[m][1]+q[1]-o[1]))];own.add(m);
    // 눈을 옮기면 아직 손대지 않은 점은 눈 사이 거리에 맞춰 따라간다
    if(m<2){const[a,b_]=P,X=(a[0]+b_[0])/2,Y=(a[1]+b_[1])/2,vx=b_[0]-a[0],vy=b_[1]-a[1];P0().forEach((p,i)=>{if(i<2||own.has(i))return;const s=(p[0]-.5)/(2*D0),t=(p[1]-E0)/(2*D0);P[i]=[X+vx*s-vy*t,Y+vy*s+vx*t]})}dr()}else{ox+=q[0]-o[0];oy+=q[1]-o[1];dr()}};
  w.onpointerup=w.onpointercancel=e=>{A.delete(e.pointerId);pd=0;w.classList.remove('mv_')};w.onwheel=e=>{e.preventDefault();const q=pt(e);zoom(z*Math.exp(-e.deltaY*.0016),q[0],q[1])};MYF._t={P,set:(a,q)=>{P=a||P;if(q){z=q[0];ox=q[1];oy=q[2]}dr()},cv:c};MYF._cv=c}});
 if(r!==0)return 0;const C=cvs(CP);C.getContext('2d').drawImage(MYF._cv,0,0);UIT('얼굴을 만들고 있습니다');try{const s=fit()*z*CP,o=await build(C,P,b,c=>c.drawImage(im,ox*CP,oy*CP,iw*s,ih*s));FX.setMy({...o,b});return FX.US+FX.my().v}catch(e){console.warn(e);UIT('얼굴을 만들지 못했습니다. 다른 사진으로 해 보세요');return 0}}
return{pick,open,edit,build,P0}})();
