'use strict';
const get = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const fields = {
  densidad: ['Densidad', 10, 250, 100],
  tamano: ['Tamaño', 40, 250, 100],
  velocidad: ['Velocidad', 10, 200, 75],
  viento: ['Viento', -100, 100, 35],
  escena: ['Opacidad de la escena', 0, 100, 100],
  opacidad: ['Opacidad de los copos', 0, 100, 90],
  cristales: ['Copos de seis puntas', 0, 100, 18],
  balanceo: ['Balanceo lateral', 0, 200, 100],
  desenfoque: ['Desenfoque', 0, 100, 35],
  centelleo: ['Centelleo blanco', 0, 100, 16],
  halo: ['Tamaño del halo', 25, 200, 100],
  brillo: ['Destellos de color', 0, 100, 45]
};
const config = {};
for (const [key, [, min, max, initial]] of Object.entries(fields)) {
  const raw = params.get(key)?.trim();
  config[key] = raw && Number.isFinite(+raw) ? Math.min(max, Math.max(min, Math.round(+raw))) : initial;
}
config.fps = [15,24,30,60].includes(+params.get('fps')) ? +params.get('fps') : 30;

const canvas = get('snow');
canvas.style.opacity = config.escena/100;
const ctx = canvas.getContext('2d');
const flakes = [];
let width, height, scale, time = 0, last, next, frame, paused = false;

// Small reusable textures keep gradients and path drawing out of the animation loop.
function texture(soft, prism = false) {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 64;
  const c = tile.getContext('2d');
  c.translate(32,32);
  if (prism) {
    const spectrum = c.createLinearGradient(-19, 0, 19, 0);
    ['#8afaff','#b4abff','#fff','#ffea85','#ff948a'].forEach((color,i) => spectrum.addColorStop(i/4,color));
    c.fillStyle = spectrum;
    c.fillRect(-32,-32,64,64);
    c.globalCompositeOperation = 'destination-in';
  }
  const gradient = c.createRadialGradient(0,0,0,0,0,32);
  gradient.addColorStop(0,'white');
  gradient.addColorStop(soft ? .18 : .46, soft ? '#ffffffbb' : '#fffffff5');
  gradient.addColorStop(soft ? .66 : .62,soft ? '#ffffff40' : '#ffffff33');
  gradient.addColorStop(1,'#ffffff00');
  c.fillStyle = gradient;
  c.fillRect(-32,-32,64,64);
  return tile;
}
const sharp = texture(false), blur = texture(true), light = texture(true,true);

// Six arms with paired branches. Cache different orientations for the whole scene.
function crystalTexture(variant) {
  const tile = document.createElement('canvas');
  tile.width = tile.height = 24;
  const c = tile.getContext('2d');
  c.translate(12,12);
  c.rotate(variant*Math.PI/18);
  c.lineCap = 'round';
  c.lineJoin = 'round';
  c.strokeStyle = 'white';
  c.lineWidth = 2;
  c.beginPath();
  for (let arm=0; arm<6; arm++) {
    c.moveTo(0,0);
    c.lineTo(0,-10);
    for (const side of [-1,1]) {
      c.moveTo(0,-5);
      c.lineTo(side*3,-7.5);
      if (variant === 1) {
        c.moveTo(0,-2);
        c.lineTo(side*2,-4);
      }
    }
    c.rotate(Math.PI/3);
  }
  c.stroke();
  return tile;
}
const crystals = [0,1,2].map(crystalTexture);

function populate() {
  const count = Math.min(1000, Math.round(310 * width * height / (1920*1080) / (scale*scale) * config.densidad/100));
  if (flakes.length > count) flakes.length = count;
  while (flakes.length < count) {
    const z = Math.random() ** 1.5;
    const size = (2.7+z*z*11) * (.75+Math.random()*.5);
    flakes.push({
      size,
      crystalChance: size >= 8 ? Math.random()*100 : Infinity,
      crystal: crystals[Math.floor(Math.random()*crystals.length)],
      x: Math.random()*(width+80)-40, y: Math.random()*(height+80)-40,
      z, phase: Math.random()*Math.PI*2, rate: .55+Math.random()*.8,
      speed: (24+z*70)*(.8+Math.random()*.4),
      focus: z>.83 ? Math.random()*.35 : Math.random()*.78+.22
    });
  }
}
function resize() {
  width = innerWidth || 1;
  height = innerHeight || 1;
  scale = Math.max(.55, Math.min(1.6, Math.sqrt(width*height/2073600)));
  const ratio = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(2600000/(width*height)), 4096/Math.max(width,height));
  canvas.width = Math.max(1, Math.round(width*ratio));
  canvas.height = Math.max(1, Math.round(height*ratio));
  ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
  flakes.length = 0;
  populate();
  draw(0);
}
function draw(dt) {
  ctx.clearRect(0,0,width,height);
  time += dt;
  const sway = config.balanceo/100;
  const drift = config.viento/55 + sway*.06*Math.sin(.33*time);
  const flicker = config.centelleo/200;
  const beam = width*(.57+.28*Math.sin(time*.17));
  for (const f of flakes) {
    const angle = time*f.rate+f.phase;
    const step = f.speed*scale*dt;
    f.x += step*(drift+sway*.23*Math.sin(angle));
    f.y += step*(1+.09*Math.cos(angle));
    if (f.x > width+40) f.x -= width+80;
    if (f.x < -40) f.x += width+80;
    if (f.y > height+40) f.y -= height+80;
    const d = f.size*scale*config.tamano/100;
    const h = d*(.85+.15*Math.sin(angle*1.7));
    const alpha = config.opacidad/100*(.48+.52*f.z)*(1-flicker+flicker*Math.cos(angle*2));
    ctx.globalAlpha = alpha;
    const soft = f.focus < config.desenfoque/100;
    const crystal = f.crystalChance < config.cristales;
    if (crystal) {
      // Keep the same bounds and soften the brightest edges in the foreground.
      ctx.globalAlpha = alpha*(soft ? .72 : .86);
    }
    const sprite = crystal ? f.crystal : (soft ? blur : sharp);
    ctx.drawImage(sprite,f.x-d/2,f.y-h/2,d,h);
    if (config.brillo && f.z>.34) {
      const glow = 1-Math.abs(f.x-beam+(f.y-height/2)*.32)/(width*.16);
      const flash = Math.sin(angle*2.2);
      if (glow>0 && flash>.65) {
        ctx.globalAlpha = Math.min(1,alpha*glow*(flash-.65)*config.brillo/13);
        const radius = d*1.5*config.halo/100;
        ctx.drawImage(light,f.x-radius,f.y-radius,radius*2,radius*2);
      }
    }
  }
}
function animate(now) {
  frame = requestAnimationFrame(animate);
  if (now < next-1) return;
  const interval = 1000/config.fps;
  next = Math.max(next+interval, now+interval*.5);
  draw(Math.min(.1,(now-last)/1000)*config.velocidad/100);
  last = now;
}
function play() {
  cancelAnimationFrame(frame);
  last = next = performance.now();
  if (!paused && !document.hidden) frame = requestAnimationFrame(animate);
}
document.addEventListener('visibilitychange',play);
window.addEventListener('resize',resize);
resize();
play();
if (params.get('panel') === '1') {
  document.body.append(get('editor').content);
  const script = document.createElement('script');
  script.src = 'preview.js';
  document.head.append(script);
}
