import * as THREE from 'three';
const $=id=>document.getElementById(id);
const ui={hud:$('hud'),start:$('startScreen'),starter:$('starterScreen'),battle:$('battleScreen'),team:$('teamScreen'),map:$('mapScreen'),quest:$('questScreen'),toast:$('toast')};
const regions=[
{id:'aurora',name:'Vila Aurora',icon:'🏡',biome:'Planícies',ground:0x83ad70,road:0xcbb58a,sky:0x9bcbd5,level:1,desc:'O começo de toda lenda.'},
{id:'coral',name:'Porto Coral',icon:'🏝️',biome:'Costa tropical',ground:0x7ebc8b,road:0xd8c39a,sky:0x81c9dc,level:3,desc:'Praias, recifes e marés misteriosas.'},
{id:'bosque',name:'Bosque Antigo',icon:'🌳',biome:'Floresta ancestral',ground:0x477b52,road:0x9c936b,sky:0x91b7a1,level:5,desc:'Árvores gigantes escondem criaturas raras.'},
{id:'cristal',name:'Serra Cristal',icon:'💎',biome:'Montanhas geladas',ground:0x9cb9c5,road:0xc3d1d7,sky:0x9bb8d4,level:8,desc:'Picos congelados e cavernas de cristal.'},
{id:'rubro',name:'Deserto Rubro',icon:'🏜️',biome:'Deserto',ground:0xc99b62,road:0xe4c58b,sky:0xe4b88e,level:11,desc:'Ruínas antigas sob o sol escaldante.'},
{id:'neon',name:'Cidade Neon',icon:'🌆',biome:'Metrópole',ground:0x536c79,road:0x8a929c,sky:0x647b9e,level:14,desc:'Tecnologia, arenas e torneios.'},
{id:'boreal',name:'Vila Boreal',icon:'❄️',biome:'Tundra',ground:0xc2d5d8,road:0xe7e9e2,sky:0x91b5ca,level:17,desc:'Uma vila distante coberta de neve.'},
{id:'ilhas',name:'Ilhas Celestes',icon:'☁️',biome:'Arquipélago',ground:0x6caa8e,road:0xd6c99d,sky:0x8cc8dc,level:20,desc:'Ilhas suspensas e criaturas voadoras.'},
{id:'sombrio',name:'Vale Sombrio',icon:'🌙',biome:'Terras misteriosas',ground:0x414b5f,road:0x797b87,sky:0x4d5576,level:24,desc:'Um vale esquecido cheio de segredos.'},
{id:'capital',name:'Capital Lendária',icon:'🏰',biome:'Cidade real',ground:0x8d9c82,road:0xd8c79b,sky:0x91a9bf,level:28,desc:'O grande destino dos treinadores.'}
];
const dex={
Embercub:{type:'FOGO',emoji:'🔥',hp:42,atk:12,rarity:'Inicial',evolve:'Pyroclaw',at:8},
Mossling:{type:'NATUREZA',emoji:'🌿',hp:52,atk:9,rarity:'Inicial',evolve:'Thornox',at:8},
Aquaff:{type:'ÁGUA',emoji:'💧',hp:47,atk:10,rarity:'Inicial',evolve:'Tidalisk',at:8},
Stonekin:{type:'TERRA',emoji:'🪨',hp:39,atk:10,rarity:'Comum'},
Voltkit:{type:'ELÉTRICO',emoji:'⚡',hp:33,atk:13,rarity:'Incomum'},
Glimmerfin:{type:'ÁGUA',emoji:'🐟',hp:38,atk:11,rarity:'Incomum'},
Flarehorn:{type:'FOGO',emoji:'🦌',hp:45,atk:14,rarity:'Raro'},
Petalyn:{type:'NATUREZA',emoji:'🌸',hp:43,atk:12,rarity:'Raro'},
Frostowl:{type:'GELO',emoji:'🦉',hp:42,atk:14,rarity:'Raro'},
Dunebit:{type:'TERRA',emoji:'🦂',hp:48,atk:13,rarity:'Comum'},
Coralisk:{type:'ÁGUA',emoji:'🪸',hp:55,atk:12,rarity:'Raro'},
Sparkit:{type:'ELÉTRICO',emoji:'🦊',hp:41,atk:16,rarity:'Raro'},
Skyray:{type:'AR',emoji:'🪽',hp:46,atk:15,rarity:'Raro'},
Nocturn:{type:'SOMBRIO',emoji:'🦇',hp:51,atk:17,rarity:'Épico'},
Crystag:{type:'GELO',emoji:'🦌',hp:66,atk:18,rarity:'Épico'},
Magmoth:{type:'FOGO',emoji:'🦋',hp:58,atk:19,rarity:'Épico'},
Aetherion:{type:'LENDÁRIO',emoji:'🐉',hp:105,atk:28,rarity:'Lendário'},
Lunara:{type:'LENDÁRIO',emoji:'🌙',hp:98,atk:30,rarity:'Lendário'},
Pyroclaw:{type:'FOGO',emoji:'🐅',hp:85,atk:25,rarity:'Evolução'},
Thornox:{type:'NATUREZA',emoji:'🌳',hp:100,atk:20,rarity:'Evolução'},
Tidalisk:{type:'ÁGUA',emoji:'🐲',hp:91,atk:23,rarity:'Evolução'}
};
const spawnByRegion={aurora:['Stonekin','Voltkit','Glimmerfin'],coral:['Glimmerfin','Coralisk','Aquaff'],bosque:['Mossling','Petalyn','Voltkit'],cristal:['Frostowl','Crystag','Stonekin'],rubro:['Dunebit','Flarehorn','Magmoth'],neon:['Sparkit','Voltkit','Skyray'],boreal:['Frostowl','Crystag','Nocturn'],ilhas:['Skyray','Lunara','Glimmerfin'],sombrio:['Nocturn','Magmoth','Crystag'],capital:['Aetherion','Lunara','Pyroclaw']};
const state={started:false,chosen:false,level:1,xp:0,coins:300,orbs:8,team:[],region:'aurora',unlocked:['aurora'],quests:{first:false,capture:false,travel:false,leader:false},wild:null,enemyTurn:false,keys:{},mobile:{x:0,z:0},encounter:0,battleMode:'wild',playerName:'AVENTUREIRO'};
function fresh(name,level=1){const d=dex[name];return {name,type:d.type,emoji:d.emoji,maxHp:d.hp+level*3,hp:d.hp+level*3,atk:d.atk+level*2,level,rarity:d.rarity,xp:0}}
function toast(t){ui.toast.textContent=t;ui.toast.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>ui.toast.classList.remove('show'),2600)}
function save(){const data={level:state.level,xp:state.xp,coins:state.coins,orbs:state.orbs,team:state.team,region:state.region,unlocked:state.unlocked,quests:state.quests,chosen:state.chosen,playerName:state.playerName};try{localStorage.setItem('monsterWorldSaveV2',JSON.stringify(data))}catch{}}
function load(){try{const d=JSON.parse(localStorage.getItem('monsterWorldSaveV2')||'null');if(d){Object.assign(state,d);state.started=false}}catch{}}
load();
function hud(){ $('playerLevel').textContent=state.level;$('coins').textContent=state.coins;$('orbs').textContent=state.orbs;$('teamCount').textContent=state.team.length+'/6';$('xpBar').style.width=Math.min(100,state.xp/100*100)+'%';$('locationName').textContent=regions.find(r=>r.id===state.region).name.toUpperCase();$('playerName').textContent=state.playerName}
function show(id){$(id).classList.remove('hidden')}function hide(id){$(id).classList.add('hidden')}
$('startBtn').onclick=()=>{hide('startScreen');if(!state.chosen)show('starterScreen');else{state.started=true;show('hud');buildRegion();hud()}};
document.querySelectorAll('[data-starter]').forEach(b=>b.onclick=()=>{state.team=[fresh(b.dataset.starter)];state.chosen=true;state.started=true;state.quests.first=true;hide('starterScreen');show('hud');buildRegion();hud();save();toast('Sua aventura começou! Converse com a pesquisadora perto da praça.')});
$('teamBtn').onclick=()=>{renderTeam();show('teamScreen')};$('mapBtn').onclick=()=>{renderMap();show('mapScreen')};$('questBtn').onclick=()=>{renderQuests();show('questScreen')};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>hide(b.dataset.close));
const scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,220);const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=true;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;$('game').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xe9f5ff,0x53634a,2));const sun=new THREE.DirectionalLight(0xffedcf,2.2);sun.position.set(-24,40,22);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const world=new THREE.Group();scene.add(world);const actors=new THREE.Group();scene.add(actors);
const material=(c,r=.9)=>new THREE.MeshStandardMaterial({color:c,roughness:r});
function meshBox(parent,x,y,z,w,h,d,c){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(c));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m}
function tree(parent,x,z,s=1,c=0x347b57){meshBox(parent,x,.75*s,z,.35*s,1.5*s,.35*s,0x76513a);for(let j=0;j<3;j++){const crown=new THREE.Mesh(new THREE.IcosahedronGeometry((.9-j*.12)*s,1),material(c+j*0x030900));crown.position.set(x,.95*s+j*.55*s,z);crown.castShadow=true;parent.add(crown)}}
function building(parent,x,z,wall,roof){
 meshBox(parent,x,.12,z,5.75,.34,4.95,0x777b75);
 meshBox(parent,x,1.72,z,5.4,3.2,4.6,wall);
 const r=new THREE.Mesh(new THREE.ConeGeometry(3.9,1.8,4),material(roof));r.rotation.y=Math.PI/4;r.position.set(x,4,z);r.castShadow=true;parent.add(r);
 meshBox(parent,x,1,z-2.34,.9,2,.12,0x493c36);
 meshBox(parent,x,2.05,z-2.43,1.12,.12,.12,0x6f5745);
 for(const dx of [-1.6,1.6]){
  meshBox(parent,x+dx,2,z-2.36,.82,.9,.16,0x354b58);
  meshBox(parent,x+dx,2,z-2.46,.64,.7,.08,0x9bd0d6);
  meshBox(parent,x+dx,2,z-2.51,.07,.82,.04,0xead9b7);
  meshBox(parent,x+dx,2,z-2.52,.7,.06,.04,0xead9b7);
  meshBox(parent,x+dx,1.48,z-2.53,.95,.12,.28,0x9c8b70);
 }
 meshBox(parent,x+.37,1.0,z-2.47,.08,.08,.04,0xe9c36e);
 const chimney=meshBox(parent,x-1.7,4.35,z+.9,.48,1.3,.5,0x876b58);
 const trim=meshBox(parent,x,3.28,z-2.34,5.35,.12,.16,0xf0d9a8);
 const step=meshBox(parent,x,0.16,z-3.0,1.45,.28,.8,0x9b9a8d);
}
function clearGroup(g){while(g.children.length){const o=g.children.pop();o.traverse?.(n=>{n.geometry?.dispose();if(n.material){if(Array.isArray(n.material))n.material.forEach(m=>m.dispose());else n.material.dispose()}})}}
let groundMesh,player,npcList=[],monsterMarkers=[],walk=0,vertical=0,onGround=true;
const skin=material(0xe8bd96),shirt=material(0x2876a8),pants=material(0x263b60),hair=material(0x49382f),shoe=material(0x202b38);
function makeAvatar(){
 const g=new THREE.Group();
 function part(w,h,d,m,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;g.add(o);return o}
 part(.92,1.08,.5,shirt,0,1.35,0);
 part(.72,.72,.72,skin,0,2.28,0);
 part(.78,.24,.78,hair,0,2.72,0);
 // face, eyebrows and hair fringe make the adventurer readable at a distance
 const eyeWhite=material(0xf4f7f5),eyeDark=material(0x26303b),accent=material(0xe5bd68),leather=material(0x76513d);
 for(const x of [-.17,.17]){part(.13,.13,.045,eyeWhite,x,2.34,-.37);part(.055,.075,.025,eyeDark,x,2.34,-.405);part(.15,.045,.05,hair,x,2.46,-.38)}
 part(.11,.07,.06,skin,0,2.19,-.39);
 part(.22,.035,.04,leather,0,2.08,-.39);
 part(.84,.16,.58,accent,0,1.78,0);
 part(.3,.26,.12,accent,0,1.39,-.27);
 // backpack and shoulder guards
 part(.55,.7,.25,leather,0,1.48,.36);
 part(.62,.16,.3,accent,0,1.76,.4);
 for(const x of [-.57,.57]){const pad=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),accent);pad.position.set(x,1.83,0);pad.castShadow=true;g.add(pad)}
 const arms=[],legs=[];
 for(const x of [-.57,.57]){
  const p=new THREE.Group();p.position.set(x,1.78,0);
  const upper=new THREE.Mesh(new THREE.BoxGeometry(.32,.52,.34),shirt);upper.position.y=-.19;upper.castShadow=true;p.add(upper);
  const lower=new THREE.Mesh(new THREE.BoxGeometry(.29,.36,.31),skin);lower.position.y=-.61;lower.castShadow=true;p.add(lower);
  const hand=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),skin);hand.position.y=-.82;p.add(hand);
  g.add(p);arms.push(p)
 }
 for(const x of [-.23,.23]){
  const p=new THREE.Group();p.position.set(x,.82,0);
  const thigh=new THREE.Mesh(new THREE.BoxGeometry(.36,.46,.4),pants);thigh.position.y=-.2;thigh.castShadow=true;p.add(thigh);
  const boot=new THREE.Mesh(new THREE.BoxGeometry(.36,.34,.4),shoe);boot.position.y=-.58;boot.castShadow=true;p.add(boot);
  const sole=new THREE.Mesh(new THREE.BoxGeometry(.39,.07,.48),accent);sole.position.set(0,-.76,-.04);p.add(sole);
  g.add(p);legs.push(p)
 }
 const sh=new THREE.Mesh(new THREE.CircleGeometry(.62,24),new THREE.MeshBasicMaterial({color:0x263c31,transparent:true,opacity:.22}));sh.rotation.x=-Math.PI/2;sh.position.y=.025;g.add(sh);
 g.userData={arms,legs};return g
}
player=makeAvatar();scene.add(player);player.position.set(0,0,8);

const creaturePalette={FOGO:0xf07843,NATUREZA:0x70bd76,'ÁGUA':0x45b8d0,TERRA:0xb58b62,ELÉTRICO:0xe9ca4c,GELO:0x9bd9e8,AR:0xb4d8ed,SOMBRIO:0x7565a9,LENDÁRIO:0xd5adf2};
function createCreatureModel(name){
 const data=dex[name]||dex.Stonekin,type=data.type,base=creaturePalette[type]||0x8da5b6;
 const root=new THREE.Group(),bodyMat=new THREE.MeshStandardMaterial({color:base,roughness:.42,metalness:.04}),lightMat=new THREE.MeshStandardMaterial({color:new THREE.Color(base).lerp(new THREE.Color(0xffffff),.34),roughness:.35}),darkMat=new THREE.MeshStandardMaterial({color:new THREE.Color(base).multiplyScalar(.48),roughness:.62});
 const white=new THREE.MeshStandardMaterial({color:0xf7fbff,roughness:.25}),pupil=new THREE.MeshStandardMaterial({color:0x172333,roughness:.2}),glow=new THREE.MeshBasicMaterial({color:base,transparent:true,opacity:.2});
 function orb(parent,x,y,z,sx,sy,sz,mat){const o=new THREE.Mesh(new THREE.SphereGeometry(1,18,14),mat);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
 function cone(parent,x,y,z,rad,h,mat,rot=0){const o=new THREE.Mesh(new THREE.ConeGeometry(rad,h,9),mat);o.position.set(x,y,z);o.rotation.z=rot;o.castShadow=true;parent.add(o);return o}
 const aquatic=type==='ÁGUA',flying=type==='AR'||name==='Frostowl'||name==='Magmoth',large=['Aetherion','Lunara','Pyroclaw','Thornox','Tidalisk','Crystag'].includes(name);
 orb(root,0,1.05,0,large?.92:.72,large?.66:.58,.52,bodyMat);
 orb(root,0,1.63,-.34,large?.56:.47,.48,.43,lightMat);
 // muzzle and expressive eyes
 orb(root,0,1.48,-.72,.3,.22,.24,lightMat);
 for(const side of [-1,1]){orb(root,side*.2,1.76,-.69,.105,.13,.065,white);orb(root,side*.2,1.75,-.75,.048,.075,.035,pupil)}
 // ears, horns, fins or antlers give each family a distinct silhouette
 if(type==='FOGO'||name==='Flarehorn'||name==='Pyroclaw'){cone(root,-.25,2.13,-.28,.17,.62,lightMat,-.22);cone(root,.25,2.13,-.28,.17,.62,lightMat,.22);for(let i=0;i<3;i++)orb(root,(i-1)*.17,1.13,.48,.09,.16,.12,lightMat)}
 else if(type==='NATUREZA'||name==='Petalyn'||name==='Thornox'){for(let i=0;i<5;i++){const petal=orb(root,Math.cos(i*Math.PI*2/5)*.48,2.02+Math.sin(i*Math.PI*2/5)*.12,-.34,.16,.3,.1,lightMat);petal.rotation.z=i*Math.PI*2/5}cone(root,0,2.22,-.32,.13,.42,darkMat)}
 else if(aquatic){for(const side of [-1,1]){const fin=cone(root,side*.62,1.25,-.03,.24,.65,lightMat,side*.9);fin.rotation.x=.6}orb(root,0,1.05,.63,.14,.34,.13,lightMat)}
 else if(type==='GELO'||name==='Crystag'){for(const side of [-1,1])cone(root,side*.28,2.12,-.25,.15,.66,lightMat,side*.3);for(let i=0;i<3;i++)cone(root,(i-1)*.2,1.98,.4,.12,.46,lightMat,0)}
 else if(type==='ELÉTRICO'){for(const side of [-1,1]){cone(root,side*.31,2.1,-.2,.16,.56,lightMat,side*.3);orb(root,side*.48,1.1,.05,.11,.11,.11,glow)}}
 else if(flying){for(const side of [-1,1]){const wing=orb(root,side*.7,1.32,.12,.52,.16,.35,lightMat);wing.rotation.z=side*.4;root.userData.wings??=[];root.userData.wings.push(wing)}}
 else {for(const side of [-1,1])cone(root,side*.32,2.08,-.24,.14,.48,lightMat,side*.24)}
 // four legs with rounded paws
 const legs=[];for(const x of [-.4,.4])for(const z of [-.29,.3]){const leg=new THREE.Group();leg.position.set(x,.72,z);orb(leg,0,-.22,0,.16,.34,.17,darkMat);orb(leg,0,-.39,-.035,.19,.12,.22,lightMat);root.add(leg);legs.push(leg)}
 // articulated tail and a soft elemental aura
 const tail=new THREE.Group();tail.position.set(0,1.12,.48);orb(tail,0,0,.36,.19,.2,.48,darkMat);cone(tail,0,.02,.75,.2,.45,lightMat,Math.PI);root.add(tail);
 const aura=new THREE.Mesh(new THREE.TorusGeometry(.78,.035,8,48),glow);aura.rotation.x=Math.PI/2;aura.position.y=.08;root.add(aura);
 root.userData={legs,wings:root.userData.wings||[],tail,baseY:0,phase:Math.random()*6.28};
 return root;
}
const battleScene=new THREE.Scene();battleScene.background=new THREE.Color(0x152b42);
battleScene.add(new THREE.HemisphereLight(0xdff5ff,0x394052,2.2));
const battleSun=new THREE.DirectionalLight(0xffe2b3,2.6);battleSun.position.set(-4,8,6);battleSun.castShadow=true;battleScene.add(battleSun);
const battleCamera=new THREE.PerspectiveCamera(34,1,.1,80);battleCamera.position.set(0,3.1,10);battleCamera.lookAt(0,1.05,0);
const battleFloor=new THREE.Mesh(new THREE.CircleGeometry(5.8,64),new THREE.MeshStandardMaterial({color:0x233c51,roughness:.7,metalness:.12}));battleFloor.rotation.x=-Math.PI/2;battleFloor.position.y=-.03;battleScene.add(battleFloor);
for(const x of [-2.15,2.15]){const pad=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.28,.22,48),new THREE.MeshStandardMaterial({color:0x426078,metalness:.25,roughness:.42}));pad.position.set(x,.08,0);battleScene.add(pad);const ring=new THREE.Mesh(new THREE.TorusGeometry(1.05,.035,8,48),new THREE.MeshBasicMaterial({color:0xe8c477}));ring.rotation.x=Math.PI/2;ring.position.set(x,.21,0);battleScene.add(ring)}
const battleCreatures=new THREE.Group();battleScene.add(battleCreatures);
let battleWildModel=null,battleAllyModel=null,battleHost=null,rendererInBattle=false;
function enterBattleScene(){
 battleHost=$('battleCanvasHost');if(!battleHost)return;
 battleHost.appendChild(renderer.domElement);rendererInBattle=true;
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(Math.max(1,battleHost.clientWidth),Math.max(1,battleHost.clientHeight),false);
}
function exitBattleScene(){
 if(rendererInBattle){$('game').appendChild(renderer.domElement);rendererInBattle=false;renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight)}
}
function buildBattleCreatures(){
 clearGroup(battleCreatures);battleWildModel=createCreatureModel(state.wild.name);battleAllyModel=createCreatureModel(state.team[0].name);
 battleWildModel.position.set(-2.15,.22,0);battleWildModel.rotation.y=-.25;battleWildModel.scale.setScalar(.9);
 battleAllyModel.position.set(2.15,.22,0);battleAllyModel.rotation.y=Math.PI+.25;battleAllyModel.scale.setScalar(.9);
 battleCreatures.add(battleWildModel,battleAllyModel);
}

function npc(parent,x,z,name,role,color){const g=new THREE.Group();g.position.set(x,0,z);const body=new THREE.Mesh(new THREE.CapsuleGeometry(.38,.72,4,8),material(color));body.position.y=1.05;g.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.34,14,10),skin);head.position.y=1.83;g.add(head);const marker=new THREE.Mesh(new THREE.OctahedronGeometry(.18),new THREE.MeshStandardMaterial({color:0xf6d17d,emissive:0x72501c}));marker.position.y=2.55;g.add(marker);parent.add(g);npcList.push({group:g,name,role,marker})}
function buildRegion(){const r=regions.find(x=>x.id===state.region);clearGroup(world);clearGroup(actors);npcList=[];monsterMarkers=[];scene.background=new THREE.Color(r.sky);scene.fog=new THREE.Fog(r.sky,38,115);const groundCanvas=document.createElement('canvas');groundCanvas.width=groundCanvas.height=256;const gctx=groundCanvas.getContext('2d');gctx.fillStyle='#'+r.ground.toString(16).padStart(6,'0');gctx.fillRect(0,0,256,256);for(let n=0;n<2200;n++){const shade=Math.random()>.5?255:0;gctx.fillStyle='rgba('+shade+','+shade+','+shade+',0.045)';const s=Math.random()*3+1;gctx.fillRect(Math.random()*256,Math.random()*256,s,s)}const groundTexture=new THREE.CanvasTexture(groundCanvas);groundTexture.wrapS=groundTexture.wrapT=THREE.RepeatWrapping;groundTexture.repeat.set(7,7);groundTexture.colorSpace=THREE.SRGBColorSpace;const groundMaterial=new THREE.MeshStandardMaterial({color:0xffffff,map:groundTexture,roughness:1});groundMesh=new THREE.Mesh(new THREE.PlaneGeometry(190,190),groundMaterial);groundMesh.rotation.x=-Math.PI/2;groundMesh.position.y=-.12;groundMesh.receiveShadow=true;world.add(groundMesh);
const road=new THREE.Mesh(new THREE.PlaneGeometry(9,115),material(r.road));road.rotation.x=-Math.PI/2;road.position.y=.012;world.add(road);const cross=new THREE.Mesh(new THREE.PlaneGeometry(70,8),material(r.road));cross.rotation.x=-Math.PI/2;cross.position.set(0,.014,3);world.add(cross);
 // Warm street lamps and small planted details make the town feel inhabited.
 for(let i=0;i<8;i++){const x=i%2===0?-6.2:6.2,z=-31+Math.floor(i/2)*17;const pole=new THREE.Mesh(new THREE.CylinderGeometry(.075,.11,3.4,8),material(0x53616b));pole.position.set(x,1.7,z);world.add(pole);const arm=new THREE.Mesh(new THREE.BoxGeometry(.65,.09,.09),material(0x53616b));arm.position.set(x+(x<0?.25:-.25),3.32,z);world.add(arm);const lamp=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),new THREE.MeshStandardMaterial({color:0xffe1a0,emissive:0xffc45d,emissiveIntensity:1.4,roughness:.25}));lamp.position.set(x+(x<0?.48:-.48),3.2,z);world.add(lamp)}
 for(let i=0;i<34;i++){const x=(Math.random()-.5)*76,z=(Math.random()-.5)*82;if(Math.abs(x)<7)continue;const tuft=new THREE.Group();for(let k=0;k<3;k++){const blade=new THREE.Mesh(new THREE.ConeGeometry(.07,.45,5),material(state.region==='rubro'?0x9b8b54:0x6e9e62));blade.position.set((k-1)*.12,.2,0);blade.rotation.z=(k-1)*.24;tuft.add(blade)}tuft.position.set(x,0,z);world.add(tuft)}
 for(let i=0;i<18;i++){const x=(Math.random()-.5)*58,z=(Math.random()-.5)*65;if(Math.abs(x)<9)continue;const flower=new THREE.Group();const stem=new THREE.Mesh(new THREE.CylinderGeometry(.025,.035,.34,5),material(0x4b8755));stem.position.y=.17;flower.add(stem);const bloom=new THREE.Mesh(new THREE.SphereGeometry(.12,9,8),material([0xf2d37c,0xd98ea5,0xe9e7d0][i%3]));bloom.position.y=.39;flower.add(bloom);flower.position.set(x,0,z);world.add(flower)}
const palettes=[[0xe6c99a,0x9a6247],[0xd7b986,0x6b7f75],[0xc8d5b0,0x8e674e],[0xe4d0a7,0x6e8e83]];for(let i=0;i<6;i++){const x=(i%2?1:-1)*(8+Math.floor(i/2)*5),z=-10+Math.floor(i/2)*10;const p=palettes[i%4];building(world,x,z,p[0],p[1])}
const treeColor=state.region==='boreal'?0x9db9c3:state.region==='rubro'?0x92734b:state.region==='sombrio'?0x354d4b:0x347b57;
for(let i=0;i<45;i++){let x=(Math.random()-.5)*90,z=(Math.random()-.5)*100;if(Math.abs(x)<10)continue;tree(world,x,z,.75+Math.random()*.75,treeColor)}
for(let i=0;i<9;i++){const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.5+Math.random()*1.2),material(state.region==='cristal'?0x9bd7df:0x89948a));rock.position.set((Math.random()-.5)*60,.3,(Math.random()-.5)*70);rock.scale.y=.65;world.add(rock)}
// Landmark for each region
// Elementos arquitetônicos e naturais exclusivos de cada região
if(state.region==='coral'){
 const sea=new THREE.Mesh(new THREE.PlaneGeometry(150,35),material(0x329eb2,.3));sea.rotation.x=-Math.PI/2;sea.position.set(0,.03,-53);world.add(sea);
 for(let i=0;i<12;i++){const palm=new THREE.Group();palm.position.set((Math.random()-.5)*65,0,(Math.random()-.5)*80);const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.13,.24,4,7),material(0x9b7048));trunk.position.y=2;palm.add(trunk);for(let j=0;j<6;j++){const leaf=new THREE.Mesh(new THREE.ConeGeometry(.22,3,5),material(0x348c62));leaf.position.y=4;leaf.rotation.z=j*Math.PI/3;leaf.rotation.x=1.15;palm.add(leaf)}world.add(palm)}
}
if(state.region==='cristal'||state.region==='boreal'){
 for(let i=0;i<24;i++){const crystal=new THREE.Mesh(new THREE.ConeGeometry(.6+Math.random()*.8,2.5+Math.random()*4,6),material(state.region==='cristal'?0x83d5e6:0xd8e7ed,.28));crystal.position.set((Math.random()-.5)*75,1.3,(Math.random()-.5)*85);crystal.rotation.z=(Math.random()-.5)*.2;world.add(crystal)}
}
if(state.region==='rubro'){
 for(let i=0;i<22;i++){const x=(Math.random()-.5)*75,z=(Math.random()-.5)*85;const cactus=new THREE.Group();const stem=new THREE.Mesh(new THREE.CylinderGeometry(.28,.34,2.7,7),material(0x4e8654));stem.position.y=1.35;cactus.add(stem);for(const side of [-1,1]){const arm=new THREE.Mesh(new THREE.CylinderGeometry(.13,.16,1.2,6),material(0x4e8654));arm.position.set(side*.38,1.25,0);arm.rotation.z=side*-.65;cactus.add(arm)}cactus.position.set(x,0,z);world.add(cactus)}
}
if(state.region==='neon'||state.region==='capital'){
 for(let i=0;i<12;i++){const x=(Math.random()-.5)*75,z=-20-Math.random()*70,h=8+Math.random()*18;const tower=meshBox(world,x,h/2,z,4+Math.random()*3,h,4+Math.random()*3,state.region==='neon'?0x354e69:0xc0b18a);for(let y=2;y<h;y+=3)meshBox(world,x,y,z-2.05,2.5,.22,.08,state.region==='neon'?0x52d7e0:0xf2d28a)}
}
if(state.region==='ilhas'){
 for(let i=0;i<7;i++){const island=new THREE.Mesh(new THREE.DodecahedronGeometry(4+Math.random()*3,1),material(0x789b77));island.position.set((Math.random()-.5)*75,9+Math.random()*8,-15-Math.random()*70);island.scale.y=.45;world.add(island);const top=new THREE.Mesh(new THREE.SphereGeometry(2.4,10,8),material(0x4c936b));top.position.set(island.position.x,island.position.y+1.6,island.position.z);world.add(top)}
}
if(state.region==='sombrio'){
 for(let i=0;i<14;i++){const pillar=new THREE.Mesh(new THREE.CylinderGeometry(.35,.8,4+Math.random()*5,6),new THREE.MeshStandardMaterial({color:0x34394e,emissive:0x171d3b}));pillar.position.set((Math.random()-.5)*75,2,(Math.random()-.5)*85);world.add(pillar);const orb=new THREE.Mesh(new THREE.SphereGeometry(.22,8,8),new THREE.MeshBasicMaterial({color:0x9b82ed}));orb.position.set(pillar.position.x,pillar.position.y+3,pillar.position.z);world.add(orb)}
}
if(state.region==='capital'){
 const castle= new THREE.Group();meshBox(castle,0,4,-36,16,8,8,0xd7c9a4);for(const x of [-7,7]){const tower=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.8,13,8),material(0xd4c29b));tower.position.set(x,6,-36);castle.add(tower);const cap=new THREE.Mesh(new THREE.ConeGeometry(2,3,8),material(0x8d5260));cap.position.set(x,14,-36);castle.add(cap)}world.add(castle)
}
const landmark=new THREE.Mesh(new THREE.TorusKnotGeometry(2.1,.38,90,12),new THREE.MeshStandardMaterial({color:0xf0cb79,metalness:.55,roughness:.28,emissive:0x453015}));landmark.position.set(0,5,-35);world.add(landmark);
npc(world,0,-8,'Luma','guide',0x8d6bb4);npc(world,-12,2,'Bram','healer',0x4b9d83);npc(world,12,-3,'Kael','leader',0xb77b53);
const wildPool=spawnByRegion[state.region]||spawnByRegion.aurora;for(let i=0;i<5;i++){const species=wildPool[i%wildPool.length];const creature=createCreatureModel(species);creature.position.set((Math.random()-.5)*38,.08,-20-Math.random()*42);creature.scale.setScalar(.62+Math.random()*.12);creature.rotation.y=Math.random()*Math.PI*2;world.add(creature);monsterMarkers.push(creature)}
player.position.set(0,0,8);player.rotation.y=0;camera.position.set(0,8,18);camera.lookAt(0,1.25,-4);hud()}
function renderMap(){$('worldMap').innerHTML=regions.map(r=>{const unlocked=state.unlocked.includes(r.id),current=state.region===r.id;return '<button class="region-card '+(current?'current':'')+'" data-region="'+r.id+'" '+(!unlocked?'disabled':'')+'><span class="region-icon">'+r.icon+'</span><span><b>'+r.name+'</b><small>'+r.biome+' · Nv. '+r.level+' '+(unlocked?(current?'· VOCÊ ESTÁ AQUI':'· DESCOBERTO'):'· BLOQUEADO')+'</small></span></button>'}).join('');$('worldMap').querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>{travel(b.dataset.region);hide('mapScreen')})}
function travel(id){if(!state.unlocked.includes(id))return;state.region=id;state.quests.travel=true;buildRegion();save();toast('Você chegou a '+regions.find(r=>r.id===id).name+'!')}
function renderTeam(){$('teamList').innerHTML=state.team.map((m,i)=>'<div class="team-entry"><div class="emoji">'+m.emoji+'</div><div><b>'+m.name+'</b><small>'+m.type+' · Nv. '+m.level+' · '+m.hp+'/'+m.maxHp+' HP · '+m.rarity+'</small></div><button data-active="'+i+'">'+(i===0?'ATIVO':'USAR')+'</button></div>').join('')||'<p>Capture sua primeira criatura para montar a equipe.</p>';$('teamList').querySelectorAll('[data-active]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.active);const [m]=state.team.splice(i,1);state.team.unshift(m);renderTeam();save();toast(m.name+' agora está na linha de frente.')})}
function renderQuests(){const list=[['first','Conheça a pesquisadora Luma','Converse com Luma na praça.'],['capture','Primeira captura','Capture uma criatura selvagem.'],['travel','Pé na estrada','Visite uma segunda região.'],['leader','Desafio do líder','Derrote o líder da região.']];$('questList').innerHTML=list.map(([id,title,desc])=>'<div class="quest-entry '+(state.quests[id]?'done':'')+'">'+(state.quests[id]?'✓ ':'◇ ')+title+'<small>'+desc+(state.quests[id]?' · CONCLUÍDA':' · EM ANDAMENTO')+'</small></div>').join('')}
function interact(){if(!state.started)return;let nearest=null,dist=99;for(const n of npcList){const d=player.position.distanceTo(n.group.position);if(d<dist){dist=d;nearest=n}}if(nearest&&dist<4){if(nearest.role==='guide'){state.quests.first=true;showDialog('Pesquisadora Luma','Bem-vindo, treinador! Explore as rotas, capture criaturas e visite outras cidades. O mapa mostra as regiões que você já descobriu.');}else if(nearest.role==='healer'){state.team.forEach(m=>m.hp=m.maxHp);showDialog('Bram, o cuidador','Sua equipe está totalmente recuperada. Boa jornada!');}else{startBattle('leader');}save();return}showDialog('Explorador','Procure os personagens com um símbolo dourado ou explore a natureza para encontrar criaturas.')}
function showDialog(name,msg){toast(name+': '+msg)}
function chooseWild(){const pool=spawnByRegion[state.region]||spawnByRegion.aurora;let name=pool[Math.floor(Math.random()*pool.length)];if(state.region==='ilhas'&&Math.random()<.06)name='Lunara';if(state.region==='capital'&&Math.random()<.08)name='Aetherion';return fresh(name,Math.max(1,regions.find(r=>r.id===state.region).level+Math.floor(Math.random()*3)))}
function startBattle(mode='wild'){if(!state.started||!state.team.length||!ui.battle.classList.contains('hidden'))return;state.battleMode=mode;state.wild=mode==='leader'?fresh(['Flarehorn','Crystag','Nocturn','Aetherion'][Math.min(3,Math.floor(state.level/8))],state.level+2):chooseWild();state.enemyTurn=false;$('battleKind').textContent=mode==='leader'?'DESAFIO DO LÍDER':'CRIATURA SELVAGEM';renderBattle();show('battleScreen');enterBattleScene()}
function renderBattle(){const w=state.wild,a=state.team[0];buildBattleCreatures();$('wildArt').textContent='';$('wildName').textContent=w.name.toUpperCase();$('wildType').textContent=w.type+' · Nv. '+w.level;$('allyArt').textContent='';$('allyName').textContent=a.name.toUpperCase();$('allyType').textContent=a.type+' · Nv. '+a.level;$('wildHp').style.width=Math.max(0,w.hp/w.maxHp*100)+'%';$('allyHp').style.width=Math.max(0,a.hp/a.maxHp*100)+'%';$('captureBtn').disabled=state.battleMode!=='wild'||state.orbs<=0}
function effectiveness(a,b){const strong={FOGO:'NATUREZA',ÁGUA:'FOGO',NATUREZA:'ÁGUA',ELÉTRICO:'ÁGUA',GELO:'AR',TERRA:'ELÉTRICO',AR:'NATUREZA'};if(strong[a]===b)return 1.5;if(strong[b]===a)return .7;return 1}
function finishBattle(msg,win){$('battleLog').textContent=msg;if(win){const m=state.team[0];state.coins+=35;state.xp+=30;m.xp=(m.xp||0)+30;if(state.battleMode==='leader'){state.quests.leader=true;const next=regions.find(r=>!state.unlocked.includes(r.id));if(next){state.unlocked.push(next.id);toast('Insígnia conquistada! Nova região liberada: '+next.name)}}if(state.xp>=100){state.xp-=100;state.level++;m.level++;m.maxHp+=7;m.hp=m.maxHp;m.atk+=3;toast(m.name+' subiu de nível!')}const ev=dex[m.name]?.evolve;if(ev&&m.level>=dex[m.name].at){const old=m.name;Object.assign(m,fresh(ev,m.level));toast(old+' evoluiu para '+ev+'!')}hud();save()}setTimeout(()=>{hide('battleScreen');state.wild=null;state.enemyTurn=false;exitBattleScene()},1700)}
function enemyAttack(){const a=state.team[0],w=state.wild;if(!a||!w)return;const dmg=Math.max(2,Math.floor(w.atk*effectiveness(w.type,a.type)*(.65+Math.random()*.35)));a.hp=Math.max(0,a.hp-dmg);renderBattle();if(a.hp<=0){const next=state.team.findIndex((m,i)=>i>0&&m.hp>0);if(next>0){const [m]=state.team.splice(next,1);state.team.unshift(m);$('battleLog').textContent=a.name+' ficou sem energia! '+m.name+' entrou na batalha.';renderBattle()}else finishBattle('Sua equipe precisa se recuperar. Volte ao cuidador Bram.',false)}else $('battleLog').textContent=w.name+' contra-atacou e causou '+dmg+' de dano.'}
$('attackBtn').onclick=()=>{if(state.enemyTurn||!state.wild)return;const a=state.team[0],w=state.wild;const mult=effectiveness(a.type,w.type),dmg=Math.max(2,Math.floor(a.atk*mult*(.75+Math.random()*.5)));w.hp=Math.max(0,w.hp-dmg);renderBattle();if(w.hp<=0){finishBattle(w.name+' foi derrotado! Você ganhou moedas e experiência.',true);return}state.enemyTurn=true;$('battleLog').textContent='Seu ataque causou '+dmg+' de dano'+(mult>1?' — super efetivo!':mult<1?' — pouco efetivo.':'!');setTimeout(()=>{enemyAttack();state.enemyTurn=false},750)};
$('captureBtn').onclick=()=>{if(state.enemyTurn||state.battleMode!=='wild'||state.orbs<=0)return;const w=state.wild;state.orbs--;if(w.hp<=w.maxHp*.55&&Math.random()<.78){if(state.team.length<6){state.team.push({...w,hp:Math.max(1,w.hp)});state.quests.capture=true;finishBattle(w.name+' foi capturado e entrou para sua equipe!',true)}else{$('battleLog').textContent='Sua equipe está cheia!';state.orbs++;}}else{$('battleLog').textContent='A captura falhou! Tente enfraquecer mais a criatura.';state.enemyTurn=true;setTimeout(()=>{enemyAttack();state.enemyTurn=false},700)}hud();save()};
$('switchBtn').onclick=()=>{if(state.enemyTurn)return;const i=state.team.findIndex((m,j)=>j>0&&m.hp>0);if(i<0){$('battleLog').textContent='Nenhum outro companheiro pode lutar.';return}const [m]=state.team.splice(i,1);state.team.unshift(m);renderBattle();$('battleLog').textContent=m.name+' entrou na batalha.';state.enemyTurn=true;setTimeout(()=>{enemyAttack();state.enemyTurn=false},700)};
$('runBtn').onclick=()=>{if(state.battleMode==='leader'){$('battleLog').textContent='O desafio do líder precisa ser concluído!';return}hide('battleScreen');state.wild=null;exitBattleScene()};$('closeBattle').onclick=()=>{if(state.battleMode!=='leader'){hide('battleScreen');state.wild=null;exitBattleScene()}};
window.addEventListener('keydown',e=>{state.keys[e.code]=true;if(e.code==='KeyE')interact();if(e.code==='Space'&&state.started&&onGround){vertical=8.5;onGround=false}});window.addEventListener('keyup',e=>state.keys[e.code]=false);
$('mobileInteract').onclick=interact;$('mobileJump').addEventListener('pointerdown',e=>{e.preventDefault();if(onGround){vertical=8.5;onGround=false}});$('mobileRun').addEventListener('pointerdown',e=>{e.preventDefault();state.keys.ShiftLeft=true});['pointerup','pointerleave','pointercancel'].forEach(ev=>$('mobileRun').addEventListener(ev,()=>state.keys.ShiftLeft=false));
const joy=$('joystick'),stick=$('stick');let joyId=null;joy.addEventListener('pointerdown',e=>{joyId=e.pointerId;joy.setPointerCapture(joyId);moveJoy(e)});joy.addEventListener('pointermove',e=>{if(e.pointerId===joyId)moveJoy(e)});function moveJoy(e){const r=joy.getBoundingClientRect();let dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2,l=Math.hypot(dx,dy),max=31;if(l>max){dx=dx/l*max;dy=dy/l*max}stick.style.transform='translate('+dx+'px,'+dy+'px)';state.mobile.x=dx/max;state.mobile.z=dy/max}function endJoy(){joyId=null;state.mobile.x=state.mobile.z=0;stick.style.transform='translate(0,0)'}joy.addEventListener('pointerup',endJoy);joy.addEventListener('pointercancel',endJoy);
function update(dt){if(!state.started||!ui.battle.classList.contains('hidden'))return;let x=(state.keys.KeyD?1:0)-(state.keys.KeyA?1:0)+state.mobile.x,z=(state.keys.KeyS?1:0)-(state.keys.KeyW?1:0)+state.mobile.z,l=Math.hypot(x,z);if(l>1){x/=l;z/=l}const moving=l>.05,running=state.keys.ShiftLeft||state.keys.ShiftRight,speed=running?10:6.2;if(moving){player.position.x+=x*speed*dt;player.position.z+=z*speed*dt;player.position.x=THREE.MathUtils.clamp(player.position.x,-39,39);player.position.z=THREE.MathUtils.clamp(player.position.z,-48,25);player.rotation.y=Math.atan2(x,z);walk+=dt*(running?15:10);player.userData.legs[0].rotation.x=Math.sin(walk)*.65;player.userData.legs[1].rotation.x=-Math.sin(walk)*.65;player.userData.arms[0].rotation.x=-Math.sin(walk)*.5;player.userData.arms[1].rotation.x=Math.sin(walk)*.5;state.encounter+=dt}else{player.userData.legs.forEach(o=>o.rotation.x=0);player.userData.arms.forEach(o=>o.rotation.x=0)}vertical-=22*dt;player.position.y+=vertical*dt;if(player.position.y<=0){player.position.y=0;vertical=0;onGround=true}
if(state.encounter>10&&Math.random()<.022){state.encounter=0;startBattle('wild')}
for(const n of npcList)n.marker.rotation.y+=dt*1.5;const clock=nowClock+=dt;for(let i=0;i<monsterMarkers.length;i++){const m=monsterMarkers[i],u=m.userData;m.position.y=.08+Math.sin(clock*2.1+(u.phase||i))*0.11;m.rotation.y+=dt*.35;if(u.tail)u.tail.rotation.x=Math.sin(clock*2.4+i)*.22;if(u.wings)u.wings.forEach((w,j)=>w.rotation.z=(j===0?-1:1)*(.35+Math.sin(clock*5+i)*.18));}if(battleWildModel&&battleAllyModel){for(const [i,m] of [battleWildModel,battleAllyModel].entries()){m.position.y=.22+Math.sin(clock*2.6+i)*.09;m.rotation.y+=(i===0?1:-1)*dt*.12;const u=m.userData;if(u.tail)u.tail.rotation.x=Math.sin(clock*3+i)*.18;if(u.wings)u.wings.forEach((w,j)=>w.rotation.z=(j===0?-1:1)*(.4+Math.sin(clock*5+i)*.2));}}
const desired=new THREE.Vector3(player.position.x,7.5,player.position.z+10.5);camera.position.lerp(desired,1-Math.pow(.001,dt));camera.lookAt(player.position.x,player.position.y+1.7,player.position.z-1)}
let last=performance.now(),nowClock=0;renderer.setAnimationLoop(now=>{const dt=Math.min((now-last)/1000,.04);last=now;if(rendererInBattle){nowClock+=dt;for(const [i,m] of [battleWildModel,battleAllyModel].entries()){if(!m)continue;m.position.y=.22+Math.sin(nowClock*2.6+i)*.09;m.rotation.y+=(i===0?1:-1)*dt*.12;const u=m.userData;if(u.tail)u.tail.rotation.x=Math.sin(nowClock*3+i)*.18;if(u.wings)u.wings.forEach((w,j)=>w.rotation.z=(j===0?-1:1)*(.4+Math.sin(nowClock*5+i)*.2))}battleCamera.aspect=Math.max(1,battleHost.clientWidth)/Math.max(1,battleHost.clientHeight);battleCamera.updateProjectionMatrix();renderer.render(battleScene,battleCamera)}else{update(dt,now);renderer.render(scene,camera)}});
function resize(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();if(rendererInBattle&&battleHost){renderer.setSize(Math.max(1,battleHost.clientWidth),Math.max(1,battleHost.clientHeight),false)}else{renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7))}battleCamera.aspect=innerWidth/innerHeight;battleCamera.updateProjectionMatrix()}addEventListener('resize',resize);
if('ontouchstart'in window){$('mobileControls').classList.remove('hidden');$('mobileControls').style.display='block'}
buildRegion();if(state.chosen){state.started=false;hud()}
