'use strict';
for(const k of ['slides','near']) S.st[k]=S.st[k]||0;
S.up=S.up||{};S.ch=S.ch||0;S.chs=S.chs||[0];

/* qahramonlar: Mushuk (0) asl holicha, faqat boshqalari o'zgaradi */
const CH=[['Mushuk',0],['It',300,0x9a6530],['Quyon',500,0xe8e4e0],['Panda',800,0xf4f4f4]];
const cat0=buildCat;
function hero(){scene.remove(cat);cat0();if(!S.ch)return;const i=S.ch,blk=mt(0x1a1a1a);catMat.color.setHex(CH[i][2]);
 head.children.forEach(o=>{if(o.geometry===CN||o.geometry===BX)o.visible=false});
 [-1,1].forEach(s=>{if(i==1)mesh(SP,mt(0x5a3818),.12,.3,.1,s*.4,.1,0,head);
  if(i==2){mesh(SP,catMat,.11,.45,.08,s*.17,.7,0,head);mesh(SP,mt(0xf0a0b0),.05,.3,.02,s*.17,.7,-.08,head)}
  if(i==3){mesh(SP,blk,.17,.17,.1,s*.3,.34,0,head);mesh(SP,blk,.15,.18,.05,s*.16,.06,-.34,head)}});
 if(i>1){tail.visible=false;mesh(SP,i==2?catMat:blk,.18,.18,.18,0,.2,.32,bd)}}
function pick(i){if(!S.chs.includes(i)){if(S.coins<CH[i][1])return;S.coins-=CH[i][1];S.chs.push(i)}S.ch=i;save();hero();show('shop')}
skinApply=()=>{if(!S.ch)catMat.color.setHex(SK[S.skin].c)};
if(S.ch)hero();

/* kuchaytirish */
const BASE=PU.map(p=>p[2]),applyUp=()=>PU.forEach((p,i)=>p[2]=BASE[i]+2*(S.up[p[0]]||0));applyUp();
function upg(i){const k=PU[i][0],n=S.up[k]||0,c=100*(n+1);if(n>=5||S.coins<c)return;S.coins-=c;S.up[k]=n+1;applyUp();save();show('shop')}
const shop0=SC.shop;SC.shop=()=>shop0().replace(/<button onclick="show\(.menu.\)">[^<]*<\/button>$/,"")+`<h2>${L('Qahramonlar','Heroes','Герои')}</h2><div class=card>${CH.map((c,i)=>`<label><span>${c[0]}${S.chs.includes(i)?'':' · 🪙'+c[1]}</span><button ${S.ch==i||(!S.chs.includes(i)&&S.coins<c[1])?'disabled':''} onclick="pick(${i})">${S.ch==i?t('eq'):S.chs.includes(i)?t('equip'):t('buy')}</button></label>`).join('')}</div><h2>${L('Kuchaytirish','Upgrades','Улучшения')}</h2><div class=card>${PU.map((p,i)=>{const n=S.up[p[0]]||0;return`<label><span>${p[1]} ${p[2]}s · ${n}/5</span><button ${n>=5||S.coins<100*(n+1)?'disabled':''} onclick="upg(${i})">${n>=5?'MAX':'🪙'+100*(n+1)}</button></label>`}).join('')}</div>${back()}`;

/* kunlik vazifalar */
const POOL=[['coins',80,'🪙'],['dist',2000,'🏃 m'],['jumps',25,'⤴'],['slides',15,'⤵'],['near',30,'🔥'],['runs',5,'🎮']];
function daily(){const d=day(new Date());if(!S.dm||S.dm.d!==d){const n=new Date().getDate();S.dm={d,done:{},l:[0,1,2].map(i=>{const k=(n+i*2)%6;return[k,S.st[POOL[k][0]]]})};save()}return S.dm}
function dtake(i){const[k,b]=daily().l[i],p=POOL[k];if(S.dm.done[i]||S.st[p[0]]-b<p[1])return;S.dm.done[i]=1;S.coins+=60;save();sfx(880,.3,'sine');show('task')}
const task0=SC.task;SC.task=()=>`<h2>📅 ${L('Bugungi vazifalar','Daily missions','Задания дня')}</h2><div class=card>${daily().l.map(([k,b],i)=>{const p=POOL[k],g=Math.min(p[1],S.st[p[0]]-b);return`<label><span>${p[2]} ${g}/${p[1]} · +60 🪙</span><button ${S.dm.done[i]||g<p[1]?'disabled':''} onclick="dtake(${i})">${S.dm.done[i]?'✅':t('claim')}</button></label>`}).join('')}</div>`+task0();
daily();

/* yangi to'siqlar: avtobus, tunnel, ko'prik */
const row1=spawnRow;spawnRow=()=>{if(tut>=0){const x=LX[1];for(let j=0;j<3;j++)mkCoin(x,-110+j*2);return}
 const r=Math.random();
 if(r<.08){const g=grp(0,0,0);mesh(BX,M.red,1.8,2,4.5,0,1.3,0,g);mesh(BX,M.white,1.82,.5,4,0,1.7,0,g);[-1.5,1.5].forEach(z=>mesh(BX,M.dk,1.9,.6,.7,0,.3,z,g));add(g,'crate',LX[Math.floor(Math.random()*3)],0,-110,2.3,{vz:8})}
 else if(r<.12){const tun=Math.random()<.5,g=grp(0,0,0);for(let j=0;j<(tun?6:1);j++){[-4,4].forEach(x=>mesh(BX,M.walk,.6,5,1,x,2.5,-j*3,g));mesh(BX,M.walk,8.6,.6,tun?1:3,0,5.2,-j*3,g)}add(g,'deco',0,0,-110,-1)}
 else row1()};

/* ob-havo: qor va yomg'ir */
const N=300,pos=new Float32Array(N*3);for(let i=0;i<N;i++){pos[i*3]=rnd(-9,9);pos[i*3+1]=rnd(0,9);pos[i*3+2]=rnd(-30,5)}
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
const wm=new THREE.PointsMaterial({color:0xffffff,size:.1}),wx=new THREE.Points(geo,wm);wx.frustumCulled=false;scene.add(wx);wx.visible=false;
const zone1=applyZone;applyZone=i=>{zone1(i);const n=ZN[i].n;wx.visible=n=='Snow Town'||n=='Neon Street';wx.userData.v=n=='Snow Town'?2:14;wm.color.setHex(n=='Snow Town'?0xffffff:0x80c0ff);wm.size=n=='Snow Town'?.14:.07};

/* combo */
function combo(){run.cb=(run.cb||0)+1;run.ct=2.5;run.bonus=(run.bonus||0)+Math.min(run.cb,10);if(run.cb%10==0){run.coins+=5;pop('🔥 x'+run.cb+' +5 🪙')}}
const step1=step;step=dt=>{if(wx.visible){for(let i=1;i<N*3;i+=3){pos[i]-=wx.userData.v*dt;if(pos[i]<0)pos[i]=9}geo.attributes.position.needsUpdate=true}
 objs.forEach(o=>{if(o.vz)o.m.position.z+=o.vz*dt});
 const c=run.coins;step1(dt);if(!run.alive){run.cb=0;return}
 if(run.coins>c)combo();
 objs.forEach(o=>{if(!o.passed&&o.d>0&&o.k!='c'&&o.k!='p'&&o.m.position.z>o.d){o.passed=1;if(Math.abs(o.m.position.x-run.px)<1){S.st.near++;combo()}}});
 if((run.ct-=dt)<=0)run.cb=0};
const hud0=updHud;updHud=f=>{hud0(f);$('hs').textContent=Math.floor(run.dist+(run.bonus||0))+(run.cb>1?' 🔥x'+run.cb:'')};
const die1=die;die=()=>{S.best=Math.max(S.best,Math.floor(run.dist+(run.bonus||0)));die1()};
const over0=SC.over;SC.over=()=>over0().replace(`: ${Math.floor(run.dist)}<`,`: ${Math.floor(run.dist+(run.bonus||0))}<`);

/* o'rgatish */
let tut=-1;const tip=document.createElement('div');tip.style.cssText='position:fixed;top:28%;left:8%;right:8%;text-align:center;font-size:22px;font-weight:700;pointer-events:none;text-shadow:0 2px 4px #000;display:none';document.body.appendChild(tip);
const TIP=[()=>L('⬅ ➡ Surib yoki tugma bilan yo‘lakni almashtiring','⬅ ➡ Swipe or tap to change lane','⬅ ➡ Смените полосу'),()=>L('⬆ Sakrang','⬆ Jump','⬆ Прыжок'),()=>L('⬇ Sirpaning','⬇ Slide','⬇ Скольжение')];
function next(i){if(tut!==i||state!='play')return;tut++;if(tut>2){tut=-1;S.tut=1;save();pop('👍')}}
const move1=move;move=d=>{move1(d);next(0)};const jump1=jump;jump=()=>{jump1();next(1)};
const slide1=slide;slide=()=>{if(run&&run.alive&&state=='play'&&run.sl<=0)S.st.slides++;slide1();next(2)};
const play0=play;play=()=>{tut=S.tut?-1:0;play0()};

/* pauza menyusi; yig'ilgan tangalar saqlanadi */
function bank(){if(run&&run.alive){const n=run.coins-(run.banked||0),d=Math.floor(run.dist);S.coins+=n;S.st.coins+=n;S.st.dist+=d-(run.sd||0);S.best=Math.max(S.best,d+(run.bonus||0));run.banked=run.coins;run.sd=d;save()}}
SC.pause=()=>`<h2>${t('pau')} · 🪙 ${S.coins+run.coins-(run.banked||0)}</h2><div class=menu><button class=big onclick="resume()">▶ ${t('res')}</button><button onclick="bank();play()">🔄 ${t('retry')}</button><button onclick="show('set')">⚙ ${t('set')}</button><button class=big onclick="bank();home()">🏠 ${t('home')}</button></div>`;
const set1=SC.set;SC.set=()=>set1().replace(`onclick="show('menu')"`,`onclick="show(state=='pause'?'pause':'menu')"`);
const show1=show;show=n=>{show1(n);tip.style.display=!n&&tut>=0?'block':'none';if(tip.style.display=='block')tip.textContent=TIP[tut]()};
const next0=next;next=i=>{next0(i);if(state=='play'){tip.style.display=tut>=0?'block':'none';if(tut>=0)tip.textContent=TIP[tut]()}};
show('menu');
