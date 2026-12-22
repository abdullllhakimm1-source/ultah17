/* ==== script.js — aksi ubah khusus admin ==== */
const $=id=>document.getElementById(id);
const AKUN={nama:'admin',sandi:'cacacantik'};
const KEY='bday17';
let role=null; /* 'admin' setelah login, null untuk user biasa */

/* ---------- penyimpanan (IndexedDB) ---------- */
let _db;
function idb(){return _db||(_db=new Promise((res,rej)=>{const r=indexedDB.open('bday17',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
function idbSet(k,v){return idb().then(d=>new Promise((res,rej)=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)}))}
function idbGet(k){return idb().then(d=>new Promise((res,rej)=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}))}
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

/* ---------- file otomatis dari folder ---------- */
const MEDIA={bg:'video/latar.mp4',film:'film/film.mp4',lagu:['sound/jatuh-suka.mp3','sound/dunia-yang-nanti.mp3','sound/bersenja-gurau.mp3'],auto:0};

/* ---------- state awal ---------- */
let S={cname:'',cmsg:'',
moments:[
{id:1,date:'',title:'Pertama kali kita ketemu',text:'Tekan Putar cerita untuk lihat contohnya.',slides:[{img:'',cap:'Semuanya dimulai dari sini'},{img:'',cap:'Aku nggak nyangka kamu bakal jadi orang paling penting'},{img:'',cap:'Tambah fotomu lewat tombol Ubah'}]},
{id:2,date:'',title:'Hari yang paling aku ingat',text:'Ubah tulisan ini jadi ceritamu sendiri.',img:''}]};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
S.moments.forEach(m=>{if(!m.slides)m.slides=[{img:m.img||'',cap:m.text||m.title}]});
function save(){idbSet('state',S).catch(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){alert('Penyimpanan penuh. Coba pakai foto yang lebih sedikit.')}})}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- render kartu momen ---------- */
function paint(){
  if(S.cname)$('nm').textContent=S.cname;if(S.cmsg)$('msg').textContent=S.cmsg;
  if(S.cname)$('gateT').textContent='Ada kejutan buat '+S.cname;
  $('moments').innerHTML=S.moments.map(m=>`<article class="m">${m.slides[0]&&m.slides[0].img?`<img src="${m.slides[0].img}" alt="">`:''}<div>
  <time>${m.date?new Date(m.date+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):''}</time>
  <h3>${esc(m.title)}</h3><p>${esc(m.text)}</p>
  <button class="main" data-v="${m.id}">Putar cerita (${m.slides.length})</button> <button class="adm" data-e="${m.id}">Ubah</button> <button class="adm" data-d="${m.id}">Hapus</button></div></article>`).join('')||'<p class="sub">Belum ada momen. Tambahkan yang pertama.</p>';
}
paint();

/* ---------- video latar ---------- */
const bg=$('bg');
bg.onloadeddata=()=>$('veil').classList.add('on');
bg.onerror=()=>{if(bg.getAttribute('src')!==MEDIA.bg)return;bg.removeAttribute('src');bg.load();$('veil').classList.remove('on')};
bg.src=MEDIA.bg;

/* ---------- lagu ---------- */
const aud=$('aud');
const T=[{n:'Jatuh Suka',a:'Tulus'},{n:'Dunia Yang Nanti',a:'Raim Laode'},{n:'Bersenja Gurau',a:'Raim Laode'}];
let cur=-1;const files={...MEDIA.lagu};
function drawTracks(){
  $('tracks').innerHTML=T.map((t,i)=>`<div class="track ${cur===i?'on':''}"><div><b>${t.n}</b><span>${t.a}${files[i]?' · siap diputar':''}</span></div>
  <div class="row"><button class="adm" data-f="${i}">${files[i]?'Ganti file':'Ambil file lagu'}</button><button class="main" data-p="${i}">${cur===i&&!aud.paused?'Jeda':'Putar'}</button></div></div>`).join('');
}
drawTracks();
function playTrack(i){if(!files[i])return;if(cur!==i){aud.src=files[i];cur=i}aud.play().catch(()=>{});drawTracks()}
aud.onended=()=>{for(let k=1;k<=T.length;k++){const j=(cur+k)%T.length;if(files[j]){playTrack(j);return}}};
aud.onerror=()=>{if(cur>=0){delete files[cur];cur=-1;$('disc').classList.remove('spin');drawTracks()}};
aud.onpause=aud.onplay=()=>{drawTracks();$('disc').classList.toggle('spin',!aud.paused)};

/* ---------- film default ---------- */
function showFilm(u,name){const c=$('cinema');c.innerHTML='<video controls playsinline></video>';const v=c.firstChild;v.onplay=()=>{if(!aud.paused)aud.pause()};v.src=u;$('fname').textContent=name||'';return v}
function loadFilm(src){const c=$('cinema');c.innerHTML='<video controls playsinline preload="metadata"></video>';const v=c.firstChild;
  v.onerror=()=>{if(c.firstChild===v)c.innerHTML='<p id="cinP">Belum ada film.</p>'};v.onplay=()=>{if(!aud.paused)aud.pause()};v.src=src}
loadFilm(MEDIA.film);

/* ---------- kaset lagu ---------- */
function togglePlayer(show){const p=$('player');p.hidden=show===undefined?!p.hidden:!show;$('disc').setAttribute('aria-expanded',String(!p.hidden))}
$('disc').onclick=()=>togglePlayer();
$('hDisc').onclick=()=>togglePlayer(true);
addEventListener('keydown',e=>{if(e.key==='Escape')togglePlayer(false)});

/* ---------- nama & pesan (admin) ---------- */
$('setTxt').onclick=()=>{
  if(role!=='admin')return;
  $('tN').value=S.cname||$('nm').textContent;$('tM').value=S.cmsg||$('msg').textContent;$('dT').showModal()
};
$('tX').onclick=()=>$('dT').close();
$('dT').querySelector('form').onsubmit=()=>{
  if(role!=='admin')return;
  S.cname=$('tN').value.trim();S.cmsg=$('tM').value.trim();save();paint()
};

/* ---------- login ---------- */
function setRole(r){role=r;document.body.classList.toggle('admin',r==='admin');$('lg').textContent=r?'keluar ('+r+')':'masuk'}
$('lg').onclick=e=>{e.preventDefault();if(role){setRole(null)}else{$('lE').textContent='';$('lP').value='';$('dL').showModal()}};
$('lX').onclick=()=>$('dL').close();
$('fL').onsubmit=async e=>{e.preventDefault();const u=$('lU').value.trim().toLowerCase();
  if(u===AKUN.nama&&$('lP').value===AKUN.sandi){setRole(u);$('dL').close()}
  else $('lE').textContent='Nama akun atau sandi salah.'};

/* ---------- konfeti ---------- */
const fx=$('fx'),cx=fx.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let P=[],raf=0;
function size(){fx.width=innerWidth;fx.height=innerHeight}size();addEventListener('resize',size);
function burst(n,hearts){if(calm)return;const W=fx.width;for(let i=0;i<n;i++)P.push({x:W/2+(Math.random()-.5)*W*.7,y:fx.height*.95,vx:(Math.random()-.5)*10,vy:-9-Math.random()*13,r:6+Math.random()*9,c:['#ff8fa3','#f6c177','#fff3ee','#c9a7ff','#8fe3ff'][i%5],h:hearts&&i%3==0,a:1,rot:Math.random()*6});if(!raf)loop()}
function loop(){cx.clearRect(0,0,fx.width,fx.height);for(const p of P){p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.rot+=.1;p.a-=.006;cx.globalAlpha=Math.max(p.a,0);cx.fillStyle=p.c;cx.save();cx.translate(p.x,p.y);cx.rotate(p.rot);if(p.h){cx.font=p.r*2+'px serif';cx.fillText('♥',-p.r,p.r)}else cx.fillRect(-p.r/2,-p.r/2,p.r,p.r*.6);cx.restore()}P=P.filter(p=>p.a>0&&p.y<fx.height+60);if(P.length)raf=requestAnimationFrame(loop);else{raf=0;cx.clearRect(0,0,fx.width,fx.height)}}

/* ---------- editor momen (admin) ---------- */
const dM=$('dM');
let editId=null,draft=[];
function drawDraft(){$('mS').innerHTML=draft.map((s,i)=>`<div class="ds">${s.img?`<img src="${s.img}" alt="">`:'<div class="ph"></div>'}<input type="text" data-i="${i}" value="${esc(s.cap)}" placeholder="Tulisan untuk slide ini" maxlength="120"><button type="button" data-x="${i}" aria-label="Hapus slide">×</button></div>`).join('')}
function openM(m){editId=m?m.id:null;draft=m?m.slides.map(s=>({...s})):[];$('dMt').textContent=m?'Ubah momen':'Momen baru';$('mD').value=m?m.date:'';$('mT').value=m?m.title:'';$('mP').value=m?m.text:'';$('mF').value='';drawDraft();dM.showModal()}
$('addM').onclick=()=>{if(role!=='admin')return;openM(null)};
$('mX').onclick=()=>dM.close();
$('mS').oninput=e=>{if(role!=='admin')return;if(e.target.dataset.i!==undefined)draft[e.target.dataset.i].cap=e.target.value};
$('mS').onclick=e=>{if(role!=='admin')return;if(e.target.dataset.x!==undefined){draft.splice(+e.target.dataset.x,1);drawDraft()}};
function shrink(f){return new Promise(r=>{const im=new Image();im.onload=()=>{const s=Math.min(1,640/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(im.src);r(c.toDataURL('image/jpeg',.6))};im.src=URL.createObjectURL(f)})}
$('mF').onchange=async e=>{if(role!=='admin')return;for(const f of e.target.files)draft.push({img:await shrink(f),cap:''});e.target.value='';drawDraft()};
$('fM').onsubmit=()=>{
  if(role!=='admin')return;
  const m={id:editId||Date.now(),date:$('mD').value,title:$('mT').value.trim()||'Tanpa judul',text:$('mP').value,slides:draft.length?draft:[{img:'',cap:$('mP').value||$('mT').value}]};
  if(editId){S.moments=S.moments.map(x=>x.id===editId?m:x)}else S.moments.push(m);
  S.moments.sort((a,b)=>(a.date||'9').localeCompare(b.date||'9'));save();paint()
};
$('moments').onclick=e=>{const d=e.target.dataset;
  if(d.v)openStory(S.moments.find(m=>m.id==d.v));
  if(d.e&&role==='admin')openM(S.moments.find(m=>m.id==d.e));
  if(d.d&&role==='admin'&&confirm('Hapus momen ini?')){S.moments=S.moments.filter(m=>m.id!=d.d);save();paint()}};

/* ---------- cerita (story) ---------- */
let sm=null,si=0,st=0;const DUR=5500;
function openStory(m){sm=m;$('story').hidden=false;document.body.style.overflow='hidden';$('bars').innerHTML=m.slides.map(()=>'<i><b></b></i>').join('');show(0)}
function words(t){$('cap').innerHTML=t.split(' ').map((w,i)=>`<span style="animation-delay:${i*.09}s">${esc(w)}</span>`).join('')}
function show(i){clearTimeout(st);if(i>=sm.slides.length)return finish();if(i<0)i=0;si=i;const s=sm.slides[i];
  const d=document.createElement('div');d.className='sl'+(s.img?'':' nop');if(s.img)d.style.backgroundImage=`url(${s.img})`;$('stage').replaceChildren(d);
  [...$('bars').children].forEach((b,j)=>{b.className=j<i?'done':j==i?'cur':'';b.style.setProperty('--d',DUR+'ms')});
  words(s.cap||(i==0?sm.title:''));burst(i==0?90:45,i%2==0);st=setTimeout(()=>show(i+1),DUR)}
function finish(){clearTimeout(st);[...$('bars').children].forEach(b=>b.className='done');
  const d=document.createElement('div');d.className='sl nop';$('stage').replaceChildren(d);words('Dan ceritanya masih panjang, '+$('nm').textContent+'.');burst(220,true);setTimeout(()=>burst(160,true),700)}
function closeStory(){clearTimeout(st);$('story').hidden=true;document.body.style.overflow=''}
$('sn').onclick=()=>show(si+1);$('sp').onclick=()=>show(si-1);$('sx').onclick=closeStory;
addEventListener('keydown',e=>{if($('story').hidden)return;if(e.key==='ArrowRight')show(si+1);if(e.key==='ArrowLeft')show(si-1);if(e.key==='Escape')closeStory()});

/* ---------- tombol ganti media (khusus admin) ---------- */
$('setBg').onclick=()=>{if(role!=='admin')return;$('fileBg').click()};
$('pickF').onclick=()=>{if(role!=='admin')return;$('fileF').click()};
$('fs').onclick=()=>{const v=$('cinema');(v.requestFullscreen||v.webkitRequestFullscreen||function(){}).call(v)};

function setBg(u){bg.src=u;bg.play().catch(()=>{});$('veil').classList.add('on')}

$('fileBg').onchange=e=>{
  if(role!=='admin'){e.target.value='';return}
  const f=e.target.files[0];if(!f)return;
  idbSet('bg',f).catch(()=>alert('Video ini terlalu besar untuk disimpan di browser. Tetap tampil sekarang, tapi hilang kalau dimuat ulang.'));
  setBg(URL.createObjectURL(f))
};
$('fileF').onchange=e=>{
  if(role!=='admin'){e.target.value='';return}
  const f=e.target.files[0];if(!f)return;
  idbSet('film',f).catch(()=>alert('Film ini terlalu besar untuk disimpan di browser. Tetap bisa diputar sekarang, tapi hilang kalau dimuat ulang.'));
  const v=showFilm(URL.createObjectURL(f),f.name);v.play().catch(()=>{});if(!aud.paused)aud.pause()
};
$('tracks').onclick=e=>{
  const f=e.target.dataset.f,p=e.target.dataset.p;
  if(f!==undefined){
    if(role!=='admin'){alert('Hanya admin yang bisa mengganti lagu.');return}
    const inp=document.createElement('input');inp.type='file';inp.accept='audio/*';
    inp.onchange=()=>{
      const x=inp.files[0];if(!x)return;
      idbSet('t'+f,x).catch(()=>alert('File lagu ini tidak bisa disimpan di browser.'));
      files[f]=URL.createObjectURL(x);if(cur===+f)cur=-1;drawTracks()
    };
    inp.click()
  }
  if(p!==undefined){
    const i=+p;
    if(!files[i]){alert('Lagunya belum ada. Masuk sebagai admin untuk memilih file.');return}
    if(cur===i&&!aud.paused){aud.pause()}else{if(cur!==i){aud.src=files[i];cur=i}aud.play().catch(()=>{})}
    drawTracks()
  }
};

/* ---------- buka kejutan ---------- */
$('open').onclick=()=>{
  $('gate').classList.add('off');
  bg.play().catch(()=>{});
  burst(140,true);
  playTrack(MEDIA.auto);
};

/* ---------- muat permanen ---------- */
(async()=>{
  const coba = async fn => { try { await fn() } catch(e) { console.warn('Gagal muat:', e) } };
  if(location.protocol!=='file:') await coba(async()=>{
    const r=await fetch('foto/momen.json');
    if(!r.ok)return;
    const data=await r.json();
    if(Array.isArray(data.moments)){
      S=Object.assign(S,data);
      S.moments.forEach(m=>{if(!m.slides)m.slides=[{img:m.img||'',cap:m.text||m.title}]});
      paint();
    }
  });
  await coba(async()=>{
    const st = await idbGet('state');
    if(st){ S=Object.assign(S,st); S.moments.forEach(m=>{ if(!m.slides) m.slides=[{img:m.img||'',cap:m.text||m.title}] }); paint() }
    else if(localStorage.getItem(KEY)) save();
  });
  await coba(async()=>{ const b = await idbGet('bg'); if(b) setBg(URL.createObjectURL(b)) });
  await coba(async()=>{ const fl = await idbGet('film'); if(fl) showFilm(URL.createObjectURL(fl), fl.name) });
  await coba(async()=>{ for(let i=0;i<T.length;i++){ const a = await idbGet('t'+i); if(a) files[i]=URL.createObjectURL(a) } drawTracks() });
})();