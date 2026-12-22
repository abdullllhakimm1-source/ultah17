/* kue3d.js - setelah film selesai: adegan 3D kue ulang tahun, tiup lilin, lalu surat.
   Pakai three.js (dimuat otomatis; kalau mau offline taruh three.min.js r128 di folder yang sama).
   Pengganti kue.js: di index.html ganti <script src="kue.js"> menjadi <script src="kue3d.js"> */
(function(){
const FOTO='data:image/jpeg;base64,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';
const SURAT=`Selamat ulang tahun yang ke-17, {nama}.

Terima kasih sudah jadi bagian paling indah di hari-hariku. Semoga umur barumu penuh tawa, sehat, dan semua yang kamu impikan satu per satu jadi nyata.

Aku nggak janji jadi sempurna, tapi aku janji akan terus ada buat kamu.

Dengan sayang,
Aku`;

const css=`
#kue{position:fixed;inset:0;z-index:55;overflow:hidden;opacity:0;transition:opacity 1.2s;background:radial-gradient(60% 50% at 25% 20%,#6b2556,transparent 70%),radial-gradient(60% 55% at 80% 85%,#3a1a5c,transparent 70%),#12081a}
#kue[hidden]{display:none}
#kue.on{opacity:1}
.k-vd{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.k-vl{position:absolute;inset:0;background:linear-gradient(rgba(18,8,26,.25),rgba(18,8,26,.5))}
.k-cv{position:absolute;inset:0}
.k-cv canvas{width:100%;height:100%;display:block}
.k-cap{position:absolute;top:calc(env(safe-area-inset-top,0px) + 9vh);left:0;right:0;text-align:center;padding:0 22px;font:600 clamp(1.4rem,5vw,2.3rem)/1.25 Fraunces,Georgia,serif;color:#fff3ee;text-shadow:0 2px 20px rgba(0,0,0,.7);z-index:3;min-height:3em;pointer-events:none}
.k-cap span{display:inline-block;animation:kpop .6s cubic-bezier(.2,1.5,.4,1) both}
@keyframes kpop{from{opacity:0;transform:translateY(14px) scale(.7)}to{opacity:1;transform:none}}
.k-x{position:absolute;top:calc(env(safe-area-inset-top,0px) + 16px);right:14px;z-index:6;width:40px;height:40px;padding:0;font-size:1.5rem}
.k-bt{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 7vh);display:flex;justify-content:center;z-index:4}
.k-blow{font-size:1.15rem;padding:.9em 2em;animation:kglow 2.2s ease-in-out infinite}
.k-blow[hidden]{display:none}
@keyframes kglow{0%,100%{box-shadow:0 0 0 0 rgba(255,143,163,.55)}50%{box-shadow:0 0 0 16px rgba(255,143,163,0)}}
.k-lt{position:fixed;left:50%;top:50%;z-index:7;width:min(90vw,460px);max-height:82vh;overflow:auto;transform:translate(-50%,-50%) scale(.6) rotate(-3deg);opacity:0;transition:transform .9s cubic-bezier(.2,1.3,.4,1),opacity .6s;background:#fffdfa;color:#2a1230;border-radius:6px;padding:34px 28px 26px;box-shadow:0 30px 80px rgba(0,0,0,.65);font-family:Fraunces,Georgia,serif}
.k-lt[hidden]{display:none}
.k-lt.show{opacity:1;transform:translate(-50%,-50%)}
.k-lt h3{font-size:1.6rem;margin:0 0 16px;color:#b5486a}
.k-lt p{margin:0 0 14px;font-size:1.08rem;line-height:1.65;white-space:pre-line;opacity:0;animation:kfade .8s forwards}
@keyframes kfade{to{opacity:1}}
.k-lt button{margin-top:6px;border-color:rgba(42,18,48,.35);background:#2a1230;color:#fff3ee}
@media(prefers-reduced-motion:reduce){.k-lt{transition:none}.k-blow{animation:none}}
/* tombol jadi tulisan saja */
.k-blow,.k-open{background:none!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important;transform:none!important;padding:.3em 1em!important;color:#ffd98a!important;font:600 clamp(1.5rem,5vw,2.2rem) Fraunces,Georgia,serif!important;text-shadow:0 2px 16px #000,0 0 26px rgba(255,200,100,.55);animation:ktap 2.2s ease-in-out infinite!important}
@keyframes ktap{50%{opacity:.45}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* lagu ulang tahun untuk adegan kue (sound/selamat-ulang-tahun.mp3) */
const SONG='sound/selamat-ulang-tahun.mp3';
let song=null,musicWas=false;
function songOn(){
  const m=document.getElementById('aud');
  if(!song){musicWas=!!(m&&!m.paused);if(musicWas)m.pause()}else song.pause();
  song=new Audio(SONG);song.loop=true;song.volume=.9;
  song.play().catch(()=>{const f=()=>{removeEventListener('pointerdown',f);if(song)song.play().catch(()=>{})};addEventListener('pointerdown',f)});
}
function songOff(){
  const s=song;song=null;
  if(s){let v=s.volume;const i=setInterval(()=>{v-=.1;if(v<=0){clearInterval(i);s.pause()}else s.volume=v},80)}
  const m=document.getElementById('aud');
  if(musicWas&&m){musicWas=false;m.play().catch(()=>{})}
}

const ov=document.createElement('div');ov.id='kue';ov.hidden=true;document.body.appendChild(ov);
const q=s=>ov.querySelector(s);
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let tok=0;

/* ---- muat three.js (lokal dulu, lalu CDN) ---- */
const ready=new Promise(res=>{
  if(window.THREE)return res(true);
  const list=['three.min.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
  const next=()=>{
    const src=list.shift();if(!src)return res(false);
    const s=document.createElement('script');s.src=src;
    s.onload=()=>res(!!window.THREE);
    s.onerror=()=>{s.remove();next()};
    document.head.appendChild(s);
  };
  next();
});

function build(){
  ov.className='';
  ov.innerHTML=`<video class="k-vd" id="kVd" src="video/ultah.mp4" autoplay muted loop playsinline preload="auto"></video><div class="k-vl"></div><div class="k-cv" id="kCv"></div><div class="k-cap" id="kCap"></div><button class="k-x" id="kX" aria-label="Tutup">×</button>
  <div class="k-bt"><button class="main k-blow" id="kBlow" hidden>Klik untuk tiup</button><button class="main k-blow" id="kOpen" hidden>Klik untuk buka</button></div>
  <div class="k-lt" id="kLt" hidden></div>`;
}
function cap(t){q('#kCap').innerHTML=t.split(' ').map((w,i)=>`<span style="animation-delay:${i*.07}s">${esc(w)}</span> `).join('')}
function close(){tok++;songOff();ov.classList.remove('on');setTimeout(()=>{if(!ov.classList.contains('on'))ov.hidden=true},1200)}

/* ================= adegan 3D ================= */
function setup(my){
  const THREE=window.THREE;
  const cv=q('#kCv');
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  cv.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(40,1,.1,100);
  const V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const mat=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.7,metalness:0},o||{}));
  const basic=(c,o)=>new THREE.MeshBasicMaterial(Object.assign({color:c,side:THREE.DoubleSide},o||{}));
  const ease=p=>p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
  const back=p=>{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)};

  /* tween */
  const tws=[];
  const tw=(dur,fn,e)=>new Promise((res,rej)=>tws.push({t0:performance.now(),dur,fn,ease:e||ease,res:()=>my===tok?res():rej(0)}));
  const w=ms=>wait(ms).then(()=>{if(my!==tok)throw 0});

  /* ---- layout ---- */
  const L={por:false,camZ:8.2,bx:-1.9,bx2:-2.6};
  const cam={x:0,y:2.5,lx:-.3,ly:1.3,k:1};
  function layout(){
    const W=cv.clientWidth||innerWidth,H=cv.clientHeight||innerHeight;
    renderer.setSize(W,H);camera.aspect=W/H;camera.updateProjectionMatrix();
    L.por=W/H<.75;L.camZ=L.por?13.5:8.2;L.bx2=L.por?-1.4:-2.6;
  }
  layout();addEventListener('resize',layout);

  /* ---- cahaya & lantai ---- */
  scene.add(new THREE.HemisphereLight(0xffe2ee,0x2a1a40,.65));
  const dl=new THREE.DirectionalLight(0xfff0e0,.7);dl.position.set(3,6,5);scene.add(dl);
  const shTex=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const r=g.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'rgba(0,0,0,.5)');r.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)})();
  const shadow=(rad)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(rad*2,rad*2),new THREE.MeshBasicMaterial({map:shTex,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.005;return m};

  /* kilau melayang */
  const N=160,pp=new Float32Array(N*3);
  for(let i=0;i<N;i++){pp[i*3]=(Math.random()-.5)*14;pp[i*3+1]=Math.random()*6;pp[i*3+2]=(Math.random()-.5)*6-1}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pp,3));
  const sparkle=new THREE.Points(pg,new THREE.PointsMaterial({size:.07,color:0xffd98a,transparent:true,opacity:.7,depthWrite:false}));
  scene.add(sparkle);

  /* ---- tekstur ---- */
  const canvasTex=(cw,ch,draw)=>{const c=document.createElement('canvas');c.width=cw;c.height=ch;draw(c.getContext('2d'),cw,ch);return new THREE.CanvasTexture(c)};
  const flameTex=canvasTex(64,96,(g,cw,ch)=>{const r=g.createRadialGradient(32,62,2,32,62,34);r.addColorStop(0,'rgba(255,252,210,1)');r.addColorStop(.35,'rgba(255,190,70,.9)');r.addColorStop(1,'rgba(255,110,20,0)');g.fillStyle=r;g.fillRect(0,0,cw,ch)});
  const puffTex=canvasTex(64,64,(g,cw,ch)=>{const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(225,210,220,.85)');r.addColorStop(1,'rgba(225,210,220,0)');g.fillStyle=r;g.fillRect(0,0,cw,ch)});
  function flame(sx,sy){
    const s=new THREE.Sprite(new THREE.SpriteMaterial({map:flameTex,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));
    s.userData={sx,sy,k:0};s.scale.set(0,0,1);return s;
  }

  /* ---- kue ---- */
  const cake=new THREE.Group();scene.add(cake);cake.add(shadow(2.3));
  const plate=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.5,.08,48),mat(0xf3e6ea,{roughness:.4}));plate.position.y=.04;cake.add(plate);
  const tiers=[[1.2,.6,.38,0xff8fa3],[.9,.55,.955,0xffb28a],[.62,.5,1.48,0xffd9c7]];
  tiers.forEach(t=>{
    const m=new THREE.Mesh(new THREE.CylinderGeometry(t[0],t[0],t[1],48),mat(t[3]));m.position.y=t[2];cake.add(m);
    const r=new THREE.Mesh(new THREE.TorusGeometry(t[0],.07,12,64),mat(0xfff3ee,{roughness:.4}));r.rotation.x=Math.PI/2;r.position.y=t[2]+t[1]/2;cake.add(r);
    const r2=new THREE.Mesh(new THREE.TorusGeometry(t[0],.05,10,64),mat(0xfff3ee,{roughness:.4}));r2.rotation.x=Math.PI/2;r2.position.y=t[2]-t[1]/2+.04;cake.add(r2);
  });
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;const c=new THREE.Mesh(new THREE.SphereGeometry(.08,14,10),mat(0xc0344f,{roughness:.3}));c.position.set(Math.cos(a)*1.0,.77,Math.sin(a)*1.0);cake.add(c)}
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const c=new THREE.Mesh(new THREE.SphereGeometry(.06,12,8),mat(0xf6c177,{roughness:.3}));c.position.set(Math.cos(a)*.72,1.28,Math.sin(a)*.72);cake.add(c)}
  const num=canvasTex(128,64,(g,cw,ch)=>{g.fillStyle='#b5486a';g.font='600 52px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText('17',64,34)});
  const plaque=new THREE.Mesh(new THREE.PlaneGeometry(.6,.3),new THREE.MeshBasicMaterial({map:num,transparent:true}));
  plaque.position.set(0,.955,.905);cake.add(plaque);

  const cf=[],lights=[],lk=[0,0];
  [-.2,.2].forEach((x,i)=>{
    const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.45,16),mat(0xffe29a));c.position.set(x,1.955,0);cake.add(c);
    for(let j=0;j<3;j++){const b=new THREE.Mesh(new THREE.TorusGeometry(.052,.012,6,16),mat(0xf08aa0));b.rotation.x=Math.PI/2;b.position.set(x,1.83+j*.13,0);cake.add(b)}
    const f=flame(.3,.48);f.position.set(x,2.3,0);cake.add(f);cf.push(f);
    const l=new THREE.PointLight(0xffb347,0,6,1.5);l.position.set(x,2.4,.2);cake.add(l);lights.push(l);
  });

  /* ---- karakter ---- */
  const skin=0xd9a67e,jk=0x1b1b20,ARM=.85;
  const boy=new THREE.Group();scene.add(boy);boy.add(shadow(.9));
  const body=new THREE.Group();boy.add(body);
  const B={hop:0,ph:0,amp:0,sway:false};
  function leg(x){
    const g=new THREE.Group();g.position.set(x,.5,0);
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.5,16),mat(0x252540));m.position.y=-.25;g.add(m);
    const f=new THREE.Mesh(new THREE.BoxGeometry(.28,.12,.4),mat(0xeeeeee));f.position.set(0,-.46,.07);g.add(f);
    body.add(g);return g;
  }
  const legL=leg(-.2),legR=leg(.2);
  const torso=new THREE.Mesh(new THREE.CylinderGeometry(.42,.5,.8,24),mat(jk));torso.position.y=.9;body.add(torso);
  const shirt=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.1,20),mat(0x0d0d12));shirt.position.y=1.32;body.add(shirt);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.25,14),mat(skin));neck.position.y=1.4;body.add(neck);

  const Zax=V(0,0,1);
  const dirQ=d=>new THREE.Quaternion().setFromUnitVectors(Zax,d.clone().normalize());
  function arm(x){
    const p=new THREE.Group();p.position.set(x,1.2,0);
    const a=new THREE.Mesh(new THREE.CylinderGeometry(.12,.11,ARM,14),mat(jk));a.rotation.x=Math.PI/2;a.position.z=ARM/2;p.add(a);
    const h=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),mat(skin));h.position.z=ARM+.04;p.add(h);
    const sh=new THREE.Mesh(new THREE.SphereGeometry(.14,16,12),mat(jk));p.add(sh);
    p.userData={q:dirQ(V(Math.sign(x)*.1,-1,.05)),wave:0,sgn:Math.sign(x)};
    body.add(p);return p;
  }
  const armN=arm(-.52),armF=arm(.52);   /* armN = lengan yang dekat kamera saat menghadap kue */
  const rest=p=>dirQ(V(p.userData.sgn*.1,-1,.05));
  function aimQ(p,wp){boy.updateMatrixWorld(true);const l=body.worldToLocal(wp.clone()).sub(p.position);return dirQ(l)}
  const armTo=(p,qb,dur)=>{const qa=p.userData.q.clone();return tw(dur,e=>{p.userData.q.copy(qa).slerp(qb,e)})};

  /* kepala: foto ditempel di bola */
  const headG=new THREE.Group();headG.position.y=1.95;body.add(headG);
  const hc=document.createElement('canvas');hc.width=1024;hc.height=512;const hg=hc.getContext('2d');
  const headTex=new THREE.CanvasTexture(hc);
  function paintHead(img){
    hg.fillStyle='#17120f';hg.fillRect(0,0,1024,512);
    hg.fillStyle='#d9a67e';hg.fillRect(0,350,1024,162);
    hg.beginPath();hg.ellipse(256,300,140,150,0,0,Math.PI*2);hg.fill();
    if(img){
      const o=document.createElement('canvas');o.width=o.height=360;const og=o.getContext('2d');
      og.drawImage(img,0,0,360,360);
      og.globalCompositeOperation='destination-in';
      const gr=og.createRadialGradient(180,180,95,180,180,178);gr.addColorStop(0,'rgba(0,0,0,1)');gr.addColorStop(1,'rgba(0,0,0,0)');
      og.fillStyle=gr;og.fillRect(0,0,360,360);
      hg.drawImage(o,256-165,266-165,330,330);
    }else{
      hg.fillStyle='#17120f';hg.beginPath();hg.arc(220,270,12,0,7);hg.arc(292,270,12,0,7);hg.fill();
      hg.strokeStyle='#17120f';hg.lineWidth=7;hg.beginPath();hg.arc(256,300,34,.2,Math.PI-.2);hg.stroke();
    }
    headTex.needsUpdate=true;
  }
  paintHead(null);
  const im=new Image();im.onload=()=>paintHead(im);im.src=FOTO;
  const head=new THREE.Mesh(new THREE.SphereGeometry(.55,48,32),mat(0xffffff,{map:headTex,emissive:0x3a2a22,roughness:.9}));headG.add(head);
  const hair=new THREE.Mesh(new THREE.SphereGeometry(.585,32,16,0,Math.PI*2,0,Math.PI*.3),mat(0x17120f,{roughness:1}));
  hair.position.set(0,.05,-.07);headG.add(hair);
  [-1,1].forEach(s=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.11,12,10),mat(skin));e.position.set(s*.55,-.03,-.03);headG.add(e)});

  /* korek api panjang di tangan kanan */
  const mt=new THREE.Group();mt.visible=false;armN.add(mt);
  const stick=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1,8),mat(0xd9a066));stick.rotation.x=Math.PI/2;mt.add(stick);
  const mh=new THREE.Mesh(new THREE.SphereGeometry(.06,12,8),mat(0xc0344f));mt.add(mh);
  const mf=flame(.26,.4);mt.add(mf);
  function setMatch(len){const z0=ARM+.1;stick.scale.set(1,len,1);stick.position.z=z0+len/2;mh.position.z=z0+len;mf.position.set(0,.1,z0+len)}

  /* ---- amplop ---- */
  const env=new THREE.Group();env.visible=false;scene.add(env);
  const eb=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1),basic(0xf2a995));eb.position.z=-.01;env.add(eb);
  const paper=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.9),basic(0xfffdfa));env.add(paper);
  const ps=new THREE.Shape();ps.moveTo(-.75,.5);ps.lineTo(0,-.05);ps.lineTo(.75,.5);ps.lineTo(.75,-.5);ps.lineTo(-.75,-.5);ps.closePath();
  const pocket=new THREE.Mesh(new THREE.ShapeGeometry(ps),basic(0xffc7b4));pocket.position.z=.02;env.add(pocket);
  const hinge=new THREE.Group();hinge.position.set(0,.5,.03);env.add(hinge);
  const fs=new THREE.Shape();fs.moveTo(-.75,0);fs.lineTo(.75,0);fs.lineTo(0,-.55);fs.closePath();
  hinge.add(new THREE.Mesh(new THREE.ShapeGeometry(fs),basic(0xffb09a)));
  const seal=new THREE.Mesh(new THREE.CircleGeometry(.1,20),basic(0xc0344f));seal.position.set(0,-.4,.01);hinge.add(seal);

  /* ---- asap ---- */
  const smoke=[];
  function puff(wp){
    for(let i=0;i<9;i++){
      const s=new THREE.Sprite(new THREE.SpriteMaterial({map:puffTex,transparent:true,depthWrite:false,opacity:.8}));
      s.position.copy(wp);s.position.x+=(Math.random()-.5)*.1;s.scale.set(.2,.2,1);
      s.userData={vx:(Math.random()-.5)*.25,vy:.5+Math.random()*.5,life:0,max:1.6+Math.random()*.8,d:i*.06};
      scene.add(s);smoke.push(s);
    }
  }

  /* ---- pointer parallax ---- */
  const ptr={x:0,y:0};
  const onMove=e=>{ptr.x=(e.clientX/innerWidth-.5)*2;ptr.y=(e.clientY/innerHeight-.5)*2};
  addEventListener('pointermove',onMove);

  /* ---- loop ---- */
  let last=performance.now(),raf=0;const t0=last;
  function frame(now){
    if(my!==tok){
      cancelAnimationFrame(raf);removeEventListener('resize',layout);removeEventListener('pointermove',onMove);
      try{renderer.dispose();renderer.forceContextLoss()}catch(e){}
      return;
    }
    raf=requestAnimationFrame(frame);
    const t=(now-t0)/1000,dt=Math.min(.05,(now-last)/1000);last=now;
    for(let i=tws.length-1;i>=0;i--){
      const x=tws[i],p=Math.min(1,(now-x.t0)/x.dur);
      x.fn(x.ease(p));
      if(p>=1){tws.splice(i,1);x.res()}
    }
    /* karakter */
    body.position.y=B.hop+Math.sin(t*2)*.025;
    headG.rotation.x=Math.sin(t*1.5)*.04;
    legL.rotation.x=Math.sin(B.ph)*B.amp;legR.rotation.x=-Math.sin(B.ph)*B.amp;
    [armN,armF].forEach(p=>{
      p.quaternion.copy(p.userData.q);
      if(p.userData.wave)p.rotateY(Math.sin(t*10)*p.userData.wave);
    });
    /* api & cahaya */
    const fl=(s,k)=>{const j=1+Math.sin(t*28+s.id)*.07;s.scale.set(s.userData.sx*k*j,s.userData.sy*k*(1+(j-1)*1.5),1)};
    cf.forEach((s,i)=>{fl(s,s.userData.k);lights[i].intensity=lk[i]*(.85+.15*Math.sin(t*25+i*2))});
    fl(mf,mf.userData.k);
    /* asap */
    for(let i=smoke.length-1;i>=0;i--){
      const s=smoke[i],u=s.userData;
      if(u.d>0){u.d-=dt;s.visible=false;continue}
      s.visible=true;u.life+=dt;
      s.position.y+=u.vy*dt;s.position.x+=u.vx*dt;
      const k=u.life/u.max;s.scale.setScalar(.2+k*.9);s.material.opacity=Math.max(0,.8*(1-k));
      if(k>=1){scene.remove(s);s.material.dispose();smoke.splice(i,1)}
    }
    /* kilau */
    const a=pg.attributes.position;
    for(let i=0;i<N;i++){let y=a.getY(i)+dt*.18;if(y>6)y=0;a.setY(i,y)}
    a.needsUpdate=true;
    if(B.sway&&env.visible)env.rotation.y=Math.sin(t*1.2)*.12;
    /* kamera */
    camera.position.set(cam.x+ptr.x*.8+Math.sin(t*.25)*.4,cam.y-ptr.y*.3,L.camZ*cam.k);
    camera.lookAt(cam.lx,cam.ly,0);
    renderer.render(scene,camera);
  }
  raf=requestAnimationFrame(frame);

  /* ---- alur adegan ---- */
  const waitClick=btn=>new Promise(r=>{btn.onclick=r;cv.onclick=r;cv.style.cursor='pointer'});
  const flameWorld=i=>{const v=V(0,0,0);cake.updateMatrixWorld(true);cf[i].getWorldPosition(v);v.y-=.12;return v};

  async function run(){
    boy.position.set(-12,0,.3);boy.rotation.y=Math.PI/2;
    cake.position.y=-3.5;cake.rotation.y=-Math.PI;
    armN.userData.q=rest(armN);armF.userData.q=rest(armF);

    /* kue naik */
    await tw(1800,e=>{cake.position.y=-3.5+3.5*e;cake.rotation.y=-Math.PI+Math.PI*e});
    await w(900);

    /* karakter jalan masuk */
    cap('Sebentar ya, aku nyalain lilinnya dulu');
    B.amp=.6;
    await tw(2800,e=>{boy.position.x=-12+(L.bx+12)*e;B.ph=e*42;B.hop=Math.abs(Math.sin(e*21))*.1},p=>p);
    B.amp=0;B.hop=0;B.ph=0;
    armF.userData.q=dirQ(V(.5,1,.4));armF.userData.wave=.5;
    await w(1300);
    armF.userData.wave=0;await armTo(armF,rest(armF),600);

    /* pegang korek api */
    const s=V(0,0,0);armN.getWorldPosition(s);
    const t1=flameWorld(0),t2=flameWorld(1);
    setMatch(Math.max(.4,s.distanceTo(t1)-ARM-.1));
    mt.visible=true;
    await armTo(armN,dirQ(V(0,.25,1)),700);
    await tw(450,e=>{mf.userData.k=e});
    await armTo(armN,aimQ(armN,t1),1100);
    await Promise.all([tw(500,e=>{cf[0].userData.k=e;lk[0]=1.4*e}),w(500)]);
    await armTo(armN,aimQ(armN,t2),900);
    await Promise.all([tw(500,e=>{cf[1].userData.k=e;lk[1]=1.4*e}),w(500)]);
    await tw(350,e=>{mf.userData.k=1-e});
    mt.visible=false;
    await armTo(armN,rest(armN),800);

    /* tiup */
    cap('Make a wish dulu ya');
    const blow=q('#kBlow');blow.hidden=false;
    await waitClick(blow);cv.onclick=null;cv.style.cursor='';
    if(my!==tok)throw 0;
    blow.hidden=true;
    puff(flameWorld(0));puff(flameWorld(1));
    tw(350,e=>{cf.forEach((f,i)=>{f.userData.k=1-e;lk[i]=1.4*(1-e)})});
    if(typeof burst==='function'){burst(200,true);setTimeout(()=>burst(140,true),700)}
    cap('Semoga semua doamu terkabul');
    armN.userData.q=dirQ(V(-.5,1,.2));armF.userData.q=dirQ(V(.5,1,.2));armN.userData.wave=.35;armF.userData.wave=.35;
    await tw(1900,e=>{B.hop=Math.abs(Math.sin(e*3*Math.PI))*.5},p=>p);
    B.hop=0;
    await w(900);

    /* adegan surat */
    armN.userData.wave=0;armF.userData.wave=0;
    cap('Satu lagi…');
    armTo(armN,rest(armN),500);armTo(armF,rest(armF),500);
    const bx0=boy.position.x,bz0=boy.position.z,by0=boy.rotation.y;
    B.amp=.5;
    await Promise.all([
      tw(1500,e=>{cake.position.y=-3.5*e;cake.rotation.y=Math.PI*e;lk[0]=lk[1]=0}),
      tw(1800,e=>{boy.position.x=bx0+(0-bx0)*e;boy.position.z=bz0+(1.2-bz0)*e;boy.rotation.y=by0+(.1-by0)*e;B.ph=e*30;B.hop=Math.abs(Math.sin(e*15))*.08},p=>p),
      tw(1800,e=>{cam.k=1-.15*e})
    ]);
    B.amp=0;B.hop=0;B.ph=0;
    cap('Aku punya surat buat kamu');
    const ENV=1.2;
    env.visible=true;
    const hand=V(0,1.0,2.2);
    env.position.copy(hand);env.scale.setScalar(.01);
    const aimBoth=pos=>{armN.userData.q=aimQ(armN,pos);armF.userData.q=aimQ(armF,pos)};
    await tw(800,e=>{env.scale.setScalar(.5*e);aimBoth(env.position)},back);
    await w(500);
    const fin=V(0,1.8,3.6);
    await tw(1700,e=>{
      env.position.set(hand.x+(fin.x-hand.x)*e,hand.y+(fin.y-hand.y)*e+Math.sin(e*Math.PI)*.6,hand.z+(fin.z-hand.z)*e);
      env.scale.setScalar(.5+(ENV-.5)*e);
      if(e<.6)aimBoth(env.position);
    });
    armTo(armN,rest(armN),700);armTo(armF,rest(armF),700);
    B.sway=true;
    /* karakter minggir */
    const bx1=boy.position.x;B.amp=.5;
    await tw(1300,e=>{boy.position.x=bx1+(L.bx2-bx1)*e;boy.rotation.y=.1+.35*e;B.ph=e*24;B.hop=Math.abs(Math.sin(e*12))*.08},p=>p);
    B.amp=0;B.hop=0;B.ph=0;
    armF.userData.q=dirQ(V(.5,1,.4));armF.userData.wave=.5;

    cap('Ini surat buat kamu');
    const op=q('#kOpen');op.hidden=false;
    await waitClick(op);cv.onclick=null;cv.style.cursor='';
    if(my!==tok)throw 0;
    op.hidden=true;cap('');B.sway=false;
    await tw(400,e=>{env.rotation.y*=(1-e)});
    await tw(900,e=>{hinge.rotation.x=Math.PI*.95*e;seal.visible=e<.2});
    await tw(1000,e=>{paper.position.y=1.0*e});
    showLetter();
    await tw(800,e=>{env.scale.setScalar(ENV*(1-e))});
    env.visible=false;
  }
  return {run};
}

function showLetter(){
  const nama=(typeof S!=='undefined'&&S.cname)||document.getElementById('nm').textContent;
  const isi=((typeof S!=='undefined'&&S.letter)||SURAT).replace(/\{nama\}/g,nama);
  const lt=q('#kLt');
  lt.innerHTML='<h3>Untuk '+esc(nama)+'</h3>'+isi.split(/\n\s*\n/).map((p,i)=>`<p style="animation-delay:${1+i*1.1}s">${esc(p)}</p>`).join('')+'<button type="button" id="kTutup">Tutup</button>';
  lt.hidden=false;void lt.offsetWidth;lt.classList.add('show');
  q('#kTutup').onclick=close;
  if(typeof burst==='function')burst(160,true);
}

async function start(force){
  if(!force&&!ov.hidden&&ov.classList.contains('on'))return;
  const my=++tok;
  try{
    const fsEl=document.fullscreenElement||document.webkitFullscreenElement;
    if(fsEl)(document.exitFullscreen||document.webkitExitFullscreen).call(document);
    build();ov.hidden=false;void ov.offsetWidth;ov.classList.add('on');
    q('#kX').onclick=close;songOn();
    const vd=q('#kVd');vd.muted=true;vd.play().catch(()=>{});vd.onerror=()=>{vd.style.display='none'};
    cap('Filmnya sudah selesai. Tapi masih ada satu kejutan lagi.');
    const ok=await ready;
    if(my!==tok)return;
    let sc=null;
    if(ok){try{sc=setup(my)}catch(e){console.warn('3D gagal:',e)}}
    if(!sc){
      await wait(2200);if(my!==tok)return;
      cap('Ada surat buat kamu');await wait(1500);if(my!==tok)return;
      showLetter();return;
    }
    await sc.run();
  }catch(e){if(e!==0)console.warn(e)}
}

document.addEventListener('ended',e=>{
  const t=e.target;
  if(t&&t.closest&&t.closest('#cinema'))setTimeout(()=>start(false),2600);
},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden)close()});

/* tombol admin: uji adegan & ubah surat */
const ft=document.querySelector('footer');
if(ft){
  const box=document.createElement('div');
  box.className='row adm';box.style.cssText='justify-content:center;margin-top:10px';
  box.innerHTML='<button class="adm" id="kTes">Tes kue dan surat</button><button class="adm" id="kUbah">Ubah isi surat</button>';
  ft.insertBefore(box,ft.querySelector('p'));
  const d=document.createElement('dialog');d.id='dK';
  d.innerHTML='<form method="dialog"><h3>Isi surat</h3><label>Tulis suratmu. Pisahkan paragraf dengan baris kosong. {nama} diganti nama dia otomatis.</label><textarea id="kT" style="min-height:240px" maxlength="1500"></textarea><div class="row" style="margin-top:18px;justify-content:flex-end"><button type="button" id="kBatal">Batal</button><button class="main" type="submit">Simpan</button></div></form>';
  document.body.appendChild(d);
  box.querySelector('#kTes').onclick=()=>{if(role==='admin')start(true)};
  box.querySelector('#kUbah').onclick=()=>{if(role!=='admin')return;d.querySelector('#kT').value=S.letter||SURAT;d.showModal()};
  d.querySelector('#kBatal').onclick=()=>d.close();
  d.querySelector('form').onsubmit=()=>{if(role!=='admin')return;S.letter=d.querySelector('#kT').value;save()};
}
})();