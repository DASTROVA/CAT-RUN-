'use strict';
// Qo'shimchalar. Mushuk modeli (buildCat) o'zgartirilmagan.
S.st=Object.assign({runs:0,coins:0,dist:0,jumps:0,best:0},S.st);S.ml=S.ml||{};S.ach=S.ach||{};
if(S.map===undefined)S.map=-1;if(S.btn===undefined)S.btn=1;
const L=(u,e,r)=>({uz:u,en:e,ru:r})[S.lang];
function pop(x){const d=document.createElement('div');d.className='pop';d.textContent=x;document.body.appendChild(d);setTimeout(()=>d.remove(),600)}

/* hududlar */
ZN.push({n:'Beach City',sky:0x7fd6f0,b:[0xfff0d0,0xffc9a8,0xbfe6e0,0xf7e29a,0xf4f4f4],h:.6,walk:0xe6cf8f},
 {n:'Neon Street',sky:0x140522,b:[0x3a1055,0x10305a,0x551040,0x0f4a4a,0x2a1a60],h:.9,walk:0x3a2a55,night:1,glow:.55},
 {n:'Snow Town',sky:0xcfe2f2,b:[0xe8eef5,0xb9cbe0,0xd0a8a0,0xa8bccc,0xf5f5f5],h:.55,walk:0xf4f8ff,leaf:0xe8f4ff});
function zoneAt(d){return S.map>=0?S.map:Math.floor(d/1200)%ZN.length}
const zone0=applyZone;applyZone=i=>{zone0(i);const z=ZN[i];M.walk.color.setHex(z.walk||0x9a9a92);if(z.leaf)M.leaf.color.setHex(z.leaf);
 if(z.night){hemi.intensity=.6;sun.intensity=.4}
 M.b.forEach(m=>m.emissive.setHex(0).add(m.color.clone().multiplyScalar(z.glow||0)))};

/* yo'l chetidagi to'siqlar */
tiles.forEach(g=>[-1,1].forEach(s=>{for(let z=-8;z<=8;z+=4){mesh(BX,M.white,.15,.35,2.4,s*3.8,.5,z,g);mesh(BX,M.red,.17,.6,.3,s*3.8,.3,z,g)}}));

/* ta'mirlash belgisi va harakatlanuvchi to'siq */
const row0=spawnRow;spawnRow=()=>{const r=Math.random(),x=LX[Math.floor(Math.random()*3)];
 if(r<.1){const g=grp(0,0,0);mesh(BX,M.org,1.7,.15,.2,0,.25,0,g);mesh(CN,M.org,.5,.75,.2,0,.55,0,g);mesh(BX,M.dk,.1,.3,.22,0,.5,0,g);add(g,'low',x,0,-110,.5)}
 else if(r<.2){const g=grp(0,0,0);mesh(BX,M.blue,1.3,1,1.3,0,.75,0,g);mesh(BX,M.white,1.32,.3,1.32,0,1,0,g);[-.5,.5].forEach(s=>mesh(SP,M.dk,.25,.25,.25,s,.25,.55,g));add(g,'crate',0,0,-110,.8,{mv:Math.random()*6})}
 else row0()};

/* tanga effekti, statistika */
const step0=step;step=dt=>{objs.forEach(o=>{if(o.mv!==undefined){o.mv+=dt*1.3;o.m.position.x=Math.sin(o.mv)*2.2}});
 const c=run.coins;step0(dt);if(run.coins>c)pop('+'+(run.coins-c)+' 🪙')};
const jump0=jump;jump=()=>{const v=run&&run.vy;jump0();if(run&&run.vy>0&&run.vy!==v)S.st.jumps++};

/* silliq Slide, Hit, Revive */
let sk=0,hk=0,rv=0;
const anim0=animCat;animCat=dt=>{anim0(dt);const r=run,sl=r.sl>0&&r.py<=.02;
 sk+=((sl?1:0)-sk)*Math.min(1,dt*14);
 bd.rotation.x=.18-1.33*sk;if(sl)bd.position.y=.95-.4*sk;else bd.position.y-=.4*sk;
 legL.position.y=legR.position.y=.95-.4*sk;
 hk=r.alive?0:Math.min(1,hk+dt*3);cat.rotation.x=hk*(2-hk)*.9;
 if(!r.alive){cat.position.y=r.py+Math.sin(hk*Math.PI)*.6;armL.rotation.x=armR.rotation.x=-2.4*hk;cat.visible=true}
 if(rv>0){rv=Math.max(0,rv-dt);const p=1-rv/.6;cat.rotation.y+=p*Math.PI*2;cat.position.y+=Math.sin(p*Math.PI)*.8}};
const rev0=revive;revive=()=>{const a=run.revived;rev0();if(!a&&run.revived){rv=.6;hk=0}};
const new0=newRun;newRun=()=>{sk=hk=rv=0;new0()};

/* vazifalar va yutuqlar */
const MS=[['coins',50,30,()=>L('Tanga yig‘ing','Collect coins','Соберите монеты')],['dist',1500,40,()=>L('Masofa yuguring','Run distance','Пробегите')],['jumps',30,20,()=>L('Sakrang','Jump','Прыгните')]];
const AC_=[['runs',1,20,'🐾'],['best',1000,50,'🏃 1000 m'],['best',3000,150,'🚀 3000 m'],['coins',500,100,'🪙 500'],['jumps',100,60,'⤴ 100'],['runs',25,100,'🎮 25']];
const die0=die;die=()=>{const r=run,s=S.st,d=Math.floor(r.dist);if(!r.revived)s.runs++;
 s.coins+=r.coins-(r.banked||0);s.dist+=d-(r.sd||0);r.sd=d;s.best=Math.max(s.best,d);die0();
 AC_.forEach((a,i)=>{if(!S.ach[i]&&s[a[0]]>=a[1]){S.ach[i]=1;S.coins+=a[2];pop('🏆 +'+a[2])}});save()};
const goal=m=>{const x=S.ml[m[0]]||{n:1,from:0};return{x,need:m[1]*x.n,got:Math.min(m[1]*x.n,S.st[m[0]]-x.from)}};
function take(i){const m=MS[i],g=goal(m);if(g.got<g.need)return;S.coins+=m[2]*g.x.n;S.ml[m[0]]={n:g.x.n+1,from:S.st[m[0]]};save();sfx(880,.3,'sine');show('task')}
const back=()=>`<button onclick="show('menu')">${t('back')}</button>`;
SC.task=()=>`<h2>📋 ${L('Vazifalar','Missions','Задания')} · 🪙 ${S.coins}</h2><div class=card>${MS.map((m,i)=>{const g=goal(m);return`<label><span>${m[3]()}<small>${g.got}/${g.need} · +${m[2]*g.x.n} 🪙</small></span><button ${g.got<g.need?'disabled':''} onclick="take(${i})">${t('claim')}</button></label>`}).join('')}</div>${back()}`;
SC.ach=()=>`<h2>🏆 ${L('Yutuqlar','Achievements','Достижения')}</h2><div class=card>${AC_.map((a,i)=>`<label><span>${a[3]}<small>${Math.min(a[1],S.st[a[0]])}/${a[1]} · +${a[2]} 🪙</small></span><span>${S.ach[i]?'✅':'🔒'}</span></label>`).join('')}</div>${back()}`;
SC.map=()=>`<h2>🗺 ${L('Xarita','Map','Карта')}</h2><div class=menu>${[-1,...ZN.keys()].map(i=>`<button ${S.map==i?'disabled':''} onclick="S.map=${i};save();applyZone(zoneAt(0));tiles.forEach(rethemeTile);show('map')">${i<0?L('Avto','Auto','Авто'):ZN[i].n}${S.map==i?' ✓':''}</button>`).join('')}</div>${back()}`;

/* skinlar (faqat rang; Classic asl holicha) */
SK.push({n:'Ocean',c:0x12365a,p:400},{n:'Royal',c:0x3a1a5e,p:600},{n:'Snow',c:0xd8dde6,p:800},{n:'Sakura',c:0xc8607a,p:1000});
skinApply();

/* tartibli menyu */
SC.menu=()=>{const b=(n,x)=>`<button onclick="show('${n}')">${x}</button>`;return`<h1>CAT RUN <b>3D</b></h1><div class=row><span>🪙 ${S.coins}</span><span>🏆 ${S.best}</span></div><div class=menu><button class=big onclick="play()">▶ ${t('play')}</button>${b('task','📋 '+L('Vazifalar','Missions','Задания'))}${b('ach','🏆 '+L('Yutuqlar','Awards','Награды'))}${b('map','🗺 '+L('Xarita','Map','Карта'))}${b('shop','🛍 '+t('shop'))}${b('daily','🎁 '+t('daily')+(canDaily()?' ●':''))}${b('set','⚙ '+t('set'))}</div>`};
const set0=SC.set;SC.set=()=>set0().replace('<input type=file',`<label>${L('Ekran tugmalari','Screen buttons','Кнопки на экране')}<input type=checkbox ${S.btn?'checked':''} onchange="S.btn=+this.checked;save()"></label><input type=file`);

/* ekran tugmalari */
const show0=show;show=n=>{show0(n);$('ctl').style.display=!n&&S.btn?'flex':'none'};
const act={l:()=>move(-1),r:()=>move(1),u:()=>jump(),d:()=>slide()};
document.querySelectorAll('#ctl button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();act[b.dataset.a]()}));

/* musiqa (o'z faylingiz tanlanmagan bo'lsa) */
let nt=0;const TUNE=[262,330,392,330,294,349,440,349];
setInterval(()=>{if(state!='play'||au.src||!AC||!run.alive||S.mv<=0)return;const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=TUNE[nt++%8];g.gain.value=.07*S.mv;g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.22);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.22)},240);
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();au.pause()}});
show('menu');
