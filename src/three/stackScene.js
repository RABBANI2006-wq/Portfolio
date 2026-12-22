import * as THREE from 'three';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function stackScene(box, data, onPick, getPicked) {
let frame;
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
box.appendChild(renderer.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(40,1,.1,100);
cam.position.set(0,4,11);cam.lookAt(0,0,0);
scene.add(new THREE.AmbientLight(0xffffff,.65));
const sun=new THREE.DirectionalLight(0xffffff,.6);sun.position.set(3,6,5);scene.add(sun);
const stack=new THREE.Group();scene.add(stack);
const slabs=data.map((d,i)=>{
 const g=new THREE.BoxGeometry(3.6,.45,3.6);
 const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:d[2],transparent:true}));
 m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:0xffffff})));
 m.position.y=1.8-i*1.2;stack.add(m);return m});
const pts=[];for(let i=0;i<600;i++)pts.push((Math.random()-.5)*16);
const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));
const dots=new THREE.Points(pg,new THREE.PointsMaterial({color:0xb9bde8,size:.05}));scene.add(dots);
function size(){const w=box.clientWidth,h=box.clientHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.position.z=w<420?13:11;cam.updateProjectionMatrix()}
addEventListener('resize',size);size();
let down=false,x=0,moved=0,spin=.7;
const ray=new THREE.Raycaster(),mouse=new THREE.Vector2(),el=renderer.domElement;
el.onpointerdown=e=>{down=true;x=e.clientX;moved=0;el.setPointerCapture(e.pointerId)};
el.onpointermove=e=>{if(!down)return;const dx=e.clientX-x;spin+=dx*.01;moved+=Math.abs(dx);x=e.clientX};
el.onpointercancel=()=>down=false;
el.onpointerup=e=>{down=false;if(moved>6)return;const r=el.getBoundingClientRect();
 mouse.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(mouse,cam);
 const hit=ray.intersectObjects(slabs)[0];if(hit)onPick(slabs.indexOf(hit.object))};
(function loop(){
 if(!down&&!still){spin+=.003;dots.rotation.y+=.0006}
 stack.rotation.y=spin;
 slabs.forEach((s,i)=>{const t=i===getPicked()?1.18:1;s.scale.x+=(t-s.scale.x)*.12;s.scale.z=s.scale.x;s.material.opacity=getPicked()<0||i===getPicked()?1:.4});
 renderer.render(scene,cam);frame=requestAnimationFrame(loop)})();
return () => { cancelAnimationFrame(frame); removeEventListener('resize', size); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); };
}
