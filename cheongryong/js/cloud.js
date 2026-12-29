// ── 사이트판 자료 꾸러미: 올릴 수 있는 파일 수가 정해져 있어 얼굴·매니저·관중·광고 그림을 몇 장씩 묶어 두고, 쓰일 때 그 묶음만 받아 푼다
(()=>{const U={},L={},GIF='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',f0=window.fetch.bind(window);
const by=s=>{const t=atob(s),n=t.length,b=new Uint8Array(n);for(let i=0;i<n;i++)b[i]=t.charCodeAt(i);return b};
// 그림 이름 → 묶음 파일
const pk=n=>{let m;return(m=/^f(\d+)$/.exec(n))?'img/pk/f'+(m[1]/4|0):(m=/^hf?(\d+)$/.exec(n))?'img/pk/h'+(m[1]/5|0):(m=/^sp(\d+)(_\d)?$/.exec(n))?'img/pk/s'+(m[1]/3|0):(m=/^fn(\d+)[b0-3]$/.exec(n))?'img/pk/w'+(m[1]/3|0):(m=/^mc(\d+)(_\d)?$/.exec(n))?'img/pk/m'+m[1]:(m=/^ad\d+([sw])$/.exec(n))?'img/pk/a'+m[1]:(m=/^fan(\d+)n?$/.exec(n))?'model/fan/'+m[1]:null};
const nm=u=>{let m=/^(?:\.\/)?img\/((?:fn|f|hf|h|sp|mc|ad)\d\w*)\.webp(?:#.*)?$/.exec(u);if(m)return pk(m[1])?m[1]:null;m=/^model\/fan\/(\d+n?)\.webp$/.exec(u);return m?'fan'+m[1]:null};
const D=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
const swap=()=>document.querySelectorAll('img[data-n]').forEach(e=>{const u=U[e.dataset.n];if(u&&D.get.call(e).startsWith(GIF))D.set.call(e,u)});
const load=(k,t=0)=>L[k]=L[k]||f0(k+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{for(const n in j)if(n!=='b'&&!U[n])U[n]=URL.createObjectURL(new Blob([by(j[n])],{type:'image/webp'}));swap();return j}).catch(e=>{delete L[k];if(t<2)return new Promise(r=>setTimeout(r,900)).then(()=>load(k,t+1));throw e});
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:true,get(){return D.get.call(this)},set(v){const n=typeof v==='string'?nm(v):null;this._w=n;if(!n)return D.set.call(this,v);this.dataset.n=n;if(U[n])return D.set.call(this,U[n]);load(pk(n)).then(()=>{if(this._w!==n)return;U[n]?D.set.call(this,U[n]):this.dispatchEvent(new Event('error'))},()=>this._w===n&&this.dispatchEvent(new Event('error')))}});
const RX=/<img\b([^>]*?)\ssrc=(["'])(img\/(?:fn|f|hf|h|sp|mc|ad)\d\w*\.webp(?:#\d*)?)\2/g,rw=s=>typeof s==='string'&&s.includes('img/')?s.replace(RX,(a,b,q,u)=>{const n=nm(u);if(!n)return a;if(!U[n])load(pk(n)).catch(()=>0);return`<img data-n="${n}"${b} src=${q}${U[n]||GIF+'#'+n}${q}`}):s;
const H=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(Element.prototype,'innerHTML',{...H,set(v){H.set.call(this,rw(v))}});
const ia=Element.prototype.insertAdjacentHTML;Element.prototype.insertAdjacentHTML=function(p,s){return ia.call(this,p,rw(s))};
// 3D 모델(.bin)은 공개 링크에서도 뜨도록 같은 이름의 .json에 담아 두었다
window.fetch=async(u,o)=>{if(typeof u!=='string'||!/^model\/.*\.bin$/.test(u))return f0(u,o);const j=await load(u.slice(0,-4));return new Response(by(j.b).buffer)};
window.PKU={U,L,load}})();
// ── 사이트판 저장: 이 기기에 저장하면서, 같은 계정으로 연 다른 기기에서도 이어 할 수 있게 본인만 볼 수 있는 자리에 한 벌 더 둔다
window.CLOUD=(()=>{const K='cheongryong-save-1',TK='cheongryong-save-t',C={mem:null};let doc=null,ok=0,tm=0,busy=0,again=0;
const lt=()=>{try{return +localStorage.getItem(TK)||0}catch(e){return C.t||0}},st=t=>{C.t=t;try{localStorage.setItem(TK,t)}catch(e){}};
const cur=()=>{try{const s=localStorage.getItem(K);if(s)return s}catch(e){}try{return S?JSON.stringify(S):null}catch(e){return null}};
const gz=async s=>{const b=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());let o='';for(let i=0;i<b.length;i+=32768)o+=String.fromCharCode(...b.subarray(i,i+32768));return btoa(o)};
const un=z=>new Response(new Blob([Uint8Array.from(atob(z),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
async function push(){if(!doc||!ok)return;if(busy){again=1;return}busy=1;try{const s=cur();if(s)await doc.set({t:lt(),z:await gz(s)})}catch(e){}busy=0;if(again){again=0;arm()}}
const arm=()=>{clearTimeout(tm);tm=setTimeout(push,6000)};
C.dirty=()=>{st(Date.now());arm()};
const put=(s,t)=>{C.mem=s;st(t);try{localStorage.setItem(K,s)}catch(e){}};
async function pull(){const q=await doc.get();if(q.metadata&&q.metadata.fromCache)return;ok=1;if(!q.exists){if(cur())arm();return}const d=q.data();if(!d||!d.z||!(d.t>lt()+1500)){if(lt()>(d&&d.t||0)+1500)arm();return}
 const s=await un(d.z),o=JSON.parse(s);if(!o.pl||!o.fac)return;const T=document.querySelector('#title');if(T&&!T.hidden){put(s,d.t);title();return}
 if(document.querySelector('#match')&&!document.querySelector('#match').hidden)return;
 const i=await modal(`<h2>다른 기기의 기록이 있습니다</h2><p>다른 기기에서 더 나중에 저장한 기록이 있습니다. 어느 쪽으로 이어 할까요?</p>`,[['다른 기기 기록으로 이어하기','hot'],['지금 기록으로 계속','w']]);if(i===0){put(s,d.t);S=load();fixCustom();enter()}else C.dirty()}
(async()=>{try{if(!window.claude||!claude.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(!id)return;doc=db.doc('data/users/'+id+'/save');for(let n=0;n<3&&!ok;n++){try{await pull()}catch(e){}if(!ok)await new Promise(r=>setTimeout(r,4000))}}catch(e){}})();
addEventListener('visibilitychange',()=>{if(document.hidden&&tm){clearTimeout(tm);push()}});return C})();
