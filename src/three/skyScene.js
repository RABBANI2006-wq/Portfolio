import * as THREE from 'three';
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function skyScene() {
let frame;
 const r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio,2));r.domElement.id='sky';document.body.appendChild(r.domElement);
 const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,200);
 const c=document.createElement('canvas');c.width=600;c.height=300;const x=c.getContext('2d');
 x.font='bold 130px sans-serif';x.textAlign='center';x.fillText('SHANE',300,130);x.fillText('RABBANI',300,265);
 const px=x.getImageData(0,0,600,300).data,home=[],far=[],col=[],tint=[0xffb23e,0x5ee6c4,0xff7aa8,0x6fb7ff].map(h=>new THREE.Color(h));
 for(let j=0;j<300;j+=4)for(let i=0;i<600;i+=4)if(px[(j*600+i)*4+3]>128){
  home.push((i-300)/40,(150-j)/40,0);far.push((Math.random()-.5)*50,(Math.random()-.5)*35,(Math.random()-.5)*70);
  const k=tint[Math.floor(i/151)];col.push(k.r,k.g,k.b)}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(far.slice(),3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
 const cloud=new THREE.Points(geo,new THREE.PointsMaterial({size:.11,vertexColors:true,transparent:true}));cloud.frustumCulled=false;sc.add(cloud);

 sc.add(new THREE.AmbientLight(0xffffff,.55));const key=new THREE.DirectionalLight(0xffffff,.9);key.position.set(4,6,8);sc.add(key);
 const lap=new THREE.Group();sc.add(lap);
 const metal=new THREE.MeshStandardMaterial({color:0xb8bccb,metalness:.7,roughness:.3});
 const part=(w,h,d,m,p)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);p.add(o);return o};
 part(5,.18,3.2,metal,lap);
 const dark=new THREE.MeshStandardMaterial({color:0x22242e,roughness:.6});
 for(let row=0;row<4;row++)for(let k=0;k<12;k++)part(.3,.05,.28,dark,lap).position.set(-2.04+k*.37,.11,-1.1+row*.38);
 part(1.5,.02,.8,dark,lap).position.set(0,.1,.95);
 const lid=new THREE.Group();lid.position.z=-1.6;lap.add(lid);part(5,3.2,.12,metal,lid).position.y=1.6;
 const sv=document.createElement('canvas');sv.width=512;sv.height=320;const q=sv.getContext('2d');
 const tex=new THREE.CanvasTexture(sv);
 const screen=new THREE.Mesh(new THREE.PlaneGeometry(4.75,2.95),new THREE.MeshBasicMaterial({map:tex}));screen.position.set(0,1.6,.07);lid.add(screen);
 const code=['const app = express();','app.use(express.json());',"mongoose.connect(MONGO_URI);","app.get('/api/health', check);",'io.on("connection", stream);','app.listen(5000);'];
 let shown=-1;
 function type(n){if(n===shown)return;shown=n;q.fillStyle='#10132e';q.fillRect(0,0,512,320);q.font='24px monospace';q.fillStyle='#5ee6c4';
  let left=n;code.forEach((line,i)=>{if(left>0)q.fillText(line.slice(0,left),20,50+i*44);left-=line.length});tex.needsUpdate=true}
 const size=()=>{r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.position.z=Math.max(14,8/(.577*cam.aspect));cam.updateProjectionMatrix()};
 addEventListener('resize',size);size();
 let t0;
 (function run(ms=0){
  t0??=ms;const t=(ms-t0)/1000,build=still?1:Math.min(t/3,1),gone=still?0:Math.min(scrollY/innerHeight,1);
  const m=(1-Math.pow(1-build,3))*(1-gone),p=geo.attributes.position.array;
  for(let i=0;i<p.length;i++)p[i]=far[i]+(home[i]-far[i])*m;
  geo.attributes.position.needsUpdate=true;
  cloud.material.opacity=1-gone*.55;
  cloud.rotation.y=still?0:Math.sin(t*.5)*.25*(1-gone)+Math.max(scrollY/innerHeight-1,0)*.35+gone*t*.02;
  lap.position.set(0,-5.6-gone*18,1);lap.rotation.set(.22,still?-.35:Math.sin(t*.7)*.55,0);lap.visible=gone<1;
  type(still?999:Math.floor(t*22)%220);
  r.render(sc,cam);frame=requestAnimationFrame(run)})();

return () => { cancelAnimationFrame(frame); removeEventListener('resize', size); r.dispose(); r.forceContextLoss(); r.domElement.remove(); };
}
