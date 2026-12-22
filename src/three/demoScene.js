import * as THREE from 'three';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function demoScene(box, kind) {
let frame;
const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));box.appendChild(r.domElement);
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,50);cam.position.z=7;
 sc.add(new THREE.AmbientLight(0xffffff,.6));const l=new THREE.DirectionalLight(0xffffff,.7);l.position.set(2,3,4);sc.add(l);
 const g=new THREE.Group();sc.add(g);
 r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
 l.position.set(-3,4,5);l.intensity=.75;l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.radius=4;
 const rim=new THREE.PointLight(0x6fb7ff,.8,20);rim.position.set(4,-1,3);sc.add(rim);
 const std=(c,me,ro)=>new THREE.MeshStandardMaterial({color:c,metalness:me,roughness:ro,side:THREE.DoubleSide});
 const add=(geo,m,x=0,y=0,z=0,p=g)=>{const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
 const solid=(pts,d,hole)=>{const sh=new THREE.Shape(pts.map(v=>new THREE.Vector2(v[0],v[1])));
  if(hole){const h=new THREE.Path();h.absarc(0,0,hole,0,Math.PI*2,true);sh.holes.push(h)}
  return new THREE.ExtrudeGeometry(sh,{depth:d,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:3,curveSegments:32})};
 let tick;
 if(kind==='machine'){
  const gear=(rad,n,m,x,y)=>{const pts=[];for(let i=0;i<n;i++)[[0,0],[.2,.24],[.45,.24],[.65,0]].forEach(v=>{const q=(i+v[0])/n*Math.PI*2;pts.push([Math.cos(q)*(rad+v[1]),Math.sin(q)*(rad+v[1])])});
   const w=add(solid(pts,.4,rad*.55),m,x,y,-.2);
   for(let i=0;i<3;i++)add(new THREE.BoxGeometry(rad*1.2,.14,.18),m,0,0,.2,w).rotation.z=i*Math.PI/3;
   add(new THREE.CylinderGeometry(.22,.22,.6,32),std(0x8d93a8,.6,.3),0,0,.2,w).rotation.x=Math.PI/2;return w};
  const big=gear(1.2,16,std(0xc9a45c,.65,.32),-.75,-.1),small=gear(.75,10,std(0xaab4c8,.65,.28),1.5,.45);
  tick=t=>{big.rotation.z=t*.5;small.rotation.z=-t*.8+.15}
 }else{
  const paper=std(0xf1eadc,0,.85),flap=std(0xe6dcc8,0,.85);
  add(new THREE.BoxGeometry(3.6,2.3,.06),flap,0,-.3,-.12);
  const cv=document.createElement('canvas');cv.width=512;cv.height=320;const c=cv.getContext('2d');
  c.fillStyle='#fff';c.fillRect(0,0,512,320);c.fillStyle='#222';c.font='bold 30px sans-serif';
  c.fillText('Subject: Verify your account',30,55);c.font='24px sans-serif';c.fillText('From: support@examp1e.com',30,95);
  c.fillStyle='#bbb';for(let i=0;i<4;i++)c.fillRect(30,125+i*30,430-i*40,9);
  add(new THREE.PlaneGeometry(3.2,2),new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv),roughness:.9}),0,.35,-.05);
  add(solid([[-1.8,-1.45],[-1.8,.85],[0,-.45]],.03),paper);add(solid([[1.8,-1.45],[0,-.45],[1.8,.85]],.03),paper);
  add(solid([[-1.8,-1.45],[1.8,-1.45],[0,-.15]],.03),std(0xf7f1e5,0,.8),0,0,.05);
  const glow=new THREE.MeshBasicMaterial({color:0xff4d7d});
  const beam=add(new THREE.CylinderGeometry(.018,.018,4,12),glow,0,0,.3);beam.rotation.z=Math.PI/2;beam.castShadow=false;
  const light=new THREE.PointLight(0xff4d7d,1.2,2.5);g.add(light);
  tick=t=>{beam.position.y=Math.sin(t*1.3)*1.25;light.position.set(0,beam.position.y,.5)}
 }
 const size=()=>{r.setSize(box.clientWidth,box.clientHeight);cam.aspect=box.clientWidth/box.clientHeight;cam.updateProjectionMatrix()};
 addEventListener('resize',size);size();
 let down=false,x=0,turn=0;
 box.onpointerdown=e=>{down=true;x=e.clientX;box.setPointerCapture(e.pointerId)};
 box.onpointermove=e=>{if(down){turn+=(e.clientX-x)*.01;x=e.clientX}};
 box.onpointerup=box.onpointercancel=()=>down=false;
 (function run(ms=0){const t=still?0:ms/1000;tick(t);g.rotation.y=turn+Math.sin(t*.5)*.45;r.render(sc,cam);frame=requestAnimationFrame(run)})();
return () => { cancelAnimationFrame(frame); removeEventListener('resize', size); r.dispose(); r.forceContextLoss(); r.domElement.remove(); };
}
