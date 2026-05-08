const rand = (a,b) => Math.random()*(b-a)+a;
let particleHue = 210;
let textBrightness = 100;
let textGlow = 70;
let activeTextHex = '#ffffff';

const aC = document.getElementById('aurora');
const aC2 = aC.getContext('2d');
let aW, aH, aT = 0;
const aOrbs = Array.from({length:6},(_,i)=>({
  x:rand(0.05,0.95), y:rand(0.05,0.95),
  vx:rand(-0.00035,0.00035), vy:rand(-0.00035,0.00035),
  r:rand(0.22,0.48), hOff:i*60, phase:rand(0,Math.PI*2)
}));

function resizeAll(){
  aW = aC.width = window.innerWidth; aH = aC.height = window.innerHeight;
  W = pC.width = window.innerWidth; H = pC.height = window.innerHeight;
  rW = rC.width = window.innerWidth; rH = rC.height = window.innerHeight;
}

function drawAurora(){
  aT += 0.004;
  aC2.clearRect(0,0,aW,aH);
  aOrbs.forEach(o=>{
    o.x += o.vx + Math.sin(aT*0.7 + o.phase)*0.00018;
    o.y += o.vy + Math.cos(aT*0.5 + o.phase)*0.00018;
    if(o.x<0||o.x>1) o.vx*=-1;
    if(o.y<0||o.y>1) o.vy*=-1;
    const gx=o.x*aW, gy=o.y*aH, gr=o.r*Math.max(aW,aH);
    const grd = aC2.createRadialGradient(gx,gy,0,gx,gy,gr);
    const h = (particleHue + o.hOff) % 360;
    grd.addColorStop(0,`hsla(${h},85%,62%,0.6)`);
    grd.addColorStop(0.4,`hsla(${h+25},75%,52%,0.2)`);
    grd.addColorStop(1,`hsla(${h+50},65%,40%,0)`);
    aC2.fillStyle = grd;
    aC2.fillRect(0,0,aW,aH);
  });
  requestAnimationFrame(drawAurora);
}

const pC = document.getElementById('particles');
const ctx = pC.getContext('2d');
let W, H, particles = [], mouse = {x:-1000,y:-1000};

class Particle {
  constructor(){ this.reset(true); }
  reset(init){
    this.x = rand(0,W); this.y = init ? rand(0,H) : H+10;
    this.baseVy = rand(-0.45,-0.07);
    this.vx = rand(-0.2,0.2); this.vy = this.baseVy;
    this.size = rand(0.8,3.8); this.alpha = rand(0.08,0.78);
    this.alphaSpeed = rand(0.001,0.006); this.alphaDir = 1;
    this.hOff = rand(-28,28);
    this.wobble = rand(0,Math.PI*2); this.wobbleSpeed = rand(0.008,0.032);
    this.life = 0; this.maxLife = rand(260,740);
    this.trail = [];
  }
  get color(){ return `hsl(${particleHue+this.hOff},84%,72%)`; }
  update(){
    this.trail.push({x:this.x,y:this.y,a:this.alpha});
    if(this.trail.length>6) this.trail.shift();
    this.wobble += this.wobbleSpeed;
    this.x += this.vx + Math.sin(this.wobble)*0.14;
    this.y += this.vy;
    this.life++;
    this.alpha += this.alphaSpeed * this.alphaDir;
    if(this.alpha>0.78||this.alpha<0.05) this.alphaDir*=-1;
    const dx=this.x-mouse.x, dy=this.y-mouse.y, d=Math.sqrt(dx*dx+dy*dy);
    if(d<140&&d>0){ const f=(140-d)/140*0.028; this.vx+=(dx/d)*f; this.vy+=(dy/d)*f; }
    this.vx *= 0.997; this.vy = this.vy*0.999 + this.baseVy*0.001;
    if(this.y<-30||this.life>this.maxLife||this.x<-30||this.x>W+30) this.reset(false);
  }
  draw(){
    for(let i=0;i<this.trail.length;i++){
      const t = this.trail[i];
      const prog = i/this.trail.length;
      ctx.beginPath();
      ctx.arc(t.x,t.y,this.size*prog*0.6,0,Math.PI*2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = t.a * prog * 0.3;
      ctx.fill();
    }
    ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha; ctx.fill();
    if(this.size>2){
      ctx.shadowBlur = this.size*9; ctx.shadowColor = this.color;
      ctx.fill(); ctx.shadowBlur=0;
    }
    ctx.globalAlpha=1;
  }
}

for(let i=0;i<220;i++) particles.push(new Particle());

function animateParticles(){
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='rgba(8,10,16,0.13)'; ctx.fillRect(0,0,W,H);
  particles.forEach(p=>{p.update();p.draw();});
  requestAnimationFrame(animateParticles);
}

const rC = document.getElementById('ripple-canvas');
const rCtx = rC.getContext('2d');
let rW, rH, ripples = [];

function spawnRipple(x,y,scale){
  ripples.push({x,y,r:0,alpha:0.55,speed:rand(7,13)*(scale||1)});
}

function animateRipples(){
  rCtx.clearRect(0,0,rW,rH);
  ripples = ripples.filter(r=>r.alpha>0.004);
  ripples.forEach(r=>{
    r.r += r.speed; r.alpha *= 0.924;
    rCtx.beginPath(); rCtx.arc(r.x,r.y,r.r,0,Math.PI*2);
    rCtx.strokeStyle=`hsla(${particleHue},82%,72%,${r.alpha})`;
    rCtx.lineWidth=1.5; rCtx.stroke();
    if(r.r>80){
      rCtx.beginPath(); rCtx.arc(r.x,r.y,r.r*0.62,0,Math.PI*2);
      rCtx.strokeStyle=`hsla(${particleHue+25},80%,72%,${r.alpha*0.35})`;
      rCtx.lineWidth=0.8; rCtx.stroke();
    }
  });
  requestAnimationFrame(animateRipples);
}

resizeAll();
window.addEventListener('resize', resizeAll);
window.addEventListener('mousemove',e=>{mouse.x=e.clientX;mouse.y=e.clientY;});
drawAurora(); animateParticles(); animateRipples();

const TEXT_PRESETS=[
  {hex:'#ffffff'},{hex:'#ffe87a'},{hex:'#ff6b6b'},
  {hex:'#ff9ef5'},{hex:'#7affb2'},{hex:'#64b4ff'},{hex:'#c8a8ff'}
];
const PARTICLE_PRESETS=[
  {hex:'#64b4ff',hue:210},{hex:'#7affb2',hue:150},{hex:'#ff9ef5',hue:300},
  {hex:'#ffe87a',hue:50},{hex:'#ff7b7b',hue:0},{hex:'#c8a8ff',hue:270},{hex:'#7df9ff',hue:185}
];

function hexToHue(hex){
  const r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;
  const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min;
  if(!d) return 0;
  let h=max===r?((g-b)/d+(g<b?6:0)):max===g?(b-r)/d+2:(r-g)/d+4;
  return Math.round(h*60);
}

function hexToRgb(hex){ return [parseInt(hex.slice(1,3),16),parseInt(hex.slice(3,5),16),parseInt(hex.slice(5,7),16)]; }

function applyTextStyle(){
  const o = document.getElementById('text-output');
  const [r,g,b] = hexToRgb(activeTextHex);
  const bri = textBrightness/100;
  const fr = Math.round(r*bri), fg = Math.round(g*bri), fb = Math.round(b*bri);
  const col = `rgb(${fr},${fg},${fb})`;
  o.style.color = col;
  const glowA1 = (textGlow/100)*0.75;
  const glowA2 = (textGlow/100)*0.32;
  const glowA3 = (textGlow/100)*0.13;
  o.style.textShadow=`0 0 40px rgba(${fr},${fg},${fb},${glowA1}),0 0 90px rgba(${fr},${fg},${fb},${glowA2}),0 0 180px rgba(${fr},${fg},${fb},${glowA3})`;
}

function setTextColor(hex, deselect){
  activeTextHex = hex;
  applyTextStyle();
  if(deselect) clearSwatches('text-swatches');
}

function setParticleColor(hue, deselect){
  particleHue = hue;
  document.getElementById('particle-hue').value = hue;
  if(deselect) clearSwatches('particle-swatches');
}

function clearSwatches(id){ document.getElementById(id).querySelectorAll('.swatch').forEach(s=>s.classList.remove('active')); }

function makeSwatch(color, container, onClick){
  const s = document.createElement('div');
  s.className='swatch'; s.style.background=color.hex;
  s.addEventListener('click',()=>{
    container.querySelectorAll('.swatch').forEach(x=>x.classList.remove('active'));
    s.classList.add('active'); onClick(color);
  });
  container.appendChild(s); return s;
}

const tCont=document.getElementById('text-swatches');
TEXT_PRESETS.forEach((c,i)=>{ const s=makeSwatch(c,tCont,c=>setTextColor(c.hex,false)); if(i===0) s.classList.add('active'); });

const pCont=document.getElementById('particle-swatches');
PARTICLE_PRESETS.forEach((c,i)=>{ const s=makeSwatch(c,pCont,c=>setParticleColor(c.hue,false)); if(i===0) s.classList.add('active'); });

document.getElementById('text-color-pick').addEventListener('input',e=>setTextColor(e.target.value,true));
document.getElementById('particle-color-pick').addEventListener('input',e=>setParticleColor(hexToHue(e.target.value),true));
document.getElementById('particle-hue').addEventListener('input',e=>{ particleHue=parseInt(e.target.value); clearSwatches('particle-swatches'); });
document.getElementById('text-brightness').addEventListener('input',e=>{ textBrightness=parseInt(e.target.value); applyTextStyle(); });
document.getElementById('text-glow').addEventListener('input',e=>{ textGlow=parseInt(e.target.value); applyTextStyle(); });

setTextColor('#ffffff',false);

const textOutput=document.getElementById('text-output');
const hint=document.getElementById('hint');
const editor=document.getElementById('editor-overlay');
const input=document.getElementById('text-input');
const scanLine=document.getElementById('scan-line');
const flash=document.getElementById('flash');
let editorOpen=true;

function showText(){
  const val = input.value.trim();
  if(!val) return;

  textOutput.classList.remove('visible','breathe');
  void textOutput.offsetWidth;
  textOutput.textContent = val;
  applyTextStyle();

  requestAnimationFrame(()=>{
    textOutput.classList.add('visible');
    setTimeout(()=>textOutput.classList.add('breathe'),950);
  });

  flash.classList.remove('pop'); void flash.offsetWidth; flash.classList.add('pop');

  scanLine.classList.remove('active'); void scanLine.offsetWidth; scanLine.classList.add('active');

  spawnRipple(W/2,H/2,1);
  setTimeout(()=>spawnRipple(W/2,H/2,0.85),200);
  setTimeout(()=>spawnRipple(W/2,H/2,0.65),420);
  setTimeout(()=>spawnRipple(W/2,H/2,0.45),680);

  burst();

  editor.classList.add('hidden'); editorOpen=false;
  hint.style.opacity='1'; setTimeout(()=>hint.style.opacity='1',3200);
}

function burst(){
  const cx=W/2, cy=H/2;
  for(let i=0;i<80;i++){
    const p=particles[Math.floor(Math.random()*particles.length)];
    const angle=rand(0,Math.PI*2), dist=rand(0,260);
    p.x=cx+Math.cos(angle)*dist*0.35; p.y=cy+Math.sin(angle)*dist*0.35;
    p.vy=rand(-3,-0.5); p.vx=rand(-1,1);
    p.baseVy=p.vy*0.1;
    p.alpha=0.95; p.life=0; p.size=rand(1,5); p.trail=[];
  }
}

function closeEditor(){
  if(!textOutput.textContent) return;
  editor.classList.add('hidden'); editorOpen=false;
}

function usePreset(t){ input.value=t; input.focus(); }

document.getElementById('display').addEventListener('click',()=>{ editor.classList.remove('hidden'); editorOpen=true; input.focus(); });

document.addEventListener('keydown',e=>{
  if(editorOpen){
    if(e.key==='Escape') closeEditor();
    if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); showText(); }
  } else {
    if(e.key==='Enter'||e.key===' '){ editor.classList.remove('hidden'); editorOpen=true; input.focus(); }
  }
});

setTimeout(()=>input.focus(),100);