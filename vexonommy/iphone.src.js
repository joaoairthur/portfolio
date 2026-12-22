/* iPhone 3D do hero do case vexonommy. Gera iphone.js com:
   npx esbuild iphone.src.js --bundle --minify --format=esm --outfile=iphone.js   (precisa de three@0.188) */
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,Shape,ExtrudeGeometry,ShapeGeometry,PlaneGeometry,CylinderGeometry,TorusGeometry,CapsuleGeometry,CircleGeometry,MeshStandardMaterial,MeshPhysicalMaterial,MeshBasicMaterial,ShaderMaterial,CanvasTexture,SRGBColorSpace,AdditiveBlending,DoubleSide,AmbientLight,DirectionalLight,PMREMGenerator,Vector2,Vector3,Raycaster,Color} from "three";

/* 1 unidade = 1px do aparelho em tamanho cheio */
const PW=360,PH=796,PD=38,PR=62,SW=338,SH=774,SR=51,TW=780,BAR=98,TH=1688+BAR,PI=Math.PI;
const FONT='"Google Sans Flex",system-ui,sans-serif';
/* ordem da barra de abas do próprio app */
const SCREENS=["pastel-inicio","pastel-gastos","importar","pastel-graficos","reserva"];
const TABX=[.13,.31,.5,.69,.87];

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function canvas(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;return [c,c.getContext("2d")]}
function tex(c){const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t}
function load(src){const i=new Image();i.src=src;return i.decode().then(()=>i)}
function rr(w,h,r){const s=new Shape(),x=w/2,y=h/2;
  s.moveTo(-x+r,-y);s.lineTo(x-r,-y);s.absarc(x-r,-y+r,r,-PI/2,0);s.lineTo(x,y-r);s.absarc(x-r,y-r,r,0,PI/2);
  s.lineTo(-x+r,y);s.absarc(-x+r,y-r,r,PI/2,PI);s.lineTo(-x,-y+r);s.absarc(-x+r,-y+r,r,PI,PI*1.5);return s}
function face(w,h,r){const g=new ShapeGeometry(rr(w,h,r),20),p=g.attributes.position,u=g.attributes.uv;
  for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g}
function slab(w,h,r,d,b){const g=new ExtrudeGeometry(rr(w-b*2,h-b*2,r-b),{depth:d-b*2,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:6,curveSegments:24});g.translate(0,0,-d/2+b);return g}

function drawScreen(img,k){const [c,g]=canvas(TW*k,TH*k);g.scale(k,k);g.fillStyle="#F4F4F6";g.fillRect(0,0,TW,TH);g.drawImage(img,0,BAR,TW,1688);
  g.fillStyle="#000";g.beginPath();g.roundRect(TW/2-118,26,236,68,34);g.fill();
  g.fillStyle="#111";g.font="600 34px "+FONT;g.textAlign="center";g.fillText("9:41",150,73);
  [8,14,20,26].forEach((h,i)=>{g.beginPath();g.roundRect(560+i*11,73-h,7,h,2.5);g.fill()});
  g.save();g.translate(613,44);g.scale(2.45,2.45);g.fill(new Path2D("M8 2.6c2.4 0 4.6.9 6.3 2.5l1.3-1.3A10.7 10.7 0 0 0 8 .7C5.1.7 2.4 1.8.4 3.8l1.3 1.3A8.9 8.9 0 0 1 8 2.6Zm0 3.7c1.4 0 2.7.5 3.7 1.4L13 6.4a7.2 7.2 0 0 0-10 0l1.3 1.3c1-.9 2.3-1.4 3.7-1.4Zm0 3.6c-.5 0-1 .2-1.3.5L8 11.7l1.3-1.3c-.3-.3-.8-.5-1.3-.5Z"));g.restore();
  g.beginPath();g.roundRect(666,48,46,24,7);g.globalAlpha=.4;g.lineWidth=2;g.strokeStyle="#111";g.stroke();g.globalAlpha=1;g.beginPath();g.roundRect(670,52,38,16,4);g.fill();
  return c}
function drawCoin(){const [c,g]=canvas(512,512),l=g.createLinearGradient(0,0,512,512);
  l.addColorStop(0,"#FFE7A3");l.addColorStop(.45,"#F5B83A");l.addColorStop(1,"#D08A1C");g.fillStyle=l;g.fillRect(0,0,512,512);
  g.lineWidth=12;g.strokeStyle="rgba(255,243,201,.85)";g.beginPath();g.arc(256,256,200,0,7);g.stroke();
  g.lineWidth=5;g.strokeStyle="rgba(150,88,8,.5)";g.beginPath();g.arc(256,256,190,0,7);g.stroke();
  g.fillStyle="#A05E08";[[256,304,66,56],[172,220,30,38],[226,180,30,39],[286,180,30,39],[340,220,30,38]].forEach(([x,y,a,b])=>{g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()});return c}
const APPLE="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
function drawApple(){const [c,g]=canvas(512,512);g.scale(512/24,512/24);g.fillStyle="#c9501c";g.fill(new Path2D(APPLE));return c}
function drawGlow(){const [c,g]=canvas(128,256);g.filter="blur(14px)";g.fillStyle="#12053a";g.beginPath();g.roundRect(30,30,68,196,16);g.fill();return c}

export async function mount(hero,opt={}){
  const base=new URL("./img/",import.meta.url).href,first=opt.tab||0;
  /* host: quem recebe o toque. No card da Home é o card inteiro, porque o link do case fica por cima do hero */
  const host=opt.host||hero,res=opt.res||1;
  const [img0]=await Promise.all([load(base+SCREENS[first]+".webp"),document.fonts.load("600 34px "+FONT).catch(()=>{})]);
  const cat=hero.querySelector(".vx-cat"),deck=hero.querySelector(".vx-cards");
  const cv=document.createElement("canvas");cv.className="vx-3d";cv.setAttribute("aria-hidden","true");
  const rd=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:"high-performance"});
  const FOV=26,sc=new Scene(),cam=new PerspectiveCamera(FOV,1,50,6000);

  /* estúdio refletido no metal, no vidro e nas moedas */
  const env=new Scene();env.background=new Color(0x1a1526);
  [[-5,3,4,3,7,8],[5,4,3,1.4,8,12],[0,7,1,9,4,5],[3,-5,4,6,2,2],[0,1,-7,8,5,3]].forEach(([x,y,z,w,h,i])=>{const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({color:new Color(i,i,i),side:DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)});
  const pm=new PMREMGenerator(rd);sc.environment=pm.fromScene(env,.03).texture;sc.environmentIntensity=.55;pm.dispose();
  const key=new DirectionalLight(0xffffff,1.5);key.position.set(-400,600,900);sc.add(key,new AmbientLight(0xffffff,.45));

  /* aparelho */
  const ph=new Group();sc.add(ph);
  const alu=new MeshPhysicalMaterial({color:0xf0692a,metalness:.62,roughness:.36,clearcoat:.3,clearcoatRoughness:.4});
  const body=new Mesh(slab(PW,PH,PR,PD,7),alu);ph.add(body);
  const bez=new Mesh(face(PW-9,PH-9,PR-5),new MeshBasicMaterial({color:0x050506}));bez.position.z=PD/2+.4;ph.add(bez);
  const btn=(x,y,h)=>{const m=new Mesh(new CapsuleGeometry(4.5,h,6,14),alu);m.position.set(x,y,0);ph.add(m)};
  btn(-PW/2,238,22);btn(-PW/2,172,46);btn(-PW/2,100,46);btn(PW/2,140,78);

  const texs=[];texs[first]=tex(drawScreen(img0,res));
  const scr=new Mesh(face(SW,SH,SR),new ShaderMaterial({uniforms:{A:{value:texs[first]},B:{value:texs[first]},t:{value:0},d:{value:1}},
    vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:`uniform sampler2D A,B;uniform float t,d;varying vec2 u;
      void main(){float x=u.x*d+(d<0.?1.:0.),e=1.-t;vec3 c;
      if(x<e||t<=0.){c=texture2D(A,vec2(u.x+d*t*.3,u.y)).rgb*(1.-t*.35);c*=1.-.25*smoothstep(e-.08,e,x)*step(.001,t);}
      else c=texture2D(B,vec2(u.x-d*e,u.y)).rgb;
      if(u.y>${(1-BAR/TH).toFixed(4)})c=texture2D(B,u).rgb;
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
      }`}));
  scr.position.z=PD/2+.9;ph.add(scr);
  const glass=new Mesh(face(PW-9,PH-9,PR-5),new MeshPhysicalMaterial({color:0,roughness:.06,metalness:0,envMapIntensity:.3,specularIntensity:.5,opacity:.3,transparent:true,blending:AdditiveBlending,depthWrite:false}));glass.position.z=PD/2+1.4;ph.add(glass);

  /* costas: placa de vidro e platô das câmeras e a maçã polida */
  const bk=new Group();bk.rotation.y=PI;bk.position.z=-PD/2;ph.add(bk);
  const pane=new Mesh(face(PW-44,PH-262,40),new MeshPhysicalMaterial({color:0xf58350,roughness:.5,metalness:.1,clearcoat:.5,clearcoatRoughness:.35}));pane.position.set(0,-101,.5);bk.add(pane);
  const plat=new Mesh(slab(PW-22,176,54,12,5),alu);plat.position.set(0,PH/2-101,5);bk.add(plat);
  const ring=new MeshStandardMaterial({color:0xd9d2cc,metalness:1,roughness:.22}),lens=new MeshPhysicalMaterial({color:0x07070c,roughness:.08,metalness:.2,clearcoat:1}),iris=new MeshPhysicalMaterial({color:0x1b2350,roughness:.12,metalness:.7,clearcoat:1});
  [[-118,40],[-118,-40],[-46,0]].forEach(([x,y])=>{const q=new Group();q.position.set(x,PH/2-101+y,11);
    const a=new Mesh(new CylinderGeometry(35,36,8,48),lens);a.rotation.x=PI/2;a.position.z=3;const b=new Mesh(new TorusGeometry(34,2.6,14,56),ring);b.position.z=7;
    const c=new Mesh(new CircleGeometry(19,40),iris);c.position.z=7.4;const e=new Mesh(new CircleGeometry(9,32),lens);e.position.z=7.8;const f=new Mesh(new CircleGeometry(3,20),new MeshBasicMaterial({color:0xaab4ff,transparent:true,opacity:.7}));f.position.set(-8,9,8.2);q.add(a,b,c,e,f);bk.add(q)});
  const fl=new Mesh(new CircleGeometry(12,32),new MeshStandardMaterial({color:0xfff3dc,emissive:0xfff0d0,emissiveIntensity:.35,roughness:.4}));fl.position.set(118,PH/2-61,11.6);bk.add(fl);
  const mic=new Mesh(new CircleGeometry(4,20),lens);mic.position.set(118,PH/2-101,11.6);bk.add(mic);
  const lid=new Mesh(new CircleGeometry(12,32),lens);lid.position.set(118,PH/2-141,11.6);bk.add(lid);

  const apple=new Mesh(new PlaneGeometry(82,82),new MeshPhysicalMaterial({map:tex(drawApple()),transparent:true,metalness:.85,roughness:.2,clearcoat:1,depthWrite:false}));apple.position.set(0,-101,1.3);bk.add(apple);

  const glow=new Mesh(new PlaneGeometry(1,1),new MeshBasicMaterial({map:tex(drawGlow()),transparent:true,opacity:.55,depthWrite:false}));glow.renderOrder=-1;sc.add(glow);

  /* moedas: três que flutuam e um punhado que salta quando o gatinho é tocado */
  const cf=new MeshStandardMaterial({map:tex(drawCoin()),metalness:.45,roughness:.34,transparent:true}),ce=new MeshStandardMaterial({color:0xd9921f,metalness:.75,roughness:.32});
  const cg=new CylinderGeometry(50,50,13,56),rg=new TorusGeometry(48,4,12,56);
  function coin(){const g=new Group(),s=new Group(),m=new Mesh(cg,[ce,cf,cf]);m.rotation.set(PI/2,PI/2,0,"XYZ");
    const a=new Mesh(rg,ce),b=a.clone();a.position.z=6;b.position.z=-6;s.add(m,a,b);g.add(s);sc.add(g);
    return {g,s,m,h:new Vector3(),p:new Vector3(),v:new Vector3(),r:1,a:0,av:0,tilt:0,life:0,hot:false}}
  const flo=[0,1,2].map(coin),pop=Array.from({length:12},()=>{const c=coin();c.g.visible=false;return c});
  /* [x, y, z, tamanho] em fração do hero */
  const WIDE=[[.7,.33,70,.036],[.93,.27,-60,.026],[.665,.84,130,.031]],NARROW=[[.9,.27,40,.062],[.1,.2,-60,.05],[.17,.5,110,.056]];

  let W=1,H=1,S=1,cy=0,yaw=-2.7,yv=0,goal=0,pit=0,pv=0,tx=0,ty=0,lx=0,ly=0,px=-1e4,py=-1e4,mx=0,my=0,near=false,drag=false,shown=false,vis=false,dead=false,raf=0,last=0,acc=0,T=0,tab=first,sw=1,queue=null,next=0;
  const REST=-.2,H1=1/120;
  function size(){const w=hero.clientWidth,h=hero.clientHeight;if(!w||!h)return;W=w;H=h;
    const nr=W<640;S=Math.min(H*(nr?.88:.93)/PH,W*.62/PW);cy=0;
    rd.setPixelRatio(Math.min(devicePixelRatio||1,nr?2:1.75));rd.setSize(W,H,false);
    cam.aspect=W/H;cam.position.z=H/2/Math.tan(FOV*PI/360);cam.updateProjectionMatrix();
    (nr?NARROW:WIDE).forEach(([x,y,z,r],i)=>{const c=flo[i],k=1-z/cam.position.z;c.h.set((x-.5)*W*k,(.5-y)*H*k,z);c.r=W*r/50;c.tilt=[-.35,.4,.25][i];if(!shown)c.p.copy(c.h).setY(c.h.y+H*.7)})}

  function burst(x,y,n){for(let i=0;i<n;i++){const c=pop[next++%pop.length];c.p.set(x,y,90+Math.random()*60);
    c.v.set((Math.random()-.5)*620,520+Math.random()*420,(Math.random()-.5)*120);c.r=(W<640?.3:.42)*(.8+Math.random()*.5);c.a=Math.random()*6;c.av=(Math.random()-.5)*22;c.tilt=(Math.random()-.5);c.life=2.4+Math.random()*.6;c.g.visible=true}}
  let hop=null;
  function catHop(big){if(!cat||hop&&hop.playState==="running")return;const u=big?-46:-16;
    hop=cat.animate([{translate:"0 0",scale:"1 1"},{translate:"0 6px",scale:"1.05 .92",offset:.18},{translate:"0 "+u+"px",scale:".97 1.05",offset:.48},{translate:"0 0",scale:"1.04 .95",offset:.8},{translate:"0 0",scale:"1 1"}],{duration:big?720:480,easing:"ease-in-out"})}

  const uni=scr.material.uniforms;
  async function want(i){if(!texs[i]){try{const im=await load(base+SCREENS[i]+".webp");texs[i]=texs[i]||tex(drawScreen(im,res))}catch(_){return false}}return true}
  async function setTab(i){i=(i+SCREENS.length)%SCREENS.length;queue=i;if(opt.onTab)opt.onTab(i);
    if(!await want(i)||queue!==i)return;
    if(sw<1)uni.A.value=uni.B.value;if(i===tab&&sw>=1){front();return}
    uni.d.value=i>tab?1:-1;uni.B.value=texs[i];uni.t.value=0;sw=0;tab=i;front();if(i===4)burst(0,H*.2,6),catHop();go()}
  function front(){if(Math.abs(Math.cos(goal/2))<.5){goal=Math.round(goal/(2*PI))*2*PI;if(Math.cos(yaw)<0)yv+=goal>yaw?3:-3}go()}
  function flip(){goal=(Math.round(goal/PI)+1)*PI;yv+=4;go()}

  function step(){T+=H1;
    if(!drag){yv+=((goal-yaw)*26-yv*5.2)*H1}else yv*=.94;
    yaw+=yv*H1;pv+=(-pit*60-pv*8)*H1;if(!drag)pit+=pv*H1;
    lx+=(tx-lx)*.05;ly+=(ty-ly)*.05;
    if(sw<1)sw=Math.min(1,sw+H1/.42);
    const wx=mx-W/2,wy=H/2-my;
    flo.forEach((c,i)=>{const b=Math.sin(T*1.05+i*2.1)*9,kx=1-c.h.z/cam.position.z;
      c.v.x+=((c.h.x-c.p.x+lx*(12+c.h.z*.12))*34-c.v.x*4.2)*H1;c.v.y+=((c.h.y+b-c.p.y-ly*8)*34-c.v.y*4.2)*H1;
      if(near&&!drag){const dx=c.p.x-wx*kx,dy=c.p.y-wy*kx,l=Math.hypot(dx,dy)||1,R=c.r*50*1.9;if(l<R){const f=(1-l/R)*2600;c.v.x+=dx/l*f*H1;c.v.y+=dy/l*f*H1;c.av+=(dx>0?1:-1)*(1-l/R)*16*H1}}
      c.p.addScaledVector(c.v,H1);c.av+=(-Math.sin(c.a-(.35*Math.sin(T*.6+i)))*7-c.av*1.3)*H1;c.a+=c.av*H1});
    pop.forEach(c=>{if(c.life<=0)return;c.life-=H1;if(c.life<=0){c.g.visible=false;return}
      c.v.y-=1700*H1;c.p.addScaledVector(c.v,H1);c.a+=c.av*H1;const f=-H/2*(1-c.p.z/cam.position.z)+c.r*50;
      if(c.p.y<f&&c.v.y<0){c.p.y=f;c.v.y*=-.52;c.v.x*=.8;c.av*=.7;if(c.v.y<60)c.v.y=0}});
  }
  function pose(){const e=sw<.5?4*sw*sw*sw:1-Math.pow(-2*sw+2,3)/2;uni.t.value=sw>=1?0:e;if(sw>=1)uni.A.value=uni.B.value;
    const y=yaw+(REST+Math.sin(T*.55)*.05)*Math.cos(yaw)+lx*.3;
    ph.scale.setScalar(S);ph.position.set(0,cy+Math.sin(T*.9)*4,0);ph.rotation.set(pit+ly*.13,y,0);
    glow.position.set(14,cy-22*S,-150);const k=Math.max(.3,Math.abs(Math.cos(y)));glow.scale.set((PW*k+40)*2*S,PH*1.32*S,1);
    flo.forEach(c=>{c.g.position.copy(c.p);c.g.scale.setScalar(c.r);c.g.rotation.set(.12,0,c.tilt);c.s.rotation.y=c.a});
    pop.forEach(c=>{if(!c.g.visible)return;c.g.position.copy(c.p);c.g.scale.setScalar(c.r*Math.min(1,c.life*3));c.g.rotation.set(.12,0,c.tilt);c.s.rotation.y=c.a});
    if(cat)cat.style.rotate=(lx*4).toFixed(2)+"deg";if(deck)deck.style.translate=(-lx*14).toFixed(1)+"px "+(-ly*8).toFixed(1)+"px"}
  function draw(){pose();rd.render(sc,cam)}
  function frame(now){raf=0;if(dead||!vis||document.hidden)return;acc+=Math.min(.05,Math.max(0,(now-last)/1000));last=now;while(acc>=H1){if(shown)step();acc-=H1}draw();raf=requestAnimationFrame(frame)}
  function go(){if(!raf&&vis&&!dead&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame)}}

  const ray=new Raycaster(),nd=new Vector2(),parts=[scr,bez,body,plat];
  function loc(e){const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top}
  function pick(e){loc(e);if(mx<0||my<0||mx>W||my>H)return null;nd.set(mx/W*2-1,1-my/H*2);ray.setFromCamera(nd,cam);
    let c=ray.intersectObjects(flo.concat(pop.filter(o=>o.life>0)).map(o=>o.m),false)[0];const p=ray.intersectObjects(parts,false)[0];
    if(c&&(!p||c.distance<p.distance))return {coin:flo.concat(pop).find(o=>o.m===c.object)};
    if(p)return {phone:p};
    if(cat){const r=cat.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(x>.08&&x<.95&&y>.05&&y<1)return {cat:r}}
    return null}
  const kick=c=>{c.v.y+=520;c.v.x+=(Math.random()-.5)*260;c.av+=(Math.random()<.5?-1:1)*22};
  function tap(h,e){
    if(h.coin){kick(h.coin);catHop();return}
    if(h.cat){const r=cv.getBoundingClientRect();catHop(true);burst(h.cat.left+h.cat.width*.45-r.left-W/2,H/2-(h.cat.top+h.cat.height*.3-r.top),W<640?5:8);flo.forEach(kick);return}
    const p=h.phone;pv+=(my/H-.5)*2.4;yv+=(mx/W-.5)*4;
    if(p.object!==scr){if(Math.cos(yaw)<0)front();return}
    const x=p.uv.x,y=((1-p.uv.y)*TH-BAR)/1688;
    if(y>.89){let b=0;TABX.forEach((t,i)=>{if(Math.abs(t-x)<Math.abs(TABX[b]-x))b=i});setTab(b)}
    else if(tab===0&&x>.55&&y>.72&&y<.85)setTab([2,1,4][x<.69?0:x<.82?1:2]);
    else setTab(tab+1)}

  let hit=null,held=false,id=null,sx=0,sy=0,qx=0,qy=0,t0=0,moved=0;
  const touch=e=>e.pointerType==="touch";
  host.addEventListener("pointermove",e=>{
    if(drag){if(e.pointerId!==id)return;loc(e);const dx=e.clientX-qx,dy=e.clientY-qy;qx=e.clientX;qy=e.clientY;moved=Math.max(moved,Math.hypot(qx-sx,qy-sy));
      yaw+=dx*.0085;yv=yv*.6+dx*.0085/.016*.4;if(!touch(e))pit=clamp(pit+dy*.004,-.5,.5);return}
    if(touch(e))return;const h=pick(e);near=true;tx=clamp((mx/W-.5)*2,-1,1);ty=clamp((my/H-.5)*2,-1,1);
    const tappable=h&&(h.coin||h.cat||h.phone.object===scr);host.classList.toggle("tap3d",!!tappable);host.classList.toggle("on3d",!!h&&!tappable)});
  host.addEventListener("pointerdown",e=>{if(!cv.isConnected||e.button||id!==null)return;hit=pick(e);held=!!hit;if(!hit)return;id=e.pointerId;sx=qx=e.clientX;sy=qy=e.clientY;moved=0;t0=performance.now();
    if(hit.phone){drag=true;yv=0;pv=0;host.classList.add("drag3d");try{cv.setPointerCapture(id)}catch(_){ }}
    if(!touch(e))e.preventDefault();go()});
  function end(e){if(e.pointerId!==id)return;id=null;drag=false;host.classList.remove("drag3d");
    moved=Math.max(moved,Math.hypot(e.clientX-sx,e.clientY-sy));
    if(e.type==="pointerup"&&moved<8&&performance.now()-t0<500){yv=0;tap(hit,e)}
    else if(hit.phone){yv=clamp(yv,-16,16);goal=Math.round((yaw+yv*.2)/PI)*PI}hit=null}
  host.addEventListener("pointerup",end);host.addEventListener("pointercancel",end);
  host.addEventListener("pointerleave",()=>{near=false;tx=ty=0;host.classList.remove("on3d","tap3d")});
  /* toque no iPhone, nas moedas ou no gatinho não abre o link do card */
  host.addEventListener("click",e=>{if(e.detail&&held){e.preventDefault();e.stopPropagation()}},true);
  if("DeviceOrientationEvent" in window&&!DeviceOrientationEvent.requestPermission&&matchMedia("(hover:none)").matches)addEventListener("deviceorientation",e=>{if(e.gamma===null||drag||!vis)return;tx=clamp(e.gamma/28,-1,1);ty=clamp((e.beta-45)/35,-1,1)});

  new ResizeObserver(()=>{size();go()}).observe(hero);
  new IntersectionObserver(es=>{const x=es[es.length-1];vis=x.isIntersecting;if(x.intersectionRatio>.25)shown=true;go()},{threshold:[0,.26]}).observe(hero);
  document.addEventListener("visibilitychange",go);
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();dead=true;cv.remove();held=false;hero.classList.remove("v3d");host.classList.remove("on3d","tap3d","drag3d");if(cat)cat.style.rotate="";if(deck)deck.style.translate="";if(opt.onLost)opt.onLost()});
  size();hero.appendChild(cv);draw();hero.classList.add("v3d");
  /* demais telas depois da primeira pintura */
  (window.requestIdleCallback||(f=>setTimeout(f,300)))(()=>SCREENS.forEach((_,i)=>want(i)));
  return {flip,setTab,stop:()=>{dead=true},advance:t=>{shown=true;for(let i=0;i<t/H1;i++)step();draw()},state:()=>({yaw,goal,tab,W,H,S,coins:pop.filter(c=>c.life>0).length,drag})};
}
