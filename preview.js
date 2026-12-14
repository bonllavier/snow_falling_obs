'use strict';
const statusLine = document.querySelector('p');
const manual = get('manual');
const background = get('fondo');
const scene = get('landscape');
background.value = params.get('fondo') === 'paisaje' ? 'paisaje' : 'negro';
const sliders = {...fields, fondoOpacidad: ['Opacidad del fondo de prueba', 0, 100, 100]};
const rawOpacity = params.get('fondoOpacidad')?.trim();
let backgroundOpacity = rawOpacity && Number.isFinite(+rawOpacity)
  ? Math.max(0,Math.min(100,Math.round(+rawOpacity))) : 100;
const defaults = {fps:30};
for (const [key,[title,min,max,initial]] of Object.entries(sliders)) {
  if (key in fields) defaults[key] = initial;
  const basic = ['densidad','tamano','velocidad','viento','escena'];
  get(basic.includes(key) ? 'controls' : 'effects').insertAdjacentHTML('beforeend',
    `<div class="row"><label for="${key}">${title}</label><output id="out-${key}" for="${key}"></output></div>
     <input type="range" id="${key}" min="${min}" max="${max}">`);
}
const buttons = document.querySelectorAll('.groups button');
for (const button of buttons) {
  button.onclick = () => {
    for (const item of buttons) {
      item.setAttribute('aria-pressed',item === button);
      get(item.getAttribute('aria-controls')).hidden = item !== button;
    }
  };
}
function updateBackground() {
  scene.style.opacity = backgroundOpacity/100;
  if (background.value === 'paisaje') landscape();
  else {
    scene.width = scene.height = 1;
    scene.style.background = 'black';
  }
}
background.onchange = () => {
  updateBackground();
  save();
};
function link(panel) {
  const url = new URL(location.href);
  url.hash = '';
  url.search = new URLSearchParams(panel ? {panel:1,fondo:background.value,fondoOpacidad:backgroundOpacity,...config} : config);
  return url.href;
}
function sync() {
  for (const [key,[,min,max]] of Object.entries(sliders)) {
    const n = key === 'fondoOpacidad' ? backgroundOpacity : config[key];
    get(key).value = n;
    get(key).style.setProperty('--value',100*(n-min)/(max-min)+'%');
    const arrow = key === 'viento' ? (n < 0 ? '← ' : n > 0 ? '→ ' : '↓ ') : '';
    get('out-'+key).value = arrow+Math.abs(n)+' %';
  }
  scene.style.opacity = backgroundOpacity/100;
  canvas.style.opacity = config.escena/100;
  get('fps').value = config.fps;
  manual.hidden = true;
  statusLine.textContent = 'Solo nieve, sin fondo ni controles.';
  populate();
  draw(0);
}
function save() {
  if (location.protocol !== 'file:') history.replaceState(null,'',link(true));
}
document.querySelector('main').oninput = e => {
  if (e.target.id === 'fondoOpacidad') backgroundOpacity = +e.target.value;
  else if (Object.hasOwn(config,e.target.id)) config[e.target.id] = +e.target.value;
  else return;
  sync();
};
document.querySelector('main').onchange = save;
get('reset').onclick = () => {
  Object.assign(config,defaults);
  background.value = 'negro';
  backgroundOpacity = 100;
  updateBackground();
  sync();
  save();
  statusLine.textContent = "Valores por defecto restaurados.";
};
get('pause').onclick = e => {
  paused = !paused;
  const b = e.currentTarget;
  b.textContent = paused ? '▶' : 'Ⅱ';
  b.title = paused ? 'Reanudar nieve' : 'Pausar nieve';
  b.setAttribute('aria-label',b.title);
  play();
};
get('copy').onclick = async () => {
  manual.value = link(false);
  try {
    await navigator.clipboard.writeText(manual.value);
    statusLine.textContent = '¡Copiado! Pégalo en la fuente Navegador.';
  } catch {
    manual.hidden = false;
    manual.select();
    statusLine.textContent = 'Copia el enlace seleccionado.';
  }
};
sync();

// Static twilight backdrop, drawn once per viewport size.
function landscape() {
  scene.style.background = '';
  const w = scene.width = Math.min(1600,width);
  const h = scene.height = Math.round(w*height/width);
  const c = scene.getContext('2d');
  let seed = 8;
  const rand = () => (seed = seed*16807 % 2147483647)/2147483647;
  const sky = c.createLinearGradient(0,0,0,h);
  ['#09122f','#1c3963','#5390aa','#efb4a2','#273551'].forEach((v,i)=>sky.addColorStop(i/4,v));
  c.fillStyle = sky;
  c.fillRect(0,0,w,h);
  for (let i=0;i<340;i++) {
    c.fillStyle = 'rgba(220,245,255,'+rand()*.6+')';
    c.fillRect(rand()*w,rand()*h*.55,1,1);
  }
  const x = w*.72, y = h*(w<600?.15:.25), r = Math.min(w,h)*.044;
  const halo = c.createRadialGradient(x,y,r,x,y,r*6);
  halo.addColorStop(0,'#fffde655');
  halo.addColorStop(1,'#fffde600');
  c.fillStyle = halo;
  c.fillRect(0,0,w,h);
  c.fillStyle = '#fffce7';
  c.beginPath();
  c.arc(x,y,r,0,Math.PI*2);
  c.fill();
  function pine(px,py,size) {
    c.beginPath();
    c.moveTo(px,py-size);
    for (const sign of [1,-1]) {
      for (let j=1;j<=14;j++) {
        const t = (sign===1?j:15-j)/14;
        const span = size*t*sign*(.13+.09*rand());
        c.lineTo(px+span,py-size*(1-t));
        c.lineTo(px+span*.48,py-size*(1-t+.035));
      }
      c.lineTo(px,sign===1?py+2:py-size);
    }
    c.fill();
  }
  ['#526988','#364e71','#203c5b','#112840','#09192f'].forEach((color,i)=>{
    c.fillStyle = color;
    let noise = 0;
    for (let j=0;j<w;j++) {
      noise = noise*.994+(rand()-.5)*(i<2?4:1);
      const u = j/w;
      const ridge = h*(.55+i*.097+.073*Math.sin(u*8+i*2)+.035*Math.cos(u*16+i))+noise;
      c.fillRect(j,ridge,1,h);
      if (i>1 && rand()<.36) pine(j,ridge,h*(.015+rand()**3*.031*(i-1)**2));
    }
  });
}
updateBackground();
window.addEventListener('resize',updateBackground);
