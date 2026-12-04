import * as THREE from 'three';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const capture=location.search.includes('capture');
const reduced=!capture&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(capture)document.documentElement.classList.add('capture');

/* ---------- content ---------- */
const EVENTS=[
 ['HackCore','24-hour hackathon. Teams of 2–4 build a working prototype from a theme revealed at kickoff.','Day 1 · 11:00','₹50,000','#4df3ff'],
 ['RoboWars','Combat robots in a caged arena. Knockout rounds, 15 kg class.','Day 2 · 10:00','₹30,000','#ff5d73'],
 ['AI Arena','Train a model on a surprise dataset and climb the live leaderboard.','Day 1 · 14:00','₹25,000','#a78bff'],
 ['Drone Race','FPV drones through a neon gate course against the clock.','Day 2 · 13:00','₹20,000','#7dff9b'],
 ['Design Jam','Redesign a real product flow in three hours and defend it to the jury.','Day 1 · 16:00','₹15,000','#ffb44d'],
 ['Capture the Flag','Web, crypto and forensics challenges in a sandboxed security contest.','Day 2 · 09:30','₹20,000','#ff7be0']];
const DAYS=[[['09:00','Opening ceremony and keynote'],['11:00','HackCore kickoff'],['14:00','AI Arena'],['16:00','Design Jam'],['20:00','Night showcase']],
 [['09:30','Capture the Flag'],['10:00','RoboWars knockouts'],['11:00','HackCore demos'],['13:00','Drone Race'],['17:00','Awards and closing']]];

let selected=0;
EVENTS.forEach((e,i)=>{const b=document.createElement('button');b.textContent=e[0];b.onclick=()=>select(i);$('#tabs').append(b)});
$('#sel').innerHTML='<option value="">Choose an event</option>'+EVENTS.map(e=>`<option>${e[0]}</option>`).join('');
function select(i){selected=i;const e=EVENTS[i];
 $('#card').innerHTML=`<h3>${e[0]}</h3><p>${e[1]}</p><div class="meta"><span>${e[2]}</span><span>Prize ${e[3]}</span></div><div class="row"><button id="pick">Register for this</button></div>`;
 $('#card').style.borderColor=e[4];
 $$('#tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',i==j));
 $('#pick').onclick=()=>{$('#sel').value=e[0];$('#register').scrollIntoView()}}
select(0);
function day(d){$('#list').innerHTML=DAYS[d].map((r,i)=>`<li style="animation-delay:${i*.08}s"><time>${r[0]}</time><span>${r[1]}</span></li>`).join('');
 $$('[data-day]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.day==d))}
$$('[data-day]').forEach(b=>b.onclick=()=>{day(+b.dataset.day);burst(.5)});day(0);
const card=$('#card');
card.onpointermove=e=>{const r=card.getBoundingClientRect();card.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*12}deg) rotateX(${-((e.clientY-r.top)/r.height-.5)*12}deg)`};
card.onpointerleave=()=>card.style.transform='';
function tick(){let s=Math.max(0,(new Date('2027-02-12T09:00:00+05:30')-Date.now())/1000|0);
 $('#count').innerHTML=[['DAYS',s/86400|0],['HRS',s/3600%24|0],['MIN',s/60%60|0],['SEC',s%60]].map(([l,v])=>`<div><b>${String(v).padStart(2,'0')}</b><span>${l}</span></div>`).join('')}
tick();setInterval(tick,1000);
$('#form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),n=f.get('name').trim();if(!n){$('#msg').textContent='Please enter your name.';return}
 $('#msg').textContent=`Demo complete: ${n.split(' ')[0]}, your pass for ${f.get('event')} is ready.`;burst(1.6);e.target.reset()};

const secs=$$('section'),links=$$('nav a');
function reveal(){const h=innerHeight;secs.forEach(s=>{const r=s.getBoundingClientRect(),on=r.top<h*.6&&r.bottom>h*.4;
 if(on){if(!s.classList.contains('in')){s.classList.add('in');s.querySelectorAll('[data-n]').forEach(count)}links.forEach(a=>a.classList.toggle('on',a.hash=='#'+s.id))}})}
function count(el){const n=+el.dataset.n;if(capture){el.textContent=n;return}let t0=performance.now();(function f(t){const k=Math.min(1,(t-t0)/900);el.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(f)})(t0)}
addEventListener('scroll',reveal,{passive:true});reveal();

/* ---------- 3D ---------- */
let burst=()=>{};
try{init()}catch(err){console.warn('WebGL unavailable',err);$('#gl').remove();$('.sr').textContent='TECHFEST 2027'}
function init(){
const renderer=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));
const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x04050d,.018);scene.background=new THREE.Color(0x04050d);
const cam=new THREE.PerspectiveCamera(50,1,.1,200);cam.position.z=30;
const small=innerWidth<760,N=small?5000:11000;
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647,TAU=Math.PI*2;
const make=fn=>{const a=new Float32Array(N*3);for(let i=0;i<N;i++){const p=fn(i,i/N);a.set(p,i*3)}return a};
const j=s=>(R()-.5)*s;
function textShape(){const c=document.createElement('canvas');c.width=900;c.height=180;const x=c.getContext('2d');x.font='900 130px Arial,Helvetica,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.fillText('TECHFEST',450,95,870);
 const d=x.getImageData(0,0,900,180).data,pts=[];for(let y=0;y<180;y+=2)for(let u=0;u<900;u+=2)if(d[(y*900+u)*4+3]>128)pts.push([u,y]);
 return make(i=>{if(i%12==0)return[j(90),j(50),j(40)-10];const p=pts[R()*pts.length|0];return[(p[0]-450)/30+j(.1),-(p[1]-90)/30+j(.1),j(1)]})}
const sphere=make(i=>{const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),a=i*2.39996,s=i%7==0?11+j(.3):7.5+j(.5);return[Math.cos(a)*r*s,y*s,Math.sin(a)*r*s]});
const field=make(()=>{const a=R()*TAU,r=14+R()*22;return[Math.cos(a)*r,j(30),Math.sin(a)*r-12]});
const helix=make((i,t)=>{const y=(t-.5)*28,a=y*.65;if(i%5==0){const k=(Math.round(y*1.4)/1.4),b=k*.65,m=R()*2-1;return[Math.cos(b)*4.5*m,k,Math.sin(b)*4.5*m]}const o=i%2?Math.PI:0;return[Math.cos(a+o)*4.5+j(.6),y,Math.sin(a+o)*4.5+j(.6)]});
const knot=make(()=>{const t=R()*TAU,r=Math.cos(3*t)+2.2;return[r*Math.cos(2*t)*2.7+j(1.3),r*Math.sin(2*t)*2.7+j(1.3),-Math.sin(3*t)*3.4+j(1.3)]});
const cube=make(i=>{const f=i%3,p=[0,0,0],g=()=>(Math.round(R()*8)/8-.5)*11;p[f]=(R()-.5)*11;p[(f+1)%3]=g();p[(f+2)%3]=g();return p});
const galaxy=make(()=>{const r=Math.pow(R(),.7)*11,a=(R()*3|0)*TAU/3+r*.55+j(.5);return[Math.cos(a)*r,j(1.6*(1-r/13)),Math.sin(a)*r]});
const portal=make(i=>{const a=R()*TAU,d=i%4==0?R()*60:R()*3,r=10+j(1)+d*.08;return[Math.cos(a+d*.1)*r,Math.sin(a+d*.1)*r,-d]});
const SHAPES={text:textShape(),sphere,field,helix,knot,cube,galaxy,portal};
// per section: shape, x offset, y offset, tilt, colour, spin
const STAGE=[['text',0,4,0,'#4df3ff',0],['sphere',6,0,.2,'#6c8cff',.18],['field',-5,0,0,'#a78bff',.04],['helix',7,0,.25,'#7dff9b',.5],['knot',-6,0,.3,'#ff8a5d',.25],['portal',0,0,0,'#4df3ff',0]];

const pos=SHAPES.text.slice(),vel=new Float32Array(N*3),rand=new Float32Array(N);
for(let i=0;i<N;i++){rand[i]=R();if(!capture&&!reduced){pos[i*3]+=j(60);pos[i*3+1]+=j(60);pos[i*3+2]+=j(60)}}
if(capture)for(let i=0;i<N*3;i++)pos[i]+=j(55);
const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('r',new THREE.BufferAttribute(rand,1));
const uni={c:{value:new THREE.Color('#4df3ff')},s:{value:1},t:{value:0}};
const mat=new THREE.ShaderMaterial({uniforms:uni,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
 vertexShader:`attribute float r;uniform float s,t;varying float v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=(1.4+r*2.6)*s*30./-m.z;v=(.55+.45*sin(t*2.+r*60.))*smoothstep(90.,15.,-m.z);}`,
 fragmentShader:`uniform vec3 c;varying float v;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(c,vec3(1.),smoothstep(.25,0.,d)*.6),smoothstep(.5,0.,d)*v);}`});
const cloud=new THREE.Points(geo,mat);cloud.frustumCulled=false;scene.add(cloud);

// stars
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(2400).map(()=>j(140)),3));
const stars=new THREE.Points(sg,new THREE.PointsMaterial({size:.12,color:0x8894c8,transparent:true,opacity:.7}));scene.add(stars);
// floor grid
const grid=new THREE.GridHelper(160,60,0x25306a,0x141a3d);grid.position.y=-13;scene.add(grid);

// hero core + event crystals
const wire=(g,c,o)=>new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:o}));
const core=new THREE.Group();[[2,.9],[3,.35],[4.2,.15]].forEach(([r,o])=>core.add(wire(new THREE.IcosahedronGeometry(r,0),0x4df3ff,o)));scene.add(core);
scene.add(new THREE.HemisphereLight(0xffffff,0x101030,1.6));const dl=new THREE.DirectionalLight(0xffffff,2.5);dl.position.set(5,8,10);scene.add(dl);
const shapes=[new THREE.OctahedronGeometry(1.25),new THREE.BoxGeometry(1.7,1.7,1.7),new THREE.IcosahedronGeometry(1.2),new THREE.TorusGeometry(1,.38,10,24),new THREE.DodecahedronGeometry(1.2),new THREE.TetrahedronGeometry(1.55)];
const ring=new THREE.Group();scene.add(ring);
const crystals=EVENTS.map((e,i)=>{const m=new THREE.Mesh(shapes[i],new THREE.MeshStandardMaterial({color:e[4],emissive:e[4],emissiveIntensity:.2,metalness:.5,roughness:.3,flatShading:true,transparent:true}));
 m.add(wire(shapes[i],0xffffff,.5));m.userData.i=i;ring.add(m);return m});

// input
const ptr=new THREE.Vector2(9,9),ray=new THREE.Raycaster(),mouse=new THREE.Vector3();
let drag=null,rx=0,ry=0,vx=0,vy=0,hover=null,form='knot',power=0,origin=new THREE.Vector3();
const setPtr=e=>ptr.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);
const ui=e=>e.target.closest&&e.target.closest('a,button,input,select,.card,nav');
addEventListener('pointermove',e=>{setPtr(e);if(drag){vy+=(e.clientX-drag[0])*.0006;vx+=(e.clientY-drag[1])*.0004;drag=[e.clientX,e.clientY,drag[2],drag[3]]}});
addEventListener('pointerdown',e=>{if(ui(e))return;setPtr(e);drag=[e.clientX,e.clientY,e.clientX,e.clientY]});
addEventListener('pointerup',e=>{if(!drag)return;const click=Math.hypot(e.clientX-drag[2],e.clientY-drag[3])<6;drag=null;if(!click||ui(e))return;
 setPtr(e);ray.setFromCamera(ptr,cam);const h=ring.visible&&ray.intersectObjects(crystals,false)[0];if(h){select(h.object.userData.i);burst(.35)}else burst(1)});
addEventListener('pointercancel',()=>drag=null);
document.addEventListener('pointerleave',()=>ptr.set(9,9));
burst=(p=1)=>{power=p;origin.copy(mouse)};
$$('[data-f]').forEach(b=>b.onclick=()=>{form=b.dataset.f;$$('[data-f]').forEach(c=>c.setAttribute('aria-pressed',c==b));burst(.4)});
$('#boom').onclick=()=>{origin.set(cloud.position.x,0,0);power=1.6};

let W,H,narrow;
function resize(){W=innerWidth;H=innerHeight;narrow=W<760;renderer.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
addEventListener('resize',resize);resize();

const col=new THREE.Color(),col2=new THREE.Color(),local=new THREE.Vector3(),inv=new THREE.Matrix4();
const lerp=THREE.MathUtils.lerp,clamp=THREE.MathUtils.clamp,smooth=t=>t*t*(3-2*t);
let time=0,sp=0,spin=0,last=-1;
function frame(dt){
 time+=dt;const k=n=>1-Math.exp(-n*dt);
 // scroll position measured in sections
 const mid=scrollY+H/2;let a=0;while(a<secs.length-1&&mid>secs[a+1].offsetTop+secs[a+1].offsetHeight/2)a++;
 const c0=secs[a].offsetTop+secs[a].offsetHeight/2,n=secs[a+1],target=n?a+clamp((mid-c0)/(n.offsetTop+n.offsetHeight/2-c0),0,1):a;
 sp=lerp(sp,target,capture?1:k(8));
 const i=Math.min(Math.floor(sp),STAGE.length-2),f=smooth(clamp((sp-i-.2)/.6,0,1)),A=STAGE[i],B=STAGE[i+1];
 const near=Math.round(sp);if(near!==last){last=near;document.documentElement.style.setProperty('--a',STAGE[near][4])}
 const name=s=>s[0]=='knot'?form:s[0],S=SHAPES[name(A)],T=SHAPES[name(B)];
 // fit the wordmark to the viewport
 const fit=Math.min(1,cam.aspect/1.35),sc=s=>s[0]=='text'?fit:narrow?.7:1;
 const scale=lerp(sc(A),sc(B),f);cloud.scale.setScalar(scale);
 cloud.position.set(narrow?0:lerp(A[1],B[1],f),lerp(A[2],B[2],f)+(narrow&&near>0&&near<5?4:0),0);
 spin+=dt*lerp(A[5],B[5],f)*(reduced?0:1);
 if(!drag){rx*=1-k(.6);}rx=clamp(rx+vx,-1,1);ry+=vy;vx*=1-k(7);vy*=1-k(7);
 const still=near==0||near==5;if(still&&!drag)ry=lerp(ry,Math.round(ry/TAU)*TAU,k(2));
 const turn=near==0||near==5?0:spin;if(still)spin=lerp(spin,Math.round(spin/TAU)*TAU,k(3));
 cloud.rotation.set(lerp(A[3],B[3],f)+rx,turn+ry+(still&&ptr.x<2?ptr.x*.12:0),near==5?time*.08:0);
 col.set(A[4]);col2.set(B[4]);uni.c.value.copy(col).lerp(col2,f);uni.t.value=time;uni.s.value=H/800*(narrow?1.25:1)*renderer.getPixelRatio();
 // pointer on the z=0 plane
 ray.setFromCamera(ptr,cam);const d=-cam.position.z/ray.ray.direction.z;ray.ray.at(d,mouse);
 cloud.updateMatrixWorld();inv.copy(cloud.matrixWorld).invert();local.copy(mouse).applyMatrix4(inv);
 const bo=origin.clone().applyMatrix4(inv),warp=Math.sin(f*Math.PI),damp=Math.pow(.86,dt*60),st=Math.min(dt*60,2.5);
 for(let p=0;p<N;p++){const q=p*3,r=rand[p];
  for(let c=0;c<3;c++){let g=lerp(S[q+c],T[q+c],f)+Math.sin(r*80+c*2+f*6)*warp*4*r;if(!reduced)g+=Math.sin(time*(.6+r)+r*40+c*2)*.07;
   vel[q+c]+=(g-pos[q+c])*(.012+r*.018)*st}
  let dx=pos[q]-local.x,dy=pos[q+1]-local.y,dist=dx*dx+dy*dy;
  if(ptr.x<2&&dist<7){const m=(7-dist)*.016*st;vel[q]+=dx*m;vel[q+1]+=dy*m;vel[q+2]+=(r-.5)*m*3}
  if(power){const ex=pos[q]-bo.x,ey=pos[q+1]-bo.y,ez=pos[q+2]-bo.z,l=Math.hypot(ex,ey,ez)+.5,m=power*(.4+r)*5/(1+l*.18)/l;vel[q]+=ex*m;vel[q+1]+=ey*m;vel[q+2]+=ez*m}
  for(let c=0;c<3;c++){vel[q+c]*=damp;pos[q+c]+=vel[q+c]*st}}
 power=0;geo.attributes.position.needsUpdate=true;
 // hero core
 const hv=clamp(1-sp*1.6,0,1);core.visible=hv>0;core.position.set(0,4,-9);core.scale.setScalar((.5+hv*.9)*Math.max(.6,fit));
 core.children.forEach((m,q)=>{m.rotation.x=time*(.15+q*.07)*(q%2?-1:1);m.rotation.y=time*.2+q;m.material.opacity=[.6,.3,.15][q]*hv});
 // event crystals
 const ev=clamp(1-Math.abs(sp-2)*1.5,0,1);ring.visible=ev>.01;
 ring.position.set(narrow?0:-5.5,narrow?7:0,2);ring.scale.setScalar((narrow?.48:Math.min(1,cam.aspect/1.7))*(.3+.7*ev));
 const hit=ring.visible&&ptr.x<2?ray.intersectObjects(crystals,false)[0]:null;hover=hit?hit.object:null;
 document.body.style.cursor=drag?'grabbing':hover?'pointer':'';
 crystals.forEach((m,q)=>{const an=q/6*TAU+time*.12+ry,on=q==selected,sz=on?1.5:m==hover?1.3:.9;
  m.position.set(Math.cos(an)*7,Math.sin(an)*5.6+Math.sin(time+q)*.25,Math.sin(an*2)*1.2);
  m.rotation.x+=dt*(on?1.2:.4);m.rotation.y+=dt*(on?1.5:.5);m.scale.setScalar(lerp(m.scale.x,sz,k(9)));
  m.material.emissiveIntensity=on?.7:m==hover?.5:.15;m.material.opacity=ev});
 // camera + world
 cam.position.x=lerp(cam.position.x,ptr.x<2&&!reduced?ptr.x*1.5:0,k(3));cam.position.y=lerp(cam.position.y,ptr.y<2&&!reduced?ptr.y:0,k(3));
 cam.position.z=30-warp*5-clamp(sp-4,0,1)*6;cam.lookAt(0,0,0);
 stars.rotation.y=time*.008+sp*.18;stars.position.y=sp*3;grid.position.z=(sp*14+time*.8)%(160/60);
 $('#bar').style.transform=`scaleX(${scrollY/(document.body.scrollHeight-H)||0})`;
 renderer.render(scene,cam);
}
window.__step=(dt,draw=true)=>{reveal();frame(dt)};
if(!capture){let p=performance.now();renderer.setAnimationLoop(t=>{frame(clamp((t-p)/1000,0,.05));p=t})}
}
