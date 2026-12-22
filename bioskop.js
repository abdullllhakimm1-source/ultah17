/* Tampilan bioskop untuk bagian "Nonton bareng". Taruh satu folder dengan index.html */
(function(){
const css=`
body:before{content:"";position:fixed;inset:0;background:rgba(4,1,8,.9);opacity:0;pointer-events:none;z-index:20;transition:opacity .9s}
body.dim:before{opacity:1}
#film{position:relative;z-index:21}
.theater{position:relative;margin-top:16px}
.marq{display:flex;justify-content:space-between;align-items:center;gap:6px 12px;flex-wrap:wrap;padding:14px 22px 10px;border-radius:16px 16px 0 0;background:linear-gradient(#2e0c16,#1a080e);border:1px solid rgba(246,193,119,.5);border-bottom:0;font-family:Fraunces,Georgia,serif}
.marq b{font-size:1.25rem;color:#ffd98a;letter-spacing:.05em;text-shadow:0 0 16px rgba(255,200,100,.8)}
.marq span{font-size:.95rem;color:#f3d9b6}
.marq:after{content:"";flex-basis:100%;height:9px;background:radial-gradient(circle,#ffe29a 2.6px,transparent 3.6px) 0 0/20px 9px repeat-x;filter:drop-shadow(0 0 4px #ffcf6b)}
.stage{position:relative;overflow:hidden;background:#000;border:1px solid rgba(246,193,119,.5);border-top:0;transition:box-shadow 1.2s}
.stage #cinema{margin:0;border-radius:0;box-shadow:none}
.val{position:absolute;left:0;right:0;top:0;height:30px;z-index:4;background:linear-gradient(#8f1429,#5c0a18);border-bottom:3px solid #f6c177;box-shadow:0 8px 18px rgba(0,0,0,.55);pointer-events:none}
.cur{position:absolute;top:0;bottom:0;width:51%;z-index:3;background:repeating-linear-gradient(90deg,#6a0d1b 0 14px,#a81b32 14px 30px,#7a1020 30px 44px);box-shadow:inset 0 0 70px rgba(0,0,0,.6);transition:transform 1.8s cubic-bezier(.6,.05,.2,1)}
.cur.l{left:0}.cur.r{right:0}
.theater.open .cur.l{transform:translateX(-100%)}
.theater.open .cur.r{transform:translateX(100%)}
.theater.playing .stage{box-shadow:0 0 150px rgba(255,214,170,.3)}
button.go{position:absolute;inset:0;width:100%;height:100%;z-index:5;display:none;padding:0;border:0;border-radius:0;background:none;box-shadow:none;backdrop-filter:none;color:#ffd98a;font:600 clamp(1.4rem,4.5vw,2.2rem) Fraunces,Georgia,serif;text-shadow:0 2px 16px #000,0 0 26px rgba(255,200,100,.55);animation:tap 2.2s ease-in-out infinite}
button.go:hover{transform:none;border:0}
@keyframes tap{50%{opacity:.45}}
.theater.has:not(.open) .go{display:block}
.theater:not(.has) .stage:after{content:"Segera tayang";position:absolute;inset:0;display:grid;place-items:center;z-index:5;font:600 clamp(1.3rem,4vw,2rem) Fraunces,Georgia,serif;color:#ffd98a;text-shadow:0 2px 14px #000}
#fname{display:none}
.xfs{position:absolute;top:38px;right:12px;z-index:6;display:none;padding:.45em 1em;font-size:.9rem;background:rgba(10,4,16,.78)}
.stage:fullscreen .xfs{display:block}
.stage:-webkit-full-screen .xfs{display:block}
.stage:fullscreen{width:100vw;height:100vh;border:0;background:#000}
.stage:-webkit-full-screen{width:100vw;height:100vh;border:0;background:#000}
.stage:fullscreen #cinema{width:100%;height:100%;aspect-ratio:auto}
.stage:-webkit-full-screen #cinema{width:100%;height:100%;aspect-ratio:auto}
@media(prefers-reduced-motion:reduce){.cur,body:before,.stage{transition:none}button.go{animation:none}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const c=document.getElementById('cinema');if(!c)return;
const th=document.createElement('div');th.className='theater';
th.innerHTML='<div class="marq"><b>Sedang Tayang</b><span>Film spesial untuk kamu</span></div><div class="stage"><div class="val"></div><div class="cur l"></div><div class="cur r"></div><button class="go" type="button">Klik untuk mulai</button><button class="xfs" type="button">Keluar layar penuh</button></div>';
c.parentNode.insertBefore(th,c);
const stage=th.querySelector('.stage');stage.insertBefore(c,stage.querySelector('.cur.l'));

const music=document.getElementById('aud');
const sync=()=>th.classList.toggle('has',!!c.querySelector('video'));
new MutationObserver(sync).observe(c,{childList:true});sync();

/* suara tirai (dibuat langsung oleh browser, tanpa file) */
let actx;
function sfx(open){try{
  actx=actx||new (window.AudioContext||window.webkitAudioContext)();
  if(actx.state==='suspended')actx.resume();
  const t=actx.currentTime,dur=1.8,len=Math.floor(actx.sampleRate*dur);
  const buf=actx.createBuffer(1,len,actx.sampleRate),d=buf.getChannelData(0);
  for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const n=actx.createBufferSource();n.buffer=buf;
  const bp=actx.createBiquadFilter();bp.type='bandpass';bp.Q.value=.8;
  bp.frequency.setValueAtTime(open?250:1100,t);bp.frequency.exponentialRampToValueAtTime(open?1100:250,t+dur);
  const g=actx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.4,t+.35);g.gain.linearRampToValueAtTime(.28,t+dur*.7);g.gain.linearRampToValueAtTime(0,t+dur);
  n.connect(bp);bp.connect(g);g.connect(actx.destination);n.start(t);
  const o=actx.createOscillator(),lp=actx.createBiquadFilter(),og=actx.createGain();
  o.type='sawtooth';o.frequency.setValueAtTime(55,t);o.frequency.linearRampToValueAtTime(72,t+dur);
  lp.type='lowpass';lp.frequency.value=180;
  og.gain.setValueAtTime(0,t);og.gain.linearRampToValueAtTime(.16,t+.3);og.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(lp);lp.connect(og);og.connect(actx.destination);o.start(t);o.stop(t+dur);
}catch(e){}}
let resume=false;
const back=()=>{if(resume&&music){resume=false;music.play().catch(()=>{})}};
th.addEventListener('play',()=>{
  if(music&&!music.paused){resume=true;music.pause()}
  if(!th.classList.contains('open'))sfx(true);
  th.classList.add('open','playing');document.body.classList.add('dim');
  if(!th.dataset.seen){th.dataset.seen='1';th.scrollIntoView({behavior:'smooth',block:'center'})}
},true);
th.addEventListener('pause',()=>{th.classList.remove('playing');document.body.classList.remove('dim');back()},true);
th.addEventListener('ended',()=>{if(th.classList.contains('open'))sfx(false);th.classList.remove('open','playing');document.body.classList.remove('dim');th.dataset.seen='';back()},true);
/* layar penuh: yang dibesarkan panggungnya (tirai ikut), bukan videonya saja */
const leave=()=>(document.exitFullscreen||document.webkitExitFullscreen||function(){}).call(document);
const inFs=()=>document.fullscreenElement||document.webkitFullscreenElement;
const fsb=document.getElementById('fs');
if(fsb)fsb.onclick=()=>{if(inFs())leave();else(stage.requestFullscreen||stage.webkitRequestFullscreen||function(){}).call(stage)};
th.querySelector('.xfs').onclick=leave;
th.querySelector('.go').onclick=()=>{const v=c.querySelector('video');if(v)v.play().catch(()=>{})};
})();