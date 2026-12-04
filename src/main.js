import*as T from'three';
const $=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=true;document.body.prepend(R.domElement);
const S=new T.Scene();S.background=new T.Color(0x9cc3e6);S.fog=new T.Fog(0x9cc3e6,25,100);
const C=new T.PerspectiveCamera(75,innerWidth/innerHeight,.05,200);C.rotation.order='YXZ';S.add(C);
S.add(new T.HemisphereLight(0xffffff,0x9a8466,1.2));
const sun=new T.DirectionalLight(0xfff1d6,2.2);sun.position.set(30,50,20);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-55,right:55,top:55,bottom:-55,far:150});S.add(sun);
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()});
// ---- harita
const cv=document.createElement('canvas');cv.width=cv.height=64;{const x=cv.getContext('2d');for(let i=0;i<64;i++)for(let j=0;j<64;j++){const v=190+Math.random()*30|0;x.fillStyle=`rgb(${v},${v-25},${v-70})`;x.fillRect(i,j,1,1)}}
const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(30,30);tx.magFilter=T.NearestFilter;
const gr=new T.Mesh(new T.PlaneGeometry(100,100),new T.MeshStandardMaterial({map:tx}));gr.rotation.x=-Math.PI/2;gr.receiveShadow=true;S.add(gr);
const W=[];
const box=(x,z,w,d,h,c=0xc2a574)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshStandardMaterial({color:c,roughness:.9}));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;S.add(m);W.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h,m})};
box(0,-40,82,2,7,0xa88d5c);box(0,40,82,2,7,0xa88d5c);box(-40,0,2,80,7,0xa88d5c);box(40,0,2,80,7,0xa88d5c);
[[-14,-8,2,32,5],[14,8,2,32,5],[0,-22,16,2,5],[0,22,16,2,5],[-28,24,10,2,4],[28,-24,10,2,4],[-26,-20,2,14,4],[26,20,2,14,4]].forEach(a=>box(...a));
box(28,26,14,14,1.2,0x8d7b5a);box(-28,-26,14,14,1.2,0x8d7b5a);
[[-8,12],[8,-12],[0,0],[-20,5],[20,-5],[6,30],[-6,-30],[18,34],[-18,-34],[-10,-8],[10,8]].forEach(([x,z])=>box(x,z,rnd(2,3),rnd(2,3),2.4,0x8b5a2b));
const WM=[gr,...W.map(w=>w.m)];
const hit=(x,z,y,r)=>W.some(w=>y<w.h-.1&&x>w.x0-r&&x<w.x1+r&&z>w.z0-r&&z<w.z1+r);
const floor=(x,z)=>{let f=0;for(const w of W)if(w.h<=1.4&&x>w.x0&&x<w.x1&&z>w.z0&&z<w.z1)f=Math.max(f,w.h);return f};
// ---- ses
let AC;const snd=(f,d,v=.2,ty='sawtooth')=>{if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(30,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(t+d)};
// ---- silahlar
const WP=[
{n:'AK-47',dmg:27,rate:.1,mag:30,res:90,spr:.012,rec:.012,rt:2.2,auto:1,col:0x5a3a22,len:.8},
{n:'Glock-18',dmg:20,rate:.16,mag:15,res:60,spr:.01,rec:.02,rt:1.5,auto:0,col:0x333333,len:.35},
{n:'AWP',dmg:110,rate:1.2,mag:5,res:20,spr:.003,rec:.05,rt:3,auto:0,col:0x2e4a2e,len:1.2},
{n:'Nova',dmg:13,rate:.8,mag:8,res:32,spr:.05,rec:.06,rt:2.4,auto:0,col:0x3a3a44,len:.9,pel:8}];
const ammo=WP.map(w=>w.mag),res=WP.map(w=>w.res);let cur=0;
const mk=w=>{const g=new T.Group(),m=(x,y,z,sx,sy,sz,c)=>{const a=new T.Mesh(new T.BoxGeometry(sx,sy,sz),new T.MeshStandardMaterial({color:c,roughness:.5,metalness:.4}));a.position.set(x,y,z);g.add(a);return a};
m(0,0,-w.len/2,.06,.09,w.len,w.col);m(0,.015,-w.len-.12,.025,.025,.26,0x222222);m(0,.06,-w.len*.5,.02,.03,w.len*.5,0x111111);
const mg=m(0,-.12,-w.len*.45,.045,.17,.07,0x1a1a1a);mg.userData.y=-.12;g.userData.mag=mg;
m(0,-.1,-.04,.05,.12,.06,w.col);m(.02,-.08,-.02,.07,.07,.08,0xe0b48a);m(-.06,-.07,-w.len*.65,.07,.07,.12,0xe0b48a);
const f=new T.Mesh(new T.BoxGeometry(.12,.12,.12),new T.MeshBasicMaterial({color:0xffcc44}));f.position.set(0,.015,-w.len-.3);f.visible=false;g.add(f);g.userData.f=f;
g.visible=false;C.add(g);return g};
const VM=WP.map(mk);
// ---- oyuncu
const P=new T.Vector3(0,0,34);let yaw=0,pitch=0,vy=0,gr_=true,hp=100,alive=1,kills=0,deaths=0,kick=0,mvAmt=0,dmgT=0,hmT=0,rl=0,cd=0,tm=0,started=0,prevF=0;
const K={},H={t:0,m:0},act={fire:0,jump:0,reload:0,swap:0},J={id:null,x:0,y:0,ox:0,oy:0},L={id:null,x:0,y:0},sw={st:0,v:0,to:0};
const swapTo=n=>{if(n===cur||sw.st||!alive)return;rl=0;sw.st=1;sw.to=n};
// ---- kontroller
addEventListener('keydown',e=>{K[e.key.toLowerCase()]=1;if(e.key==='r')act.reload=1;if(e.key==='q')swapTo((cur+1)%WP.length);if(e.key>='1'&&e.key<='4')swapTo(+e.key-1)});
addEventListener('keyup',e=>K[e.key.toLowerCase()]=0);
addEventListener('mousedown',()=>{if(started){H.m=1;if(!document.pointerLockElement)R.domElement.requestPointerLock?.()}});addEventListener('mouseup',()=>H.m=0);
addEventListener('mousemove',e=>{if(document.pointerLockElement){yaw-=e.movementX*.002;pitch=cl(pitch-e.movementY*.002,-1.45,1.45)}});
document.querySelectorAll('.b').forEach(e=>{const a=e.dataset.a;e.addEventListener('touchstart',ev=>{ev.preventDefault();ev.stopPropagation();a=='fire'?H.t=1:act[a]=1},{passive:false});e.addEventListener('touchend',ev=>{ev.preventDefault();if(a=='fire')H.t=0})});
addEventListener('touchstart',e=>{for(const t of e.changedTouches){if(t.target.closest('.b'))continue;if(t.clientX<innerWidth/2&&J.id==null){J.id=t.identifier;J.ox=t.clientX;J.oy=t.clientY;J.x=J.y=0}else if(L.id==null){L.id=t.identifier;L.x=t.clientX;L.y=t.clientY}}},{passive:false});
addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){if(t.identifier===J.id){J.x=cl((t.clientX-J.ox)/50,-1,1);J.y=cl((t.clientY-J.oy)/50,-1,1)}else if(t.identifier===L.id){yaw-=(t.clientX-L.x)*.006;pitch=cl(pitch-(t.clientY-L.y)*.006,-1.45,1.45);L.x=t.clientX;L.y=t.clientY}}},{passive:false});
const te=e=>{for(const t of e.changedTouches){if(t.identifier===J.id){J.id=null;J.x=J.y=0}if(t.identifier===L.id)L.id=null}};addEventListener('touchend',te);addEventListener('touchcancel',te);
// ---- efektler
const FX=[];
const tracer=(a,b,c=0xffee88)=>{const l=new T.Line(new T.BufferGeometry().setFromPoints([a,b]),new T.LineBasicMaterial({color:c}));S.add(l);FX.push({o:l,t:.06})};
const spark=p=>{const m=new T.Mesh(new T.BoxGeometry(.12,.12,.12),new T.MeshBasicMaterial({color:0xffdd88}));m.position.copy(p);S.add(m);FX.push({o:m,t:.12})};
// ---- botlar
const SP=[[-30,-36],[30,-34],[-34,0],[34,0],[0,-34],[-30,30]],bots=[],RC=new T.Raycaster();
const freePt=()=>{for(let i=0;i<20;i++){const x=rnd(-37,37),z=rnd(-37,37);if(!hit(x,z,0,1))return{x,z}}return{x:0,z:34}};
const spawn=b=>{let s;for(let i=0;i<10;i++){s=SP[Math.random()*SP.length|0];if(Math.hypot(s[0]-P.x,s[1]-P.z)>25)break}b.g.position.set(s[0],0,s[1]);Object.assign(b,{hp:100,alive:1,dt:0,wp:null});b.g.rotation.x=0};
const mkBot=id=>{const g=new T.Group(),hm=[],b={g,hm,id,hp:100,alive:1,dt:0,wp:null,fire:rnd(.5,1.5),los:0,lt:0,t:0,st:0};g.rotation.order='YXZ';
const p=(sx,sy,sz,x,y,z,c,head)=>{const m=new T.Mesh(new T.BoxGeometry(sx,sy,sz),new T.MeshStandardMaterial({color:c,roughness:.8}));m.position.set(x,y,z);m.castShadow=true;m.userData={head,bot:b};g.add(m);hm.push(m);return m};
p(.5,.7,.28,0,1.15,0,0xa02222);p(.28,.28,.28,0,1.68,0,0xe0b48a,1);p(.28,.1,.3,0,1.84,0,0x222222,1);
b.l1=p(.2,.8,.22,-.14,.4,0,0x333344);b.l2=p(.2,.8,.22,.14,.4,0,0x333344);p(.14,.55,.14,-.34,1.2,0,0xa02222);p(.14,.5,.14,.32,1.25,-.2,0xa02222);p(.08,.1,.6,.3,1.3,-.4,0x222222);
S.add(g);spawn(b);bots.push(b)};
for(let i=0;i<6;i++)mkBot(i);
const mv=(b,dx,dz,sp,dt)=>{const l=Math.hypot(dx,dz)||1,p=b.g.position,nx=p.x+dx/l*sp*dt,nz=p.z+dz/l*sp*dt;let ok=0;if(!hit(nx,p.z,0,.4)){p.x=nx;ok=1}if(!hit(p.x,nz,0,.4)){p.z=nz;ok=1}return ok};
const hurt=n=>{if(!alive)return;hp-=n;dmgT=1;snd(120,.15,.15,'square');if(hp<=0){hp=0;alive=0;deaths++;$('dead').style.display='flex';setTimeout(()=>{hp=100;alive=1;P.set(0,0,34);yaw=0;ammo.forEach((_,i)=>{ammo[i]=WP[i].mag;res[i]=WP[i].res});$('dead').style.display='none'},2500)}};
const botShot=(b,d)=>{snd(180,.12,.07);const o=new T.Vector3(b.g.position.x,1.3,b.g.position.z),ok=Math.random()<cl(.6-d/80,.1,.5),e=new T.Vector3(P.x,P.y+1.2,P.z);if(!ok)e.add(new T.Vector3(rnd(-2,2),rnd(-.5,1),rnd(-2,2)));tracer(o,e,0xff6644);if(ok)hurt(rnd(6,12))};
const botUp=(b,dt)=>{const g=b.g,p=g.position;
if(!b.alive){b.dt+=dt;g.rotation.x=Math.min(1.5,b.dt*4);if(b.dt>4)spawn(b);return}
const ex=P.x-p.x,ez=P.z-p.z,d=Math.hypot(ex,ez);b.t+=dt;
b.lt-=dt;if(b.lt<=0){b.lt=.25;b.los=0;if(alive&&d<55){const v=new T.Vector3(ex,P.y+1.5-1.6,ez).normalize();RC.set(new T.Vector3(p.x,1.6,p.z),v);RC.far=d;b.los=!RC.intersectObjects(WM).length}}
let m=0;
if(b.los){g.rotation.y=Math.atan2(-ex,-ez);const sd=Math.sin(tm*.7+b.id*2)>0?1:-1;m=mv(b,-ez*sd,ex*sd,1.6,dt);b.fire-=dt;if(b.fire<=0){b.fire=rnd(.4,.9);botShot(b,d)}}
else{if(!b.wp||Math.hypot(b.wp.x-p.x,b.wp.z-p.z)<1.5||b.st>1.5){b.wp=freePt();b.st=0}const dx=b.wp.x-p.x,dz=b.wp.z-p.z;g.rotation.y=Math.atan2(-dx,-dz);m=mv(b,dx,dz,2.6,dt);b.st=m?0:b.st+dt}
b.l1.position.z=Math.sin(b.t*9)*.14*m;b.l2.position.z=-b.l1.position.z};
// ---- ateş
const shoot=()=>{const w=WP[cur];ammo[cur]--;cd=w.rate;kick=Math.min(1,kick+.4);pitch+=w.rec;yaw+=rnd(-.5,.5)*w.rec;snd(cur==2?90:cur==3?110:cur==1?260:160,.14,.22);
const f=VM[cur].userData.f;f.visible=true;setTimeout(()=>f.visible=false,40);
const sp=w.spr*(1+mvAmt*2+(gr_?0:3)+kick*2),tg=[...WM,...bots.filter(b=>b.alive).flatMap(b=>b.hm)],st=new T.Vector3(.2,-.15,-.8).applyQuaternion(C.quaternion).add(C.position);
for(let i=0;i<(w.pel||1);i++){const d=new T.Vector3((Math.random()-.5)*sp*2,(Math.random()-.5)*sp*2,-1).normalize().applyQuaternion(C.quaternion);RC.set(C.position,d);RC.far=150;
const h=RC.intersectObjects(tg,false)[0],e=h?h.point:C.position.clone().addScaledVector(d,100);tracer(st,e);if(h){spark(h.point);const b=h.object.userData.bot;if(b){const hd=h.object.userData.head;b.hp-=w.dmg*(hd?3.5:1);hmT=.15;snd(700,.05,.1,'square');if(b.hp<=0&&b.alive){b.alive=0;b.dt=0;kills++}}}}};
// ---- güncelle
const upd=dt=>{tm+=dt;
if(alive){const f=(K.w|0)-(K.s|0)-J.y,s=(K.d|0)-(K.a|0)+J.x,l=Math.hypot(f,s),k=l>1?1/l:1,sp=5.2;mvAmt=Math.min(1,l);
const vx=(-Math.sin(yaw)*f+Math.cos(yaw)*s)*k*sp,vz=(-Math.cos(yaw)*f-Math.sin(yaw)*s)*k*sp;
const nx=P.x+vx*dt,nz=P.z+vz*dt;if(!hit(nx,P.z,P.y,.4))P.x=nx;if(!hit(P.x,nz,P.y,.4))P.z=nz;
if(gr_&&(act.jump||K[' '])){vy=7.5;gr_=false}vy-=18*dt;P.y+=vy*dt;const fl=floor(P.x,P.z);if(P.y<=fl&&vy<=0){P.y=fl;vy=0;gr_=true}else if(P.y>fl+.01)gr_=false;
if(act.swap){swapTo((cur+1)%WP.length)}
if(act.reload&&!rl&&!sw.st&&ammo[cur]<WP[cur].mag&&res[cur]>0){rl=WP[cur].rt;snd(500,.06,.1,'square')}
if(rl>0){rl-=dt;if(rl<=0){rl=0;const t=Math.min(WP[cur].mag-ammo[cur],res[cur]);ammo[cur]+=t;res[cur]-=t;snd(900,.05,.12,'square')}}
if(sw.st==1){sw.v+=dt/.2;if(sw.v>=1){sw.v=1;cur=sw.to;sw.st=2;VM.forEach((g,i)=>g.visible=i==cur);snd(600,.05,.1,'square')}}else if(sw.st==2){sw.v-=dt/.22;if(sw.v<=0){sw.v=0;sw.st=0}}
cd-=dt;const F=H.t||H.m||K.f;
if(F&&cd<=0&&!rl&&!sw.st){if(ammo[cur]>0){if(WP[cur].auto||!prevF)shoot()}else if(!prevF&&res[cur]>0)act.reload=1}prevF=F;
act.jump=act.reload=act.swap=0}
else{H.t=0}
kick=Math.max(0,kick-dt*6);
C.rotation.set(pitch,yaw,0);C.position.set(P.x,P.y+1.65,P.z);
const g=VM[cur],p=rl>0?1-rl/WP[cur].rt:0,bob=Math.sin(tm*9)*.01*mvAmt*(gr_?1:0),tl=Math.sin(Math.PI*p),mg=g.userData.mag,my=mg.userData.y;
g.position.set(.22+bob,-.26-Math.abs(bob)-.6*sw.v-tl*.05,-.45+kick*.08);g.rotation.set(kick*.12+tl*.5,tl*.25,tl*.6);
mg.visible=!(p>.3&&p<.5);mg.position.y=p>0&&p<.3?my-.4*(p/.3):p>=.5&&p<.85?my-.4*(1-(p-.5)/.35):my;
if(!started||!alive)mvAmt=0;
bots.forEach(b=>botUp(b,dt));
for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t-=dt;if(f.t<=0){S.remove(f.o);f.o.geometry.dispose();FX.splice(i,1)}}
dmgT=Math.max(0,dmgT-dt*1.5);hmT=Math.max(0,hmT-dt);
$('dv').style.opacity=dmgT;$('hm').style.opacity=hmT*6;$('hp').textContent='❤ '+hp;
$('am').innerHTML=WP[cur].n+'<br>'+(rl?'ŞARJÖR DEĞİŞİYOR':ammo[cur]+' / '+res[cur]);$('kd').textContent='Öldürme '+kills+'  Ölüm '+deaths;
$('ch').style.setProperty('--g',(4+WP[cur].spr*(1+mvAmt*2+(gr_?0:3)+kick*2)*500)+'px')};
VM[0].visible=true;let last=performance.now();
const loop=now=>{requestAnimationFrame(loop);const dt=Math.min((now-last)/1000,.05);last=now;if(started)upd(dt);R.render(S,C)};
$('play').onclick=()=>{started=1;$('menu').style.display='none';AC=new(window.AudioContext||window.webkitAudioContext)();document.documentElement.requestFullscreen?.().catch(()=>{})};
requestAnimationFrame(loop);
