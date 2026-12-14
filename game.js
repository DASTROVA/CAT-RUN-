'use strict';
const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
let S={coins:0,best:0,skin:0,owned:[0],last:'',streak:0,mv:.6,sv:.8,q:1,cam:.6,lang:'uz'};
try{Object.assign(S,JSON.parse(localStorage.getItem('catrun3d')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('catrun3d',JSON.stringify(S))}catch(e){}};
const T={
uz:{play:'O‘ynash',shop:'Do‘kon',set:'Sozlamalar',daily:'Kunlik bonus',retry:'Qayta o‘ynash',home:'Bosh sahifa',revive:'Tirilish (10 🪙)',claim:'Olish',back:'Orqaga',buy:'Sotib olish',equip:'Tanlash',eq:'Tanlangan',music:'Musiqa ovozi',sfx:'Effektlar ovozi',q:'Grafika',lang:'Til',cam:'Kamera sezgirligi',pick:'Musiqa tanlash',over:'O‘yin tugadi',got:'Bugun olingan',res:'Davom etish',pau:'Pauza',score:'Hisob'},
en:{play:'Play',shop:'Shop',set:'Settings',daily:'Daily Bonus',retry:'Play again',home:'Home',revive:'Revive (10 🪙)',claim:'Claim',back:'Back',buy:'Buy',equip:'Equip',eq:'Equipped',music:'Music volume',sfx:'Effects volume',q:'Graphics',lang:'Language',cam:'Camera sensitivity',pick:'Choose music',over:'Game over',got:'Claimed today',res:'Resume',pau:'Paused',score:'Score'},
ru:{play:'Играть',shop:'Магазин',set:'Настройки',daily:'Ежедневный бонус',retry:'Ещё раз',home:'Главная',revive:'Воскреснуть (10 🪙)',claim:'Забрать',back:'Назад',buy:'Купить',equip:'Выбрать',eq:'Выбрано',music:'Громкость музыки',sfx:'Громкость эффектов',q:'Графика',lang:'Язык',cam:'Чувствительность камеры',pick:'Выбрать музыку',over:'Игра окончена',got:'Получено сегодня',res:'Продолжить',pau:'Пауза',score:'Счёт'}};
const t=k=>T[S.lang][k];
const SK=[{n:'Classic',c:0x16161a,p:0},{n:'Forest',c:0x1d3b27,p:150},{n:'Ember',c:0x4a1a12,p:300}];
const ZN=[{n:'Modern City',sky:0x8fc7e8,b:[0xc9b79c,0x9fb3c4,0xd8c9b0,0xb5806a,0x8a9aa6],h:1},{n:'Night City',sky:0x0b1230,b:[0x2a3350,0x39425f,0x1f2640,0x4a3a58,0x2e4a5a],h:.45},{n:'Green Park',sky:0xb8e6a0,b:[0xe8dfc0,0xcfe0b0,0xb9c9a0,0xd8c090,0xa8bf98],h:1.05}];
const TL=20,NT=8,LX=[-2.2,0,2.2];
const PU=[['shield','🛡',15],['magnet','🧲',9],['x2','2×',10],['speed','⚡',5],['jump','⤴',10]];
let R,scene,cam,hemi,sun,cat,bd,head,legL,legR,armL,armR,tail,shieldM,catMat,tiles=[],objs=[],run=null,state='menu',zi=-1,lastT=0,spawnD=0;
const au=new Audio();au.loop=true;au.volume=S.mv;
let AC;function sfx(f,d=.1,ty='square',v=.15){if(S.sv<=0)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=f;g.gain.value=v*S.sv;g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}catch(e){}}
const mt=(c,e)=>new THREE.MeshLambertMaterial({color:c,emissive:e||0});
const BX=new THREE.BoxGeometry(1,1,1),SP=new THREE.SphereGeometry(1,12,10),CN=new THREE.ConeGeometry(1,1,10),TR=new THREE.TorusGeometry(.5,.07,6,16);
const CO=new THREE.CylinderGeometry(.35,.35,.08,14);CO.rotateX(Math.PI/2);
const M={road:mt(0x3b3d42),line:mt(0xf0e6c0),walk:mt(0x9a9a92),trunk:mt(0x5a3b22),leaf:mt(0x2f7d3a),lamp:mt(0xffe9a0,0xffe090),pole:mt(0x333333),shop:mt(0xb8402e),
 b:[0,1,2,3,4].map(()=>mt(0xaaaaaa)),coin:mt(0xffc400,0x553d00),low:mt(0xe05a1c),white:mt(0xf2f2f2),high:mt(0xf2c200),dk:mt(0x222222),crate:mt(0x9a6a3a),crate2:mt(0x6b4524),
 sh:new THREE.MeshLambertMaterial({color:0x3aa0ff,transparent:true,opacity:.35,emissive:0x1060c0}),red:mt(0xd02828,0x300000),blue:mt(0x2860d0,0x000830),gold:mt(0xffc400,0x886600),green:mt(0x40d060,0x104010),org:mt(0xff8a20,0x502000)};
function mesh(g,m,sx,sy,sz,x,y,z,p){const o=new THREE.Mesh(g,m);o.scale.set(sx,sy,sz);o.position.set(x,y,z);if(p)p.add(o);return o}
function grp(x,y,z,p){const g=new THREE.Group();g.position.set(x,y,z);if(p)p.add(g);return g}
function buildCat(){
 cat=new THREE.Group();catMat=mt(SK[S.skin].c);
 const yel=mt(0xf2b01e,0x3a2a00),wh=mt(0xf4f4f4),gr=mt(0x9a9aa0),dk=mt(0x2a2a30),ey=mt(0xffc800,0x664400);
 bd=grp(0,.95,0,cat);
 mesh(BX,catMat,.75,.85,.45,0,.4,0,bd);mesh(SP,yel,.13,.13,.02,0,.5,-.23,bd);
 head=grp(0,1.2,0,bd);
 mesh(SP,catMat,.42,.4,.4,0,0,0,head);mesh(SP,wh,.22,.16,.12,0,-.08,-.34,head);
 [-1,1].forEach(s=>{mesh(SP,ey,.1,.12,.05,s*.16,.06,-.36,head);mesh(CN,catMat,.15,.3,.1,s*.22,.42,0,head);
  mesh(BX,wh,.28,.012,.012,s*.3,-.06,-.4,head);
  const a=grp(s*.48,.75,0,bd);mesh(BX,catMat,.2,.6,.2,0,-.3,0,a);mesh(BX,yel,.21,.07,.21,0,-.22,0,a);mesh(SP,gr,.1,.1,.1,0,-.62,0,a);if(s<0)armL=a;else armR=a;
  const l=grp(s*.18,.95,0,cat);mesh(BX,catMat,.26,.65,.28,0,-.33,0,l);mesh(BX,dk,.3,.17,.46,0,-.72,-.06,l);mesh(BX,wh,.32,.06,.48,0,-.82,-.06,l);if(s<0)legL=l;else legR=l});
 mesh(SP,yel,.1,.06,.03,0,.3,-.2,head);
 tail=grp(0,.15,.25,bd);for(let i=0;i<7;i++)mesh(SP,i%2?dk:gr,.1,.1,.1,0,.06*i*i/3,.14*i+.05,tail);
 shieldM=mesh(SP,M.sh,1.2,1.3,1.2,0,.9,0,cat);shieldM.visible=false;
 cat.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(cat)}
function mkTile(i){const g=grp(0,0,20-i*TL,scene);g.userData.b=[];
 mesh(BX,M.road,7.2,.2,TL,0,-.1,0,g).receiveShadow=true;
 [-1.1,1.1].forEach(x=>[-6,4].forEach(z=>mesh(BX,M.line,.1,.02,4,x,.02,z,g)));
 [-1,1].forEach(s=>{mesh(BX,M.walk,2.6,.3,TL,s*4.9,0,0,g);
  [-5,5].forEach(z=>{const b=mesh(BX,M.b[0],7,10,8,s*9,5,z,g);b.add(mesh(BX,M.shop,1,.12,1.02,0,-.5+.06,0));g.userData.b.push(b)});
  const tr=grp(s*6.4,0,rnd(-8,8),g);mesh(BX,M.trunk,.3,1.6,.3,0,.8,0,tr);mesh(SP,M.leaf,1,1.1,1,0,2.2,0,tr);
  const lp=grp(s*5.6,0,0,g);mesh(BX,M.pole,.1,3.4,.1,0,1.7,0,lp);mesh(SP,M.lamp,.22,.22,.22,0,3.5,0,lp)});
 tiles.push(g);rethemeTile(g)}
function rethemeTile(g){g.userData.b.forEach(b=>{b.material=M.b[Math.floor(Math.random()*5)];const h=rnd(6,16)*ZN[Math.max(zi,0)].h;b.scale.y=h;b.position.y=h/2;b.children[0].scale.y=.12/h*10;b.children[0].position.y=-.5+.6/h})}
function applyZone(i){zi=i;const z=ZN[i],c=new THREE.Color(z.sky);scene.background=c;scene.fog=new THREE.Fog(c,25,S.q==0?70:115);hemi.intensity=i==1?.55:1;sun.intensity=i==1?.35:.8;z.b.forEach((h,k)=>M.b[k].color.setHex(h));M.leaf.color.setHex(i==2?0x3fa040:0x2f7d3a);$('hz').textContent=z.n}
function applyQ(){const dpr=window.devicePixelRatio||1;R.setPixelRatio([.6,.85,Math.min(dpr,2)][S.q]);R.setSize(innerWidth,innerHeight,false);sun.castShadow=S.q==2;if(scene.fog)scene.fog.far=S.q==0?70:115}
function init(){
 R=new THREE.WebGLRenderer({canvas:$('c'),antialias:false});R.shadowMap.enabled=true;
 scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(60,1,.1,200);
 hemi=new THREE.HemisphereLight(0xffffff,0x556655,1);scene.add(hemi);
 sun=new THREE.DirectionalLight(0xffffff,.8);sun.position.set(6,14,8);sun.shadow.camera.left=-8;sun.shadow.camera.right=8;sun.shadow.camera.top=8;sun.shadow.camera.bottom=-8;sun.shadow.mapSize.set(1024,1024);scene.add(sun);scene.add(sun.target);
 buildCat();applyZone(0);for(let i=0;i<NT;i++)mkTile(i);
 cam.position.set(0,3.4,6.4);addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();applyQ()});
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();applyQ();show('menu');requestAnimationFrame(loop)}
function clearObjs(){objs.forEach(o=>scene.remove(o.m));objs=[]}
function newRun(){clearObjs();run={v0:12,v:12,dist:0,coins:0,lane:1,px:0,py:0,vy:0,sl:0,land:0,inv:0,t:0,alive:true,revived:false,pu:{shield:0,magnet:0,x2:0,speed:0,jump:0}};
 spawnD=30;cat.rotation.set(0,0,0);cat.position.set(0,0,0);cat.visible=true;applyZone(zoneAt(0));tiles.forEach((g,i)=>{g.position.z=20-i*TL;rethemeTile(g)});updHud(true)}
function add(m,k,x,y,z,d,extra){m.position.set(x,y,z);scene.add(m);objs.push(Object.assign({m,k,d},extra));return m}
function mkObs(k,x,z){
 if(k=='low'){const g=grp(0,0,0);mesh(BX,M.low,2,.7,.35,0,.35,0,g);mesh(BX,M.white,2.02,.14,.37,0,.35,0,g);add(g,'low',x,0,z,.5)}
 else if(k=='high'){const g=grp(0,0,0);[-.9,.9].forEach(s=>mesh(BX,M.dk,.15,1.8,.15,s,.9,0,g));mesh(BX,M.high,2,.4,.35,0,1.4,0,g);mesh(BX,M.dk,.3,.4,.37,0,1.4,0,g);add(g,'high',x,0,z,.5)}
 else{const g=grp(0,0,0);mesh(BX,M.crate,1.7,1.6,1.7,0,.8,0,g);mesh(BX,M.crate2,1.74,.15,1.74,0,1.55,0,g);mesh(BX,M.crate2,1.74,.15,1.74,0,.08,0,g);mesh(BX,M.crate2,.15,1.6,1.74,0,.8,0,g);add(g,'crate',x,0,z,1.1)}}
function mkCoin(x,z){add(mesh(CO,M.coin,1,1,1,0,0,0),'c',x,.9,z,.9)}
function mkPU(x,z){const i=Math.floor(Math.random()*5),g=grp(0,0,0);
 if(i==0){mesh(SP,M.sh,.4,.4,.4,0,0,0,g);mesh(TR,M.blue,.9,.9,.9,0,0,0,g)}
 else if(i==1){mesh(BX,M.red,.2,.5,.2,-.25,0,0,g);mesh(BX,M.blue,.2,.5,.2,.25,0,0,g);mesh(BX,M.white,.7,.2,.2,0,.3,0,g)}
 else if(i==2){mesh(BX,M.gold,.5,.5,.5,0,0,0,g)}else if(i==3){mesh(CN,M.green,.3,.6,.3,0,0,0,g)}else{mesh(CN,M.org,.35,.6,.35,0,0,0,g);mesh(CN,M.org,.35,.6,.35,0,-.35,0,g)}
 add(g,'p',x,1,z,.9,{i})}
function spawnRow(){const z=-110,r=Math.random(),free=Math.floor(Math.random()*3);
 if(r<.6){const k=['low','high','crate'][Math.floor(Math.random()*3)];
  for(let l=0;l<3;l++){if(k=='crate'&&l==free)continue;if(k=='crate'&&Math.random()<.35)continue;mkObs(k,LX[l],z)}
  if(Math.random()<.7)for(let j=0;j<4;j++)mkCoin(LX[free],z+j*1.6-3)}
 else if(r<.95){const l=Math.floor(Math.random()*3);for(let j=0;j<6;j++)mkCoin(LX[l],z+j*1.6)}
 else mkPU(LX[Math.floor(Math.random()*3)],z)}
function move(d){if(!run||!run.alive||state!='play')return;run.lane=cl(run.lane+d,0,2);sfx(500,.05,'sine')}
function jump(){const r=run;if(!r||!r.alive||state!='play')return;if(r.py<=.01){r.vy=r.pu.jump>0?14:9.5;r.sl=0;sfx(420,.12,'triangle')}}
function slide(){const r=run;if(!r||!r.alive||state!='play')return;if(r.py>.01)r.vy=-20;r.sl=.7;sfx(200,.12,'sawtooth',.08)}
function die(){const r=run;r.alive=false;sfx(120,.4,'sawtooth',.25);S.best=Math.max(S.best,Math.floor(r.dist));S.coins+=r.coins-(r.banked||0);r.banked=r.coins;save();cat.rotation.x=.7;setTimeout(()=>{if(!run.alive){state='over';$('hud').style.display='none';show('over')}},600)}
function revive(){if(run.revived||S.coins<10)return;S.coins-=10;run.revived=true;S.coins-=0;save();objs.forEach(o=>{if(o.k!='c'&&o.m.position.z>-50)o.dead=true});run.alive=true;run.inv=2.5;run.py=0;run.vy=0;run.sl=0;cat.rotation.x=0;state='play';show(null);$('hud').style.display='block';sfx(700,.3,'sine')}
function step(dt){const r=run;r.t+=dt;
 r.v=Math.min(30,r.v0+r.dist/180)*(r.pu.speed>0?1.5:1);const d=r.alive?r.v*dt:0;r.dist+=d;
 const tx=LX[r.lane];r.px+=(tx-r.px)*Math.min(1,dt*14);
 if(r.py>0||r.vy>0){r.vy-=30*dt;r.py+=r.vy*dt;if(r.py<=0){r.py=0;r.vy=0;r.land=.18;sfx(150,.08)}}
 if(r.sl>0)r.sl-=dt;if(r.inv>0)r.inv-=dt;if(r.land>0)r.land-=dt;
 for(const k in r.pu)if(r.pu[k]>0&&k!='shield')r.pu[k]-=dt;else if(k=='shield'&&r.pu.shield>0)r.pu.shield-=dt;
 const z=zoneAt(r.dist);if(z!=zi)applyZone(z);
 tiles.forEach(g=>{g.position.z+=d;if(g.position.z>30){g.position.z-=TL*NT;rethemeTile(g)}});
 spawnD-=d;if(spawnD<=0){spawnRow();spawnD=rnd(13,19)}
 for(let i=objs.length-1;i>=0;i--){const o=objs[i],m=o.m;
  if(o.dead||m.position.z>8){scene.remove(m);objs.splice(i,1);continue}
  m.position.z+=d;
  if(o.dying!==undefined){o.dying-=dt;m.scale.setScalar(1+(.15-o.dying)*8);if(o.dying<=0)o.dead=true;continue}
  if(o.k=='c'||o.k=='p'){m.rotation.y+=dt*4;
   if(o.k=='c'&&r.pu.magnet>0){const dx=r.px-m.position.x,dz=-m.position.z,dd=Math.hypot(dx,dz);if(dd<6&&dd>.01){m.position.x+=dx/dd*18*dt;m.position.z+=dz/dd*18*dt}}
   if(r.alive&&Math.abs(m.position.z)<1&&Math.abs(m.position.x-r.px)<.9&&Math.abs(m.position.y-r.py-.8)<1.3){
    if(o.k=='c'){const n=r.pu.x2>0?2:1;r.coins+=n;o.dying=.15;sfx(900+Math.min(r.coins,20)*15,.08,'sine')}
    else{const p=PU[o.i];r.pu[p[0]]=p[2];o.dying=.15;sfx(660,.25,'triangle',.25)}}
   continue}
  if(!r.alive||Math.abs(m.position.z)>o.d||Math.abs(m.position.x-r.px)>.85)continue;
  const hit=(o.k=='low'&&r.py<.75)||(o.k=='high'&&r.sl<=0)||(o.k=='crate'&&r.py<1.6);
  if(hit&&r.inv<=0){if(r.pu.shield>0){r.pu.shield=0;r.inv=1;o.dead=true;sfx(300,.2,'square',.2)}else die()}}
 }
function animCat(dt){const r=run;if(!r)return;const t=r.t*(8+r.v*.25),air=r.py>.02,sl=r.sl>0&&!air,lean=(LX[r.lane]-r.px);
 const ph=r.alive?Math.sin(t):0,sw=air?.0:1;
 legL.rotation.x=air?-.9:ph*.9*sw;legR.rotation.x=air?.6:-ph*.9*sw;armL.rotation.x=air?-2.2:-ph*.8;armR.rotation.x=air?-2.2:ph*.8;
 bd.rotation.x=sl?-1.15:.18;bd.position.y=sl?.55:.95+(air?0:Math.abs(ph)*.06);
 if(sl){legL.rotation.x=legR.rotation.x=-.2;legL.position.y=legR.position.y=.55}else legL.position.y=legR.position.y=.95;
 tail.rotation.y=Math.sin(t*.5)*.4;tail.rotation.x=-.3+Math.sin(t)*.1;head.rotation.y=lean*.15;
 cat.position.set(r.px,r.py,0);cat.rotation.z=-lean*.22;cat.rotation.y=-lean*.12;
 cat.scale.y=r.land>0?.88:1;cat.scale.x=cat.scale.z=r.land>0?1.08:1;
 cat.visible=r.inv<=0||Math.floor(r.t*14)%2==0;shieldM.visible=r.pu.shield>0;shieldM.rotation.y+=dt*3}
let hudK='';function updHud(f){const r=run,s=Math.floor(r.dist),k=s+'|'+r.coins+'|'+PU.map(p=>Math.ceil(r.pu[p[0]])).join();if(k==hudK&&!f)return;hudK=k;
 $('hs').textContent=s;$('hc').textContent='🪙 '+(S.coins+r.coins-(r.banked||0));$('hp').innerHTML=PU.filter(p=>r.pu[p[0]]>0).map(p=>`<span>${p[1]} ${Math.ceil(r.pu[p[0]])}s</span>`).join('')}
function loop(ts){requestAnimationFrame(loop);const dt=Math.min(.05,(ts-lastT)/1000||0);lastT=ts;
 if(run){if(state=='play')step(dt);if(state!='menu')animCat(dt);if(state=='play'||state=='over'){}}
 else if(cat){cat.position.set(0,0,0);bd.rotation.x=.18}
 const px=run?run.px:0,k=Math.min(1,dt*(3+S.cam*8));cam.position.x+=(px*.6-cam.position.x)*k;cam.position.y=3.4;cam.position.z=6.4;cam.lookAt(px*.3,1.2,-8);
 if(run&&state=='play')updHud();R.render(scene,cam)}
function play(){newRun();state='play';show(null);$('hud').style.display='block';try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}if(au.src)au.play().catch(()=>{})}
function pause(){if(state!='play')return;state='pause';show('pause')}
function resume(){state='play';show(null)}
function home(){state='menu';run=null;clearObjs();$('hud').style.display='none';cat.rotation.set(0,0,0);cat.scale.set(1,1,1);cat.visible=true;shieldM.visible=false;show('menu')}
function skinApply(){catMat.color.setHex(SK[S.skin].c)}
function buy(i){if(S.owned.includes(i)){S.skin=i}else if(S.coins>=SK[i].p){S.coins-=SK[i].p;S.owned.push(i);S.skin=i}skinApply();save();show('shop')}
const day=d=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const canDaily=()=>S.last!==day(new Date());
const nextStreak=()=>S.last===day(new Date(Date.now()-864e5))?S.streak:(S.last===day(new Date())?S.streak:0);
const reward=()=>50+25*Math.min(nextStreak(),6);
let burst='';
function claim(){if(!canDaily())return;const a=reward();S.coins+=a;S.streak=nextStreak()+1;S.last=day(new Date());save();burst=a;sfx(880,.4,'sine',.25);show('daily');burst=''}
function pickMusic(el){const f=el.files[0];if(!f)return;if(au.src)URL.revokeObjectURL(au.src);au.src=URL.createObjectURL(f);au.volume=S.mv;au.play().catch(()=>{})}
const SC={
menu:()=>`<h1>CAT RUN <b>3D</b></h1><div class=row><span>🪙 ${S.coins}</span><span>🏆 ${S.best}</span></div><button class=big onclick="play()">▶ ${t('play')}</button><div class=grid><button onclick="show('shop')">🛍 ${t('shop')}</button><button onclick="show('daily')">🎁 ${t('daily')}${canDaily()?' ●':''}</button><button onclick="show('set')">⚙ ${t('set')}</button></div>`,
shop:()=>`<h2>🛍 ${t('shop')} · 🪙 ${S.coins}</h2><div class=card>${SK.map((s,i)=>`<label><span>${s.n}${S.owned.includes(i)?'':' · 🪙'+s.p}</span><button ${S.skin==i||(!S.owned.includes(i)&&S.coins<s.p)?'disabled':''} onclick="buy(${i})">${S.skin==i?t('eq'):S.owned.includes(i)?t('equip'):t('buy')}</button></label>`).join('')}</div><button onclick="show('menu')">${t('back')}</button>`,
daily:()=>`<h2>🎁 ${t('daily')}</h2><div class=card style="align-items:center">${burst?`<div class=chest>🎁</div><div class=burst>+${burst} 🪙</div>`:`<div style="font-size:20px">${canDaily()?'+'+reward()+' 🪙':t('got')}</div>`}<div>🔥 ${S.streak}</div><button ${canDaily()?'':'disabled'} onclick="claim()">${t('claim')}</button></div><button onclick="show('menu')">${t('back')}</button>`,
set:()=>`<h2>⚙ ${t('set')}</h2><div class=card><label>${t('music')}<input type=range min=0 max=1 step=.05 value=${S.mv} oninput="S.mv=+this.value;au.volume=S.mv;save()"></label><label>${t('sfx')}<input type=range min=0 max=1 step=.05 value=${S.sv} oninput="S.sv=+this.value;save()"></label><label>${t('cam')}<input type=range min=0 max=1 step=.05 value=${S.cam} oninput="S.cam=+this.value;save()"></label><label>${t('q')}<select onchange="S.q=+this.value;applyQ();save()">${['Low','Medium','High'].map((n,i)=>`<option value=${i} ${S.q==i?'selected':''}>${n}</option>`).join('')}</select></label><label>${t('lang')}<select onchange="S.lang=this.value;save();show('set')">${[['uz','Uzbek'],['en','English'],['ru','Русский']].map(l=>`<option value=${l[0]} ${S.lang==l[0]?'selected':''}>${l[1]}</option>`).join('')}</select></label><input type=file id=mf accept=".mp3,.wav,.ogg,audio/mpeg,audio/wav,audio/ogg" onchange="pickMusic(this)" hidden><button onclick="$('mf').click()">🎵 ${t('pick')}</button><div class=grid><button onclick="au.play().catch(()=>{})">▶</button><button onclick="au.pause()">⏸</button><button onclick="au.pause();au.removeAttribute('src');au.load()">⏹</button></div></div><button onclick="show('menu')">${t('back')}</button>`,
pause:()=>`<h2>${t('pau')}</h2><button class=big onclick="resume()">${t('res')}</button><button onclick="home()">${t('home')}</button>`,
over:()=>`<h2>${t('over')}</h2><div class=row><span>${t('score')}: ${Math.floor(run.dist)}</span><span>🏆 ${S.best}</span><span>🪙 +${run.coins}</span></div><button ${run.revived||S.coins<10?'disabled':''} onclick="revive()">${t('revive')}</button><button class=big onclick="play()">${t('retry')}</button><button onclick="home()">${t('home')}</button>`};
function show(n){const u=$('ui');if(!n){u.style.display='none';return}u.style.display='flex';u.innerHTML=SC[n]()}
addEventListener('keydown',e=>{const k=e.code;if(k=='ArrowLeft'||k=='KeyA')move(-1);else if(k=='ArrowRight'||k=='KeyD')move(1);else if(k=='ArrowUp'||k=='KeyW'||k=='Space'){jump();e.preventDefault()}else if(k=='ArrowDown'||k=='KeyS')slide();else if(k=='Escape'||k=='KeyP')state=='play'?pause():state=='pause'&&resume()});
let tx0,ty0;const cv=$('c');
cv.addEventListener('pointerdown',e=>{tx0=e.clientX;ty0=e.clientY});
cv.addEventListener('pointerup',e=>{if(tx0==null)return;const dx=e.clientX-tx0,dy=e.clientY-ty0;tx0=null;if(Math.max(Math.abs(dx),Math.abs(dy))<30)return;
 if(Math.abs(dx)>Math.abs(dy))move(dx>0?1:-1);else dy<0?jump():slide()});
init();
