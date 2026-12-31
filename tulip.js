// Start drawing before the browser parses the embedded photos and video.
(() => {
  function showTulip() {
    if (document.getElementById('tulip-loader')) return;
    const screen = document.createElement('div');
    screen.id = 'tulip-loader';
    screen.setAttribute('role', 'status');
    screen.innerHTML = '<canvas aria-hidden="true"></canvas><div class="tulip-caption">Loading po, Please wait ☺<div class="tulip-status" aria-live="polite">Loading<span aria-hidden="true">…</span></div><div class="tulip-line" role="progressbar" aria-label="Loading" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div></div>';
    document.body.append(screen);
    const canvas = screen.querySelector('canvas');
    const ctx = canvas.getContext('2d');
    const progressLine = screen.querySelector('.tulip-line');
    const status = screen.querySelector('.tulip-status');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let readyAt, width, height, scale;
    const tau = Math.PI * 2;
    const { sin, cos, pow } = Math;
    const clamp = n => Math.max(0, Math.min(1, n));
    const smooth = n => clamp(n) ** 2 * (3 - 2 * clamp(n));
    const mix = (a, b, t) => a + t * (b - a);

    function resize() {
      width = screen.clientWidth;
      height = screen.clientHeight;
      const dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      scale = Math.min(width / 350, height / 600, 1.6);
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * width / 2, dpr * height * .445);
    }
    resize();
    window.addEventListener('resize', resize);

    // Stable points keep the fine strands from shimmering as they open.
    let seed = 421;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const dust = Array.from({length: 185}, () => ({
      x: random() - .5, y: random(), r: .25 + random() ** 4 * 1.2, phase: random() * tau
    }));
    const sparks = Array.from({length: 74}, () => ({
      a: random() * tau, delay: random() * .5, radius: 25 + random() * 125, r: random() + .35
    }));

    function glow(x, y, size, color) {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
      gradient.addColorStop(0, color);
      gradient.addColorStop(1, 'rgba(209,28,100,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(x - size, y - size, size * 2, size * 2);
    }

    // Each petal is a curved sheet. Its tip bends away from the axis first.
    function petal(angle, open, outer) {
      const points = [];
      const rows = 47, cols = 32;
      const length = outer ? 129 : 143;
      const reach = outer ? 83 : 51;
      const tilt = outer ? 44 : 16;
      for (let j = 0; j <= rows; j++) {
        const t = j / rows;
        const belly = pow(sin(Math.PI * t), .67);
        const spread = mix(6, reach, open) * t * t + (outer ? 36 : 28) * belly;
        const half = (outer ? 37 : 32) * pow(sin(Math.PI * t), .60) * (1.04 + .26 * open * t);
        for (let i = 0; i <= cols; i++) {
          const u = i * 2 / cols - 1;
          const radial = spread - half * u * u * .51;
          const side = half * u + sin(t * 4 + angle) * t * 4;
          const x = sin(angle) * radial + cos(angle) * side;
          const z = cos(angle) * radial - sin(angle) * side;
          const y = -15 - length * t + tilt * open * t ** 3 + .20 * z
            + 10 * belly * u * u + 4 * sin(angle * 3 + .4) * t;
          points.push([x, y]);
        }
      }
      mesh(points, rows, cols, true);
    }

    function mesh(points, rows, cols, flower) {
      const stride = cols + 1;
      ctx.beginPath();
      for (let j = 0; j <= rows; j++) ctx.lineTo(...points[j * stride]);
      for (let j = rows; j >= 0; j--) ctx.lineTo(...points[j * stride + cols]);
      ctx.closePath();
      ctx.fillStyle = flower ? 'rgba(3,2,6,.98)' : 'rgba(10,8,14,.90)';
      ctx.fill();
      ctx.strokeStyle = flower ? '#9f7183' : '#86516b';
      ctx.lineWidth = .85;
      ctx.shadowColor = '#7a304f';
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = flower ? 'rgba(207,151,174,.18)' : 'rgba(158,97,125,.20)';
      ctx.lineWidth = .4;
      ctx.beginPath();
      for (let i = 1; i < cols; i++) {
        ctx.moveTo(...points[i]);
        for (let j = 1; j <= rows; j++) ctx.lineTo(...points[j * stride + i]);
      }
      for (let j = 1; j < rows; j += 2) {
        ctx.moveTo(...points[j * stride]);
        for (let i = 1; i <= cols; i++) ctx.lineTo(...points[j * stride + i]);
      }
      ctx.stroke();
      ctx.fillStyle = flower ? '#5a3948' : '#513442';
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const [x, y] = points[i];
        const r = i % stride === 0 || i % stride === cols ? .83 : .28 + .24 * sin(i * 35);
        ctx.rect(x - r, y - r, r * 2, r * 2);
      }
      ctx.fill();
    }

    function foliage(open) {
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#ff94bb';
      ctx.shadowColor = '#ff4289';
      ctx.shadowBlur = 9;
      ctx.beginPath();
      ctx.moveTo(0, -19);
      ctx.bezierCurveTo(0, 40, -22, 95, -4, 160);
      ctx.stroke();
      ctx.shadowBlur = 0;
      for (const sign of [-1, 1]) {
        const points = [];
        for (let j = 0; j <= 48; j++) {
          const t = j / 48;
          const bend = sin(t * Math.PI);
          for (let i = 0; i <= 16; i++) {
            const u = i / 8 - 1;
            const x = -9 + sign * (pow(t, 1.55) * (65 + 26 * open) + bend * (18 * u + 8));
            const y = 132 - t * (sign < 0 ? 127 : 101) - 17 * bend + bend * (10 * u + 6 * u * u);
            points.push([x, y]);
          }
        }
        mesh(points, 48, 16, false);
      }
    }

    function draw(progress, time) {
      const w = width / scale, h = height / scale;
      ctx.clearRect(-w, -h, w * 2, h * 2);
      const open = smooth((progress - .08) / .91);
      glow(0, -86, 152, 'rgba(246,35,119,' + (.19 + .16 * open) + ')');
      ctx.fillStyle = '#ffadca';
      for (const p of dust) {
        ctx.globalAlpha = .33 + .29 * sin(time * 1.5 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x * w, ((p.y + 1 - time * .012 % 1) % 1 - .445) * h, p.r, 0, tau);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      const flowers = [
        {x: 0, y: 0, scale: 1},
        {x: -96, y: 28, scale: .72},
        {x: 96, y: 28, scale: .72}
      ];
      for (const flower of flowers) {
        ctx.save();
        ctx.translate(flower.x, flower.y);
        ctx.scale(flower.scale, flower.scale);
        foliage(open);
        ctx.restore();
      }
      const petals = Array.from({length: 6}, (_, i) => ({
        angle: i * tau / 6 - .30 + open * .54 + .06 * sin(time), outer: i % 2 === 1
      }));
      petals.sort((a, b) => cos(a.angle) - cos(b.angle));
      for (const flower of flowers) {
        ctx.save();
        ctx.translate(flower.x, flower.y - 4);
        ctx.scale(flower.scale, flower.scale);
        for (const p of petals) petal(p.angle, p.outer ? open : smooth((progress - .27) / .73), p.outer);
        ctx.restore();
      }
      ctx.globalCompositeOperation = 'lighter';
      glow(0, -82, 86, 'rgba(255,60,129,' + (.08 + .12 * open) + ')');
      ctx.fillStyle = '#ffdaa0';
      for (const flower of flowers) {
        ctx.save();
        ctx.translate(flower.x, flower.y - 4);
        ctx.scale(flower.scale, flower.scale);
        for (const s of sparks) {
          const t = clamp((progress - .16 - s.delay) * 1.55);
          if (t === 0 || t === 1) continue;
          const x = sin(s.a) * (24 + s.radius * t);
          const y = -91 + cos(s.a) * t * s.radius * .7 - t * 52;
          ctx.globalAlpha = sin(t * Math.PI);
          ctx.beginPath();
          ctx.arc(x, y, s.r, 0, tau);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    }

    function finish() {
      window.removeEventListener('resize', resize);
      screen.classList.add('bloomed');
      if (reduced) screen.remove();
      else setTimeout(() => screen.remove(), 550);
    }
    function frame(now) {
      if (!screen.isConnected) return;
      const elapsed = Math.max(0, now - start);
      const waiting = ms => .86 * (1 - Math.exp(-ms / 3200));
      let progress = waiting(elapsed);
      if (readyAt !== undefined) {
        const initial = waiting(readyAt - start);
        progress = mix(initial, 1, clamp((now - readyAt) / Math.max(2200, 2500)));
        if (progress > .94) status.textContent = 'Blooming';
      }
      draw(progress, elapsed / 1000);
      screen.style.setProperty('--bloom', progress);
      progressLine.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
      if (progress < 1) requestAnimationFrame(frame);
      else setTimeout(finish, 360);
    }
    function loaded() {
      const fontReady = document.fonts ? document.fonts.ready : Promise.resolve();
      const pageReady = new Promise(resolve => {
        if (document.readyState === 'complete') resolve();
        else window.addEventListener('load', resolve, {once:true});
      });
      Promise.all([fontReady, pageReady]).then(() => {
        readyAt = Math.max(performance.now(), start + 6000);
        if (reduced) setTimeout(finish, Math.max(0, start + 8000 - performance.now()));
      });
    }
    if (reduced) draw(1, 0);
    else frame(start);
    loaded();
  }
  window.showTulip = showTulip;
  if (!document.querySelector('[data-editor]')) showTulip();
})();
