// Параллакс: фон смещается сильнее, Камила — меньше. Телефон: гироскоп, компьютер: мышь.
(() => {
  const PARALLAX = {
    bgShift: 26,      // макс. смещение фона, px
    kamilaShift: 14,  // макс. смещение Камилы, px
    tiltRange: 18,    // наклон в градусах, дающий полное смещение
    stiffness: 40,    // больше — быстрее догоняет
    damping: 11,      // меньше — заметнее инерция
    recenter: 0.15    // как быстро новое положение телефона становится нейтральным
  };

  const bg = document.getElementById('locationBg');
  const kamila = document.getElementById('kamilaContainer');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const target = { x: 0, y: 0 };
  const pos = { x: 0, y: 0 };
  const vel = { x: 0, y: 0 };
  let neutral = null;
  let tilt = null;
  let last = performance.now();

  const clamp = (v) => Math.max(-1, Math.min(1, v));

  function onOrientation(e) {
    if (e.beta === null || e.gamma === null) return;
    tilt = { x: e.gamma, y: e.beta };
    if (!neutral) neutral = { ...tilt };
  }

  // Слушаем всегда: там, где нужно разрешение, события пойдут после его выдачи
  window.addEventListener('deviceorientation', onOrientation);

  // iOS (и новые браузеры) дают доступ к датчику только после нажатия пользователя
  if (typeof window.DeviceOrientationEvent?.requestPermission === 'function') {
    const ask = () => { DeviceOrientationEvent.requestPermission().catch(() => {}); };
    ['startStreamBtn', 'restartStreamBtn'].forEach((id) =>
      document.getElementById(id).addEventListener('click', ask));
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    target.x = clamp((e.clientX / window.innerWidth) * 2 - 1);
    target.y = clamp((e.clientY / window.innerHeight) * 2 - 1);
  });

  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;

    if (tilt && neutral) {
      target.x = clamp((tilt.x - neutral.x) / PARALLAX.tiltRange);
      target.y = clamp((tilt.y - neutral.y) / PARALLAX.tiltRange);
      const k = Math.min(1, PARALLAX.recenter * dt);
      neutral.x += (tilt.x - neutral.x) * k;
      neutral.y += (tilt.y - neutral.y) * k;
    }

    // Пружина с затуханием — это и есть плавность с инерцией
    for (const a of ['x', 'y']) {
      const goal = reduceMotion.matches ? 0 : target[a];
      vel[a] += ((goal - pos[a]) * PARALLAX.stiffness - vel[a] * PARALLAX.damping) * dt;
      pos[a] += vel[a] * dt;
    }

    // Свойство translate не конфликтует с анимациями дыхания и покачивания (они на transform)
    const move = (el, px) => {
      el.style.translate = `${(-pos.x * px).toFixed(2)}px ${(-pos.y * px * 0.6).toFixed(2)}px`;
    };
    move(bg, PARALLAX.bgShift);
    move(kamila, PARALLAX.kamilaShift);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

// Фиксация портретной ориентации (срабатывает в установленном приложении и в полноэкранном режиме на Android)
screen.orientation?.lock?.('portrait').catch(() => {});
