{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const RD=window.RD||null; /* 有接 GAS 後台時才有 */
const han=c=>/[\u3400-\u9fff]/.test(c);
/* ---------- 第一冊內容：生字、語詞、自編短句（不是課文） ---------- */
const L=[
['數字','一二三四五六七八九十','','一二三，四五六。七八九，十。'],
['第一課','起我走右你和在向左前','左手，右手，向前，在家，起床，你們，走路，我和你','你走，我走。我在你右，你在我左。我和你，一起走向前。'],
['第二課','大風吹們來玩不停的跑','不好，大風，我的，吹風，來玩，我們，停車，跑步','大風來了，我們跑。風不停，我們不停的玩。'],
['第三課','又小山火心出車洞個堆開過做','火山，小心，火車，山洞，出來，土堆，開心，兩個','小火車，開出來。一個山洞，又一個山洞。我好開心。'],
['第四課','了多請水高問去星草少天太有陽珠哪','請問，太陽，水珠，星星，天上，高山，小草，多少，出去','請問，星星去哪了？太陽去哪了？草有多高？水有多少？'],
['第五課','彩上好想爬看沒棉花下泡池滑梯糖','水池，下來，爬上，七彩，沒有，好看，泡泡，棉花，滑梯','我爬上去看花，花好多。我滑下來玩水，水池好大。沒有泡泡，有棉花糖。'],
['第六課','他早秋田千是子誰空陪說低找','王子，早上，田地，秋千，天空，他們，陪伴，說話','早！他是誰？他說：「我是小風。」我陪他去找秋天，天空好高。'],
['第七課','人回嗎音也到笑谷哈叫','大人，山谷，叫好，也是，回音，哈哈，好嗎，笑話','有人在山谷叫，我也叫。回音到了，他笑，我也笑。哈哈，好玩嗎？']];
const VOL=[...L.map(l=>l[1]).join('')], WORD={};
for(const l of L)for(const w of l[2].split('，'))for(const c of w)if(VOL.includes(c)&&!WORD[c])WORD[c]=w;
Object.assign(WORD,{過:'過山洞',做:'做好',哪:'去哪',想:'想好',糖:'棉花糖',低:'低下',找:'找一找',又:'又高又大',個:'兩個',到:'到了',池:'水池'});
/* ---------- 注音 ---------- */
const read=c=>(window.ZY[c]||'').split(' ').filter(Boolean);
/* 單獨當生字時，「個」依課本標四聲 */
const own=c=>c==='個'?'ㄍㄜˋ':read(c)[0];
const tone=z=>z[0]==='˙'?0:/ˊ/.test(z)?2:/ˇ/.test(z)?3:/ˋ/.test(z)?4:1;
const base=z=>z.replace(/[ˊˇˋ˙]/g,'');
const near=b=>b.replace(/ㄓ/,'ㄗ').replace(/ㄔ/,'ㄘ').replace(/ㄕ/,'ㄙ').replace(/ㄖ/,'ㄌ').replace(/ㄥ$/,'ㄣ').replace(/ㄤ$/,'ㄢ');
const XP={星星:'1˙ㄒㄧㄥ',姐姐:'1˙ㄐㄧㄝ',名字:'1˙ㄗ',姑娘:'1˙ㄋㄧㄤ',耳朵:'1˙ㄉㄨㄛ',嘴巴:'1˙ㄅㄚ',好奇怪:'',好吃:'',口吃:'',急著:'1˙ㄓㄜ',東西:'1˙ㄒㄧ',媽媽:'1˙ㄇㄚ',爸爸:'1˙ㄅㄚ',哥哥:'1˙ㄍㄜ',弟弟:'1˙ㄉㄧ',姊姊:'1˙ㄐㄧㄝ',妹妹:'1˙ㄇㄟ',爺爺:'1˙ㄧㄝ',奶奶:'1˙ㄋㄞ',數字:'0ㄕㄨˋ',部分:'1ㄈㄣˋ',格子:'1˙ㄗ',句子:'1˙ㄗ',杯子:'1˙ㄗ',好奇:'0ㄏㄠˋ',生字:''};
const DIG='一二三四五六七八九十〇';
function parse(body,ed={},zo=[]){
 const t=[...body.replace(/\r/g,'')].map((c,i)=>({c,i,h:han(c),z:han(c)?(read(c)[0]||''):''}));
 for(let i=0;i<t.length;){let n=0;
  for(let k=4;k>1&&!n;k--){const w=t.slice(i,i+k).map(x=>x.c).join('');const p=XP[w]??(Object.prototype.hasOwnProperty.call(PH,w)?PH[w]:null);
   if(p!=null&&t.slice(i,i+k).every(x=>x.h)){n=k;for(const m of p.matchAll(/(\d)([^\d]+)/g))t[i+ +m[1]].z=m[2]}}
  i+=n||1}
 t.forEach((x,i)=>{const p=t[i-1],q=t[i+1];
  if(x.c!=='一'&&x.c!=='不')return;
  let nt=q&&q.h?tone(q.z):-1;if(nt===0){const r=read(q.c).find(z=>tone(z));nt=r?tone(r):4}
  if(x.c==='不')x.z=nt===4?'ㄅㄨˊ':'ㄅㄨˋ';
  else x.z=nt<0||(p&&(p.c==='第'||DIG.includes(p.c)))||DIG.includes(q.c)?'ㄧ':nt===4?'ㄧˊ':'ㄧˋ'});
 for(const k in ed)if(t[k])t[k].z=ed[k];for(const k of zo||[])if(t[k])t[k].zo=true;
 return t}
/* 說話時的實際高低：三聲接三聲唸成二聲；句中三聲只降不升 */
function pitch(t,i){const k=tone(t[i].z),q=t[i+1];
 /* 問句最後一個字：聲調的樣子不變，整體往上抬 */
 if(q&&/[？?]/.test(q.c))return [[3,5],[5,5.9],[3,5.9],[2,1.3,4.8],[5.9,3]][k];if(k===3&&q?.h)return tone(q.z)===3?[3,5]:[2,1];return shape(k)}
const shape=k=>[[2,2],[5,5],[3,5],[2,1,4],[5,1]][k];
const ctsvg=(p,neu)=>{const y=l=>21-(l-1)*4.4;return `<svg class="ct" viewBox="0 0 60 24" preserveAspectRatio="none">${neu?`<circle cx="22" cy="${y(2)}" r="3"/>`:`<path d="M${p.map((l,i)=>`${6+i*34/(p.length-1)} ${y(l)}`).join('L')}"/>`}</svg>`};
/* 標點停頓（秒）：逗號 1、句號 3；問號、驚嘆號也停 3 */
const rest=c=>/[，,、；：]/.test(c)?1:/[。？！?!]/.test(c)?3:0;
/* 有文鼎字型時，直接用字型裡的注音 */
let ZI=window.ZF?new Map(ZF.map((z,i)=>[z,String.fromCharCode(0xE000+i)])):new Map;
const zyh=z=>{if(ZI.has(z))return `<span class="zy f">${ZI.get(z)}</span>`;const k=tone(z),m=['˙','','ˊ','ˇ','ˋ'][k];return `<span class="zy${k?'':' neu'}">${[...base(z)].map(s=>`<span>${s}</span>`).join('')}${m?`<i class="${k?'':'n'}">${m}</i>`:''}</span>`};
/* ---------- 儲存：雲端 db；沒有就存在這台裝置 ---------- */
let db=null,texts=[],recs=[],uxs=[],cfg={classes:[{name:'很好奇班',n:18},{name:'好好奇班',n:20}]},cloud='正在連線…';
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('rd-'+k));localStorage.setItem('rd-'+k,JSON.stringify(v))}catch{return null}};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
let ready;
async function claudeReady(){
 try{db=window.claude?.use?await Promise.race([claude.use('db'),new Promise(r=>setTimeout(r,12000,null))]):null}catch{db=null}
 if(!db){texts=ls('texts')||[];recs=ls('recs')||[];uxs=ls('ux')||[];cfg=ls('cfg')||cfg;cloud='紀錄只存在這台裝置（沒有連上雲端後台）。';lib();data();return}
 cloud='雲端後台已連線。';
 const bad=e=>{cloud='雲端後台讀取失敗：'+(e?.code||'請重新整理')+'。';data()};
 const row=d=>({...d.data(),id:d.id});
 db.collection('texts').onSnapshot(s=>{texts=s.docs.map(row).sort((a,b)=>b.at-a.at);lib()},bad);
 db.collection('records').orderBy('at','desc').limit(1000).onSnapshot(s=>{const r=s.docs.map(row);if(who?.demo)demoBack=r;else recs=r;data()},bad);
 db.collection('ux').orderBy('at','desc').limit(1000).onSnapshot(s=>{uxs=s.docs.map(row);data()},()=>{});
 db.doc('settings/main').onSnapshot(s=>{if(s.exists)cfg=s.data();data()},()=>{});
 data()}
async function save(col,o){if(col==='records'&&who?.demo){recs=[o,...recs];data();return}const {id,...v}=o;
 await ready;
 if(db)return db.doc(col+'/'+id).set(v);
 const a=col==='texts'?texts:col==='ux'?uxs:recs,i=a.findIndex(x=>x.id===id);if(i<0)a.unshift(o);else a[i]=o;ls(col==='texts'?'texts':col==='ux'?'ux':'recs',a);lib();data()}
async function drop(col,id){if(db)return db.doc(col+'/'+id).delete();if(col==='texts')ls('texts',texts=texts.filter(x=>x.id!==id));else ls('recs',recs=recs.filter(x=>x.id!==id));lib();data()}
/* ---------- 聲音輸出 ---------- */
const vo=new Audio;vo.preload='none';
let ac;const audio=()=>{ac??=new(window.AudioContext||webkitAudioContext)();ac.resume();return ac};
function hum(p,at,dur){const f=l=>250*2**((l-3)*2.6/12),o=ac.createOscillator(),g=ac.createGain();o.type='triangle';
 o.frequency.setValueAtTime(f(p[0]),at);p.slice(1).forEach((l,i)=>o.frequency.linearRampToValueAtTime(f(l),at+dur*(i+1)/(p.length-1)));
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(.3,at+.03);g.gain.setValueAtTime(.3,at+dur*.75);g.gain.linearRampToValueAtTime(0,at+dur);o.connect(g).connect(ac.destination);o.start(at);o.stop(at+dur+.02);return o}
function tick(at,strong){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=strong?1150:760;g.gain.setValueAtTime(strong?.35:.16,at);g.gain.exponentialRampToValueAtTime(.001,at+.06);o.connect(g).connect(ac.destination);o.start(at);o.stop(at+.07);return o}
const vs=()=>window.speechSynthesis?speechSynthesis.getVoices():[];if(window.speechSynthesis)speechSynthesis.getVoices();
async function speak(s,rate=.75){
 const v=vs().find(v=>/zh[-_]TW|Hant[-_]TW/i.test(v.lang));
 if(v||RD||!window.claude?.use){if(!window.speechSynthesis)return note('這台裝置沒有中文語音。');
  return new Promise(r=>{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='zh-TW';if(v)u.voice=v;u.rate=rate;u.onend=u.onerror=r;speechSynthesis.speak(u);setTimeout(r,2500+s.length*900)})}
 try{const t=await claude.use('tts');if(!t)throw 0;await t.speak(s,{rate:.8})}catch{note('這裡不能播放語音，請老師示範。')}}
function hush(){window.speechSynthesis?.cancel()}
/* 多音字改用同音、只有一個讀音的字，避免裝置唸成別的音 */
const HOM={};for(const c in ZY){const r=ZY[c];if(!r.includes(' ')&&!HOM[r])HOM[r]=c}
const sayc=(c,z)=>speak(read(c).length>1&&HOM[z]?HOM[z]:c);
/* ---------- 朗讀 ---------- */
let cur,T=[],H=[],pos=0,mode='hear',st=[],t0=0,on=false,fixing=false,who=null,els=[],saved=false;
const note=(s)=>{$('msg').hidden=!s;$('msg').textContent=s||''};
/* 老師自己錄的示範，優先於出版社的 */
const myv=id=>texts.find(t=>t.vof===id);
function open(x){stopAll();dem=false;const m=x.my||myv(x.id);cur=m?{...x,my:m}:x;T=parse(x.body,x.ed,x.zo);H=T.filter(a=>a.h);$('title').textContent=x.title;panel(false);reset();location.hash==='#read'||(location.hash='read')}
let wh=[],keepW=[],hn=0,hn0=0;/* wh 每個字的說明、hn 一共聽到幾個音 */
/* 手指和聲音：rtm 每個字聽到的時間、flog 手指走過的時間、pk 標點停了多久 */
let rtm=[],flog=[],pk={},hold=null,tp=null;
const fresh=()=>{rtm=[];flog=[];pk={};hold=null;pus.forEach(p=>{p.classList.remove('held','hold');p.style.setProperty('--h',0)})};
let fg=[],fp=-1,fd=false;/* 滑過哪些字、手指在哪、手指有沒有按著 */
function reset(){$('res').hidden=true;wh=[];hn=0;fresh();fg=[];fp=-1;fd=false;stopAll();pos=0;cued=-1;st=H.map(()=>'');t0=0;saved=false;note('');draw();acts()}
function draw(){let h='',k=0;const n=T.length;
 for(let i=0;i<n;i++){const x=T[i];
  if(x.c==='\n'){h+='<br>';continue}
  if(x.h){h+=`<span class="w"><span class="ch${x.zo?' zo':''}" data-k="${k++}"><b>${x.c}</b>${zyh(x.z)}${ctsvg(pitch(T,i),!tone(x.z)&&!/[？?]/.test(T[i+1]?.c||''))}<u class="tk"></u></span>`;
   while(T[i+1]&&!T[i+1].h&&T[i+1].c!=='\n'&&!/[「『（(]/.test(T[i+1].c)){const c=T[++i].c,s=rest(c);h+=`<span class="pu${/[？?]/.test(c)?' ask':''}"${s?` data-p="${k}" style="--s:${s}s"`:''}>${esc(c)}${s?'<u class="ht"></u>':''}</span>`}h+='</span><wbr>'}
  else h+=`<span class="pu${/[ㄅ-ㄩ]/.test(x.c)?' zi':''}">${esc(x.c)}</span>`}
 $('board').innerHTML=h;els=[...$('board').querySelectorAll('.ch')];pus=[...$('board').querySelectorAll('[data-p]')];paint()}
let pus=[],cued=-1;
/* 唸到標點：標點亮起來，底下的線走完就是停夠了 */
function cue(k){if(fd)k=-1;if(k===cued)return;cued=k;pus.forEach(p=>p.classList.toggle('wait',+p.dataset.p===k))}
function paint(interim){els.forEach((e,i)=>{const s=st[i];e.className='ch'+(H[i].zo?' zo':'')+(s==='a'&&!interim?' a':s?' r':'')+(i===pos&&(on||mode==='point')?' now':'')+(mode==='hear'?(i===fp&&fd?' fn':fg[i]?' f':''):mode==='point'?(i===pos&&down!==null?' fn':s?' f':''):'')});
 const e=els[Math.min(pos,els.length-1)];if(e&&(on||mode==='point')&&pos){const r=e.getBoundingClientRect(),b=$('board');if(b.classList.contains('vert')){const q=b.getBoundingClientRect();if(r.left<q.left||r.right>q.right)e.scrollIntoView({inline:'center',block:'nearest'})}else if(r.bottom>innerHeight-170||r.top<20)e.scrollIntoView({block:'center'})}}
const TIP={hear:'按「開始唸」。手指滑字下面的線，一邊滑一邊大聲唸。',point:'手指滑字下面的線，一邊滑一邊唸。要留下聲音，先按「錄音」。',beat:'一個字一拍。逗號停一秒，句號停三秒，問號的聲音往上揚。',teach:'老師聽孩子唸，點一下需要再練的字，最後按「存紀錄」。'};
let bpm=66,melody=true;
function acts(){if(ses&&saved&&!on){if(ses.rd&&mode==='hear'){$('act').innerHTML='<button class="big" data-a="redo">再唸一次</button><button data-a="next">下一步</button>';return}$('act').innerHTML='<button class="big" data-a="next">下一步</button>'+(mode==='hear'&&st.filter(s=>s==='r'||s==='n').length<H.length?'<button data-a="redo">再唸一次</button>':'');return}$('modes').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));$('tip').textContent=fixing?'點一個字，改它的注音。':TIP[mode];$('rdx').hidden=!cur?.my;$('rdx').textContent='刪掉我的示範';$('board').classList.toggle('point',mode==='point'&&!fixing);$('board').classList.toggle('trk',(mode==='hear'||mode==='point')&&!fixing);
 const any=st.some(Boolean)||mode==='hear'&&hn>0;
 $('act').innerHTML=mode==='hear'?`<button class="big${on?' on':''}" data-a="mic">${on?'停一下':any&&pos<H.length?'繼續唸':'開始唸'}</button>${any&&!on&&!saved?'<button data-a="done">唸完了</button>':''}`
 :mode==='beat'?`<button class="big${on?' on':''}" data-a="beat">${on?'停':'開始'}</button>${[[50,'慢'],[66,'中'],[88,'快']].map(([b,n])=>`<button data-b="${b}" aria-pressed="${b===bpm}">${n}</button>`).join('')}<button data-a="mel" aria-pressed="${melody}">哼高低</button>`
 :mode==='teach'?'<button class="big" data-a="tsave">存紀錄</button>':take&&dem?`<audio controls src="${take.url}"></audio><button class="big" data-a="dsave">存成示範</button><button data-a="dagain">重錄</button>`:take?`<audio controls src="${take.url}"></audio><button class="big" data-a="rsave">存起來</button><button data-a="rnew">重錄</button>`
 :ses&&(ses.nomic||!SR)?`<button class="big" data-a="pdone"${any?'':' disabled'}>唸完了</button>`:`<button class="big${mr?' on':''}" data-a="rec">${mr?'唸完了':'錄音'}</button>${any&&!saved&&!mr?'<button data-a="pdone">不錄音，唸完了</button>':''}`}
$('modes').onclick=e=>{const m=e.target.dataset.m;if(m){mode=m;dem=false;fixing=false;$('fix').setAttribute('aria-pressed',false);reset()}};
$('act').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset.a;
 if(b.dataset.b){bpm=+b.dataset.b;if(on)stopAll();acts()}
 if(a==='next')return nextStep();if(a==='redo'){ses.rd=false;ses.miss=ses.miss.slice(0,ses.m0);ses.cur.tries++;reset();return listen()}if(ses?.cur&&(a==='mic'&&!on||a==='rec'&&!mr))ses.cur.tries++;if(a==='mic')on?pause():listen();if(a==='done')finish('hear');if(a==='pdone')finish('point');
 if(a==='beat')on?reset():beat();if(a==='mel'){melody=!melody;acts()}
 if(a==='rec')mr?mr.stop():record();if(a==='rnew')reset();if(a==='dagain'){reset();record()}if(a==='dsave')keepDemo(b);if(a==='rsave')keepTake(b);
 if(a==='tsave'){st=st.map(s=>s||'r');finish('teach')}};
/* 即時辨識：把聽到的字轉成注音音節，和文本對齊 */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,AND=/Android/i.test(navigator.userAgent);
let rec,heard='',base0=0,keep=[],endT;
const DICT='iPad、iPhone 要先開「聽寫」：設定 → 一般 → 鍵盤 → 啟用聽寫，再重新整理。';
const NOMIC='這裡不能用麥克風。Claude App 裡不支援，請用 Safari 或 Chrome 開啟這一頁。也可以先用「手指讀」。';
const syl=s=>[...s.replace(/10/g,'十').replace(/\d/g,d=>'〇一二三四五六七八九'[d])].filter(han).map(c=>({c,z:read(c),b:read(c).map(base)}));
function align(S,A){const n=S.length,m=A.length,D=[],B=[];
 for(let i=0;i<=n;i++){D[i]=[];B[i]=[];for(let j=0;j<=m;j++){
  if(!i&&!j){D[0][0]=0;continue}let v=1e9,b='';
  if(i&&j){const s=S[i-1],a=A[j-1],ab=base(a.z),c=s.c===a.c||s.b.includes(ab)?0:s.b.some(x=>near(x)===near(ab))?.25:1;v=D[i-1][j-1]+c;b=c===0?'r':c<1?'n':'a'}
  if(i&&D[i-1][j]+.6<v){v=D[i-1][j]+.6;b='i'}if(j&&D[i][j-1]+.8<v){v=D[i][j-1]+.8;b='d'}D[i][j]=v;B[i][j]=b}}
 let e=0;for(let j=1;j<=m;j++)if(D[n][j]<D[n][e]-1e-9)e=j;
 /* w：每個字聽成什麼。o 漏掉、s 聽成別的字、n 翹舌或ㄣㄥ相近、t 聲調可能不同 */
 const out=[],w=[];let i=n,j=e;while(i||j){const b=B[i][j];if(b==='i')i--;else if(b==='d'){out[--j]='a';w[j]='o'}else{i--;out[--j]=b;const s=S[i],a=A[j];if(b==='a')w[j]='s'+s.c;else if(b==='n')w[j]='n'+s.c;else if(s.c!==a.c&&tone(a.z)&&!s.z.includes(a.z))w[j]='t'+s.c}}out.w=w;return out}

function follow(txt,final){const S=syl(txt).slice(-400);if(!S.length)return;const A=H.slice(base0,base0+Math.ceil(S.length*1.5)+12),o=align(S,A);
 st=keep.slice();wh=keepW.slice();hn=hn0+S.length;o.forEach((s,i)=>{st[base0+i]=s;wh[base0+i]=o.w[i]});pos=base0+o.length;for(let i=0;i<pos;i++)if(st[i]!=='a')rtm[i]??=Date.now()-t0;paint(!final);cue(pos);
 clearTimeout(endT);if(pos>=H.length){/* 手指還停在最後的標點，等線走滿再結束 */const z=Date.now(),go=()=>{const q=pus[pus.length-1];if(fd&&q&&+q.dataset.p===H.length&&!q.classList.contains('held')&&Date.now()-z<5000)endT=setTimeout(go,250);else finish('hear')};endT=setTimeout(go,1100)}else if(hn>=Math.max(8,H.length)&&isRand(o.filter(x=>x!=='a').length))endT=setTimeout(()=>finish('hear'),3000)}
async function listen(){if(!SR)return note(NOMIC);hush();note('');
 if(saved||pos>=H.length){pos=0;st=H.map(()=>'');saved=false;fg=[];fp=-1;dropTape();draw()}if(!pos){wh=[];hn=0;fresh();t0=0}keepW=wh.slice();hn0=hn;
 base0=pos;keep=st.slice();heard='';t0=t0||Date.now();on=true;try{if(tp?.m.state==='paused')tp.m.resume()}catch{}acts();paint();start(0)}
function start(fail){let got='',t=Date.now(),err='';rec=new SR();const me=rec;rec.lang='zh-TW';rec.interimResults=true;rec.continuous=!AND;
 rec.onresult=e=>{if(rec!==me||!on)return;got='';let pv='';for(const r of e.results){const x=r[0].transcript;if(pv&&x.startsWith(pv))got=got.slice(0,-pv.length);got+=x;pv=x}follow(heard+got,e.results[e.results.length-1].isFinal)};
 rec.onstart=()=>{if(rec===me&&on)tape()};
 rec.onerror=e=>{err=e.error;if(ses&&/not-allowed|audio-capture|language/.test(err))setTimeout(()=>{if(!ses)return;ses.nomic=true;mode='point';reset();note(err==='service-not-allowed'?DICT:'這裡不能用麥克風。手指滑字下面的線，自己大聲唸就好。')},50)};
 rec.onend=()=>{if(rec!==me||!on)return;heard+=got;
  if(['not-allowed','service-not-allowed','audio-capture','language-not-supported'].includes(err)){on=false;acts();paint();return ses||note(err==='service-not-allowed'?DICT:NOMIC)}
  const f=got?0:fail+1;if(err==='network'){pause();return note('聲音沒有傳出去，請檢查網路，再按一次。')}
  /* 連續兩次沒聽到聲音就停，不一直重啟 */
  if(f>1){if(tp){/* 這台裝置錄音會搶麥克風：以後只辨識、不錄音 */ls('notape',1);dropTape();return setTimeout(()=>on&&rec===me&&start(0),300)}pause();return note('沒有聽到聲音，先停下來了。準備好再按「繼續唸」。')}
  setTimeout(()=>on&&rec===me&&start(f),150)};
 try{rec.start()}catch{on=false;acts();note(NOMIC)}}
function pause(){on=false;try{if(tp?.m.state==='recording')tp.m.pause()}catch{}clearTimeout(endT);const r=rec;rec=null;try{r?.stop()}catch{}paint();acts()}
/* ---------- 錄音：和手指讀一起用，記下每個字唸到的時間 ---------- */
let mr=null,take=null,tl=[],rt=0,recT;
/* 預設全班同意錄音；cfg.no 只記例外的座號 */
const okd=w=>!!w&&!(cfg.no?.[w.c]||[]).includes(w.n);
const assets=()=>window.claude?.use?claude.use('assets').catch(()=>null):Promise.resolve(null);
function dropTake(){if(take){URL.revokeObjectURL(take.url);take=null}if(mr){const m=mr;mr=null;m.onstop=null;try{m.stop()}catch{}m.stream.getTracks().forEach(t=>t.stop())}clearTimeout(recT)}
/* 聽我唸時一起錄音，讓老師聽得到聲調和翹舌。先等語音辨識開好才錄；兩邊搶麥克風就不錄 */
async function tape(){if(tp||!ses||ses.cur?.k!=='today'||!who||who.demo||!okd(who)||ls('notape')||!window.MediaRecorder||!navigator.mediaDevices)return;const x=tp={m:{state:''},bits:[],F:[],ms:0};
 try{const sm=await navigator.mediaDevices.getUserMedia({audio:true});if(tp!==x){sm.getTracks().forEach(t=>t.stop());return}x.sm=sm;
  const ty=['video/mp4;codecs=mp4a.40.2','video/mp4','video/webm;codecs=opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  const m=x.m=new MediaRecorder(sm,{...(ty?{mimeType:ty}:{}),audioBitsPerSecond:32000});m.ondataavailable=e=>e.data.size&&x.bits.push(e.data);m.start(1000);x.max=setTimeout(()=>{try{m.stop()}catch{}},180000);
  if(/[？?]/.test(cur.body)){const ac=x.ac=new(window.AudioContext||window.webkitAudioContext)(),an=ac.createAnalyser();an.fftSize=2048;ac.createMediaStreamSource(sm).connect(an);const b=new Float32Array(2048);x.iv=setInterval(()=>{an.getFloatTimeDomainData(b);x.F.push([Date.now()-t0,f0(b,ac.sampleRate)])},50)}
 }catch{x.sm?.getTracks().forEach(t=>t.stop());if(tp===x)tp=null}}
const freeTape=x=>{clearTimeout(x.max);clearInterval(x.iv);x.ac?.close().catch(()=>{});x.sm?.getTracks().forEach(t=>t.stop())};
function dropTape(){const x=tp;tp=null;if(!x)return;try{x.m.stop?.()}catch{}freeTape(x)}
/* 停下來，拿到錄音 */
function takeTape(){const x=tp;tp=null;if(!x?.sm)return Promise.resolve(null);clearInterval(x.iv);return new Promise(r=>{const end=()=>{freeTape(x);const type=(x.m.mimeType||'').split(';')[0],b=new Blob(x.bits,{type});r(b.size>800?{b,type}:null)};if(x.m.state==='inactive')return end();x.m.onstop=end;try{x.m.stop()}catch{end()}setTimeout(end,3000)})}
/* 問號前半秒的音高：後段比前段高一個半音以上，算上揚。量不到就不說 */
function rises(F){const o=[];pus.forEach(p=>{if(!p.classList.contains('ask'))return;const t=rtm[p.dataset.p-1];if(t==null)return;const v=F.filter(x=>x[1]&&x[0]>t-1500&&x[0]<t+600);if(v.length<5)return;const z=v[v.length-1][0],w=v.filter(x=>x[0]>z-500).map(x=>x[1]);if(w.length<5)return;const k=Math.ceil(w.length/3);o.push(12*Math.log2(med(w.slice(-k))/med(w.slice(0,k)))>=1?1:0)});return o}
/* 手口同步：辨識本來就慢一點，先估出這次慢多少，再看手指差幾個字 */
function sync(){const M=rtm.map((t,i)=>[t,i]).filter(x=>x[0]!=null),used=fg.filter(Boolean).length/H.length;if(M.length<4||used<.5)return{fg:Math.round(used*100)};
 const at=t=>{let p=-1;for(const [a,k] of flog){if(a>t)break;p=k}return p};let L=0,bd=1e9;for(let l=0;l<=1600;l+=100){const d=M.reduce((a,[t,i])=>a+Math.min(6,Math.abs(at(t-l)-i)),0);if(d<bd){bd=d;L=l}}
 let f=0,s=0;for(const [t,i] of M){const d=at(t-L)-i;if(d>2)f++;else if(d<-2)s++}return{fg:Math.round(used*100),sy:Math.round((1-(f+s)/M.length)*100),sd:f>s?'f':'s'}}
let dem=false;/* 老師正在錄示範 */
async function record(){
 if(!dem){if(!who)return note('要錄音，先按右上角「'+SW+'」。');
 if(!okd(who))return note(`${who.n} 號設定為不錄音。老師可以到「後台」的「錄音同意」修改。`)}
 if(!window.MediaRecorder||!navigator.mediaDevices)return note(NOMIC);
 hush();let sm;try{sm=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1}})}catch{return note(NOMIC)}
 if(mode!=='point')return sm.getTracks().forEach(t=>t.stop());
 pos=0;st=H.map(()=>'');saved=false;tl=[];note('正在錄音。手指跟著字，一邊唸一邊滑。唸完按「唸完了」。');
 const ty=['video/mp4;codecs=mp4a.40.2','video/mp4','video/webm;codecs=opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t)),bits=[];
 let m;try{m=new MediaRecorder(sm,{...(ty?{mimeType:ty}:{}),audioBitsPerSecond:48000})}catch{try{m=new MediaRecorder(sm)}catch{sm.getTracks().forEach(t=>t.stop());return note('這台裝置不能錄音，請先更新系統，或換一台裝置。')}}mr=m;
 m.ondataavailable=e=>e.data.size&&bits.push(e.data);
 m.onstop=()=>{sm.getTracks().forEach(t=>t.stop());clearTimeout(recT);if(mr!==m)return;mr=null;const type=(m.mimeType||ty||'').split(';')[0],b=new Blob(bits,{type});
  if(!b.size){note('沒有錄到聲音，請再錄一次。');return acts()}take={b,type,url:URL.createObjectURL(b),sec:Math.round((Date.now()-rt)/1000)};paint();acts();note('先聽聽自己的聲音。滿意就按「'+(dem?'存成示範':'存起來')+'」，想再試就按「重錄」。')};
 m.start(1000);rt=t0=Date.now();recT=setTimeout(()=>mr===m&&m.stop(),180000);paint();acts()}
/* 老師示範：手指滑到每個字的時間，就是跟著變色的時間 */
function times(){const n=H.length,a=Array.from({length:n},(_,i)=>tl[i]??null);if(a.filter(x=>x!==null).length<n*.9)return null;let p=0;
 for(let i=0;i<n;i++){if(a[i]===null){let j=i;while(j<n&&a[j]===null)j++;const e=j<n?a[j]:p+300*(j-i+1),s=(e-p)/(j-i+1);for(let k=i;k<j;k++)a[k]=Math.round(p+s*(k-i+1))}p=a[i]=Math.max(p,a[i])}return a}
$('rdm').onclick=()=>{mode='point';fixing=false;reset();dem=true;acts();record()};
async function keepDemo(btn){const k=take,c=cur,tm=times();if(!k)return;btn.disabled=true;note('正在存示範…');const old=myv(c.id),o={id:old?.id||'vo'+uid(),vof:c.id,title:'示範：'+c.title,body:'',at:Date.now(),ed:{},...(tm?{tm}:{})};
 try{if(RD)await RD.demo(o,k);else{const A=await assets();if(!A)throw{message:'請用 Safari 或 Chrome 開這一頁。'};const up=await A.upload(k.b,{type:k.type});try{await save('texts',{...o,va:{id:up.id,type:k.type}})}catch(e){A.delete(up.id).catch(()=>{});throw e}if(old)A.delete(old.va.id).catch(()=>{})}
  const m=myv(c.id);open({...c,my:m});note('示範存好了，孩子按「聽一遍」就會聽到你的聲音。'+(tm?'':'這次手指沒有滑完，所以字不會跟著變色。'))}
 catch(e){btn.disabled=false;note('示範還沒有存成功：'+(e?.message||'請檢查網路')+' 可以再按一次「存成示範」。')}}
$('rdx').onclick=async e=>{const m=cur.my;if(!m)return;if(e.target.textContent!=='確定刪掉？')return e.target.textContent='確定刪掉？';
 try{if(RD)await RD.demo(m,null);else{await drop('texts',m.id);const A=await assets();A?.delete(m.va.id).catch(()=>{})}const {my,...c}=cur;texts=texts.filter(t=>t.id!==m.id);open(c);note('刪掉了。')}catch(x){note('沒有刪除成功：'+(x?.message||'請檢查網路'))}};
async function keepTake(btn){const k=take,w=who,c=cur,h=H,s=st.slice(),times=Array.from(tl,x=>x??-1);if(!k||!w)return;btn.disabled=true;note('正在存錄音…');
 try{const A=await assets();if(!A)throw{message:'這裡不能存錄音。請用老師的帳號，在 Safari 或 Chrome 開這一頁。'};
  const up=await A.upload(k.b,{type:k.type});
  try{await save('records',{id:uid(),cls:w.c,no:w.n,tid:c.id,title:c.title,at:Date.now(),sec:k.sec,src:'point',seq:h.map((x,i)=>x.c+'|'+x.z+'|'+(s[i]||'')).slice(0,1500),chk:{},a:{id:up.id,type:k.type,size:up.sizeBytes},tl:times})}
  catch(e){A.delete(up.id).catch(()=>{});throw e}
  if(take===k){dropTake();saved=true;acts();note('錄音存好了，老師可以在後台聽。')}}
 catch(e){btn.disabled=false;note('錄音還沒有存成功：'+(e?.message||'請檢查網路')+' 錄音還在這裡，可以再按一次「存起來」。')}}
let timers=[],nodes=[];
function stopAll(){dropTape();vo.pause();$('all').textContent='聽一遍';dropTake();on=false;clearTimeout(endT);const r=rec;rec=null;try{r?.abort()}catch{}timers.forEach(clearTimeout);nodes.forEach(o=>{try{o.stop()}catch{}});timers=[];nodes=[];hush();playing=0}
/* 結果只說聽到什麼、下一步做什麼；沒聽到不等於唸錯 */
const chs=(l,g)=>`<div class="chs${g?' good':''}">${l.map(m=>`<button data-c="${esc(m.c)}" data-z="${esc(m.z)}" aria-label="聽 ${esc(m.c)}">${cell(m.c,m.z)}</button>`).join('')}</div>`;
/* 聽到很多音，但大多對不上課文：可能亂唸，也可能收音不清楚。不當成弱點 */
const isRand=ok=>mode==='hear'&&hn>=Math.max(5,H.length*.4)&&ok<Math.min(H.length,hn)*.35;
function result(ok,src,Y={}){const N=H.length,rd=src==='hear'&&isRand(ok),pick=f=>uniq(H.filter((x,i)=>st[i]==='a'&&f(wh[i]||'o')).map(x=>({c:x.c,z:x.z}))),om=pick(w=>w[0]==='o'),su=pick(w=>w[0]!=='o').filter(m=>!om.some(x=>x.c===m.c)),e=$('res'),miss=uniq(H.filter((x,i)=>st[i]==='a').map(x=>({c:x.c,z:x.z}))),left=st.length?H.filter((x,i)=>!st[i]).length:0;let h,p='';
 if(src==='point'){h=`你滑過了 ${st.filter(Boolean).length} 個字，共 ${N} 個字。`;p='這次沒有用麥克風，所以沒有檢查唸得對不對。'}
 else{const q=ok/N,old=myRecs(who).filter(r=>r.tid===cur.id&&r.src==='hear'&&cur.id!=='drill').sort((a,b)=>b.at-a.at)[0],was=old?old.seq.filter(s=>/\|[rn]$/.test(s)).length:0;
  h=rd?'聽到你的聲音了，但是和課文不太一樣。':ok===N?'每個字都聽到了！':q>=.8?`快完成了，只差 ${N-ok} 個字。`:q>=.5?'唸到一半以上了，再唸一次會更好。':'這次聽到的字比較少。';
  p=rd?'先按「聽一遍」，再用手指一個字、一個字慢慢唸。':left>N*.2?`還有 ${left} 個字沒有唸完。`:q<.5&&hn<N*.5?'聲音可能太小了。靠近平板，大聲再唸一次。':q<.5?'慢一點，手指跟著字再唸一次。':old&&ok>was?`上次聽到 ${was} 個字，這次聽到 ${ok} 個字。`:Y.sy<80?Y.sd==='f'?'手指走得比聲音快，等一等聲音。':'聲音走得比手指快，手指跟上來。':Y.ps&&Y.ps[0]<Y.ps[1]*.5?'看到標點，手指停一下，等線走滿。':Y.sy>=80&&ok===N?'手指和聲音走在一起，很清楚。':''}
 e.hidden=false;e.className='res';e.innerHTML=`<h3>${h}</h3>`+(src==='point'||rd?'':`<p>聽到 ${ok} 個字，共 ${N} 個字</p><div class="bar2"><i style="width:${ok/N*100}%"></i></div>`)+(p?`<p>${p}</p>`:'')+(rd||src==='point'?'':(om.length?`<p>跳過的字，點一點，聽一聽：</p>${chs(om.slice(0,4))}`:'')+(su.length?`<p>聽起來不一樣的字，再聽一次：</p>${chs(su.slice(0,4))}`:'')+(miss.length>8?'<p>先練這幾個字就好。</p>':''))+'<p id="rst" class="sub" role="status" style="font-size:15px"></p>';
 setTimeout(()=>{if(!e.hidden)e.scrollIntoView({block:'center'})},60)}
for(const i of['res','sum'])$(i).onclick=e=>{const b=e.target.closest('[data-c]');if(b)sayc(b.dataset.c,b.dataset.z)};
function finish(src){if(saved)return;const Y=src==='hear'?sync():{},pq=pus.filter(p=>p.dataset.p<=pos).length,qr=src==='hear'&&tp?rises(tp.F):[],tk=src==='hear'?takeTape():null;if(Y.sy!=null&&pq)Y.ps=[Object.keys(pk).length,pq];if(qr.length)Y.qr=qr;stopAll();if(!st.some(Boolean)&&!(src==='hear'&&isRand(0))){acts();return note('還沒有聽到聲音，再唸一次。')}saved=true;const n=st.filter(Boolean).length,ok=st.filter(s=>s==='r'||s==='n').length;paint();acts();
 const more=st.includes('a');
 let m=src==='point'?`指讀了 ${n} 個字。`:src==='teach'?`存好了，${n-ok} 個字需要再練。`:`唸完了！聽到你唸的 ${ok} 個字。`+(more?'點一點橘色的字，再聽、再唸一次。':'');
 if(!n&&!(src==='hear'&&isRand(0)))return;
 if(src!=='teach')result(ok,src,Y);
 const rd=src==='hear'&&isRand(ok);if(ses){ses.m0=ses.miss.length;ses.rd=rd||src==='hear'&&ok<H.length*.6;acts();if(!rd)st.forEach((s,i)=>s==='a'&&ses.miss.push({c:H[i].c,z:H[i].z,ph:phrase(H[i].i)}))}
 const tell=src==='teach'?t=>note(m+t):t=>{note('');const e=$('rst');if(e)e.textContent=t};
 if(!who)return tell((RD?'還沒輸入代碼':'還沒選座號')+'，這次沒有存紀錄。');
 const r={id:uid(),cls:who.c,no:who.n,tid:cur.id,title:cur.title,at:Date.now(),sec:t0?Math.round((Date.now()-t0)/1000):0,src,
  tot:H.length,...(rd?{rd:1}:{}),...(src==='hear'?{er:wh.map((w,i)=>w&&st[i]?i+w:'').filter(Boolean).slice(0,300),...Y}:{}),seq:H.map((x,i)=>st[i]?x.c+'|'+x.z+'|'+st[i]:'').filter(Boolean).slice(0,1500),chk:{}};
 tell('正在存…');(async()=>{const k=await tk;let up=null,A=null;if(k){A=await assets();try{up=A&&await A.upload(k.b,{type:k.type});if(up)r.a={id:up.id,type:k.type,size:up.sizeBytes}}catch{}}
  try{await save('records',r)}catch(e){if(up&&!RD)A.delete(up.id).catch(()=>{});throw e}return!!r.a})().then(a=>tell(a?'紀錄和錄音存好了。':'紀錄存好了。'),e=>tell(e?.kept?'網路不穩，紀錄先留在這台平板，下次開啟會再送。':' 紀錄沒有存成功：'+(RD&&e?.message||'請老師檢查權限或網路。')))}
/* 手指 */
let down=null,moved=false;
const kAt=e=>{const c=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.ch');return c&&c.parentNode&&$('board').contains(c)?+c.dataset.k:-1};
/* 聽我唸的時候，手指滑軌道；聽到的字變藍，手指在的地方是黃色 */
$('board').addEventListener('pointerdown',e=>{if(mode!=='hear'||fixing||!e.target.closest?.('.tk,.pu[data-p]'))return;if(!on){if(!saved)note('先按「開始唸」，手指再滑。');return}fd=true;$('board').setPointerCapture?.(e.pointerId);touch(e)});
$('board').addEventListener('pointermove',e=>{if(fd)touch(e)});
function touch(e){const p=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('.pu[data-p]');stay(p&&Math.abs(p.dataset.p-1-fp)<3?p:null);if(!p)slide(kAt(e))}
/* 手指停在標點上才算；離開再回來重新數 */
function stay(p){if((hold?.p||null)===p)return;hold?.p.classList.remove('hold');if(hold&&!hold.p.classList.contains('held'))hold.p.style.setProperty('--h',0);hold=null;if(!p||p.classList.contains('held'))return;
 const h=hold={p,t:Date.now()},need=parseFloat(p.style.getPropertyValue('--s'))*1000;p.classList.add('hold');slide(p.dataset.p-1);
 const go=()=>{if(hold!==h||!on)return;const d=Date.now()-h.t;p.style.setProperty('--h',Math.min(1,d/need));if(d>=need*.95){pk[p.dataset.p]=1;p.classList.remove('hold');p.classList.add('held');hold=null}else requestAnimationFrame(go)};go()}
function slide(k){if(k<0||k===fp)return;const last=fg.lastIndexOf(1);if(last>=0&&k>last+3)return;for(let i=last<0?k:Math.min(last+1,k);i<=k;i++)fg[i]=1;fp=k;flog.push([Date.now()-t0,k]);paint(true)}
$('board').addEventListener('pointerdown',e=>{if(mode!=='point'||fixing)return;down=kAt(e);moved=false;$('board').setPointerCapture?.(e.pointerId)});
$('board').addEventListener('pointermove',e=>{if(down===null||mode!=='point'||take)return;const k=kAt(e);if(k<0||(k===down&&!moved))return;if(!moved){moved=true;if(take)return;t0=t0||Date.now();if(saved){saved=false;st=H.map(()=>'')}st[down]='r';if(mr)tl[down]??=Date.now()-rt}
 /* 只收下一個到後面第三個字，避免手指換行時跳字 */
 const last=st.lastIndexOf('r');if(k<=last+3)for(let i=Math.min(last+1,k);i<=k;i++){st[i]='r';if(mr)tl[i]??=Date.now()-rt}pos=k;paint();cue(k+1)});
const up=()=>{if(fd){fd=false;stay(null);paint(true)}if(down!==null){down=null;if(moved)acts()}};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
$('board').onclick=e=>{const c=e.target.closest('.ch')||(mode==='point'?els[kAt(e)]:null);if(!c)return;const k=+c.dataset.k,x=H[k];
 if(fixing)return fixer(k);if(mode==='teach'){st[k]=st[k]==='a'?'':'a';t0=t0||Date.now();if(saved){saved=false;note('')}return paint()}
 if(moved){moved=false;return}if(!on&&!mr&&!take){if(mode==='point'){pos=k;paint()}sayc(x.c,x.z)}};
/* 節奏 */
function beat(){audio();hush();st=H.map(()=>'');pos=0;on=true;acts();const b=60/bpm;let t=ac.currentTime+.15,k=0,first=true;const z=ac.currentTime;
 for(let i=0;i<4;i++){nodes.push(tick(t,i===0));t+=b}
 T.forEach((x,i)=>{if(x.h){const d=tone(x.z)?1:.5,j=k++;nodes.push(tick(t,first));if(melody)nodes.push(hum(tone(x.z)?pitch(T,i):[2,2],t+.02,b*d*.85));
   timers.push(setTimeout(()=>{st[j]='r';pos=j;cue(-1);paint()},(t-z)*1000));t+=b*d;first=false}
  else if(rest(x.c)&&!first){const j=k;timers.push(setTimeout(()=>cue(j),(t-z)*1000));t+=rest(x.c);first=true}});
 timers.push(setTimeout(()=>{on=false;paint();acts()},(t-z)*1000))}
/* 聽一遍 */
let playing=0;
/* 有示範朗讀就放原音，字跟著亮；沒有就用裝置語音 */
const HUSH='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
async function voice(id){try{if(RD){vo.src=HUSH;vo.play().catch(()=>{})}const my=cur.my;vo.src=my?RD?await RD.mine2(my):'/_blob/'+my.va.id:RD?await RD.voice(cur.v):'voice/'+cur.v+'.mp3';if(playing!==id)return true;const tm=my?my.tm:cur.tm;
 vo.ontimeupdate=null;const step=()=>{if(playing!==id)return;if(tm){const t=vo.currentTime*1000+60;if(cur.ve&&t>=cur.ve){vo.pause();return fin()}let k=-1;tm.forEach((x,i)=>{if(x<=t)k=i});if(k!==pos-1){st=H.map((_,i)=>i<=k?'r':'');pos=k+1;paint()}}if(!vo.ended&&!vo.paused)requestAnimationFrame(step)};
 if(cur.vs!=null){if(vo.readyState<1)await new Promise((r,j)=>{vo.onloadedmetadata=r;vo.onerror=j;vo.load()});vo.currentTime=Math.max(0,cur.vs/1000-.05)}
 const fin=vo.onended=()=>{if(playing===id&&vo.currentSrc!==HUSH){st=H.map(()=>'');pos=0;paint();playing=0;$('all').textContent='聽一遍'}};await vo.play();$('all').textContent='停';step();return true}catch{return false}}
$('all').onclick=async()=>{if(playing&&!vo.paused){stopAll();return reset()}stopAll();st=H.map(()=>'');const id=playing=Date.now();if(cur.v||cur.my){if(RD)note('正在下載示範朗讀…');const ok=await voice(id);if(RD)note('');if(ok||playing!==id)return}let k=0,s='',a=0;const parts=[];
 for(const x of T){if(x.h){s+=x.c;k++}else if(s&&/[，。？！；：、\n]/.test(x.c)){parts.push([s+x.c,a,k]);s='';a=k}}if(s)parts.push([s,a,k]);
 for(const [s,a,b] of parts){if(playing!==id)return;for(let i=a;i<b;i++)st[i]='r';pos=a;paint();await speak(s,.7);if(playing!==id)return;const w=rest(s[s.length-1]);if(w&&b<H.length){cue(b);await new Promise(r=>setTimeout(r,w*1000));if(playing!==id)return;cue(-1)}}
 if(playing===id){st=H.map(()=>'');pos=0;paint();playing=0}};
$('again').onclick=reset;$('nz').onclick=e=>{const v=$('board').classList.toggle('nz');e.target.setAttribute('aria-pressed',v)};
const tog=(b,f)=>b.onclick=()=>{const v=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',v);f(v)};
tog($('ln'),v=>$('board').classList.toggle('lines',v));tog($('vt'),v=>$('board').classList.toggle('vert',v));tog($('fix'),v=>{stopAll();fixing=v;$('fx').hidden=true;acts()});
let fk=0;function fixer(k){fk=k;const x=H[k];$('fx').hidden=false;$('fxh').textContent=`「${x.c}」的注音`;$('fxi').value=x.z;
 const r=[...new Set([...read(x.c),...(x.c==='一'?['ㄧˊ','ㄧˋ']:x.c==='不'?['ㄅㄨˊ']:[])])];$('fxo').innerHTML=r.map(z=>`<button type="button">${esc(z)}</button>`).join('');$('fx').scrollIntoView({block:'center'})}
$('fxo').onclick=e=>{if(e.target.tagName==='BUTTON')$('fxi').value=e.target.textContent};$('fxx').onclick=()=>$('fx').hidden=true;
$('fx').onsubmit=e=>{e.preventDefault();let z=$('fxi').value.trim();if(z.endsWith('˙'))z='˙'+z.slice(0,-1);
 if(!/^˙?[ㄅ-ㄩ]{1,3}[ˊˇˋ]?$/.test(z))return $('fxh').textContent='注音格式不對，例如 ㄏㄢˋ、˙ㄇㄣ';
 cur.ed={...cur.ed,[H[fk].i]:z};H[fk].z=z;draw();$('fx').hidden=true;
 if(cur.own)save('texts',strip(cur)).then(()=>note('注音改好了。'),()=>note('注音改在這一頁了，但沒有存成功。'));else note('這次先改好了。內建內容的修改不會保存；匯入的文本才會。')};
const strip=x=>({id:x.id,title:x.title,body:x.body,at:x.at,ed:x.ed||{},...(x.to?{to:x.to}:{}),...(x.g?{g:x.g}:{}),...(x.v?{v:x.v}:{}),...(x.tm?{tm:x.tm}:{}),...(x.zo?{zo:x.zo}:{})});
/* 內容清單、匯入 */
function panel(v){$('lib').hidden=!v;$('pick').setAttribute('aria-expanded',v);$('pick').textContent=v?'關起來':'換一篇'}
$('pick').onclick=()=>panel($('lib').hidden);
const built=(i,k)=>{const l=L[i];return{id:'b'+i+k,title:l[0]+' '+['生字','語詞','短句'][k-1],ed:k===1&&l[1].includes('個')?{[l[1].indexOf('個')*2]:'ㄍㄜˋ'}:{},body:k===1?[...l[1]].join('，')+'。':k===2?l[2]+'。':l[3]}};
/* 隨程式附上的課文（pack.json）；老師改過注音的，以後台存的為準 */
let packs=[];const all=()=>[...texts.filter(t=>!t.vof),...packs.filter(p=>!texts.some(t=>t.id===p.id))].sort((a,b)=>b.at-a.at);
if(!RD)fetch('pack.json').then(r=>r.ok?r.json():[]).then(a=>{packs=a;lib();data()}).catch(()=>{});
function lib(){const TX=all();const me=who?who.c+'-'+who.n:'',mine=TX.filter(x=>x.to&&(x.to===me||who&&x.to===who.c)),own=TX.filter(x=>!x.to&&!x.g),G=[...new Set(TX.filter(x=>x.g).map(x=>x.g))];
 const row=x=>`<div><span>${esc(x.title)}</span><span class="row"><button data-t="${esc(x.id)}">唸這篇</button>${texts.some(t=>t.id===x.id)?`<button data-x="${esc(x.id)}">刪除</button>`:''}</span></div>`;
 $('list').innerHTML=(mine.length?mine.map(row).join(''):'')+own.map(row).join('')+G.map((g,i)=>`<details${i?'':' open'}><summary>${esc(g)}</summary>${TX.filter(x=>x.g===g).map(row).join('')}</details>`).join('')+`<details${G.length?'':' open'}><summary>第一冊生字、語詞、短句</summary>`+L.map((l,i)=>`<div><span>${l[0]}</span><span class="row">${[1,2,3].filter(k=>l[k]).map(k=>`<button data-b="${i}${k}">${['生字','語詞','短句'][k-1]}</button>`).join('')}</span></div>`).join('')+'</details>'}
$('list').onclick=e=>{const d=e.target.dataset;if(d.b)open(built(+d.b[0],+d.b[1]));if(d.t){const x=all().find(x=>x.id===d.t);if(x?.st)return run(x.st,x.title);x&&open({...x,own:true})}
 if(d.x){if(e.target.textContent==='刪除'){e.target.textContent='確定刪除？'}else drop('texts',d.x).catch(()=>note('沒有刪除成功，只有老師可以刪除。'))}};
$('imp').onclick=()=>{$('impf').hidden=false;$('it').focus()};$('ix').onclick=()=>$('impf').hidden=true;
$('if').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('im').textContent='讀取中…';try{let s;
 if(/\.json$/i.test(f.name)){await pack(JSON.parse(await f.text()));e.target.value='';return}
 if(/\.docx$/i.test(f.name)){if(!window.mammoth)await new Promise((r,j)=>{const x=document.createElement('script');x.src='https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.8.0/mammoth.browser.min.js';x.onload=r;x.onerror=j;document.head.append(x)});s=(await mammoth.extractRawText({arrayBuffer:await f.arrayBuffer()})).value}
 else{const b=await f.arrayBuffer();try{s=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{s=new TextDecoder('big5').decode(b)}}
 $('ib').value=s.replace(/\n{2,}/g,'\n').trim();if(!$('it').value)$('it').value=f.name.replace(/\.\w+$/,'');$('im').textContent=`讀到 ${[...s].filter(han).length} 個國字，請檢查文字。`}catch{$('im').textContent='這個檔案讀不出來，請改用貼上文字。'}};
/* 一次匯入整包文本（課文包） */
async function pack(a){if(!Array.isArray(a)||!a.length||a.length>200||a.some(x=>!/^[a-z0-9]{4,24}$/.test(x?.id)||typeof x.body!=='string'||typeof x.title!=='string'))throw 0;
 const now=Date.now(),l=a.map((x,i)=>strip({...x,at:now-i}));$('im').textContent=`正在匯入 ${l.length} 篇…`;
 try{if(RD)await RD.texts(l);else for(const x of l)await save('texts',x);$('im').textContent=`匯入好了，共 ${l.length} 篇。`;$('impf').hidden=true;note(`匯入好了，共 ${l.length} 篇。`)}catch(e){$('im').textContent='沒有匯入成功：'+(e?.message||'只有老師可以匯入。')}}
$('impf').onsubmit=e=>{e.preventDefault();const b=$('ib').value.trim(),n=[...b].filter(han).length;if(!n)return $('im').textContent='還沒有國字，請貼上文字。';if(n>1500)return $('im').textContent=`有 ${n} 個國字，請分成 1500 字以內的幾篇。`;
 const x={id:uid(),title:$('it').value.trim()||'匯入的文本',body:b,at:Date.now(),ed:{}};$('impf').reset();$('impf').hidden=true;open({...x,own:true});
 save('texts',x).then(()=>note('文本存好了。請檢查注音，需要時按「改注音」。'),()=>note('可以先唸，但沒有存成功。只有老師可以新增文本'+(RD?'，請先到「後台」輸入密碼再匯入。':'。')))};
/* 座號 */
let wc=0;function whod(){$('wc').innerHTML=cfg.classes.map((c,i)=>`<button data-c="${i}" aria-pressed="${i===wc}">${esc(c.name)}</button>`).join('');$('wn').innerHTML=Array.from({length:cfg.classes[wc].n},(_,i)=>`<button data-n="${i+1}">${i+1}</button>`).join('')}
/* GAS 版：字型輸入代碼後才載入，載好再重畫 */
window.fontOn=l=>{ZI=new Map(l.map((z,i)=>[z,String.fromCharCode(0xE000+i)]));if(!on&&!saved&&!mr&&!take&&cur)draw();today()};
const SW=RD?'輸入代碼':'選座號';
if(!who)$('who').textContent=SW;
const setw=w=>{who=w;if(RD&&!w?.demo){ls('who',w);if(w)RD.mine(w)}$('who').textContent=w?`${w.c} ${w.n} 號`:SW;$('wd').close();lib();reset();today();if(w){}};
window.setMe=w=>{if(ses||who&&who.c===w.c&&who.n===w.n)return;setw(w)};
$('who').onclick=()=>{if(RD&&!RD.teacher())return RD.swap();whod();$('wd').showModal()};$('wc').onclick=e=>{if(e.target.dataset.c){wc=+e.target.dataset.c;whod()}};$('wn').onclick=e=>{if(e.target.dataset.n)setw({c:cfg.classes[wc].name,n:+e.target.dataset.n})};$('wx').onclick=()=>setw(null);
/* ---------- 拼音 ---------- */
const mouth=c=>`<svg class="mouth" viewBox="0 0 320 190" role="img" aria-label="${c?'舌尖往上翹':'舌尖平平的'}"><path d="M40 98Q50 40 130 34Q230 30 268 74L282 190H320V0H0V98Z" fill="var(--sun)"/><path d="M40 98Q50 40 130 34Q230 30 268 74" fill="none" stroke="var(--ink)" stroke-width="4"/><path d="M40 88h17v29q-8 7-17 0Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path d="M42 132h16v28H42Z" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/><path d="${c?'M270 190V120Q240 86 180 104Q140 118 112 72Q100 58 94 72Q92 128 130 160L140 190Z':'M270 190V120Q230 84 160 104Q100 118 66 118Q58 126 68 134Q100 150 120 190Z'}" fill="#e27b6b" stroke="var(--ink)" stroke-width="3"/><circle cx="${c?100:66}" cy="${c?58:124}" r="11" fill="none" stroke="var(--hot)" stroke-width="5"/></svg>`;
const ini=(s)=>VOL.filter(c=>s.includes(base(own(c))[0]));
const chips=a=>`<div class="chips">${a.map(c=>`<button data-c="${c}">${c}</button>`).join('')}</div>`;
$('tongue').innerHTML=[['翹舌音','ㄓㄔㄕㄖ','舌尖往上翹，靠近上面。',1],['不翹舌音','ㄗㄘㄙ','舌尖平平的，靠近牙齒後面。',0]].map(([n,s,d,k])=>`<article><h3>${n}</h3>${mouth(k)}<div class="sy">${[...s].map(x=>`<span>${x}<i class="mac"></i></span>`).join('')}</div><p>${d}</p><p class="sub">這一冊的字，點一下聽</p>${chips(ini(s))}</article>`).join('');
const EQ=[['ㄞ','ㄚ','ㄧ'],['ㄟ','ㄝ','ㄧ'],['ㄠ','ㄚ','ㄨ'],['ㄡ','ㄛ','ㄨ'],['ㄢ','ㄚ','ㄋ'],['ㄤ','ㄚ','ㄥ']];
/* ㄧㄢ、ㄩㄢ 的主要元音不是ㄚ，不當ㄢ的例字 */
$('eqs').innerHTML=EQ.map(([a,b,c],i)=>`<article data-q="${i}"><div class="eq"><span>${a}<i class="mac"></i></span>＝<span>${b}<i class="mac"></i></span>→<span>${c}${/[ㄋㄥ]/.test(c)?'':'<i class="mac"></i>'}</span></div><div class="row"><button data-g="${i}">慢慢滑</button></div><p class="sub">這一冊的字，點一下聽</p>${chips(VOL.filter(x=>{const z=base(own(x));return z.endsWith(a)&&!/[ㄧㄩ]ㄢ$/.test(z)}))}</article>`).join('');
$('v-sound').onclick=e=>{const d=e.target.dataset;if(d.c)sayc(d.c,own(d.c));if(d.g){const s=[...e.target.closest('article').querySelectorAll('.eq span')];[1,2,0].forEach((k,i)=>setTimeout(()=>s.forEach((x,j)=>x.classList.toggle('lit',j===k)),i*900));setTimeout(()=>s.forEach(x=>x.classList.remove('lit')),2900)}};
/* ---------- 聲調 ---------- */
let tk=1,tc='ㄇㄚ',me=[],tr=null;const TN=['輕聲','一聲','二聲','三聲','四聲'],TD=['又輕又短','高高的、平平的','從中間往上走','先往下、再往上','從高高的往下掉'],MA=['嗎','媽','麻','馬','罵'];
function tdraw(){const w=$('tg').clientWidth||600,h=$('tg').clientHeight||280,y=l=>h-34-(l-1)*(h-68)/4,x0=52,x1=w-24;$('tg').setAttribute('viewBox',`0 0 ${w} ${h}`);
 const p=shape(tk),x=i=>x0+20+(tk?1:.25)*i*(x1-x0-40)/(p.length-1);
 $('tg').innerHTML=[1,2,3,4,5].map(l=>`<line x1="${x0}" x2="${x1}" y1="${y(l)}" y2="${y(l)}"/>`).join('')+`<text x="14" y="${y(5)+6}">高</text><text x="14" y="${y(3)+6}">中</text><text x="14" y="${y(1)+6}">低</text><path class="t" d="M${p.map((l,i)=>x(i)+' '+y(l)).join('L')}"/>`+me.map(s=>`<path class="me" d="M${s.map(([t,l])=>(x0+20+t*(x1-x0-40))+' '+y(l)).join('L')}"/>`).join('');
 $('th').textContent=`${TN[tk]}：${TD[tk]}`;$('tsel').innerHTML=[1,2,3,4,0].map(k=>`<button data-k="${k}" aria-pressed="${k===tk}">${TN[k]}</button>`).join('');
 $('tch').innerHTML=VOL.filter(c=>tone(own(c))===tk).map(c=>`<button data-c="${c}" aria-pressed="${c===tc}">${c}</button>`).join('')}
$('tsel').onclick=e=>{if(e.target.dataset.k){tk=+e.target.dataset.k;tc='';me=[];tdraw()}};$('tch').onclick=e=>{const c=e.target.dataset.c;if(c){tc=c;me=[];tdraw();sayc(c,own(c))}};
$('thum').onclick=()=>{audio();hum(shape(tk),ac.currentTime+.05,tk?.9:.25)};$('tsay').onclick=()=>VOL.includes(tc)?sayc(tc,own(tc)):speak(MA[tk]);
/* 自相關找基頻 */
function f0(b,sr){let e=0;for(const v of b)e+=v*v;if(Math.sqrt(e/b.length)<.012)return 0;const lo=Math.floor(sr/600),hi=Math.min(Math.floor(sr/90),b.length>>1),N=b.length-hi,c=[];let best=0;
 for(let l=lo;l<=hi;l++){let s=0,q=0,r=0;for(let i=0;i<N;i+=2){s+=b[i]*b[i+l];q+=b[i]*b[i];r+=b[i+l]*b[i+l]}c[l]=s/Math.sqrt(q*r+1e-12);if(c[l]>best)best=c[l]}
 if(best<.75)return 0;for(let l=lo+1;l<hi;l++)if(c[l]>best*.93&&c[l]>=c[l-1]&&c[l]>=c[l+1]){const d=c[l-1]-2*c[l]+c[l+1],o=d?.5*(c[l-1]-c[l+1])/d:0;return sr/(l+o)}return 0}
function curve(P){/* P:[秒,Hz] → 分段的 [0..1, 1..5] */
 const v=P.filter(p=>p[1]);if(v.length<5)return null;const s=v.map(p=>12*Math.log2(p[1])).sort((a,b)=>a-b),q=k=>s[Math.floor((s.length-1)*k)],mid=(q(.05)+q(.95))/2,med=q(.5),
 g=v.map(p=>[p[0],12*Math.log2(p[1])]).filter(p=>Math.abs(p[1]-med)<10),half=Math.max(5,(q(.95)-q(.05))/2),a=g[0][0],z=g[g.length-1][0]-a||1,out=[[]];
 g.forEach((p,i)=>{if(i&&p[0]-g[i-1][0]>.12)out.push([]);out[out.length-1].push([(p[0]-a)/z,Math.min(5.3,Math.max(.7,3+(p[1]-mid)/half*2))])});return out.filter(x=>x.length>1)}
$('trec').onclick=async()=>{if(tr)return tr();const m=$('tm');let s;try{if(!navigator.mediaDevices)throw 0;s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}})}catch{m.textContent=NOMIC.split('也可以')[0];return}
 audio();me=[];tdraw();const src=ac.createMediaStreamSource(s),an=ac.createAnalyser();an.fftSize=2048;src.connect(an);const b=new Float32Array(2048),P=[],t=performance.now();$('trec').textContent='停';$('trec').classList.add('on');m.textContent='正在聽，請唸一個字，拉長一點。';
 let q=0;const iv=setInterval(()=>{an.getFloatTimeDomainData(b);const f=f0(b,ac.sampleRate),n=(performance.now()-t)/1000;P.push([n,f]);if(f)q=n;if(n>4||(q&&n-q>.6))tr()},25);
 tr=()=>{tr=null;clearInterval(iv);s.getTracks().forEach(x=>x.stop());src.disconnect();$('trec').textContent='換我唸';$('trec').classList.remove('on');const c=curve(P);if(!c)m.textContent='聲音太小或太短，再唸一次。';else{me=c;m.textContent='藍色是你的聲音。看看走的方向和橘色一不一樣。一聲要看平不平，高低請老師聽。'}tdraw()}};
const tro=new ResizeObserver(()=>$('v-tone').hidden||tdraw());tro.observe($('tg'));
/* ---------- 後台 ---------- */
const TY=[['翹舌音 ㄓㄔㄕㄖ',z=>/^[ㄓㄔㄕㄖ]/.test(z)],['不翹舌 ㄗㄘㄙ',z=>/^[ㄗㄘㄙ]/.test(z)],['ㄢ 韻',z=>/ㄢ/.test(z)],['ㄤ 韻',z=>/ㄤ/.test(z)],['ㄣ 韻',z=>/ㄣ/.test(z)],['ㄥ 韻',z=>/ㄥ/.test(z)],['三拼音',z=>z.length===3]];
/* 判定：老師的標記優先；程式聽不到只算「待確認」 */
const judge=(r,i)=>r.chk?.[i]||(r.rd?'skip':!r.seq[i].split('|')[2]?'skip':r.seq[i].split('|')[2]==='a'?(r.src==='teach'?'need':'wait'):r.src==='teach'||r.rv?'ok':'read');
let sel=[];
function data(){today();if($('v-data').hidden)return;$('dst').textContent=cloud+' 只存座號、文字結果，和錄音。';
 const opt=(e,a)=>{const v=e.value,h=a.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('');if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h;if(a.some(x=>String(x[0])===v))e.value=v}};
 opt($('dc'),cfg.classes.map(c=>[c.name,c.name]));const C=cfg.classes.find(c=>c.name===$('dc').value)||cfg.classes[0];opt($('ds'),[['','全班'],...Array.from({length:C.n},(_,i)=>[i+1,i+1+' 號'])]);
 const no=$('ds').value,since=Date.now()-$('dr').value*864e5;sel=recs.filter(r=>r.cls===C.name&&(!no||r.no===+no)&&r.at>=since);
 const W={},Y=TY.map(()=>[0,0]);let wait=0,flag=0,wrong=0;
 for(const r of sel){if(r.src==='point'&&!r.rv)continue;r.seq.forEach((s,i)=>{const [c,z,m]=s.split('|'),j=judge(r,i);if(j==='skip')return;const b=j==='need'||j==='wait',w=W[c]??={n:0,need:0,wait:0,z};w.n++;if(b)w[j]++;if(j==='wait')wait++;
  if(r.src==='hear'&&m==='a'&&r.chk?.[i]){flag++;if(r.chk[i]==='ok')wrong++}TY.forEach((t,k)=>{if(t[1](base(z))){Y[k][1]++;if(b)Y[k][0]++}})})}
 $('dn').innerHTML=[[sel.length,'次練習'],[new Set(sel.map(r=>r.no)).size,'位孩子'],[wait,'個字待老師確認'],[flag?Math.round(wrong/flag*100)+'%':'—',flag?`程式標錯的比率（老師確認過 ${flag} 個字）`:'程式標錯的比率（老師還沒確認）']].map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join('');
 const top=Object.entries(W).map(([c,w])=>[c,w,w.need+w.wait]).filter(x=>x[2]).sort((a,b)=>b[1].need-a[1].need||b[2]-a[2]).slice(0,10),mx=Math.max(1,...top.map(x=>x[2]));
 const none='<p>還沒有資料。先選座號，再用「老師聽」或「聽我唸」唸一篇。</p>';
 $('dw').innerHTML=top.map(([c,w,k])=>`<div><span>${esc(c)} ${esc(w.z)}</span><u style="width:${k/mx*100}%"></u><em>需要練 ${w.need}<br>待確認 ${w.wait}</em></div>`).join('')||(sel.length?'<p>目前沒有需要再練的字。</p>':none);
 $('dt').innerHTML=Y.map((y,i)=>[TY[i][0],...y]).filter(y=>y[2]).sort((a,b)=>b[1]/b[2]-a[1]/a[2]).map(([n,a,b])=>`<div><span>${n}</span><u style="width:${a/b*100}%"></u><em>${a}／${b} 次${b<10?'<br>資料還少':''}</em></div>`).join('')||none;
 kids(C);maker(C);design();
 const LB={need:'需要練',wait:'待確認',ok:'唸對了'};
 $('dl').innerHTML=sel.slice(0,30).map(r=>{const E=ers(r),lk=new Set(E.filter(x=>x.t==='t'||x.t==='n').map(x=>x.i));const f=r.seq.map((s,i)=>[s.split('|')[0],i,judge(r,i)]).filter(x=>x[2]==='need'||x[2]==='wait'||r.chk?.[x[1]]||lk.has(x[1])&&!r.rd);const d=new Date(r.at);
  return `<div class="rec stackv" style="gap:6px"><div class="row bar"><span>${r.no} 號　${esc(r.title)}</span><span class="row">${r.a?`<button class="go" data-au="${esc(r.id)}">${r.rv?'再聽一次':'聽錄音'}</button>`:''}<button data-del="${esc(r.id)}">刪除</button></span></div><p class="sub">${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,0)}:${String(d.getMinutes()).padStart(2,0)}　${({hear:'聽我唸',point:'手指讀',teach:'老師聽'})[r.src]}　${r.seq.filter(s=>!s.endsWith('|')).length} 字　${r.sec} 秒</p>${erHtml(r,E)}<div class="chips">${f.map(([c,i,j])=>`<button class="${j}" data-r="${esc(r.id)}" data-i="${i}">${esc(c)} ${j==='read'?'請聽':LB[j]}</button>`).join('')}</div></div>`}).join('')||'<p>還沒有紀錄。</p>';
 $('okn').innerHTML=Array.from({length:C.n},(_,i)=>i+1).map(n=>`<button data-n="${n}" aria-pressed="${okd({c:C.name,n})}">${n}</button>`).join('');$('okt').textContent=`${C.name}：全班家長都同意，可以錄音。如果有例外，點一下座號變成淺色，就不會錄音。`;
 const au1=recs.filter(r=>r.a),ol=oldies();$('ot').textContent=au1.length?`現在存了 ${au1.length} 段錄音，共 ${(au1.reduce((a,r)=>a+(r.a.size||0),0)/1048576).toFixed(1)} MB。超過 30 天的有 ${ol.length} 段。`:'現在沒有錄音。';$('od').hidden=!ol.length;$('od').textContent='刪除超過 30 天的錄音';
 if(!$('cls').contains(document.activeElement))$('cls').innerHTML=cfg.classes.map((c,i)=>`<label>${esc(c.name)}<input type="number" min="1" max="40" id="cn${i}" data-i="${i}" value="${c.n}"></label>`).join('')}
/* 錯誤類型：只寫程式聽到的，由老師判斷 */
function ers(r){return(r.er||[]).map(s=>{const m=/^(\d+)([osnt])(.*)$/.exec(s);return m&&r.seq[m[1]]?{i:+m[1],t:m[2],h:m[3],c:r.seq[m[1]].split('|')[0]}:null}).filter(Boolean)}
function erHtml(r,E){if(r.rd)return'<p><b>和課文大多對不上。</b>可能是亂唸，也可能是收音不清楚或小聲，請聽孩子唸一次。這次不列入要複習的字。</p>';
 const g=[['o','跳過',x=>x.c],['s','聽成別的字',x=>x.c+'→'+x.h],['t','聲調可能不同',x=>x.c+'→'+x.h],['n','翹舌或ㄣㄥ可能不清楚',x=>x.c+'→'+x.h]].map(([t,n,f])=>{const l=[...new Set(E.filter(x=>x.t===t).map(f))];return l.length?`${n}：${l.slice(0,8).map(esc).join('、')}`:''}).filter(Boolean);if(r.fg!=null)g.push(r.fg<50?'這次很少用手指':`手指滑到 ${r.fg}% 的字`+(r.sy!=null?`，和聲音同步 ${r.sy}%`+(r.sy<80?r.sd==='f'?'（手指太快）':'（手指太慢）':''):'')+(r.ps?`，標點停夠 ${r.ps[0]}／${r.ps[1]}`:''));if(r.qr)g.push(`問句尾音上揚 ${r.qr.filter(Boolean).length}／${r.qr.length}（參考，請再聽錄音）`);return g.length?`<p style="font-size:16px">${g.join('<br>')}</p>`:''}
for(const i of['dc','ds','dr'])$(i).onchange=data;
$('dl').onclick=e=>{const d=e.target.dataset;if(d.r){const r=recs.find(x=>x.id===d.r),j=judge(r,d.i),n={...r,chk:{...r.chk,[d.i]:j==='need'?'ok':'need'}};save('records',n).catch(()=>$('dst').textContent='沒有存成功，請檢查網路。')}
 if(d.del){if(e.target.textContent==='刪除')e.target.textContent='確定刪除？';else wipe(recs.find(x=>x.id===d.del),true).catch(()=>$('dst').textContent='沒有刪除成功。')}
 if(d.au)review(recs.find(x=>x.id===d.au))};
/* 先刪聲音檔，再刪或更新紀錄 */
async function wipe(r,all){if(!r)return;if(rv?.id===r.id)closeRv();if(r.a){const A=await assets();if(!A)throw 0;await A.delete(r.a.id)}
 if(all)return drop('records',r.id);const {a,tl,...n}=r;return save('records',n)}
/* 聽錄音：字跟著聲音亮，點字標記 */
let rv=null;const au=$('rva');
function closeRv(){rv=null;au.pause();au.removeAttribute('src');au.load();$('rv').hidden=true}
function review(r){rv={...r,chk:{...r.chk}};$('rv').hidden=false;$('rvh').textContent=`${r.no} 號　${r.title}`;$('rvm').textContent='點一下需要再練的字，再點一次取消。';const id=r.id;if(RD){$('rvm').textContent='正在下載錄音…';RD.blob(r.a.id).then(u=>{if(rv?.id===id){au.src=u;$('rvm').textContent='點一下需要再練的字，再點一次取消。'}},e=>{$('rvm').textContent=e.message})}else au.src='/_blob/'+r.a.id;rvd();$('rv').scrollIntoView({block:'start'})}
function rvd(){$('rvc').innerHTML=rv.seq.map((s,i)=>`<button data-i="${i}" class="${rv.chk[i]==='need'?'need':''}">${esc(s.split('|')[0])}</button>`).join('')}
au.ontimeupdate=()=>{if(!rv?.tl)return;const t=au.currentTime*1000+120;let k=-1;rv.tl.forEach((x,i)=>{if(x>=0&&x<=t)k=i});[...$('rvc').children].forEach((b,i)=>b.classList.toggle('at',i===k))};
au.onerror=()=>{if(rv)$('rvm').textContent='這台裝置播不出這段錄音，請按「下載」，或換一台裝置聽。'};
$('rvc').onclick=e=>{const i=e.target.dataset.i;if(i===undefined)return;if(rv.chk[i]==='need')delete rv.chk[i];else rv.chk[i]='need';e.target.classList.toggle('need')};
$('rvs').onclick=()=>{const n={...rv,rv:true};save('records',n).then(closeRv,()=>$('rvm').textContent='沒有存成功，請檢查網路，再按一次。')};
$('rvx').onclick=closeRv;
$('rvd').onclick=async()=>{const r=rv;try{const D=window.claude?.use&&await claude.use('downloads');if(!D)throw 0;const q=await fetch(RD?await RD.blob(r.a.id):'/_blob/'+r.a.id);if(!q.ok)throw 0;const d=new Date(r.at);
 await D.save({filename:`${r.cls}_${r.no}號_${d.getMonth()+1}-${d.getDate()}.${/mp4/.test(r.a.type)?'mp4':'webm'}`,data:await q.blob()})}catch{$('rvm').textContent='沒有下載。可以再按一次，或直接在這裡聽。'}};
$('rvk').onclick=()=>{const b=$('rvk');if(b.textContent!=='確定只刪錄音？')return b.textContent='確定只刪錄音？';b.textContent='只刪錄音';wipe(recs.find(x=>x.id===rv.id),false).catch(()=>$('dst').textContent='錄音沒有刪除成功。')};
const oldies=()=>recs.filter(r=>r.a&&r.at<Date.now()-30*864e5);
$('od').onclick=async()=>{const b=$('od'),o=oldies();if(!b.textContent.startsWith('確定'))return b.textContent=`確定刪除 ${o.length} 段錄音？`;b.disabled=true;let bad=0;for(const r of o)await wipe(r,false).catch(()=>bad++);b.disabled=false;data();if(bad)$('ot').textContent=`有 ${bad} 段沒有刪除成功，請再試一次。`};
$('okn').onclick=e=>{const n=+e.target.dataset.n;if(!n)return;const c=$('dc').value,a=new Set(cfg.no?.[c]||[]);a.has(n)?a.delete(n):a.add(n);cfg={...cfg,no:{...cfg.no,[c]:[...a]}};putCfg('同意登記');data()};
const putCfg=t=>{if(db)db.doc('settings/main').set(cfg).catch(()=>$('dst').textContent=t+'沒有存成功。');else ls('cfg',cfg)};
$('csv').onclick=()=>{const q=[['日期','班級','座號','篇名','方式','字數','秒數','需要練','待確認'].join('\t'),...sel.map(r=>[new Date(r.at).toLocaleString('zh-TW'),r.cls,r.no,r.title,r.src,r.seq.filter(s=>!s.endsWith('|')).length,r.sec,...['need','wait'].map(k=>r.seq.filter((_,i)=>judge(r,i)===k).map(s=>s[0]).join('、'))].join('\t'))].join('\n');navigator.clipboard.writeText(q).then(()=>$('csv').textContent='複製好了，可以貼到試算表',()=>$('csv').textContent='這裡不能複製')};
$('cls').onchange=e=>{const n=Math.min(40,Math.max(1,+e.target.value||1));cfg={...cfg,classes:cfg.classes.map((c,i)=>i===+e.target.dataset.i?{...c,n}:c)};putCfg('人數');data()};
/* ---------- 今天的練習、每課闖關、弱點練習 ---------- */
let ses=null,demoBack=null;
const day=t=>new Date(t).toDateString();
const myRecs=w=>w?recs.filter(r=>r.cls===w.c&&r.no===w.n):[];
/* 從文本切一段：注音、示範音時間一起帶走 */
function cut(x,a,b,id,title){const h=[...x.body].map(han),n0=h.slice(0,a).filter(Boolean).length,n=h.slice(a,b).filter(Boolean).length,ed={};
 for(const k in x.ed||{})if(k>=a&&k<b)ed[k-a]=x.ed[k];
 const o={id,title,body:[...x.body].slice(a,b).join(''),ed};if(x.zo)o.zo=x.zo.filter(k=>k>=a&&k<b).map(k=>k-a);
 if(x.v&&x.tm){o.v=x.v;o.tm=x.tm.slice(n0,n0+n);o.vs=x.tm[n0];if(x.tm[n0+n])o.ve=x.tm[n0+n]}
 const m=myv(x.id);if(m?.tm){o.my={...m,tm:m.tm.slice(n0,n0+n)};o.vs=m.tm[n0];delete o.ve;if(m.tm[n0+n])o.ve=m.tm[n0+n]}return o}
/* 課文切成一次唸得完的小段，長度由「練習設定」決定 */
const UXD={v:1,rv:3,td:2,len:12,ag:3,pass:80},R=()=>({...UXD,...cfg.ux});
function chunks(x){const L=R().len,c=[...x.body],o=[];let a=0,n=0;for(let i=0;i<c.length;i++){if(han(c[i]))n++;
  if((/[。？！]/.test(c[i])&&n>=Math.round(L*.66)||c[i]==='\n'&&n>=L)||n>=L*2+2&&/[，；]/.test(c[i])||i===c.length-1){while(/[」』）\n]/.test(c[i+1]||''))i++;
   if(n)o.push([a,i+1]);a=i+1;n=0}}
 if(o.length>1){const [p,q]=o[o.length-1];if(c.slice(p,q).filter(han).length<5){o.pop();o[o.length-1][1]=q}}
 return o.map(([p,q],k)=>{while(/[\s\n]/.test(c[p]))p++;while(/[\s\n]/.test(c[q-1]))q--;return cut(x,p,q,x.id+':'+(L===12?'':L+'-')+k,x.title+' 第 '+(k+1)+' 段')})}
const lessons=()=>all().filter(x=>x.g&&!x.st&&(x.v||/課文/.test(x.g))).sort((a,b)=>/^han/.test(a.id)&&/^han/.test(b.id)?(a.id<b.id?-1:1):0);
function stations(x){const m=/^hana0([1-7])$/.exec(x.id),i=m&&+m[1];
 return[...(i?[{n:'字',s:[built(i,1)]},{n:'語詞',s:[built(i,2)]}]:[]),{n:'句子',s:chunks(x)},{n:'課文',s:[x]}]}
/* 過關：唸到的字（老師改成「唸對了」也算）達到標準。more=true 時，試過三次也先往前走，字留到複習 */
function doneSet(w,more){const D=new Set,n={},p=R().pass/100;myRecs(w).forEach(r=>{n[r.tid]=(n[r.tid]||0)+1;const ok=r.seq.filter((s,i)=>r.chk?.[i]?r.chk[i]==='ok':!/\|a?$/.test(s)).length;if(ok>=(r.tot||r.seq.length)*p||more&&n[r.tid]>2)D.add(r.tid)});return D}
/* 弱點：老師確認的優先；程式漏聽的，要在不同次出現兩次才算。之後在兩個不同日子唸到，就先放下 */
function weak(w){const M={};[...myRecs(w)].sort((a,b)=>a.at-b.at).forEach(r=>r.seq.forEach((s,i)=>{const [c,z]=s.split('|'),j=judge(r,i);if(j==='skip'||r.src==='point'&&!r.rv&&!r.chk?.[i])return;
  const m=M[c]??={c,z,need:0,wait:new Set,good:new Set,last:0};m.last=r.at;if(j==='need'){m.need++;m.good.clear()}else if(j==='wait'){m.wait.add(r.id);m.good.clear()}else if(j==='ok'&&r.chk?.[i]==='ok'){m.need=0;m.wait.clear()}else m.good.add(day(r.at))}));
 return Object.values(M).filter(m=>(m.need||m.wait.size>1)&&m.good.size<2).sort((a,b)=>!!b.need-!!a.need||a.last-b.last)}
function phrase(i){let a=i,b=i;while(a&&!/[，。？！；：「」\n]/.test(T[a-1].c))a--;while(T[b+1]&&!/[，。？！；：「」\n]/.test(T[b+1].c))b++;return b-a>1?T.slice(a,b+1).map(x=>x.c).join(''):''}
function where(c){for(const x of lessons()){const b=[...x.body],i=b.indexOf(c);if(i<0)continue;let p=i,q=i;while(p&&!/[，。？！；：「」\n]/.test(b[p-1]))p--;while(b[q+1]&&!/[，。？！；：「」\n]/.test(b[q+1]))q++;if(q-p>1)return b.slice(p,q+1).join('')}return''}
/* 字 → 語詞 → 短句 */
function drill(l,id,title){let body='';const ed={};l.forEach(m=>{ed[[...body].length]=m.z;body+=m.c+'，'+(WORD[m.c]?WORD[m.c]+'。':'');const p=m.ph||where(m.c);if(p)body+='\n'+p+'。';body+='\n'});return{id,title,body:body.trim(),ed}}
const uniq=a=>[...new Map(a.map(x=>[x.c,x])).values()];
function plan(w){const u=R(),wk=weak(w).slice(0,u.rv),D=doneSet(w,true),steps=[];
 if(wk.length)steps.push({k:'rev',lab:'先複習',x:drill(wk,'drill',"複習"),show:wk});
 const tp=all().filter(x=>x.st&&w&&(x.to===w.c||x.to===w.c+'-'+w.n)).find(x=>!x.st.every(s=>D.has(s.x.id)));
 if(tp)steps.push(...tp.st.filter(s=>!D.has(s.x.id)).map(s=>({...s,k:'today',from:tp.title})));
 else{const now=lessons().find(x=>x.id===cfg.now?.[w?.c]),L0=now?[now]:lessons();
  for(const x of L0){const s=stations(x).find(s=>!s.s.every(y=>D.has(y.id)));if(s||now){const t=(s||stations(x).slice(-1)[0]),l=t.s.filter(y=>!D.has(y.id));steps.push(...(l.length?l:t.s).slice(0,u.td).map(y=>({k:'today',lab:'今天唸',x:y,from:x.title,sta:t.n})));break}}}
 steps.push({k:'again',lab:'練剛才的字',weak:1});return steps}
/* 每次練習記一筆：哪一步、做完／跳過／離開、幾秒、唸幾次、聽幾次。這是「練習要怎麼改」的證據 */
let prog=null;const pkey=()=>who&&!who.demo?who.c+who.n+day(Date.now()):'';
const getProg=()=>{if(who?.demo)return prog?.demo?prog:null;const p=ls('prog');return p&&p.key&&p.key===pkey()?p:null};
function keepProg(o){prog={...o,key:pkey(),demo:who?.demo};if(who&&!who.demo)ls('prog',prog)}
const putUx=u=>{if(who&&!who.demo&&u?.c)save('ux',u).catch(()=>{})};
function run(steps,title,isDay,p){ses={steps,i:p?p.i-1:-1,title,isDay,miss:p?.miss||[],again:p?.again,
  u:p?.u||{id:'u'+uid(),at:Date.now(),c:who?.c,n:who?.n,v:R().v,src:isDay?'day':'path',title,st:[],fin:false}};nextStep()}
function closeStep(){const s=ses?.cur;if(!s)return;ses.cur=null;s.sec=Math.min(900,Math.round((Date.now()-ses.t)/1000));s.end=saved?'done':'skip';if(saved){s.tot=H.length;s.got=st.filter(x=>x==='r'||x==='n').length}putUx(ses.u)}
function nextStep(){closeStep();ses.i++;const s=ses.steps[ses.i];if(!s)return endSes();let x=s.x;
 if(s.weak){const l=uniq(ses.miss).slice(0,R().ag);if(!l.length)return nextStep();ses.again=l;ses.miss=[];x=drill(l,'drill','再練一次')}
 if(ses.isDay)keepProg({steps:ses.steps,i:ses.i,miss:ses.miss,again:ses.again,u:ses.u});
 document.body.classList.add('ses');$('v-read').classList.add('inses');$('sbar').hidden=false;$('sbt').textContent=s.lab||'練習';
 $('segs').innerHTML=ses.steps.map((_,k)=>`<i class="${k<ses.i?'ok':k===ses.i?'now':''}"></i>`).join('');$('segs').setAttribute('aria-label',`第 ${ses.i+1} 步，共 ${ses.steps.length} 步`);
 ses.rd=false;mode=SR&&!ses.nomic?'hear':'point';ses.t=Date.now();ses.cur={k:s.k||'today',tid:x.id,t:x.title,end:'open',sec:0,tries:0,hear:0};ses.u.st.push(ses.cur);open(x);putUx(ses.u);scrollTo(0,0);if(s.weak)note('這幾個字剛才沒有聽清楚。先按「聽一遍」，再唸一次。')}
function outSes(){ses=null;document.body.classList.remove('ses');$('v-read').classList.remove('inses');$('sbar').hidden=true}
function endSes(){const u=ses.u,d=ses.isDay;u.fin=true;putUx(u);if(d)keepProg({steps:ses.steps,i:ses.steps.length,miss:ses.miss,again:ses.again,u});outSes();stopAll();location.hash='today';today();scrollTo(0,0)}
function leave(){if(ses?.cur){const s=ses.cur;closeStep();if(s.end==='skip')s.end='leave';putUx(ses.u)}outSes()}
$('sbs').onclick=()=>{stopAll();nextStep()};$('sbx').onclick=()=>{stopAll();leave();location.hash='today';reset()};$('all').addEventListener('click',()=>{if(ses?.cur)ses.cur.hear++});
addEventListener('hashchange',()=>{if(ses&&location.hash!=='#read')leave()});
$('feel').onclick=e=>{const f=e.target.dataset.f,p=getProg();if(f===undefined||!p)return;p.u.feel=+f;keepProg(p);putUx(p.u);today()};
function cell(c,z){return`<span class="ch"><b>${esc(c)}</b>${zyh(z)}</span>`}
const med=a=>{a=[...a].sort((x,y)=>x-y);return a.length?a[a.length>>1]:0},usec=u=>u.st.reduce((a,s)=>a+s.sec,0);
const TICK='<svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 6"/></svg>';
/* 大約幾分鐘：有這個孩子的紀錄就用紀錄，沒有就用字數估 */
function mins(L){const m=med(uxs.filter(u=>who&&u.c===who.c&&u.n===who.n&&u.fin&&u.src==='day').slice(0,5).map(usec));const c=L.reduce((a,s)=>a+(s.x?[...s.x.body].filter(han).length:0),0);return Math.max(1,Math.round((m||c*2.2+L.length*15)/60))}
function today(){if($('v-today').hidden)return;const P=getProg(),L=P?P.steps:plan(who),i=P?P.i:0,fin=P&&i>=L.length,D=doneSet(who);
 const gs=['rev','today','again'].map(k=>({k,ix:L.map((s,q)=>(s.k||'today')===k?q:-1).filter(q=>q>=0)})).filter(g=>g.ix.length);
 const pic=g=>{if(g.k==='rev')return L[g.ix[0]].show.map(m=>cell(m.c,m.z)).join('');
  if(g.k==='today'){const x=(L[g.ix.find(q=>q>=i)??g.ix[0]]).x,a=parse(x.body,x.ed).filter(y=>y.h);return a.slice(0,4).map(y=>cell(y.c,y.z)).join('')+(a.length>4?'…':'')}
  const l=P?uniq([...(P.again||[]),...(P.miss||[])]).slice(0,R().ag):[];return l.length?l.map(m=>cell(m.c,m.z)).join(''):`<p>${fin?'剛才的字都唸到了':'唸完才知道<br>要練哪些字'}</p>`};
 $('stones').innerHTML=gs.map((g,n)=>{const e=g.ix[g.ix.length-1],c=fin||e<i?'ok':who&&g.ix[0]<=i?'now':'';return`<li class="${c}${g.k==='again'&&!fin?' re':''}"${c==='now'?' aria-current="step"':''}><span><i>${c==='ok'?TICK:n+1}</i>${{rev:'先複習',today:'今天唸',again:'再練一次'}[g.k]}</span><div>${pic(g)}</div></li>`}).join('');
 const f=L.find(s=>s.from),got=fin?P.u.st.filter(s=>s.k!=='again').reduce((a,s)=>a+(s.got||0),0):0;
 $('tdh').textContent=fin?'今天練完了！':who?.demo?'示範孩子的練習':who?`${who.n} 號，今天的練習`:'今天的練習';
  const tot=fin?P.u.st.filter(s=>s.k!=='again').reduce((a,s)=>a+(s.tot||0),0):0,skip=fin?P.u.st.filter(s=>s.end!=='done').length:0,mz=fin?uniq(P.miss||[]):[],gd=fin?uniq(P.again||[]).filter(m=>!mz.some(x=>x.c===m.c)):[];
 $('sum').hidden=!fin;$('sum').className='res';$('sum').innerHTML=!fin?'':`<h3>${!tot?'今天還沒有唸到字。':got===tot?'每個字都聽到了！':`聽到 ${got} 個字，共 ${tot} 個字`}</h3>${tot?`<div class="bar2"><i style="width:${got/tot*100}%"></i></div>`:''}${gd.length?`<p>再練一次以後，唸到了：</p>${chs(gd,1)}`:''}${mz.length?`<p>明天再練：</p>${chs(mz)}`:tot&&!skip?'<p>今天沒有要再練的字。</p>':''}${skip?`<p>有 ${skip} 段跳過了，可以再練一次。</p>`:''}`;
 $('tds').textContent=fin?'這是你今天的結果。':who?`${f?f.from+(f.sta?'・'+f.sta:'')+'，':''}大約 ${mins(L)} 分鐘。`+(who.demo?'示範資料不會存進後台。':''):'先選座號，才會有自己的練習。';
 $('fb').hidden=!fin||P.u.feel!==undefined;$('go').hidden=!$('fb').hidden;
 $('go').textContent=!who?SW:fin?'再練一次':P&&i?`繼續第 ${gs.findIndex(g=>g.ix.includes(i))+1} 步`:'開始今天的練習';$('demo').textContent=who?.demo?'關掉示範':'看示範';$('demo').hidden=!!who&&!who.demo&&!document.body.classList.contains('tea');
 const G=[...new Set(lessons().map(x=>x.g))],h=G.map(g=>`<option>${esc(g)}</option>`).join(''),v=$('vol');if(v.dataset.h!==h){const o=v.value;v.dataset.h=h;v.innerHTML=h;if(G.includes(o))v.value=o}
 let nx=false;$('path').innerHTML=lessons().filter(x=>x.g===v.value).map(x=>`<div><span>${esc(x.title)}</span><span class="sta">${stations(x).map((s,k)=>{const ok=who&&s.s.every(y=>D.has(y.id)),n=who&&!ok&&!nx&&(nx=true);return`<button class="${ok?'ok':n?'nxt':''}" data-l="${esc(x.id)}" data-k="${k}">${s.n}${ok?' ✓':''}</button>`}).join('')}</span></div>`).join('')}
$('vol').onchange=today;$('go').onclick=()=>{if(!who)return $('who').click();const p=getProg();p&&p.i<p.steps.length?run(p.steps,'今天',true,p):run(plan(who),'今天',true)};
$('path').onclick=e=>{const d=e.target.dataset;if(!d.l)return;const x=lessons().find(x=>x.id===d.l),s=stations(x)[d.k];run([...s.s.map(y=>({k:'today',lab:s.n,x:y})),{k:'again',lab:'練剛才的字',weak:1}],x.title)};
/* 示範：只放在這一頁，不存 */
$('demo').onclick=()=>{prog=null;if(who?.demo){recs=demoBack;return setw(null)}demoBack=recs;const B='示範班',mk=(tid,title,x,ago,src,miss)=>({id:'demo'+ago+tid,cls:B,no:1,tid,title,at:Date.now()-ago*864e5,sec:40,src,chk:{},seq:parse(x.body,x.ed).filter(a=>a.h).map(a=>a.c+'|'+a.z+'|'+(miss.includes(a.c)?'a':'r'))}),g=lessons(),a=built(1,1),b=built(1,2);
 const x1=g.find(x=>x.id==='hana01'),q=x1?chunks(x1):[];
 recs=[mk(a.id,a.title,a,5,'teach','左右'),mk(b.id,b.title,b,4,'hear','床'),...q.map((y,i)=>mk(y.id,y.title,y,3-i*.01,'teach','左')),...(x1?[mk(x1.id,x1.title,x1,2,'hear','前')]:[])];setw({c:B,n:1,demo:true})};
/* ---------- 練習要怎麼改：看證據 → 改一項 → 比前後 ---------- */
let uD=null;const uc=()=>uD?uD.cfg:cfg,UR=()=>({...UXD,...uc().ux});
const OPT={rv:['每天複習幾個字',[1,2,3,5],v=>v+' 個'],td:['今天唸幾段',[1,2,3],v=>v+' 段'],len:['一段有多長',[8,12,18],v=>({8:'短',12:'中',18:'長'})[v]],ag:['最後再練幾個字',[1,2,3,5],v=>v+' 個'],pass:['唸到多少算過關',[70,80,90],v=>v/10+' 成']};
const fmt=(k,v)=>OPT[k][2](v),pc=(a,b)=>b?Math.round(a/b*100):0,KN={rev:'先複習',today:'今天唸',again:'再練一次'};
function putU(ux,row){const c=uc(),o={...c,...(ux?{ux}:{}),uxlog:[row,...(c.uxlog||[])].slice(0,60)};if(uD)uD.cfg=o;else{cfg=o;putCfg('練習設定')}design();today()}
function setUx(k,v,why){const u=UR();if(u[k]===v)return;const nv=Math.max(u.v,...(uc().uxlog||[]).map(l=>l.v||0))+1;putU({...u,[k]:v,v:nv},{v:nv,at:Date.now(),k,a:u[k],b:v,why:why||'老師自己改的'})}
function stat(S){const d=S.filter(u=>u.fin),f=S.filter(u=>u.feel!==undefined),t=S.flatMap(u=>u.st).filter(s=>s.k==='today'&&s.end==='done');
 return{n:S.length,kids:new Set(S.map(u=>u.c+u.n)).size,fin:pc(d.length,S.length),min:med(d.map(usec))/60,nf:f.length,hard:pc(f.filter(u=>u.feel===2).length,f.length),easy:pc(f.filter(u=>u.feel===0).length,f.length),got:pc(t.reduce((a,s)=>a+(s.got||0),0),t.reduce((a,s)=>a+(s.tot||0),0))}}
const NEED=[8,4];
function suggest(S){const u=UR(),V=S.filter(x=>x.v===u.v),a=stat(V),o=[],down=k=>OPT[k][1].filter(v=>v<u[k]).pop(),up=k=>OPT[k][1].find(v=>v>u[k]),add=(k,v,e,w)=>{if(v&&!o.some(x=>x.k===k))o.push({k,v,e,w})};
 if(a.n<NEED[0]||a.kids<NEED[1])return{wait:`目前的設定有 ${a.n} 次練習、${a.kids} 位孩子。累積到 ${NEED[0]} 次、${NEED[1]} 位以後，才會提出建議。`};
 const q=V.flatMap(x=>x.st).filter(s=>s.k==='today'),stop=pc(q.filter(s=>s.end!=='done').length,q.length);
 if(stop>=25)add(...(down('len')?['len',down('len')]:['td',down('td')]),`「今天唸」有 ${stop}% 沒有做完（${q.length} 段中的 ${q.filter(s=>s.end!=='done').length} 段）。`,'把一次的份量變少，看看是不是比較多孩子唸得完。');
 if(a.min>7)add(...(down('td')?['td',down('td')]:['rv',down('rv')]),`做完一次要 ${a.min.toFixed(1)} 分鐘，比原本想的 5 分鐘長。`,'縮短練習，看看孩子能不能專心做完。');
 if(a.nf>=6&&a.hard>=30)add(...(down('len')?['len',down('len')]:['ag',down('ag')]),`${a.nf} 次回答中，${a.hard}% 選「太難了」。`,'先降低難度，再看唸到的字有沒有變多。');
 if(a.nf>=6&&a.easy>=50&&a.fin>=85&&a.min<5)add('td',up('td'),`${a.easy}% 選「太簡單」，而且 ${a.fin}% 做得完。`,'可以多唸一段。');
 return{o:o.slice(0,2),low:a.got&&a.got<60?`「今天唸」只聽到 ${a.got}% 的字。這可能是收音或辨識的問題，請先聽幾段錄音，不要急著改設定。`:''}}
function design(){if($('dB').hidden)return;const c=$('dc').value,since=Date.now()-$('dr').value*864e5,S=(uD?uD.S:uxs.filter(u=>u.c===c&&u.at>=since)).filter(u=>u.src==='day'),a=stat(S),u=UR(),g=suggest(S);
 $('ud').textContent=uD?'關掉示範':'看示範數據';
 $('uh').textContent=S.length?`每 10 次練習，有 ${Math.round(a.fin/10)} 次做完`:'還沒有練習數據';
 $('us').textContent=uD?'這是示範數據，不是你班上的孩子。在這裡改設定，也不會影響真的練習。':S.length?`${c}，${a.kids} 位孩子，共 ${a.n} 次「今天的練習」。`:'孩子選座號、做「今天的練習」之後，這裡就會有數據。可以先按「看示範數據」。';
 $('un').innerHTML=S.length?[[a.n,'次練習'],[a.fin+'%','做完'],[a.min?a.min.toFixed(1):'—','分鐘做完一次（中位數）'],[a.nf?a.hard+'%':'—',`覺得太難（${a.nf} 次回答）`]].map(([n,t])=>`<div><b>${n}</b>${t}</div>`).join(''):'';
 const all=S.flatMap(x=>x.st);$('uf').innerHTML=S.length?Object.keys(KN).map(k=>{const q=all.filter(s=>s.k===k),d=q.filter(s=>s.end==='done').length,sk=q.filter(s=>s.end==='skip').length;return`<div><span>${KN[k]}</span><u style="width:${pc(d,q.length)}%;${d?'':'visibility:hidden'}"></u><em>${q.length?`${q.length} 段做完 ${d} 段<br>跳過 ${sk}，離開 ${q.length-d-sk}`:'還沒有人做到'}</em></div>`}).join(''):'<p>還沒有數據。</p>';
 const W={};all.forEach(s=>{if(s.end!=='done'&&s.k==='today')W[s.t]=(W[s.t]||0)+1});const w=Object.entries(W).sort((x,y)=>y[1]-x[1]).slice(0,3);$('uw').textContent=w.length?'最常停在：'+w.map(([t,n])=>`${t}（${n} 次）`).join('、')+'。':'';
 const no=uc().uxno||{},O=(g.o||[]).filter(o=>no[o.k+o.v]!==u.v);
 $('ug').innerHTML=(g.wait?`<p>${g.wait}</p>`:'')+(g.low?`<p class="say" style="margin-bottom:10px">${g.low}</p>`:'')+(!g.wait&&!O.length?'<p>目前沒有需要改的地方，維持這個設定就好。</p>':'')+O.map(o=>`<div class="sug"><b>${OPT[o.k][0]}：${fmt(o.k,u[o.k])} → ${fmt(o.k,o.v)}</b><span>證據：${o.e}<br>${o.w}</span><div class="row"><button class="go" data-k="${o.k}" data-v="${o.v}" data-e="${esc(o.e)}">採用</button><button data-no="${o.k+o.v}">先不要</button></div></div>`).join('');
 $('ux').innerHTML=Object.keys(OPT).map(k=>`<div><span>${OPT[k][0]}</span><span class="row">${OPT[k][1].map(v=>`<button data-k="${k}" data-v="${v}" aria-pressed="${u[k]===v}">${fmt(k,v)}</button>`).join('')}</span></div>`).join('');
 const vs=[...new Set([u.v,...S.map(x=>x.v).sort((x,y)=>y-x)])].slice(0,2),T2=vs.map(v=>stat(S.filter(x=>x.v===v))),ch=(uc().uxlog||[]).find(l=>l.v===u.v&&l.k);
 $('uc').innerHTML=vs.length<2?'<p>還沒有改過設定。改了以後，這裡會比較前後的數據。</p>':`<p>${ch?`這次改的是「${OPT[ch.k][0]}」：${fmt(ch.k,ch.a)} → ${fmt(ch.k,ch.b)}。`:''}</p><table><tr><th></th><th>改之前</th><th>現在</th></tr>${[['練習次數',x=>x.n+' 次'],['做完',x=>x.n?x.fin+'%':'—'],['做完一次',x=>x.min?x.min.toFixed(1)+' 分鐘':'—'],['覺得太難',x=>x.nf?x.hard+'%':'—'],['唸到的字',x=>x.got?x.got+'%':'—']].map(([t,f])=>`<tr><td>${t}</td><td>${f(T2[1])}</td><td>${f(T2[0])}</td></tr>`).join('')}</table><p class="sub">${Math.min(T2[0].n,T2[1].n)<20?'次數還不多，先當參考。':''}課文難度不同也會影響數字，不能只看這張表就說是設定造成的。</p>`;
 $('ulog').innerHTML=(uc().uxlog||[]).slice(0,12).map((l,i)=>{const d=new Date(l.at);return`<div><span>${d.getMonth()+1}/${d.getDate()}　${l.k?`${OPT[l.k][0]}：${fmt(l.k,l.a)} → ${fmt(l.k,l.b)}<br><span class="sub">${esc(l.why)}</span>`:'觀察：'+esc(l.t)}</span>${l.k&&u[l.k]===l.b?`<button data-u="${i}">改回來</button>`:''}</div>`}).join('')||'<p class="sub">還沒有紀錄。</p>'}
$('ug').onclick=e=>{const d=e.target.dataset;if(d.k)setUx(d.k,+d.v,'依數據：'+d.e);if(d.no){const n={...uc().uxno,[d.no]:UR().v};if(uD)uD.cfg={...uD.cfg,uxno:n};else{cfg={...cfg,uxno:n};putCfg('練習設定')}design()}};
$('ux').onclick=e=>{const d=e.target.dataset;if(d.k)setUx(d.k,+d.v)};
$('ulog').onclick=e=>{const i=e.target.dataset.u;if(i===undefined)return;const l=uc().uxlog[i];setUx(l.k,l.a,'改回原來的設定')};
$('una').onclick=()=>{const t=$('unote').value.trim();if(!t)return;$('unote').value='';putU(null,{at:Date.now(),t})};
$('dtab').onclick=e=>{const v=e.target.dataset.v;if(!v)return;$('dA').hidden=v!=='A';$('dB').hidden=v!=='B';$('ds').hidden=v==='B';$('dtab').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));design()};
$('ud').onclick=()=>{if(uD){uD=null;return design()}let z=7;const r=()=>(z=z*16807%2147483647)/2147483647,S=[];
 for(let i=0;i<44;i++){const v=i<20?1:2,p=v===1?.62:.86,st=[];let fin=true;for(const [k,t,m] of[['rev','複習',14],['today','第六課 秋千 第 1 段',30],['today','第七課 回音 第 2 段',34],['again','再練一次',10]]){const x=k==='today'?p:.95,o=r(),end=o<x?'done':o<x+(1-x)*.6?'skip':'leave';st.push({k,t,end,sec:Math.round((k==='today'?(v===1?190:165):65)*(.8+r()*.5)),tries:1+(r()>.6),hear:+(r()>.5),tot:m,got:end==='done'?Math.round(m*(v===1?.74:.84)):0});if(end==='leave'){fin=false;break}}
  const f=r();S.push({c:'示範班',n:1+i%18,v,src:'day',at:Date.now()-(44-i)*4e7,fin,st,feel:fin?(f<(v===1?.4:.18)?2:f<.85?1:0):undefined})}
 uD={S,cfg:{ux:{...UXD,v:2},uxlog:[{v:2,at:Date.now()-9e8,k:'len',a:18,b:12,why:'依數據：「今天唸」有 38% 沒有做完。'}]}};design()};
/* ---------- 後台：每個孩子的下一步、打造練習 ---------- */
function kids(C){const no=$('ds').value;$('kids').innerHTML=Array.from({length:C.n},(_,i)=>i+1).filter(n=>!no||n===+no).map(n=>{const w={c:C.name,n},R=myRecs(w),k=weak(w).slice(0,4),s=plan(w).find(s=>!s.show&&!s.weak),t=R.some(r=>day(r.at)===day(Date.now()));
 return`<div><button data-n="${n}">${n} 號</button><span>${k.length?'下次複習：'+k.map(m=>esc(m.c)).join('、'):R.length?'沒有要複習的字':'還沒有紀錄'}</span><span class="sub">${t?'今天練過了':'今天還沒練'}<br>下一步：${esc(s?.from||'')}${s?.sta?'・'+s.sta:''}</span></div>`}).join('')}
$('kids').onclick=e=>{const n=e.target.dataset.n;if(n){$('ds').value=n;data()}};
$('now').onchange=e=>{cfg={...cfg,now:{...cfg.now,[$('dc').value]:e.target.value}};putCfg('上課進度');data()};
const KF=[['need','需要練的字'],...TY.map((t,i)=>[i,t[0]]),...[1,2,3,4].map(k=>['t'+k,TN[k]])];let kf=new Set(['need']),koff=new Set,kpick=[],ksen=[];
function maker(C){const o=(e,h)=>{if(e.dataset.h!==h){const v=e.value;e.dataset.h=h;e.innerHTML=h;if([...e.options].some(x=>x.value===v))e.value=v}};
 o($('kw'),`<option value="">全班</option>`+Array.from({length:C.n},(_,i)=>`<option value="${i+1}">${i+1} 號</option>`).join(''));
 o($('kt'),[...new Set(lessons().map(x=>x.g))].map(g=>`<optgroup label="${esc(g)}">${lessons().filter(x=>x.g===g).map(x=>`<option value="${esc(x.id)}">${esc(x.title)}</option>`).join('')}</optgroup>`).join(''));
 o($('now'),'<option value="">還沒設定（從第一課開始）</option>'+$('kt').innerHTML);$('now').value=cfg.now?.[C.name]||'';
 {const k=Array.from({length:C.n},(_,i)=>myRecs({c:C.name,n:i+1}).some(r=>day(r.at)===day(Date.now()))).filter(Boolean).length;{const D=[...Array(14)].map((_,i)=>{const d=new Date;d.setDate(d.getDate()-13+i);const s=new Set(recs.filter(r=>r.cls===C.name&&day(r.at)===d.toDateString()).map(r=>r.no));return[d,s]}),mx=Math.max(1,...D.map(x=>x[1].size));$('dys').innerHTML=D.map(([d,s])=>`<div>${s.size?`<b>${s.size}</b><u style="height:${Math.round(s.size/mx*60)}px"></u>`:''}${d.getDate()}</div>`).join('');const no=Array.from({length:C.n},(_,i)=>i+1).filter(n=>!D[13][1].has(n));$('nop').textContent=no.length===C.n?'今天還沒有人練習。':no.length?`今天還沒練：${no.join('、')} 號。`:'今天全班都練過了。'}$('kidt').textContent=`看每個孩子（今天練過 ${k} 人，共 ${C.n} 人）`}
 $('kf').innerHTML=KF.map(([k,n])=>`<button data-k="${k}" aria-pressed="${kf.has(String(k))}">${n}</button>`).join('');
 const x=lessons().find(x=>x.id===$('kt').value);if(!x)return;const w=$('kw').value,ws=w?[{c:C.name,n:+w}]:Array.from({length:C.n},(_,i)=>({c:C.name,n:i+1})),cnt={};ws.forEach(q=>weak(q).forEach(m=>{(cnt[m.c]??={...m,k:0}).k++}));
 const L1=uniq(parse(x.body,x.ed).filter(a=>a.h&&!a.zo).map(a=>({c:a.c,z:a.z}))),hit=m=>[...kf].some(k=>k==='need'?cnt[m.c]:k[0]==='t'?tone(m.z)===+k[1]:TY[k][1](base(m.z)));
 const out=kf.has('need')?Object.values(cnt).filter(m=>!L1.some(a=>a.c===m.c)):[];
 const cand=[...L1.filter(hit),...out].sort((a,b)=>(cnt[b.c]?.k||0)-(cnt[a.c]?.k||0)).slice(0,14);
 kpick=cand.filter(m=>!koff.has(m.c)).slice(0,8);
 $('kcm').textContent=cand.length?'會練這些字，點一下可以拿掉（最多 8 個）：':kf.has('need')&&kf.size===1?'目前沒有需要練的字，請再選一個音的類型。':'這一課沒有這種字，請換一課或換類型。';
 $('kc').innerHTML=cand.map(m=>`<button data-c="${esc(m.c)}" class="${kpick.includes(m)?'need':''}">${esc(m.c)}${cnt[m.c]?` ${w?'':cnt[m.c].k+' 人'}`:''}</button>`).join('');
 const sc=chunks(x).map(s=>[s,[...s.body].filter(c=>kpick.some(m=>m.c===c)).length]);ksen=sc.filter(a=>a[1]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(a=>a[0]);
 $('kp').textContent=kpick.length?`練習內容：${kpick.length} 個字和語詞 → ${ksen.length} 段課文 → 再練剛才沒唸好的字。`:'';$('mk').disabled=!kpick.length}
const mkr=()=>maker(cfg.classes.find(c=>c.name===$('dc').value)||cfg.classes[0]);
$('kf').onclick=e=>{const k=e.target.dataset.k;if(k===undefined)return;kf.has(k)?kf.delete(k):kf.add(k);koff.clear();mkr()};$('kc').onclick=e=>{const c=e.target.dataset.c;if(!c)return;koff.has(c)?koff.delete(c):koff.add(c);mkr()};$('kw').onchange=mkr;$('kt').onchange=()=>{koff.clear();mkr()};
$('mk').onclick=()=>{const x=lessons().find(x=>x.id===$('kt').value),c=$('dc').value,w=$('kw').value,id=uid(),d=new Date(),title=`${w?w+' 號':'全班'}的練習 ${d.getMonth()+1}/${d.getDate()} ${x.title}`,ww=kpick.map(m=>({...m,ph:WORD[m.c]?'':where(m.c)}));
 const st=[{lab:'字和語詞',x:{...drill(ww.map(m=>({...m,ph:m.ph||' '})),id+':w','字和語詞')}},...ksen.map((s,i)=>({lab:'課文',x:{...s,id:id+':'+i}}))];st[0].x.body=st[0].x.body.replace(/\n +。/g,'');
 save('texts',{id,title,body:st.map(s=>s.x.body).join('\n'),at:Date.now(),ed:{},to:w?c+'-'+w:c,st}).then(()=>$('nx').textContent=`存好了。${w?w+' 號':'全班'}選座號後，「今天」就會先出現這份練習。`,()=>$('nx').textContent='沒有存成功，請檢查網路。')};
/* ---------- 後台密碼：離開後台就重新上鎖 ---------- */
const LOCK='';let openD=false,miss=0,until=0;
$('v-lock').onsubmit=async e=>{e.preventDefault();const i=$('pw'),m=$('pwm');if(Date.now()<until)return m.textContent=`請等 ${Math.ceil((until-Date.now())/1000)} 秒再試。`;
 if(RD){const v=i.value.trim();i.value='';m.textContent='正在確認…';try{await RD.login(v);openD=true;m.textContent='';i.blur();route()}catch(e){m.textContent=e.message}return}
 const h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('rd-lock-7f|'+i.value.trim())))].map(b=>b.toString(16).padStart(2,'0')).join('');i.value='';
 if(h===LOCK){openD=true;miss=0;m.textContent='';i.blur();return route()}
 m.textContent='密碼不對，請再輸入一次。';if(++miss>=5){miss=0;until=Date.now()+30000;m.textContent='錯了 5 次，請等 30 秒再試。'}};
/* ---------- 換頁 ---------- */
function route(){const v=['today','read','sound','tone','data'].includes(location.hash.slice(1))?location.hash.slice(1):'today';if(v!=='read'&&on)pause();if(v!=='read'){stopAll();acts()}if(tr&&v!=='tone')tr();
 document.body.classList.toggle('at-today',v==='today');if(openD&&v==='data')document.body.classList.add('tea');if(v!=='data')openD=false;const lk=v==='data'&&!openD;for(const s of['today','read','sound','tone','data'])$('v-'+s).hidden=s!==v||lk;$('v-lock').hidden=!lk;if(lk){$('pw').value='';$('pw').focus()}document.querySelectorAll('nav a').forEach(a=>a.getAttribute('href')==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(v==='tone')tdraw();if(v==='today')today();if(v==='data')data();else if(rv)closeRv();scrollTo(0,0)}
addEventListener('hashchange',route);
$('home').onclick=()=>location.hash='today';$('stu').onclick=()=>{document.body.classList.remove('tea');openD=false;location.hash==='#today'?route():location.hash='today'};
ready=claudeReady();lib();cur=built(2,3);T=parse(cur.body);H=T.filter(a=>a.h);$('title').textContent=cur.title;reset();route();
const boot=d=>{if(d?.b||d?.t){panel(true);$('impf').hidden=false;$('ib').value=d.b||'';$('it').value=d.t||''}};
window.claude?.hot?.snapshot?.(()=>({b:$('ib').value,t:$('it').value}));window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
/* 主畫面捷徑：?m=point 直接打開手指讀 */
const qm=new URLSearchParams(location.search).get('m');if(TIP[qm]&&qm!=='teach'){location.hash='read';mode=qm;reset()}
if(RD){const w=ls('who');if(w)setw(w)}
window.__t={pitch,parse,align,syl,f0,curve,L,H:()=>H};
}
