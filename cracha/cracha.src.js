/* Crachá 3D da seção "Sobre". Gera cracha.js com:
   npx esbuild cracha.src.js --bundle --minify --format=esm --outfile=cracha.js   (precisa de three@0.188) */
const QR_N=41,QR="1111111010111000011000000100001000111111110000010100110000011111001100101001000001101110101111110110010010011111110010111011011101001111010001000000011000010101110110111010101010100001100011000010001011101100000100010101100000001011000100010000011111111010101010101010101010101010111111100000000000010100000100011001011000000000100111111000101001010001101110011100101110010010000101111101100110011000111001100011101010100001110010110110011100101111100101101011010100001010001001111011100010111110011111000010001010100011110010100111001100000010100010001001011001111101111100001110100111100101000010011011011110100011111100011001010000100001001000110000111100000010001000110001101111000001100011000110110000010100010101010011101111010111011000001101101100100111111001111100101010110100100111101000110001000101000010010100111001111010000100001110011100101010010111000100001100101101111011111100001011100111101011000010110110001101011000011000100001110000100010011000001100111110001100011011111011001001000110001000100010111101011011000011100010111001101111111001110101000111100100101010110010010100010001100011101100011001101000000100001101111100111100110010000101100011000111111011010100110110001011011000000000101001011010100100011101011110101101110101101011011100111100111100101111001010001101101100000100110111110111111111010011010001100101001111101100000000011000000101101110011010010001010011111110101000010110001110110001101011110100000101100111101011110001110111000110101011101010000010111101000111110111111110010111010111010100000100111010011000010010101110100110000100110010100110111001111011000001001000111000100000001100100110110111111110100011010100100111001000111110000";
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,Shape,Path,ExtrudeGeometry,ShapeGeometry,PlaneGeometry,TorusGeometry,BufferGeometry,BufferAttribute,MeshStandardMaterial,MeshLambertMaterial,MeshPhysicalMaterial,MeshBasicMaterial,ShaderMaterial,CanvasTexture,SRGBColorSpace,RepeatWrapping,AdditiveBlending,DoubleSide,SpotLight,AmbientLight,DirectionalLight,PMREMGenerator,Vector2,Vector3,Matrix4,Quaternion,Raycaster,PCFShadowMap,CatmullRomCurve3,Color} from "three";

const CW=340,CH=494,CD=9,R=24,SLOT_Y=CH/2-24;
const JA="M156.5 19.5H222.5V238C222.5 305 182 347.5 118 347.5C72 347.5 36 324 18 300.5L59.5 255.5C73 275 92 288 116 288C140 288 156.5 271 156.5 240ZM222.5 19.5H288L456 347H389.5Z";
const FONT='"Google Sans Flex",system-ui,sans-serif';

function canvas(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;return [c,c.getContext("2d")]}
function mark(g,x,y,w,fill){g.save();g.translate(x,y);g.scale(w/438,w/438);g.translate(-18,-19.5);g.fillStyle=fill;g.fill(new Path2D(JA));g.restore()}
function track(g,t,x,y,ls){g.letterSpacing=ls+"px";g.fillText(t,x+(g.textAlign==="center"?ls/2:0),y);g.letterSpacing="0px"}
function tex(c,srgb=true){const t=new CanvasTexture(c);if(srgb)t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t}

function rounded(w,h,r,slot){
  const s=new Shape(),x=-w/2,y=-h/2;
  s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,Math.PI/2);
  s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);
  if(slot){const p=new Path(),a=30,b=7;p.moveTo(-a,SLOT_Y+b);p.absarc(-a,SLOT_Y,b,Math.PI/2,Math.PI*1.5);p.lineTo(a,SLOT_Y-b);p.absarc(a,SLOT_Y,b,-Math.PI/2,Math.PI/2);p.closePath();s.holes.push(p)}
  return s}
function face(w,h,r){const g=new ShapeGeometry(rounded(w,h,r,true),20),p=g.attributes.position,u=g.attributes.uv;
  for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return g}

const en=()=>(document.documentElement.lang||"").startsWith("en");

function drawPhoto(img){const S=3,[c,g]=canvas(CW*S,CH*S),W=c.width,H=c.height;
  const k=Math.max(W/img.naturalWidth,H/img.naturalHeight)*1.04,w=img.naturalWidth*k,h=img.naturalHeight*k;
  g.filter="grayscale(1) contrast(1.08)";g.drawImage(img,(W-w)/2,(H-h)*.25,w,h);g.filter="none";
  /* navegadores sem ctx.filter: a própria foto já é quase toda em preto e branco */
  g.globalCompositeOperation="saturation";g.fillStyle="#808080";g.fillRect(0,0,W,H);g.globalCompositeOperation="source-over";
  const l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,"rgba(0,0,0,.6)");l.addColorStop(.22,"rgba(0,0,0,0)");l.addColorStop(.6,"rgba(0,0,0,0)");l.addColorStop(1,"rgba(0,0,0,.9)");
  g.fillStyle=l;g.fillRect(0,0,W,H);return c}
function drawInk(){const S=3,[c,g]=canvas(CW*S,CH*S),W=c.width,H=c.height;
  mark(g,24*S,44*S,38*S,"#fff");g.textAlign="center";g.fillStyle="#fff";g.font="700 "+25*S+"px "+FONT;g.fillText("João Arthur",W/2,H-54*S);
  g.fillStyle="rgba(255,255,255,.8)";g.font="500 "+11*S+"px "+FONT;track(g,"PRODUCT DESIGNER · UI/UX LEAD",W/2,H-31*S,1.5*S);return c}
function drawBack(){const S=3,[c,g]=canvas(CW*S,CH*S),W=c.width,H=c.height,E=en();
  g.fillStyle="#0c0c0e";g.fillRect(0,0,W,H);g.strokeStyle="rgba(255,255,255,.07)";g.lineWidth=S;
  for(let i=1;i<9;i++){const x=i*W/8;g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke()}
  for(let i=1;i<12;i++){const y=i*W/8;g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke()}
  mark(g,24*S,48*S,54*S,"#fff");
  const q=196*S,x0=(W-q)/2,y0=112*S,pad=14*S,m=(q-pad*2)/QR_N;
  g.fillStyle="#fff";g.beginPath();g.roundRect(x0,y0,q,q,16*S);g.fill();g.fillStyle="#000";
  for(let i=0;i<QR.length;i++)if(QR[i]==="1")g.fillRect(Math.floor(x0+pad+(i%QR_N)*m),Math.floor(y0+pad+Math.floor(i/QR_N)*m),Math.ceil(m),Math.ceil(m));
  g.textAlign="center";g.fillStyle="rgba(255,255,255,.8)";g.font="500 "+12.5*S+"px "+FONT;
  g.fillText(E?"Point your camera to save my contact":"Aponte a câmera e salve meu contato",W/2,y0+q+27*S);
  g.textAlign="left";const b=H-88*S;g.fillStyle="#fff";g.font="700 "+18*S+"px "+FONT;g.fillText("João Arthur Vasconcellos",26*S,b);
  g.fillStyle="rgba(255,255,255,.8)";g.font="400 "+13*S+"px "+FONT;g.fillText("joaoarthur.design@gmail.com",26*S,b+25*S);g.fillText("+55 14 99126-1239",26*S,b+46*S);return c}
function drawStrap(){const [c,g]=canvas(128,1536);g.fillStyle="#1b1b1e";g.fillRect(0,0,128,1536);
  g.fillStyle="rgba(255,255,255,.045)";for(let y=-128;y<1536;y+=16){g.beginPath();g.moveTo(0,y+128);g.lineTo(128,y);g.lineTo(128,y+8);g.lineTo(0,y+136);g.fill()}
  g.fillStyle="rgba(255,255,255,.2)";g.fillRect(7,0,2,1536);g.fillRect(119,0,2,1536);
  g.translate(64,768);g.rotate(Math.PI/2);g.textAlign="center";g.textBaseline="middle";g.fillStyle="rgba(255,255,255,.78)";g.font="700 38px "+FONT;
  track(g,"JOÃO ARTHUR  ·  PRODUCT DESIGN  ·  UI/UX  ·",0,2,9);return c}
function drawFoil(){const [c,g]=canvas(1024,1488);g.fillStyle="#000";g.fillRect(0,0,1024,1488);
  g.strokeStyle="#6a6a6a";g.lineWidth=2;for(let i=-1500;i<1024;i+=14){g.beginPath();g.moveTo(i,0);g.lineTo(i+1488,1488);g.stroke()}
  for(let r=0;r<11;r++)for(let k=0;k<7;k++)mark(g,k*170-(r%2?85:0),r*142+20,74,"#fff");return c}
function drawWall(){const [c,g]=canvas(256,256);g.fillStyle="#1d1d20";g.fillRect(0,0,256,256);g.fillStyle="#3c3c43";g.fillRect(0,0,256,3);g.fillRect(0,0,3,256);return c}

export async function mount(sec,img){
  await Promise.all([img.decode().catch(()=>{}),document.fonts.load("700 40px "+FONT).catch(()=>{}),document.fonts.load("500 40px "+FONT).catch(()=>{})]);
  const box=sec.querySelector(".bdg"),mobile=matchMedia("(max-width:860px)");
  const cv=document.createElement("canvas");cv.className="bdg-3d";cv.setAttribute("aria-hidden","true");
  const rd=new WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:"high-performance"});
  rd.shadowMap.enabled=true;rd.shadowMap.type=PCFShadowMap;
  const sc=new Scene(),FOV=26,cam=new PerspectiveCamera(FOV,1,50,6000);

  /* estúdio de luz que aparece refletido no verniz e no metal */
  const env=new Scene();env.background=new Color(0x050506);
  [[-5,3,4,3,7,9],[5,4,3,1.2,8,14],[0,7,0,9,3,5],[3,-5,4,5,1,2]].forEach(([x,y,z,w,h,i])=>{const m=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({color:new Color(i,i,i),side:DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);env.add(m)});
  const pm=new PMREMGenerator(rd);sc.environment=pm.fromScene(env,.03).texture;sc.environmentIntensity=.32;pm.dispose();

  const spot=new SpotLight(0xffffff,3,0,.36,1,0);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.radius=6;spot.shadow.bias=-.002;spot.shadow.camera.near=200;spot.shadow.camera.far=2600;
  const rim=new DirectionalLight(0xffffff,.8);rim.position.set(500,300,-200);sc.add(spot,spot.target,rim,new AmbientLight(0xffffff,.05));

  const wt=tex(drawWall());wt.wrapS=wt.wrapT=RepeatWrapping;
  const wall=new Mesh(new PlaneGeometry(5000,5000),new MeshLambertMaterial({map:wt}));wt.repeat.set(5000/64,5000/64);
  wall.position.z=-150;wall.receiveShadow=true;sc.add(wall);

  /* cartão */
  const card=new Group(),z=CD/2+1.6;sc.add(card);
  const ext=new ExtrudeGeometry(rounded(CW-3,CH-3,R-1,true),{depth:CD,bevelEnabled:true,bevelThickness:1.5,bevelSize:1.5,bevelSegments:4,curveSegments:20});ext.translate(0,0,-CD/2);
  const body=new Mesh(ext,new MeshPhysicalMaterial({color:0x2b2b30,roughness:.25,metalness:.6,clearcoat:1}));body.castShadow=true;card.add(body);
  const fg=face(CW-1,CH-1,R),lam=(t,k)=>new MeshPhysicalMaterial({map:t,emissiveMap:t,color:0x3a3a3a,emissive:0xffffff,emissiveIntensity:.86,roughness:.7,specularIntensity:.25,metalness:0,clearcoat:k,clearcoatRoughness:.3});
  const photo=tex(drawPhoto(img)),front=new Mesh(fg,lam(photo,.4));front.position.z=z;card.add(front);
  let backT=tex(drawBack());const back=new Mesh(fg,lam(backT,.14));back.position.z=-z;back.rotation.y=Math.PI;card.add(back);
  const ink=new Mesh(fg,new MeshBasicMaterial({map:tex(drawInk()),transparent:true,depthWrite:false}));ink.position.z=z+13;card.add(ink);
  /* película holográfica: só aparece quando o cartão inclina, e poupa o rosto */
  const foil=new Mesh(fg,new ShaderMaterial({transparent:true,depthWrite:false,blending:AdditiveBlending,
    uniforms:{P:{value:tex(drawFoil(),false)},F:{value:photo},L:{value:new Vector2()},K:{value:0}},
    vertexShader:"varying vec2 u;varying vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}",
    fragmentShader:`uniform sampler2D P,F;uniform vec2 L;uniform float K;varying vec2 u;varying vec3 n,v;
      void main(){vec3 N=normalize(n),V=normalize(v);float t=1.-abs(dot(N,V));
      float a=u.x*1.3+u.y*.9+dot(N.xy,vec2(2.6,2.))+dot(L,vec2(.35,.25));
      vec3 c=.5+.5*cos(6.2832*(a+vec3(0.,.33,.67)));
      float band=pow(.5+.5*sin(a*5.),3.);
      float lum=texture2D(F,u).r,m=1.-smoothstep(.1,.42,lum);
      float p=texture2D(P,u).r;
      float s=clamp(smoothstep(.004,.12,t)*.9+K,0.,1.);
      gl_FragColor=vec4(c*(p*.75+.1)*(.25+band)*m*s*.62,1.);}`}));
  foil.position.z=z+.6;card.add(foil);

  /* mosquetão e fita */
  const metal=new MeshStandardMaterial({color:0xe4e4ea,metalness:1,roughness:.2,envMapIntensity:1});
  const link=new Mesh(new TorusGeometry(11,2.3,14,40),metal);link.scale.y=2.3;link.position.y=CH/2+1;link.rotation.y=1.05;link.castShadow=true;
  const cs=new Shape();cs.moveTo(-23,-7);cs.lineTo(23,-7);cs.lineTo(20,7);cs.lineTo(-20,7);cs.closePath();
  const crimpG=new ExtrudeGeometry(cs,{depth:6,bevelEnabled:true,bevelSize:1.5,bevelThickness:1.5,bevelSegments:3});crimpG.translate(0,0,-3);
  const crimp=new Mesh(crimpG,metal);crimp.castShadow=true;card.add(link);sc.add(crimp);
  const SEG=48,rg=new BufferGeometry(),rp=new Float32Array((SEG+1)*6),ru=new Float32Array((SEG+1)*4),ri=[];
  for(let i=0;i<=SEG;i++){if(i<SEG){const a=i*2;ri.push(a,a+2,a+1,a+1,a+2,a+3)}ru[i*4]=0;ru[i*4+2]=1}
  rg.setAttribute("position",new BufferAttribute(rp,3));rg.setAttribute("uv",new BufferAttribute(ru,2));rg.setIndex(ri);
  const st=tex(drawStrap());st.wrapT=RepeatWrapping;
  const strap=new Mesh(rg,new MeshStandardMaterial({map:st,roughness:.8,side:DoubleSide,emissiveMap:st,emissive:0xffffff,emissiveIntensity:.35}));strap.castShadow=true;strap.frustumCulled=false;sc.add(strap);

  /* física: corda de Verlet com o cartão como peso na ponta */
  const N=13,DIST=CH/2+32,pts=[],old=[];for(let i=0;i<=N+1;i++){pts.push(new Vector3());old.push(new Vector3())}
  const anchor=new Vector3(),d=new Vector3(),grab=new Vector3(),want=new Vector3();
  let W=1,H=1,S=1,LEN=200,seg=16,drag=false,yaw=-.5,yv=0,goal=0,px=0,py=0,tx=0,ty=0,lx=0,ly=0,shown=false,vis=false,raf=0,last=0,acc=0,T=0;
  const C=N+1,H1=1/120;
  function size(){
    const m=mobile.matches,host=m?box:sec,r=host.getBoundingClientRect();if(!r.width)return;
    if(cv.parentNode!==host)host.insertBefore(cv,host.firstChild);
    W=r.width;H=r.height;S=m?Math.min(1,(W-90)/CW):Math.min(1.06,Math.max(.8,(H-150)/CH*.86));
    rd.setPixelRatio(Math.min(devicePixelRatio||1,m?1.75:2));rd.setSize(W,H,false);
    cam.aspect=W/H;cam.position.z=H/2/Math.tan(FOV*Math.PI/360);cam.updateProjectionMatrix();
    const cx=m?W/2:Math.max(W*.74,W/2),top=m?96:Math.max(110,(H-CH*S)/2+36);
    anchor.set((cx-W/2)/S,(H/2+30)/S,0);LEN=Math.max(60,(top+30)/S-32);seg=LEN/N;sc.scale.setScalar(S);
    if(shown)return;
    for(let i=0;i<=C;i++){pts[i].copy(anchor);pts[i].y+=i*9+(i===C?DIST:0);pts[i].x+=i*4;old[i].copy(pts[i])}
  }
  function step(){
    T+=H1;const m=mobile.matches;
    for(let i=1;i<=C;i++){if(i===C&&drag)continue;const p=pts[i],o=old[i],k=i===C?.9955:.985;
      d.subVectors(p,o).multiplyScalar(k);o.copy(p);p.add(d);p.y-=2700*H1*H1;
      if(i===C){p.x+=Math.sin(T*.9)*16*H1*H1*3;p.z+=(-p.z*9+Math.cos(T*.7)*60)*H1*H1}}
    if(drag){old[C].copy(pts[C]);pts[C].lerp(want,.22)}
    for(let n=0;n<24;n++){pts[0].copy(anchor);
      for(let i=0;i<N;i++){const a=pts[i],b=pts[i+1];d.subVectors(b,a);const l=d.length()||1,f=(l-seg)/l;if(i===0)b.addScaledVector(d,-f);else{a.addScaledVector(d,f*.5);b.addScaledVector(d,-f*.5)}}
      const a=pts[N],b=pts[C];d.subVectors(b,a);const l=d.length()||1,f=(l-DIST)/l,w=drag?0:.05;a.addScaledVector(d,f*(1-w));b.addScaledVector(d,-f*w)}
    if(!drag){d.subVectors(pts[C],anchor);const mx=LEN+DIST,l=d.length();if(l>mx)pts[C].copy(anchor).addScaledVector(d,mx/l)}
    pts[C].z=Math.max(-95,Math.min(260,pts[C].z));
    const k=drag?6:34;yv+=((goal-yaw)*k-yv*(drag?2.2:3.4))*H1;yaw+=yv*H1;
    lx+=(tx-lx)*.05;ly+=(ty-ly)*.05;
  }
  const up=new Vector3(),rt=new Vector3(),fw=new Vector3(),mt=new Matrix4(),qy=new Quaternion(),qx=new Quaternion(),YA=new Vector3(0,1,0),XA=new Vector3(1,0,0),v=new Vector3(),tg=new Vector3(),wd=new Vector3();
  const curve=new CatmullRomCurve3(pts.slice(0,N+1));
  function pose(){
    up.subVectors(pts[N],pts[C]).normalize();fw.set(0,0,1).addScaledVector(up,-up.z).normalize();rt.crossVectors(up,fw);mt.makeBasis(rt,up,fw);
    card.position.copy(pts[C]);card.quaternion.setFromRotationMatrix(mt);
    qy.setFromAxisAngle(YA,yaw+lx*.42);qx.setFromAxisAngle(XA,ly*.22);card.quaternion.multiply(qx).multiply(qy);
    crimp.position.copy(pts[N]);crimp.quaternion.setFromRotationMatrix(mt);const tw=.7*Math.sin(yaw+lx*.42);qy.setFromAxisAngle(YA,tw);crimp.quaternion.multiply(qy);
    for(let i=0;i<=SEG;i++){const t=i/SEG;curve.getPoint(t,v);curve.getTangent(t,tg);const a=tw*t*t;wd.set(Math.cos(a),0,-Math.sin(a));wd.addScaledVector(tg,-wd.dot(tg)).normalize().multiplyScalar(18);
      const o=i*6;rp[o]=v.x-wd.x;rp[o+1]=v.y-wd.y;rp[o+2]=v.z-wd.z;rp[o+3]=v.x+wd.x;rp[o+4]=v.y+wd.y;rp[o+5]=v.z+wd.z;const y=1-t*LEN/432;ru[i*4+1]=y;ru[i*4+3]=y}
    rg.attributes.position.needsUpdate=true;rg.attributes.uv.needsUpdate=true;rg.computeVertexNormals();
    const cx=anchor.x*S;spot.position.set(cx-260+lx*420,260+ly*-260,1250);spot.target.position.set(cx+lx*70,-10,-150);
    foil.material.uniforms.L.value.set(lx,ly);foil.material.uniforms.K.value=Math.min(.5,Math.abs(yv)*.05);
  }
  function frame(now){raf=0;if(!vis||document.hidden){return}
    acc+=Math.min(.05,(now-last)/1000);last=now;while(acc>=H1){step();acc-=H1}
    pose();rd.render(sc,cam);raf=requestAnimationFrame(frame)}
  function go(){if(!raf&&vis&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame)}}

  const ray=new Raycaster(),nd=new Vector2(),hitB=[body,front,back];
  function loc(e){const r=cv.getBoundingClientRect();px=e.clientX-r.left;py=e.clientY-r.top;return r}
  function over(e){loc(e);nd.set(px/W*2-1,1-py/H*2);ray.setFromCamera(nd,cam);return ray.intersectObjects(hitB,false).length>0}
  const world=o=>o.set((px-W/2)/S,(H/2-py)/S,0);
  let sx=0,sy=0,st0=0,moved=0,mxp=0,id=null;
  function flip(dir){goal=Math.round((goal+(dir||1)*Math.PI)/Math.PI)*Math.PI;yv+=(dir||1)*5;old[C].z=pts[C].z-1.6;go()}
  const typed=e=>e.pointerType!=="touch";
  sec.addEventListener("pointermove",e=>{
    if(drag&&e.pointerId!==id)return;
    if(typed(e)||drag){const o=drag||over(e);if(drag)loc(e);sec.classList.toggle("on3d",o);
      tx=Math.max(-1,Math.min(1,(px/W-(mobile.matches?.5:.74))*2.2));ty=Math.max(-1,Math.min(1,(py/H-.5)*2))}
    if(drag){moved+=Math.abs(e.clientX-mxp);yv+=(e.clientX-mxp)*.05;mxp=e.clientX;moved+=Math.abs(e.clientY-sy)>6?1:0;
      world(want).add(grab);want.z=90;d.subVectors(want,anchor);const mx=(LEN+DIST)*1.06,l=d.length();if(l>mx)want.copy(anchor).addScaledVector(d,mx/l)}
  });
  sec.addEventListener("pointerdown",e=>{if(e.button||e.target.closest("a,button")||!over(e))return;
    drag=true;id=e.pointerId;moved=0;sx=mxp=e.clientX;sy=e.clientY;st0=performance.now();world(grab);grab.set(pts[C].x-grab.x,pts[C].y-grab.y,0);want.copy(pts[C]);want.z=90;
    try{cv.setPointerCapture(id)}catch(_){ }sec.classList.add("drag3d");if(typed(e))e.preventDefault();go()});
  function end(e){if(!drag||e.pointerId!==id)return;drag=false;sec.classList.remove("drag3d");if(!typed(e))tx=ty=0;
    if(e.type==="pointerup"&&moved<8&&performance.now()-st0<450){flip(e.clientX<cv.getBoundingClientRect().left+W/2+pts[C].x*S?-1:1);return}
    goal=Math.round((yaw+yv*.22)/Math.PI)*Math.PI}
  sec.addEventListener("pointerup",end);sec.addEventListener("pointercancel",end);
  sec.addEventListener("pointerleave",()=>{if(!drag){tx=ty=0;sec.classList.remove("on3d")}});
  let ls=scrollY;addEventListener("scroll",()=>{const q=scrollY-ls;ls=scrollY;if(vis&&shown&&!drag){old[C].x-=Math.max(-2.4,Math.min(2.4,q*.03));yv+=Math.max(-.5,Math.min(.5,q*.006))}},{passive:true});
  if("DeviceOrientationEvent" in window&&!DeviceOrientationEvent.requestPermission&&matchMedia("(hover:none)").matches)addEventListener("deviceorientation",e=>{if(e.gamma===null||drag)return;tx=Math.max(-1,Math.min(1,e.gamma/28));ty=Math.max(-1,Math.min(1,(e.beta-45)/35))});

  new ResizeObserver(()=>{size();if(vis)go()}).observe(sec);
  new IntersectionObserver(es=>{const x=es[es.length-1];vis=x.isIntersecting;if(x.intersectionRatio>.2)shown=true;if(vis)go()},{threshold:[0,.21,.5]}).observe(box);
  addEventListener("visibilitychange",go);document.addEventListener("visibilitychange",go);
  new MutationObserver(()=>{backT.dispose();backT=tex(drawBack());back.material.map=back.material.emissiveMap=backT;back.material.needsUpdate=true}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();vis=false;cv.remove();sec.classList.remove("b3d")});
  size();pose();rd.render(sc,cam);sec.classList.add("b3d");
  return {flip,advance:t=>{shown=true;for(let i=0;i<t/H1;i++)step();pose();rd.render(sc,cam)},state:()=>({x:pts[C].x,y:pts[C].y,yaw,goal,drag})};
}
