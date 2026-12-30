/* 把畫面接到 GAS 後台。每個動作只送一次，不輪詢、不自動重試。 */
{
const get=k=>{try{return localStorage.getItem('rd-'+k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem('rd-'+k,v)}catch{}};
const pick=s=>(String(s||'').match(/\/s\/([\w-]{20,})/)||String(s||'').match(/^([\w-]{20,})$/)||[])[1];
const q=pick(new URLSearchParams(location.search).get('g'));if(q)put('gas',q);
const ID=q||get('gas');
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
addEventListener('DOMContentLoaded',()=>{
 const box=document.getElementById('v-lock'),d=document.createElement('details');d.open=!ID;
 d.innerHTML='<summary>連接 GAS 後台</summary><div class="stackv" style="padding-top:12px"><label>貼上 GAS 網址<input id="gu" placeholder="https://script.google.com/macros/s/…/exec"></label><button type="button" id="gb">連接</button><p id="gm" role="status"></p><button type="button" id="gl" hidden>複製給學生的網址</button></div>';
 box.append(d);const $=i=>document.getElementById(i);if(ID){$('gm').textContent='已經連接。';$('gl').hidden=false}
 $('gb').onclick=async()=>{const id=pick($('gu').value.trim());if(!id)return $('gm').textContent='網址不對，結尾應該是 /exec。';$('gm').textContent='正在測試…';
  try{await send(id,{action:'boot'}).catch(e=>{if(!/請輸入代碼/.test(e.message))throw e});put('gas',id);location.href=location.pathname+'?g='+id+'#data';}catch(e){$('gm').textContent='連不上：'+e.message}};
 $('gl').onclick=()=>{const u=link();navigator.clipboard.writeText(u).then(()=>$('gm').textContent='複製好了：'+u,()=>$('gm').textContent=u)};
});
const link=k=>location.origin+location.pathname+'?g='+ID+(k?'#k='+k:'');
async function send(id,body){const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);let r;
 try{r=await fetch('https://script.google.com/macros/s/'+id+'/exec',{method:'POST',body:JSON.stringify(body),signal:c.signal});r=await r.json()}
 catch{throw Error('連不到後台。請檢查網路，以及 GAS 部署的存取權是不是「任何人」。')}finally{clearTimeout(t)}
 if(!r.ok)throw Error(r.error||'後台沒有回應。');return r.data}
if(ID){
 let token='',pass=get('pass')||'';const call=(action,x={})=>send(ID,{action,token,pass,...x});
 const old=(()=>{try{return JSON.parse(get('boot'))}catch{return null}})(),S={texts:old?.texts||[],records:[],ux:[],cfg:old?.cfg||null},L=[],pend={},urls={};let n=0;
 const fire=()=>{put('boot',JSON.stringify({texts:S.texts,cfg:S.cfg}));L.forEach(f=>f())};
 /* 先用上次的內容開啟，再更新一次 */
 const boot=()=>call('boot').then(b=>{S.texts=b.texts;if(!token)S.cfg=b.cfg;fire();return b});
 /* 每位學生一組代碼，這台裝置輸入一次就記住；換人再輸入 */
 const hk=/^#k=(\d{8})$/.exec(location.hash);if(hk){pass=hk[1];history.replaceState(null,'',location.pathname+location.search)}
 const enter=async()=>{const b=await boot();if(token)return b;put('pass',pass);window.setMe?.(b.me);fonts();flush();return b};
 const ask=(m,back)=>{let d=document.getElementById('gp');if(!d){d=document.createElement('dialog');d.id='gp';d.style.cssText='border:0;border-radius:16px;background:var(--bg);color:var(--ink);max-width:420px;width:92vw;padding:22px';
   d.innerHTML='<form class="stackv"><h2>我的代碼</h2><p id="gpm" role="status"></p><input id="gpi" inputmode="numeric" autocomplete="off" maxlength="12" aria-label="我的代碼" style="font-size:30px;text-align:center;letter-spacing:.1em"><button class="go" style="min-height:56px;font-size:21px">進入</button><div class="row"><button type="button" id="gpt">我是老師</button><button type="button" id="gpx">取消</button></div></form>';document.body.append(d);
   d.oncancel=e=>{if(!d.back)e.preventDefault()};d.querySelector('#gpx').onclick=()=>d.close();d.querySelector('#gpt').onclick=()=>{d.close();location.hash='data'};
   d.querySelector('form').onsubmit=async e=>{e.preventDefault();const old=pass,v=d.querySelector('#gpi').value.replace(/\D/g,''),p=d.querySelector('#gpm');if(v.length!==8)return p.textContent='代碼有 8 個數字。';pass=v;p.textContent='正在確認…';try{await enter();d.close()}catch(x){pass=old;p.textContent=x.message}}}
  d.back=back;d.querySelector('#gpx').hidden=!back;d.querySelector('#gpi').value='';d.querySelector('#gpm').textContent=m;if(!d.open)d.showModal()};
 const start=()=>enter().catch(e=>{if(/代碼/.test(e.message)&&!token&&location.hash!=='#data'){pass='';ask(/請輸入/.test(e.message)?'輸入老師給你的 8 個數字。':e.message)}});
 addEventListener('DOMContentLoaded',start);addEventListener('hashchange',()=>{if(!pass&&!token&&location.hash!=='#data')start()});
 /* 專用字型放在老師的雲端硬碟，代碼對了才下載；存在這台裝置，下次不用再下載 */
 let fd=0;const fonts=async()=>{if(fd++||!window.FontFace)return;const C=await caches.open('rd-font').catch(()=>null);let ok=0;
  for(const [n,f,u] of[['ar.woff2','ArCore'],['han-num.woff2','HanNum','U+20-7E'],['han-num-bold.woff2','HanNumB','U+20-7E'],['ar2.woff2','ArRest']])try{const k='font/'+n;let b=await(await C?.match(k))?.arrayBuffer();
   if(!b){b=Uint8Array.from(atob(await call('font',{name:n})),c=>c.charCodeAt(0)).buffer;await C?.put(k,new Response(b.slice(0))).catch(()=>{})}
   document.fonts.add(await new FontFace(f,b,u?{unicodeRange:u}:{}).load());if(/^ar/.test(n))ok++}catch{fd=0}
  if(ok===2){document.documentElement.classList.add('ar');window.fontOn?.(window.ZF0)}};
 const snap=x=>({id:x.id,data:()=>x}),upd=(k,o)=>{const a=S[k].slice(),i=a.findIndex(x=>x.id===o.id);if(i<0)a.unshift(o);else a[i]=o;S[k]=a};
 const col=c=>({orderBy(){return this},limit(){return this},onSnapshot(f){const g=()=>f({docs:S[c].map(snap)});L.push(g);g()}});
 const b64=b=>new Promise((r,j)=>{const f=new FileReader();f.onload=()=>r(f.result.split(',')[1]);f.onerror=()=>j(Error('錄音讀不出來。'));f.readAsDataURL(b)});
 /* 練習數據先放在這台裝置，做完、離開或關掉畫面時才送一次；沒送成功，下次開啟再送 */
 let Q;try{Q=JSON.parse(get('uxq'))||{}}catch{Q={}}
 const keepQ=()=>put('uxq',JSON.stringify(Q)),flush=async()=>{for(const u of Object.values(Q)){const s=JSON.stringify(u);try{const {_p,...v}=u;await call('ux',{u:v,...(token?{token:''}:{}),pass:_p||pass});if(JSON.stringify(Q[u.id])===s)delete Q[u.id];keepQ()}catch(e){if(/格式|座號|代碼/.test(e.message)){delete Q[u.id];keepQ()}else return}}};
 /* 沒有網路時，朗讀紀錄先留在這台裝置（錄音太大，留不住） */
 let RQ;try{RQ=JSON.parse(get('recq'))||[]}catch{RQ=[]}let rs=false;
 const keepR=()=>{RQ=RQ.slice(-60);put('recq',JSON.stringify(RQ))},sendR=async()=>{if(rs)return;rs=true;while(RQ.length){try{const {_p,...v}=RQ[0];await call('save',{rec:v,token:'',pass:_p||pass})}catch(e){if(/連不到|今天|太多次/.test(e.message))break}RQ.shift();keepR()}rs=false};
 addEventListener('load',()=>{flush();sendR()});
 addEventListener('pagehide',()=>{for(const u of Object.values(Q))navigator.sendBeacon?.('https://script.google.com/macros/s/'+ID+'/exec',JSON.stringify({action:'ux',u,pass:u._p||pass}))});
 const mk=w=>'mine-'+w.c+w.n,store=()=>{if(!token&&me)put(mk(me),JSON.stringify(S.records.slice(0,60).map(({a,tl,...r})=>r)))};let me=null;
 const db={collection:col,doc(p){const [c,id]=p.split('/');return{
  onSnapshot(f){const g=()=>f({exists:!!S.cfg,data:()=>S.cfg});L.push(g);g()},
  async set(v){if(c==='settings'){await call('cfg',{cfg:v});S.cfg=v}
   else if(c==='ux'){const o=JSON.parse(JSON.stringify({...v,id}));Q[id]={...o,_p:pass};keepQ();upd('ux',o);const e=o.st[o.st.length-1]?.end;if(o.fin||e==='leave')flush();return}
   else if(c==='texts'){const o={...v,id};await call('text',{text:o});upd('texts',o)}
   else{const o={...v,id},a=o.a&&pend[o.a.id];let r;try{r=await call('save',a?{rec:{...o,a:undefined},audio:await b64(a.b),type:a.type}:{rec:o})}catch(e){if(token||!/連不到/.test(e.message))throw e;const {a:_,...k}=o;RQ.push({...k,_p:pass});keepR();upd('records',k);store();fire();throw Object.assign(Error(e.message),{kept:true})}sendR();if(a)delete pend[o.a.id];upd('records',r);store()}fire()},
  async delete(){if(c==='texts'){await call('delText',{id});S.texts=S.texts.filter(x=>x.id!==id)}else{await call('del',{id});S.records=S.records.filter(x=>x.id!==id)}fire()}}}};
 const assets={async upload(b,o){const id='p'+ ++n;pend[id]={b,type:o.type};return{id,sizeBytes:b.size}},async delete(id){if(pend[id])delete pend[id];else await call('delAudio',{id});return{deleted:true}}};
 const downloads={async save({filename,data}){const a=document.createElement('a');a.href=URL.createObjectURL(data);a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}};
 window.claude={use:async k=>({db,assets,downloads})[k]||null};
 window.RD={teacher:()=>!!token,swap:()=>ask(pass?'換人練習，輸入另一組代碼。':'輸入老師給你的 8 個數字。',!!pass),async login(pin){const r=await call('login',{pin});token=r.token;S.records=r.records;boot().catch(()=>{});S.ux=r.ux||[];S.cfg=r.cfg||S.cfg;fire();fonts();cards()},
  /* 選座號後，讀一次這個座號的紀錄，才排得出複習的字 */
  async mine(w){me=w;if(token)return;try{S.records=JSON.parse(get(mk(w)))||[]}catch{S.records=[]}fire();try{const r=await call('mine',{cls:w.c,no:w.n});if(token||me!==w)return;const s=new Set(r.map(x=>x.id));S.records=[...S.records.filter(x=>!s.has(x.id)&&Date.now()-x.at<6e5),...r];store();fire()}catch{}},
  async texts(l){await call('texts',{texts:l});const s=new Set(l.map(x=>x.id));S.texts=[...l,...S.texts.filter(x=>!s.has(x.id))];fire()},
  async voice(id){if(urls['v'+id])return urls['v'+id];const d=await call('voice',{id}),u=Uint8Array.from(atob(d),c=>c.charCodeAt(0));return urls['v'+id]=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}))},
  async mine2(m){const k='m'+m.va.id;if(urls[k])return urls[k];const r=await call('voice',{file:m.va.id}),u=Uint8Array.from(atob(r.data),c=>c.charCodeAt(0));return urls[k]=URL.createObjectURL(new Blob([u],{type:r.type}))},
  async demo(o,k){const r=await call('demo',k?{text:o,audio:await b64(k.b),type:k.type}:{text:{id:o.id,vof:o.vof}});S.texts=S.texts.filter(x=>x.id!==o.id);if(r)S.texts.unshift(r);fire()},
  async blob(id){if(urls[id])return urls[id];const r=await call('audio',{id}),u=Uint8Array.from(atob(r.data),c=>c.charCodeAt(0));return urls[id]=URL.createObjectURL(new Blob([u],{type:r.type}))}};
 /* 老師：看代碼、換代碼、列印代碼卡 */
 async function cards(){let d=document.getElementById('cdd');if(!d){d=document.createElement('details');d.id='cdd';d.innerHTML='<summary><b>學生代碼</b></summary><div class="stackv" style="padding-top:12px"><p>每位學生一組，不要貼在公開的地方。掃 QR Code 就會直接進去。</p><div class="row"><button id="cdp" class="go">列印這一班的代碼卡</button></div><p id="cdm" role="status"></p><div id="cdl"></div></div>';
   const st=document.createElement('style');st.textContent='#cdl{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:0 24px}#cdl div{border-top:2px solid var(--line);padding:6px 0;display:flex;justify-content:space-between;align-items:center;gap:8px}#cdl b{letter-spacing:.06em}#cpr{display:none}@media print{body.pc>*{display:none!important}body.pc #cpr{display:grid!important;grid-template-columns:repeat(3,1fr);gap:4mm;color:#000}#cpr div{border:1px dashed #777;padding:4mm;text-align:center;break-inside:avoid;font-size:14pt;line-height:1.4}#cpr svg{width:30mm;height:30mm;display:block;margin:2mm auto}#cpr b{font-size:19pt;display:block}@page{size:A4;margin:10mm}}';document.head.append(st);
   document.getElementById('dA').append(d);const pr=document.createElement('div');pr.id='cpr';document.body.append(pr)}
  const $=i=>document.getElementById(i),cls=()=>$('dc').value||S.cfg.classes[0].name,sp=c=>c.slice(0,4)+' '+c.slice(4),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';');let M={};
  const list=()=>{const c=cls(),n=S.cfg.classes.find(x=>x.name===c)?.n||0;return Array.from({length:n},(_,i)=>[i+1,M[c+'|'+(i+1)]]).filter(x=>x[1])};
  const show=()=>$('cdl').innerHTML=list().map(([n,c])=>`<div><span>${n} 號</span><b>${sp(c)}</b><button data-n="${n}">換代碼</button></div>`).join('');
  const load=async()=>{try{M=await call('codes');show()}catch(e){$('cdm').textContent=e.message}};d.ontoggle=()=>{if(d.open)load()};$('dc').addEventListener('change',()=>{if(d.open)load()});
  $('cdl').onclick=async e=>{const b=e.target,n=b.dataset.n;if(!n)return;if(b.textContent==='換代碼')return b.textContent='確定換掉？';try{M=await call('newCode',{cls:cls(),no:+n});show();$('cdm').textContent=n+' 號換好了，舊的代碼不能再用。'}catch(x){$('cdm').textContent=x.message}};
  $('cdp').onclick=async()=>{await load();if(!list().length)return;$('cpr').innerHTML=list().map(([n,c])=>{const q=qrcode(0,'M');q.addData(link(c));q.make();return`<div>國語朗讀小教練<br>${esc(cls())} ${n} 號${q.createSvgTag({cellSize:4,margin:0,scalable:true})}<b>${sp(c)}</b></div>`}).join('');document.body.classList.add('pc');print();document.body.classList.remove('pc')}}
}}
