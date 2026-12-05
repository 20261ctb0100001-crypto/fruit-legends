import * as THREE from 'three';

const $ = (id) => document.getElementById(id);
const ui = {
  hud:$('hud'), start:$('startScreen'), starter:$('starterScreen'), battle:$('battleScreen'),
  team:$('teamScreen'), map:$('mapScreen'), toast:$('toast')
};
const state = {started:false, chosen:false, level:1, xp:0, coins:120, team:[], wild:null, busy:false, keys:{}, mobile:{x:0,z:0}, player:{x:0,z:7}, lastEncounter:0};
const catalog = {
  Embercub:{type:'FOGO',emoji:'🔥',hp:38,maxHp:38,attack:11,level:1,description:'Corajoso e cheio de energia.'},
  Mossling:{type:'NATUREZA',emoji:'🌿',hp:48,maxHp:48,attack:8,level:1,description:'Calmo, resistente e leal.'},
  Aquaff:{type:'ÁGUA',emoji:'💧',hp:44,maxHp:44,attack:9,level:1,description:'Esperto e surpreendentemente forte.'},
  Stonekin:{type:'TERRA',emoji:'🪨',hp:31,maxHp:31,attack:7,level:2,description:'Uma criatura robusta das colinas.'},
  Voltkit:{type:'ELÉTRICO',emoji:'⚡',hp:27,maxHp:27,attack:10,level:2,description:'Pequeno, veloz e elétrico.'},
  Glimmerfin:{type:'ÁGUA',emoji:'🐟',hp:34,maxHp:34,attack:8,level:3,description:'Brilha perto de rios e lagos.'}
};
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bc9d2);
scene.fog = new THREE.Fog(0x9bc9d2,34,105);
const camera = new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,180);
const renderer = new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
$('game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe4f5ff,0x55734f,2.0));
const sun=new THREE.DirectionalLight(0xfff0cf,2.2);sun.position.set(-25,38,18);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-45;sun.shadow.camera.right=45;sun.shadow.camera.top=45;sun.shadow.camera.bottom=-45;scene.add(sun);
const mat=(color,roughness=.9)=>new THREE.MeshStandardMaterial({color,roughness});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(220,220),mat(0x78a96e));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
function box(x,y,z,sx,sy,sz,color){const m=new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz),mat(color));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;scene.add(m);return m}
function tree(x,z,scale=1){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*scale,.27*scale,1.7*scale,7),mat(0x76513a));trunk.position.set(x,.8*scale,z);trunk.castShadow=true;scene.add(trunk);for(let i=0;i<3;i++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry((1.0-i*.12)*scale,1),mat([0x347b57,0x428c60,0x579967][i]));crown.position.set(x+(i-1)*.3*scale,1.8*scale+i*.28*scale,z+(i%2)*.2*scale);crown.castShadow=true;scene.add(crown)}}
function building(x,z,color,roof=0x754d3b){box(x,1.5,z,5,3,4,color);const r=new THREE.Mesh(new THREE.ConeGeometry(3.6,1.8,4),mat(roof));r.rotation.y=Math.PI/4;r.position.set(x,3.8,z);r.castShadow=true;scene.add(r);box(x,1,z-2.03,.85,1.8,.1,0x493b35);for(const dx of [-1.5,1.5])box(x+dx,1.9,z-2.04,.7,.7,.1,0xa8d9d7)}
function path(x,z,w,l){const p=new THREE.Mesh(new THREE.PlaneGeometry(w,l),mat(0xcbb98c));p.rotation.x=-Math.PI/2;p.position.set(x,.005,z);scene.add(p)}
path(0,1,8,50);path(-4,8,22,10);
for(let i=0;i<18;i++){const z=-28+i*3.4;tree(Math.sin(i*2.4)*12-9,z,0.8+(i%3)*.16);tree(Math.cos(i*1.7)*13+9,z+1,.9)}
for(let i=0;i<13;i++){tree(-23-i*1.7,Math.sin(i*2)*12-12,1);tree(23+i*1.4,Math.cos(i*2)*12-10,1)}
building(-7,5,0xe6c99a,0x9a6247);building(7,5,0xd7b986,0x6b7f75);building(-10,-5,0xc8d5b0,0x8e674e);building(10,-5,0xe4d0a7,0x6e8e83);
const pond=new THREE.Mesh(new THREE.CircleGeometry(5,48),new THREE.MeshStandardMaterial({color:0x4c9eae,roughness:.2,metalness:.1}));pond.rotation.x=-Math.PI/2;pond.position.set(14,.02,-23);scene.add(pond);
for(let i=0;i<14;i++){const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.5+Math.random()*.5),mat(0x8b9c85));rock.position.set(14+Math.cos(i/14*Math.PI*2)*5,.25, -23+Math.sin(i/14*Math.PI*2)*5);rock.scale.y=.6;scene.add(rock)}
// Distant hills
for(let i=0;i<16;i++){const h=new THREE.Mesh(new THREE.ConeGeometry(7+Math.random()*6,12+Math.random()*10,7),mat(i%2?0x72977b:0x668b78));h.position.set(-70+i*9,-2,-60-Math.random()*15);scene.add(h)}
// Decorative floating fireflies
const particles=new THREE.Group();scene.add(particles);
for(let i=0;i<50;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.045,6,6),new THREE.MeshBasicMaterial({color:0xffe7a0}));p.position.set((Math.random()-.5)*55,.5+Math.random()*5,-35+Math.random()*25);particles.add(p)}
// Avatar blocky original, inspirado no estilo de personagens de jogos sandbox
const player=new THREE.Group();scene.add(player);
const skin=mat(0xe8bd96), shirt=mat(0x2876a8), pants=mat(0x263b60), shoes=mat(0x202b38), hairMat=mat(0x49382f);
function limb(w,h,d,material,x,y,z){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;player.add(mesh);return mesh}
const torso=limb(.9,1.05,.46,shirt,0,1.35,0);
const head=limb(.72,.72,.72,skin,0,2.28,0);
const hair=limb(.76,.22,.76,hairMat,0,2.72,0);
const leftArm=new THREE.Group();leftArm.position.set(-.57,1.78,0);player.add(leftArm);
const leftArmMesh=new THREE.Mesh(new THREE.BoxGeometry(.32,.85,.34),shirt);leftArmMesh.position.y=-.37;leftArmMesh.castShadow=true;leftArm.add(leftArmMesh);
const rightArm=new THREE.Group();rightArm.position.set(.57,1.78,0);player.add(rightArm);
const rightArmMesh=new THREE.Mesh(new THREE.BoxGeometry(.32,.85,.34),shirt);rightArmMesh.position.y=-.37;rightArmMesh.castShadow=true;rightArm.add(rightArmMesh);
const leftLeg=new THREE.Group();leftLeg.position.set(-.23,.82,0);player.add(leftLeg);
const ll=new THREE.Mesh(new THREE.BoxGeometry(.36,.82,.4),pants);ll.position.y=-.39;ll.castShadow=true;leftLeg.add(ll);
const leftShoe=new THREE.Mesh(new THREE.BoxGeometry(.38,.2,.55),shoes);leftShoe.position.set(0,-.82,-.05);leftShoe.castShadow=true;leftLeg.add(leftShoe);
const rightLeg=new THREE.Group();rightLeg.position.set(.23,.82,0);player.add(rightLeg);
const rl=new THREE.Mesh(new THREE.BoxGeometry(.36,.82,.4),pants);rl.position.y=-.39;rl.castShadow=true;rightLeg.add(rl);
const rightShoe=new THREE.Mesh(new THREE.BoxGeometry(.38,.2,.55),shoes);rightShoe.position.set(0,-.82,-.05);rightShoe.castShadow=true;rightLeg.add(rightShoe);
const feet=[leftLeg,rightLeg];
player.position.set(0,0,7);
let verticalVelocity=0, onGround=true;
const shadow=new THREE.Mesh(new THREE.CircleGeometry(.55,20),new THREE.MeshBasicMaterial({color:0x263c31,transparent:true,opacity:.28}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.02;player.add(shadow);
const npc=new THREE.Group();npc.position.set(0,0,-9);scene.add(npc);
const npcBody=new THREE.Mesh(new THREE.CapsuleGeometry(.4,.7,4,8),mat(0x8d6bb4));npcBody.position.y=1.05;npc.add(npcBody);const npcHead=new THREE.Mesh(new THREE.SphereGeometry(.37,14,10),mat(0xe8c49e));npcHead.position.y=1.85;npc.add(npcHead);
const marker=new THREE.Mesh(new THREE.OctahedronGeometry(.25),new THREE.MeshStandardMaterial({color:0xf6d17d,emissive:0x8b6325}));marker.position.set(0,2.8,-9);scene.add(marker);
function showToast(t){ui.toast.textContent=t;ui.toast.classList.add('show');clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>ui.toast.classList.remove('show'),2400)}
function updateHud(){ $('playerLevel').textContent=state.level;$('coins').textContent=state.coins;$('teamCount').textContent=state.team.length+'/4';$('xpBar').style.width=Math.min(100,state.xp/50*100)+'%';}
function open(id){$(id).classList.remove('hidden')}function close(id){$(id).classList.add('hidden')}
$('startBtn').onclick=()=>{close('startScreen');if(!state.chosen)open('starterScreen');else{state.started=true;open('hud')}};
document.querySelectorAll('[data-starter]').forEach(btn=>btn.onclick=()=>{const name=btn.dataset.starter;state.team=[{name,...catalog[name]}];state.chosen=true;state.started=true;close('starterScreen');open('hud');updateHud();showToast(name+' entrou para sua equipe!')});
$('teamBtn').onclick=()=>{renderTeam();open('teamScreen')};$('mapBtn').onclick=()=>open('mapScreen');
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>close(b.dataset.close));
function renderTeam(){$('teamList').innerHTML=state.team.map((m,i)=>'<div class="team-entry"><div class="emoji">'+m.emoji+'</div><div><b>'+m.name+'</b><small>'+m.type+' · Nv. '+m.level+' · '+m.hp+'/'+m.maxHp+' HP</small></div></div>').join('')||'<p>Sua equipe ainda está vazia.</p>'}
function startBattle(){if(!state.started||state.busy||!state.team.length||!ui.battle.classList.contains('hidden'))return;const names=['Stonekin','Voltkit','Glimmerfin'];const name=names[Math.floor(Math.random()*names.length)];const c=catalog[name];state.wild={name,...c,hp:c.maxHp};state.busy=false;renderBattle();open('battleScreen')}
function renderBattle(){const w=state.wild,a=state.team[0];$('wildArt').textContent=w.emoji;$('wildName').textContent=w.name.toUpperCase();$('wildType').textContent=w.type+' · Nv. '+w.level;$('allyArt').textContent=a.emoji;$('allyName').textContent=a.name.toUpperCase();$('allyType').textContent=a.type+' · Nv. '+a.level;$('wildHp').style.width=Math.max(0,w.hp/w.maxHp*100)+'%';$('allyHp').style.width=Math.max(0,a.hp/a.maxHp*100)+'%'}
function finishBattle(message,won=false){$('battleLog').textContent=message;state.busy=true;if(won){state.coins+=25;state.xp+=22;if(state.xp>=50){state.xp-=50;state.level++;state.team[0].level++;state.team[0].maxHp+=5;state.team[0].hp=state.team[0].maxHp;showToast('Você subiu para o nível '+state.level+'!')}updateHud()}setTimeout(()=>{close('battleScreen');state.busy=false;state.wild=null},1550)}
$('attackBtn').onclick=()=>{if(state.busy||!state.wild)return;const a=state.team[0],w=state.wild;const damage=a.attack+Math.floor(Math.random()*5);w.hp=Math.max(0,w.hp-damage);renderBattle();if(w.hp<=0){finishBattle(w.name+' foi derrotado! +25 moedas e +22 XP.',true);return}const counter=Math.max(2,w.attack-Math.floor(Math.random()*3));a.hp=Math.max(1,a.hp-counter);renderBattle();$('battleLog').textContent=a.name+' causou '+damage+' de dano. '+w.name+' respondeu!';};
$('captureBtn').onclick=()=>{if(state.busy||!state.wild)return;const w=state.wild;if(state.team.length>=4){$('battleLog').textContent='Sua equipe está cheia!';return}if(w.hp<=w.maxHp*.48&&Math.random()<.72){state.team.push({...w,hp:Math.max(1,w.hp)});$('battleLog').textContent=w.name+' agora faz parte da sua equipe!';updateHud();state.busy=true;setTimeout(()=>{close('battleScreen');state.busy=false;state.wild=null},1500)}else{$('battleLog').textContent=w.hp>w.maxHp*.48?'A criatura ainda está forte. Enfraqueça-a antes!':'Ela escapou da captura!';}};
$('runBtn').onclick=()=>{if(state.busy)return;close('battleScreen');state.wild=null;showToast('Você se afastou com segurança.')};$('closeBattle').onclick=()=>{if(!state.busy){close('battleScreen');state.wild=null}};
function interact(){if(!state.started)return;const d=player.position.distanceTo(npc.position);if(d<3.3){showToast('Pesquisadora Luma: siga a trilha ao norte e descubra novas criaturas!');return}if(player.position.distanceTo(new THREE.Vector3(14,0,-23))<7){showToast('Lago Azul: dizem que criaturas aquáticas aparecem por aqui.');return}showToast('Explore a Rota Verde para encontrar criaturas selvagens.')}
window.addEventListener('keydown',e=>{state.keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='Space'&&state.started&&onGround){verticalVelocity=8.5;onGround=false}});window.addEventListener('keyup',e=>state.keys[e.code]=false);
$('mobileRun').addEventListener('touchstart',e=>{e.preventDefault();state.keys.ShiftLeft=true},{passive:false});$('mobileRun').addEventListener('touchend',()=>state.keys.ShiftLeft=false);
$('mobileInteract').onclick=interact;\n$('mobileJump').addEventListener('pointerdown',e=>{e.preventDefault();if(state.started&&onGround){verticalVelocity=8.5;onGround=false}});\n$('mobileRun').addEventListener('pointerdown',e=>{e.preventDefault();state.keys.ShiftLeft=true});\n$('mobileRun').addEventListener('pointerup',()=>state.keys.ShiftLeft=false);\n$('mobileRun').addEventListener('pointerleave',()=>state.keys.ShiftLeft=false);
const joy=$('joystick'),stick=$('stick');let joyId=null;
joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);moveJoy(e)});
joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)moveJoy(e)});
function moveJoy(e){const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;let dx=e.clientX-cx,dy=e.clientY-cy;const len=Math.hypot(dx,dy),max=31;if(len>max){dx=dx/len*max;dy=dy/len*max}stick.style.transform='translate('+dx+'px,'+dy+'px)';state.mobile.x=dx/max;state.mobile.z=dy/max}
function endJoy(){joyId=null;state.mobile.x=0;state.mobile.z=0;stick.style.transform='translate(0,0)'}joy.addEventListener('pointerup',endJoy);joy.addEventListener('pointercancel',endJoy);
let walk=0,encounterClock=0;
function update(dt){if(!state.started||!ui.battle.classList.contains('hidden'))return;let x=(state.keys.KeyD?1:0)-(state.keys.KeyA?1:0)+state.mobile.x;let z=(state.keys.KeyS?1:0)-(state.keys.KeyW?1:0)+state.mobile.z;const len=Math.hypot(x,z);if(len>1){x/=len;z/=len}const running=state.keys.ShiftLeft||state.keys.ShiftRight;const speed=running?10:6.2;if(len>.05){player.position.x+=x*speed*dt;player.position.z+=z*speed*dt;player.position.x=THREE.MathUtils.clamp(player.position.x,-32,32);player.position.z=THREE.MathUtils.clamp(player.position.z,-38,22);player.rotation.y=Math.atan2(x,z);walk+=dt*(running?15:10);leftLeg.rotation.x=Math.sin(walk)*.65;rightLeg.rotation.x=-Math.sin(walk)*.65;leftArm.rotation.x=-Math.sin(walk)*.55;rightArm.rotation.x=Math.sin(walk)*.55;encounterClock+=dt}else{leftLeg.rotation.x=0;rightLeg.rotation.x=0;leftArm.rotation.x=0;rightArm.rotation.x=0}
verticalVelocity-=22*dt;player.position.y+=verticalVelocity*dt;if(player.position.y<=0){player.position.y=0;verticalVelocity=0;onGround=true}
if(encounterClock>13&&Math.random()<.018){encounterClock=0;startBattle()}
const target=new THREE.Vector3(player.position.x,player.position.y+2.1,player.position.z+5.7);camera.position.lerp(new THREE.Vector3(player.position.x,7.8,player.position.z+10.5),1-Math.pow(.001,dt));camera.lookAt(target);
marker.rotation.y+=dt*1.2;marker.position.y=2.8+Math.sin(performance.now()*.002)*.15;particles.children.forEach((p,i)=>p.position.y=.7+Math.sin(performance.now()*.001+i)*.5)}
let prev=performance.now();renderer.setAnimationLoop(now=>{const dt=Math.min((now-prev)/1000,.04);prev=now;update(dt);renderer.render(scene,camera)});
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))}addEventListener('resize',resize);
if('ontouchstart'in window){$('mobileControls').classList.remove('hidden');$('mobileControls').style.display='block'}
