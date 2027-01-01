// Горящая надпись «КАМИЛА» на главном экране.
// Огонь считается на маленькой сетке: жар рождается в буквах, поднимается вверх и остывает.
(() => {
  const FIRE = {
    text: 'КАМИЛА',
    width: 360,      // размер надписи в условных пикселях
    height: 160,
    cooling: 30,     // больше — пламя ниже
    fps: 30
  };

  const canvas = document.getElementById('fireTitle');
  const startScreen = document.getElementById('startScreen');
  if (!canvas || !startScreen) return;

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = FIRE.width * dpr;
  canvas.height = FIRE.height * dpr;
  const ctx = canvas.getContext('2d');

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  // Высокие буквы с засечками, растянутые по ширине надписи
  function drawText(target, scale, paint) {
    const g = target.getContext('2d');
    const font = (size) => `bold ${size}px "Times New Roman", "PT Serif", Georgia, serif`;
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.font = font(100);
    const size = 100 * (FIRE.width * 0.92) / g.measureText(FIRE.text).width;
    g.font = font(size);
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    g.translate(FIRE.width / 2, FIRE.height - 14);
    g.scale(1, 1.3);
    paint(g, size);
  }

  // Сетка огня в два раза меньше надписи: быстрее, и пламя мягче
  const fw = FIRE.width / 2;
  const fh = FIRE.height / 2;
  const fireCanvas = makeCanvas(fw, fh);
  const fireCtx = fireCanvas.getContext('2d');
  const image = fireCtx.createImageData(fw, fh);
  const heat = new Uint8ClampedArray(fw * fh);

  const maskCanvas = makeCanvas(fw, fh);
  drawText(maskCanvas, 0.5, (g) => g.fillText(FIRE.text, 0, 0));
  const maskData = maskCanvas.getContext('2d').getImageData(0, 0, fw, fh).data;
  const seeds = [];
  for (let i = 0; i < fw * fh; i++) {
    if (maskData[i * 4 + 3] > 128) seeds.push(i);
  }

  // Цвет по температуре: тёмно-красный → оранжевый → жёлтый
  const stops = [
    [0, 60, 0, 0, 0],
    [50, 150, 10, 0, 130],
    [110, 235, 60, 0, 220],
    [170, 255, 140, 0, 245],
    [220, 255, 215, 50, 255],
    [255, 255, 250, 200, 255]
  ];
  const palette = [];
  for (let t = 0; t < 256; t++) {
    const i = stops.findIndex((s) => s[0] >= t);
    const a = stops[Math.max(0, i - 1)];
    const b = stops[i];
    const k = b[0] === a[0] ? 0 : (t - a[0]) / (b[0] - a[0]);
    palette.push([1, 2, 3, 4].map((n) => a[n] + (b[n] - a[n]) * k));
  }

  // Сами буквы рисуются один раз
  const letters = makeCanvas(canvas.width, canvas.height);
  drawText(letters, dpr, (g, size) => {
    const fill = g.createLinearGradient(0, -size * 0.7, 0, 0);
    fill.addColorStop(0, '#ff3b1f');
    fill.addColorStop(0.55, '#e10600');
    fill.addColorStop(1, '#8f0000');
    g.shadowColor = '#ff7a00';
    g.shadowBlur = 16 * dpr;
    g.lineJoin = 'round';
    g.lineWidth = 3;
    g.strokeStyle = '#ffb000';
    g.strokeText(FIRE.text, 0, 0);
    g.shadowBlur = 0;
    g.fillStyle = fill;
    g.fillText(FIRE.text, 0, 0);
  });

  // Плавный шум: где он сильнее, там огонь остывает быстрее — получаются языки пламени
  const NH = 128;
  let noise = Float32Array.from({ length: fw * NH }, () => Math.random());
  for (let pass = 0; pass < 3; pass++) {
    const out = new Float32Array(noise.length);
    for (let y = 0; y < NH; y++) {
      for (let x = 0; x < fw; x++) {
        const at = (dx, dy) => noise[((y + dy + NH) % NH) * fw + ((x + dx + fw) % fw)];
        out[y * fw + x] = (at(0, 0) * 2 + at(-1, 0) + at(1, 0) + at(0, -2) + at(0, -1) + at(0, 1) + at(0, 2)) / 8;
      }
    }
    noise = out;
  }
  const min = noise.reduce((m, v) => Math.min(m, v), 1);
  const max = noise.reduce((m, v) => Math.max(m, v), 0);
  noise = noise.map((v) => ((v - min) / (max - min)) ** 2);

  let scroll = 0;
  function step() {
    scroll += 2;
    // Жар берётся из двух нижних строк (усредняется) и поэтому поднимается вверх
    for (let y = 0; y < fh - 1; y++) {
      const row = (y + 1) * fw;
      const row2 = Math.min(fh - 1, y + 2) * fw;
      const cold = ((y + scroll) % NH) * fw;
      for (let x = 0; x < fw; x++) {
        const avg = (heat[row + Math.max(0, x - 1)] + heat[row + x] +
          heat[row + Math.min(fw - 1, x + 1)] + heat[row2 + x]) / 4;
        heat[y * fw + x] = avg - noise[cold + x] * FIRE.cooling - Math.random() * 3;
      }
    }
    for (const i of seeds) heat[i] = Math.random() < 0.75 ? 255 : 140;
  }

  function draw() {
    const px = image.data;
    for (let i = 0; i < heat.length; i++) {
      const c = palette[heat[i]];
      px[i * 4] = c[0];
      px[i * 4 + 1] = c[1];
      px[i * 4 + 2] = c[2];
      px[i * 4 + 3] = c[3];
    }
    fireCtx.putImageData(image, 0, 0);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(fireCanvas, 0, 0, canvas.width, canvas.height);
    ctx.drawImage(letters, 0, 0);
    // Лёгкие язычки пламени поверх букв
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 0.2;
    ctx.drawImage(fireCanvas, 0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  for (let i = 0; i < fh; i++) step(); // пламя горит сразу, а не разгорается
  draw();

  // Если в системе отключены анимации, остаётся неподвижный огонь
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let last = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    // Во время стрима огонь не считается и не тратит батарею
    if (reduceMotion.matches || !startScreen.classList.contains('active')) return;
    if (now - last < 1000 / FIRE.fps) return;
    last = now;
    step();
    draw();
  }
  requestAnimationFrame(frame);

  // Такой же огонь внизу менюшки: жар рождается по всей нижней кромке
  (() => {
    const modal = document.getElementById('wardrobeModal');
    const card = modal && modal.querySelector('.modal-card');
    if (!card) return;

    const h = 90;
    const menuCanvas = makeCanvas(fw, h);
    menuCanvas.className = 'menu-fire';
    menuCanvas.setAttribute('aria-hidden', 'true');
    card.prepend(menuCanvas);
    const g = menuCanvas.getContext('2d');
    const img = g.createImageData(fw, h);
    const temp = new Uint8ClampedArray(fw * h);
    let shift = 0;

    function burn() {
      shift += 2;
      for (let x = 0; x < fw; x++) temp[(h - 1) * fw + x] = Math.random() < 0.75 ? 255 : 140;
      for (let y = 0; y < h - 1; y++) {
        const row = (y + 1) * fw;
        const row2 = Math.min(h - 1, y + 2) * fw;
        const cold = ((y + shift) % NH) * fw;
        for (let x = 0; x < fw; x++) {
          const avg = (temp[row + Math.max(0, x - 1)] + temp[row + x] +
            temp[row + Math.min(fw - 1, x + 1)] + temp[row2 + x]) / 4;
          temp[y * fw + x] = avg - noise[cold + x] * 18 - Math.random() * 3;
        }
      }
    }

    function paint() {
      for (let i = 0; i < temp.length; i++) img.data.set(palette[temp[i]], i * 4);
      g.putImageData(img, 0, 0);
    }

    for (let i = 0; i < h; i++) burn();
    paint();

    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prev = 0;
    let flames = null; // холст перехода, пока огонь сжигает менюшку

    // Огонь взлетает на весь экран, под ним меняется экран, потом пламя уходит вниз
    window.burnTransition = (onCovered) => {
      if (flames) return;
      if (still.matches) { onCovered(); return; }

      // внутри #app, чтобы огонь не выходил за «экран телефона» на ПК
      const app = document.getElementById('app');
      const screenH = app.clientHeight;
      const tongues = Math.round(screenH * 0.4);
      const wave = document.createElement('div');
      wave.className = 'burn-wave';
      const top = makeCanvas(fw, h);
      top.style.height = `${tongues}px`;
      const body = document.createElement('div');
      body.style.height = `${screenH + 40}px`;
      wave.append(top, body);
      const shield = document.createElement('div'); // не даёт нажимать во время анимации
      shield.className = 'burn-shield';
      shield.append(wave);
      app.append(shield);
      flames = top.getContext('2d');
      flames.drawImage(menuCanvas, 0, 0);

      const low = `translateY(${screenH - 150}px)`;
      const full = `translateY(${-tongues}px)`;
      const gone = `translateY(${screenH}px)`;
      const rise = wave.animate([{ transform: low }, { transform: full }],
        { duration: 750, easing: 'cubic-bezier(0.5, 0, 0.75, 0.6)', fill: 'forwards' });
      rise.onfinish = () => {
        onCovered();
        const fall = wave.animate([{ transform: full }, { transform: gone }],
          { duration: 550, delay: 50, easing: 'cubic-bezier(0.4, 0, 0.6, 1)', fill: 'forwards' });
        fall.onfinish = () => {
          shield.remove();
          flames = null;
        };
      };
    };
    function tick(now) {
      requestAnimationFrame(tick);
      if (still.matches || (!modal.classList.contains('open') && !flames) || now - prev < 1000 / FIRE.fps) return;
      prev = now;
      burn();
      paint();
      if (flames) {
        flames.clearRect(0, 0, fw, h);
        flames.drawImage(menuCanvas, 0, 0);
      }
    }
    requestAnimationFrame(tick);
  })();
})();
