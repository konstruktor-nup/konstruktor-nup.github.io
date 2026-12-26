// Новогоднее оформление сайта: с 15 декабря 2026 года по 14 января 2027 года включительно, потом отключается само
(function () {
const STEP = 4;
const MAX = 13;
const INTERACTIVE = "button, a, input, select, textarea, label, summary, [contenteditable], tr.click";
function startSnow(o) {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = `position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:${o.zIndex}`;
  document.body.appendChild(canvas);
  const x = canvas.getContext("2d");
  const rnd = (a, b) => a + Math.random() * (b - a);
  let W = canvas.clientWidth;
  let H = canvas.clientHeight;
  const kept = /* @__PURE__ */ new WeakMap();
  const fresh = (width) => Array.from({ length: Math.floor(width / STEP) + 1 }, (_, i) => Math.max(0, 3 + 2 * Math.sin(i / 9 + width) + rnd(-1, 1)));
  function heights(key, width) {
    const n = Math.floor(width / STEP) + 1;
    let h = kept.get(key);
    if (!h) kept.set(key, h = fresh(width));
    while (h.length < n) h.push(h[h.length - 1] ?? 0);
    h.length = n;
    return h;
  }
  let heaps = [];
  function measure() {
    heaps = [];
    const top = o.areaTop() + MAX;
    for (const el of o.blocks()) {
      const r = el.getBoundingClientRect();
      if (r.width < 40 || r.top < top || r.top > H - 4) continue;
      heaps.push({ l: r.left + 6, t: r.top, w: r.width - 12, h: heights(el, r.width - 12), floor: false });
    }
    const left = o.floorLeft();
    heaps.push({ l: left, t: H, w: W - left, h: heights(document.body, W - left), floor: true });
  }
  const flakes = Array.from({ length: Math.min(170, Math.round(W / 8)) }, () => ({ x: rnd(0, W), y: rnd(-H, H), r: rnd(1.2, 2.8), v: rnd(28, 70), p: rnd(0, 6.3) }));
  let ball = null;
  let hold = null;
  let bits = [];
  let splats = [];
  let T = 0;
  let last = performance.now();
  let raf = 0;
  function add(s, px, amount, spread) {
    const k = Math.round((px - s.l) / STEP);
    for (let d = -spread; d <= spread; d++) {
      const i = k + d;
      if (i < 0 || i >= s.h.length) continue;
      const edge = Math.min(1, Math.min(i, s.h.length - 1 - i) / 4 + 0.15);
      s.h[i] = Math.max(0, Math.min(MAX * edge, s.h[i] + amount * (1 - Math.abs(d) / (spread + 1))));
    }
  }
  function at(px, py) {
    return heaps.find((s) => {
      const h = s.h[Math.round((px - s.l) / STEP)] ?? 0;
      return h > 2 && px >= s.l && px <= s.l + s.w && py <= s.t + 4 && py >= s.t - h - 8;
    });
  }
  function down(e) {
    if (e.button !== 0 || !(e.target instanceof Element)) return;
    if (e.target.closest(INTERACTIVE) || !o.canGrab(e.target)) return;
    const s = at(e.clientX, e.clientY);
    if (!s) return;
    e.preventDefault();
    add(s, e.clientX, -9, 7);
    hold = { x: e.clientX, y: e.clientY, r: 9, trail: [[e.clientX, e.clientY, T]] };
    document.body.style.cursor = "grabbing";
    document.body.style.userSelect = "none";
  }
  function move(e) {
    const s = at(e.clientX, e.clientY);
    if (!hold) {
      const can = !!s && e.target instanceof Element && !e.target.closest(INTERACTIVE) && o.canGrab(e.target);
      document.body.style.cursor = can ? "grab" : "";
      return;
    }
    if (s && hold.r < 18) {
      add(s, e.clientX, -2.5, 3);
      hold.r += 0.45;
    }
    hold.x = e.clientX;
    hold.y = e.clientY;
    hold.trail.push([hold.x, hold.y, T]);
    while (hold.trail.length > 2 && T - hold.trail[0][2] > 0.1) hold.trail.shift();
  }
  const swallow = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };
  function up() {
    if (!hold) return;
    const [ax, ay, t0] = hold.trail[0];
    const dt = Math.max(0.05, T - t0);
    const limit = (v) => Math.max(-1500, Math.min(1500, v));
    ball = { x: hold.x, y: hold.y, r: hold.r, vx: limit((hold.x - ax) / dt), vy: limit((hold.y - ay) / dt), age: 0 };
    hold = null;
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
    window.addEventListener("click", swallow, true);
    setTimeout(() => window.removeEventListener("click", swallow, true), 0);
  }
  function touch(e) {
    const p = e.touches[0];
    if (p && e.target instanceof Element && !e.target.closest(INTERACTIVE) && o.canGrab(e.target) && at(p.clientX, p.clientY)) e.preventDefault();
  }
  function splat(px, py, r) {
    const blobs = Array.from({ length: 16 }, () => [rnd(-2.2, 2.2) * r, rnd(-1.8, 1.8) * r, rnd(0.15, 0.6) * r]);
    blobs.push([0, 0, r * 1.25]);
    splats.push({ x: px, y: py, a: 1, blobs });
    for (let i = 0; i < 40; i++) {
      const a = rnd(0, 6.283);
      const v = rnd(60, 330);
      bits.push({ x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, r: rnd(1.2, 3.4), a: 1 });
    }
  }
  const disc = (px, py, r) => {
    x.beginPath();
    x.arc(px, py, r, 0, 6.283);
    x.fill();
  };
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
    last = now;
    T += dt;
    const dpr = window.devicePixelRatio || 1;
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(H * dpr)) {
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
    }
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.clearRect(0, 0, W, H);
    measure();
    const light = o.light();
    x.fillStyle = light ? "#a9c2ee" : "#eef4ff";
    x.strokeStyle = "#8eaade";
    x.lineWidth = 1;
    for (const f of flakes) {
      const y0 = f.y;
      f.y += f.v * dt;
      f.x += Math.sin(T + f.p) * 9 * dt;
      for (const s of heaps) {
        if (f.x <= s.l || f.x >= s.l + s.w) continue;
        const top = s.t - (s.h[Math.round((f.x - s.l) / STEP)] ?? 0);
        if (y0 < top && f.y >= top && (s.floor || Math.random() < 0.22)) {
          add(s, f.x, 0.55, 3);
          f.y = -10;
          f.x = rnd(0, W);
        }
      }
      if (f.y > H || f.x > W + 5) {
        f.y = -10;
        f.x = rnd(0, W);
      }
      disc(f.x, f.y, f.r);
    }
    for (const s of heaps) {
      x.beginPath();
      x.moveTo(s.l, s.t + 1);
      for (let i = 0; i < s.h.length; i++) x.lineTo(s.l + i * STEP, s.t - s.h[i]);
      x.lineTo(s.l + s.w, s.t + 1);
      x.fill();
      if (light) x.stroke();
    }
    splats = splats.filter((p) => {
      p.a -= dt * 0.35;
      x.globalAlpha = Math.max(0, Math.min(0.92, p.a * 1.4));
      for (const [dx, dy, r] of p.blobs) disc(p.x + dx, p.y + dy + (1 - p.a) * 22, r);
      x.globalAlpha = 1;
      return p.a > 0;
    });
    if (ball) {
      ball.age += dt;
      ball.vy += 900 * dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      const b = ball;
      const fast = Math.hypot(b.vx, b.vy) > 500;
      const wall = b.x < b.r || b.x > W - b.r || b.y > H - b.r || b.y < b.r;
      const hit = !fast && b.vy > 0 ? heaps.find((s) => b.x > s.l && b.x < s.l + s.w && Math.abs(b.y + b.r - s.t) < 14) : void 0;
      if (wall || hit || fast && b.age > 0.45) {
        splat(Math.max(8, Math.min(W - 8, b.x)), Math.max(8, Math.min(H - 8, b.y)), b.r);
        if (hit) add(hit, b.x, 5, 6);
        ball = null;
      } else disc(b.x, b.y, b.r);
    }
    if (hold) {
      disc(hold.x, hold.y, hold.r);
      if (light) x.stroke();
    }
    bits = bits.filter((b) => {
      b.vy += 700 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.a -= dt * 1.4;
      x.globalAlpha = Math.max(0, b.a);
      disc(b.x, b.y, b.r);
      x.globalAlpha = 1;
      return b.a > 0;
    });
    raf = requestAnimationFrame(frame);
  }
  window.addEventListener("pointerdown", down, true);
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
  window.addEventListener("pointercancel", up);
  window.addEventListener("touchstart", touch, { passive: false });
  raf = requestAnimationFrame(frame);
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("pointerdown", down, true);
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    window.removeEventListener("pointercancel", up);
    window.removeEventListener("touchstart", touch);
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
    canvas.remove();
  };
}
  const now = new Date();
  if (now < new Date(2026, 11, 15) || now >= new Date(2027, 0, 15)) return;
  const kk = document.documentElement.lang === "kk";
  const style = document.createElement("style");
  style.textContent = ".ny header{position:relative;overflow:hidden;background:linear-gradient(180deg,#0d1b38,#1C345E 60%,#24487d)}\n.ny header>*{position:relative;z-index:1}\n.ny .ny-garland{height:22px;margin-top:-6px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22230%22%20height%3D%2222%22%20viewBox%3D%220%200%20230%2022%22%3E%3Cpath%20d%3D%22M0%204%20Q28%2018%2057%205%20T115%205%20T172%205%20T230%204%22%20fill%3D%22none%22%20stroke%3D%22%236f86ad%22%20stroke-width%3D%221%22/%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%23e3bd55%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%2214%22%20cy%3D%2213%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%23e3bd55%22/%3E%3Ccircle%20cx%3D%2243%22%20cy%3D%2214%22%20r%3D%226%22%20fill%3D%22%23d98080%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%2243%22%20cy%3D%2214%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%23d98080%22/%3E%3Ccircle%20cx%3D%2272%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%237fbf9a%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%2272%22%20cy%3D%2213%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%237fbf9a%22/%3E%3Ccircle%20cx%3D%22101%22%20cy%3D%2214%22%20r%3D%226%22%20fill%3D%22%238fb4e8%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22101%22%20cy%3D%2214%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%238fb4e8%22/%3E%3Ccircle%20cx%3D%22130%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%23e3bd55%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22130%22%20cy%3D%2213%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%23e3bd55%22/%3E%3Ccircle%20cx%3D%22159%22%20cy%3D%2214%22%20r%3D%226%22%20fill%3D%22%23d98080%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22159%22%20cy%3D%2214%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%23d98080%22/%3E%3Ccircle%20cx%3D%22188%22%20cy%3D%2213%22%20r%3D%226%22%20fill%3D%22%237fbf9a%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22188%22%20cy%3D%2213%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%237fbf9a%22/%3E%3Ccircle%20cx%3D%22217%22%20cy%3D%2214%22%20r%3D%226%22%20fill%3D%22%238fb4e8%22%20opacity%3D%22.18%22/%3E%3Cellipse%20cx%3D%22217%22%20cy%3D%2214%22%20rx%3D%222.6%22%20ry%3D%223.6%22%20fill%3D%22%238fb4e8%22/%3E%3C/svg%3E\") repeat-x}\n.ny header>.ny-snow{position:absolute;inset:0;z-index:0;pointer-events:none;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22230%22%20height%3D%22420%22%20viewBox%3D%220%200%20230%20420%22%3E%3Ccircle%20cx%3D%2264%22%20cy%3D%22159%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%22105%22%20cy%3D%22249%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2221%22%20cy%3D%2214%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2278%22%20cy%3D%22413%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%22137%22%20cy%3D%22278%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22203%22%20cy%3D%2292%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2258%22%20cy%3D%2217%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22208%22%20cy%3D%22143%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2283%22%20cy%3D%22152%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%22222%22%20cy%3D%22194%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2290%22%20cy%3D%22347%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2267%22%20cy%3D%2295%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2275%22%20cy%3D%2249%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%225%22%20cy%3D%22153%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2283%22%20cy%3D%22395%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%22109%22%20cy%3D%22220%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22114%22%20cy%3D%22235%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2282%22%20cy%3D%22136%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2215%22%20cy%3D%22240%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22136%22%20cy%3D%22277%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22183%22%20cy%3D%22179%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2254%22%20cy%3D%2238%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%22166%22%20cy%3D%22327%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2251%22%20cy%3D%22186%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%22154%22%20cy%3D%22168%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%2254%22%20cy%3D%22169%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%22185%22%20cy%3D%22121%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.4%22/%3E%3Ccircle%20cx%3D%22161%22%20cy%3D%22125%22%20r%3D%220.7%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2249%22%20cy%3D%22152%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2214%22%20cy%3D%22186%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3Ccircle%20cx%3D%2277%22%20cy%3D%22380%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%228%22%20cy%3D%22169%22%20r%3D%220.9%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%2243%22%20cy%3D%22400%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.28%22/%3E%3Ccircle%20cx%3D%22224%22%20cy%3D%22321%22%20r%3D%221.2%22%20fill%3D%22%23fff%22%20opacity%3D%220.18%22/%3E%3C/svg%3E\") top left/230px 420px repeat;animation:ny-fall 24s linear infinite}\n@keyframes ny-fall{to{background-position:0 420px}}\n.ny .top img{box-sizing:content-box}\n.ny .ny-hello{color:#efd27e;font-weight:700;font-size:19px;margin:0 0 10px}\n.ny .hero{padding-bottom:104px}\n.ny .ny-ground{position:absolute;left:0;right:0;bottom:0;height:62px;z-index:0;pointer-events:none}\n.ny .ny-ground i{position:absolute;display:block}\n.ny .ny-trees{bottom:4px;right:24px;width:120px;height:62px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22120%22%20height%3D%2262%22%20viewBox%3D%220%200%20120%2062%22%3E%3Cpath%20d%3D%22M24%2012.0L32.6%2031.3H15.4Z%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M24%2023.5L35.4%2042.8H12.6Z%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M24%2035.0L38.3%2054.3H9.7Z%22%20fill%3D%22%232f5d62%22/%3E%3Crect%20x%3D%2222.5%22%20y%3D%2253.4%22%20width%3D%223%22%20height%3D%226.6000000000000005%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M52%2028.0L57.6%2040.6H46.4Z%22%20fill%3D%22%233c6f70%22/%3E%3Cpath%20d%3D%22M52%2035.5L59.4%2048.1H44.6Z%22%20fill%3D%22%233c6f70%22/%3E%3Cpath%20d%3D%22M52%2043.0L61.3%2055.6H42.7Z%22%20fill%3D%22%233c6f70%22/%3E%3Crect%20x%3D%2250.5%22%20y%3D%2255.0%22%20width%3D%223%22%20height%3D%225.0%22%20fill%3D%22%233c6f70%22/%3E%3Cpath%20d%3D%22M98%2020.0L105.1%2036.0H90.9Z%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M98%2029.5L107.4%2045.5H88.6Z%22%20fill%3D%22%232f5d62%22/%3E%3Cpath%20d%3D%22M98%2039.0L109.8%2055.0H86.2Z%22%20fill%3D%22%232f5d62%22/%3E%3Crect%20x%3D%2296.5%22%20y%3D%2254.2%22%20width%3D%223%22%20height%3D%225.800000000000001%22%20fill%3D%22%232f5d62%22/%3E%3C/svg%3E\") no-repeat}\n.ny .ny-wave{left:0;right:0;bottom:0;height:30px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22460%22%20height%3D%2230%22%20viewBox%3D%220%200%20460%2030%22%3E%3Cpath%20d%3D%22M0%2018%20Q80%206%20180%2017%20T340%2014%20T460%2018%20V30%20H0Z%22%20fill%3D%22%23dfe9f7%22%20opacity%3D%22.9%22/%3E%3C/svg%3E\") repeat-x bottom left}\n.ny .ny-sleigh{bottom:8px;left:0;width:200px;height:62px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%22200%22%20height%3D%2262%22%20viewBox%3D%220%200%20200%2062%22%3E%3Cpath%20d%3D%22M62%2033%20Q90%2046%20118%2041%20Q145%2036%20164%2039%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%22.9%22%20fill%3D%22none%22/%3E%3Cg%20transform%3D%22translate%28108%2023%29%22%3E%3Cpath%20d%3D%22M5%2020L1%2031M9%2021L11%2031M22%2021L20%2031M26%2019L32%2029%22%20stroke%3D%22%23a77f57%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3Cellipse%20cx%3D%2215%22%20cy%3D%2218%22%20rx%3D%2213%22%20ry%3D%226.5%22%20fill%3D%22%23c59a6d%22/%3E%3Ccircle%20cx%3D%223%22%20cy%3D%2215%22%20r%3D%222.2%22%20fill%3D%22%23f2e6d5%22/%3E%3Cpath%20d%3D%22M22%2016L28%206L33%209L28%2020Z%22%20fill%3D%22%23c59a6d%22/%3E%3Cellipse%20cx%3D%2233%22%20cy%3D%228%22%20rx%3D%226%22%20ry%3D%224%22%20transform%3D%22rotate%2820%2033%208%29%22%20fill%3D%22%23c59a6d%22/%3E%3Cpath%20d%3D%22M29%205L26%20-5M27%200L22%20-2M31%204L33%20-6M32%20-1L37%20-4%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M28%205L23%204L27%208Z%22%20fill%3D%22%23a77f57%22/%3E%3Ccircle%20cx%3D%2233%22%20cy%3D%227%22%20r%3D%22.9%22%20fill%3D%22%231d2330%22/%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2210.5%22%20r%3D%221.7%22%20fill%3D%22%235a4332%22/%3E%3Cpath%20d%3D%22M24%2013L27%2020%22%20stroke%3D%22%23b3362c%22%20stroke-width%3D%222%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%2221%22%20r%3D%221.6%22%20fill%3D%22%23e3bd55%22/%3E%3C/g%3E%3Cg%20transform%3D%22translate%28155%2021%29%22%3E%3Cpath%20d%3D%22M5%2020L1%2031M9%2021L11%2031M22%2021L20%2031M26%2019L32%2029%22%20stroke%3D%22%23a77f57%22%20stroke-width%3D%222.2%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3Cellipse%20cx%3D%2215%22%20cy%3D%2218%22%20rx%3D%2213%22%20ry%3D%226.5%22%20fill%3D%22%23c59a6d%22/%3E%3Ccircle%20cx%3D%223%22%20cy%3D%2215%22%20r%3D%222.2%22%20fill%3D%22%23f2e6d5%22/%3E%3Cpath%20d%3D%22M22%2016L28%206L33%209L28%2020Z%22%20fill%3D%22%23c59a6d%22/%3E%3Cellipse%20cx%3D%2233%22%20cy%3D%228%22%20rx%3D%226%22%20ry%3D%224%22%20transform%3D%22rotate%2820%2033%208%29%22%20fill%3D%22%23c59a6d%22/%3E%3Cpath%20d%3D%22M29%205L26%20-5M27%200L22%20-2M31%204L33%20-6M32%20-1L37%20-4%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%221.4%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3Cpath%20d%3D%22M28%205L23%204L27%208Z%22%20fill%3D%22%23a77f57%22/%3E%3Ccircle%20cx%3D%2233%22%20cy%3D%227%22%20r%3D%22.9%22%20fill%3D%22%231d2330%22/%3E%3Ccircle%20cx%3D%2238.5%22%20cy%3D%2210.5%22%20r%3D%221.7%22%20fill%3D%22%23e0604f%22/%3E%3Cpath%20d%3D%22M24%2013L27%2020%22%20stroke%3D%22%23b3362c%22%20stroke-width%3D%222%22/%3E%3Ccircle%20cx%3D%2227%22%20cy%3D%2221%22%20r%3D%221.6%22%20fill%3D%22%23e3bd55%22/%3E%3C/g%3E%3Cpath%20d%3D%22M27%2040Q17%2030%2027%2022L25%2017L33%2018L31%2022Q45%2027%2040%2040Z%22%20fill%3D%22%238a6a48%22/%3E%3Crect%20x%3D%2234%22%20y%3D%2217%22%20width%3D%228%22%20height%3D%228%22%20fill%3D%22%235fa77f%22/%3E%3Cpath%20d%3D%22M38%2017V25M34%2021H42%22%20stroke%3D%22%23efd27e%22%20stroke-width%3D%221.2%22/%3E%3Cpath%20d%3D%22M44%2042L47%2027Q53%2021%2059%2027L64%2042Z%22%20fill%3D%22%23c0392f%22/%3E%3Cpath%20d%3D%22M58%2030L65%2033%22%20stroke%3D%22%23c0392f%22%20stroke-width%3D%224.5%22%20stroke-linecap%3D%22round%22/%3E%3Ccircle%20cx%3D%2266%22%20cy%3D%2233.5%22%20r%3D%222.4%22%20fill%3D%22%23f4f7fc%22/%3E%3Ccircle%20cx%3D%2253%22%20cy%3D%2219%22%20r%3D%225%22%20fill%3D%22%23f0c3a3%22/%3E%3Cpath%20d%3D%22M47.5%2020Q53%2024%2058.5%2020Q60%2030%2055%2036Q53%2033%2051%2035Q46%2029%2047.5%2020Z%22%20fill%3D%22%23f4f7fc%22/%3E%3Cpath%20d%3D%22M47%2017Q49%207%2057%208Q61%2010%2059%2017Z%22%20fill%3D%22%23c0392f%22/%3E%3Crect%20x%3D%2246%22%20y%3D%2215%22%20width%3D%2214%22%20height%3D%224%22%20rx%3D%222%22%20fill%3D%22%23f4f7fc%22/%3E%3Ccircle%20cx%3D%2255%22%20cy%3D%2218.6%22%20r%3D%22.8%22%20fill%3D%22%231d2330%22/%3E%3Cpath%20d%3D%22M22%2034Q24%2044%2034%2046H66Q75%2044%2074%2030Q70%2027%2068%2031Q69%2036%2064%2037H36Q30%2037%2029%2032Q25%2029%2022%2034Z%22%20fill%3D%22%23b3362c%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%221.2%22/%3E%3Cpath%20d%3D%22M20%2051H70Q81%2051%2080%2043Q79%2039%2075%2041M34%2046V51M60%2046V51%22%20stroke%3D%22%23e3bd55%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20fill%3D%22none%22/%3E%3C/svg%3E\") no-repeat;animation:ny-ride 18s linear infinite;z-index:1}\n@keyframes ny-ride{0%{transform:translateX(-210px)}80%,100%{transform:translateX(100vw)}}\n.ny .ny-salute{cursor:pointer;border:0;font:inherit;font-weight:600;font-size:16px;background:linear-gradient(100deg,#b8901f,#e4c25a);color:#18233A}\n.ny-sky{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1000;visibility:hidden}\n@media (prefers-reduced-motion:reduce){.ny header>.ny-snow{animation:none}.ny .ny-sleigh{animation:none;transform:translateX(24px)}}\n.ny-snowbtn{position:fixed;right:16px;bottom:22px;z-index:600;cursor:pointer;border:1px solid #8eaade;border-radius:999px;padding:10px 18px;font:600 15px/1.2 -apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;background:#fff;color:#17305a;box-shadow:0 4px 16px rgba(13,27,56,.3)}\n.ny-nosnow header>.ny-snow{display:none}\n";
  document.head.appendChild(style);
  document.documentElement.classList.add("ny");
  const el = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; if (parent) parent.appendChild(e); return e; };
  const header = document.querySelector("header");
  el("div", "ny-snow", header).setAttribute("aria-hidden", "true");
  const top = header.querySelector(".top");
  top.after(el("div", "ny-garland"));

  const snowButton = el("button", "ny-snowbtn", document.body);
  snowButton.type = "button";
  let stopSnow = null;
  function setSnow(on, save) {
    if (on && !stopSnow) stopSnow = startSnow({ blocks: () => document.querySelectorAll(".card, details"), floorLeft: () => 0, areaTop: () => 0, light: () => true, canGrab: () => true, zIndex: 500 });
    if (!on && stopSnow) { stopSnow(); stopSnow = null; }
    document.documentElement.classList.toggle("ny-nosnow", !on);
    snowButton.textContent = "❄ " + (on ? (kk ? "Қарды өшіру" : "Выключить снег") : (kk ? "Қарды қосу" : "Включить снег"));
    snowButton.setAttribute("aria-pressed", String(on));
    if (save) try { localStorage.setItem("ny-snow", on ? "1" : "0"); } catch (e) {}
  }
  let saved = null;
  try { saved = localStorage.getItem("ny-snow"); } catch (e) {}
  setSnow(saved !== null ? saved === "1" : !matchMedia("(prefers-reduced-motion: reduce)").matches);
  snowButton.addEventListener("click", () => setSnow(!stopSnow, true));
  const hero = header.querySelector(".hero");
  if (!hero) return;
  const hello = el("p", "ny-hello");
  hello.textContent = now.getFullYear() === 2026
    ? (kk ? "Келе жатқан 2027 жылмен!" : "С наступающим 2027 годом!")
    : (kk ? "Жаңа 2027 жылыңызбен!" : "С Новым 2027 годом!");
  hello.style.cssText = "font-size:19px;color:#efd27e;margin:0 0 10px";
  hero.prepend(hello);
  const ground = el("div", "ny-ground", header);
  ground.setAttribute("aria-hidden", "true");
  el("i", "ny-wave", ground);
  el("i", "ny-trees", ground);
  el("i", "ny-sleigh", ground);
const canvas = document.createElement("canvas");
let rockets = [];
let parts = [];
let veil = 0;
let raf = 0;
let last = 0;
let prevKind = -1;
const COLORS = ["#ff5d5d", "#ffd35a", "#6fe3a1", "#6fb8ff", "#d58cff", "#ff9a4d", "#ffffff", "#ff7ac0"];
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];
function spark(x, y, angle, speed, color, o = {}) {
  parts.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: rnd(1.3, 1.9), color, size: 2.2, g: 90, drag: 1.5, trail: [], len: 10, twinkle: false, split: false, ...o });
}
const KINDS = [
  // пион: плотный шар
  (x, y, k) => {
    const c = pick();
    for (let i = 0; i < 150; i++) spark(x, y, rnd(0, 6.283), Math.sqrt(Math.random()) * 330 * k, c);
  },
  // два кольца
  (x, y, k) => {
    const [a, b] = [pick(), pick()];
    for (let i = 0; i < 70; i++) spark(x, y, i / 70 * 6.283, 320 * k, a);
    for (let i = 0; i < 40; i++) spark(x, y, i / 40 * 6.283, 170 * k, b, { size: 2.6 });
  },
  // золотая ива: долгие опадающие нити
  (x, y, k) => {
    for (let i = 0; i < 110; i++) spark(x, y, rnd(0, 6.283), rnd(60, 250) * k, "#ffc65c", { life: rnd(2.4, 3.3), g: 75, drag: 1.1, len: 24, size: 1.8 });
  },
  // пальма: несколько широких ветвей
  (x, y, k) => {
    const c = pick();
    for (let a = 0; a < 7; a++) {
      const base = a / 7 * 6.283 + 0.3;
      for (let i = 0; i < 16; i++) spark(x, y, base + rnd(-0.07, 0.07), rnd(90, 340) * k, c, { len: 12, size: 2.6, g: 120, life: rnd(1.6, 2.2) });
    }
  },
  // мерцающие звезды
  (x, y, k) => {
    for (let i = 0; i < 130; i++) spark(x, y, rnd(0, 6.283), rnd(40, 300) * k, Math.random() < 0.5 ? "#ffffff" : "#ffe28a", { twinkle: true, life: rnd(1.6, 2.6), g: 45, len: 3 });
  },
  // разноцветный с треском: искры вспыхивают второй раз
  (x, y, k) => {
    for (let i = 0; i < 46; i++) spark(x, y, rnd(0, 6.283), rnd(180, 320) * k, pick(), { split: true, life: rnd(0.8, 1.1), size: 2.8 });
  },
  // сердце
  (x, y, k) => {
    for (let i = 0; i < 90; i++) {
      const a = i / 90 * 6.283;
      const hx = 16 * Math.sin(a) ** 3;
      const hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a));
      spark(x, y, Math.atan2(hy, hx), Math.hypot(hx, hy) * 19 * k, "#ff5d7a", { g: 35, life: rnd(1.6, 1.9), size: 2.6 });
    }
  }
];
function launch() {
  const w = canvas.clientWidth || window.innerWidth;
  const h = canvas.clientHeight || window.innerHeight;
  let kind = Math.floor(Math.random() * KINDS.length);
  if (kind === prevKind) kind = (kind + 1) % KINDS.length;
  prevKind = kind;
  const x = rnd(w * 0.25, w * 0.75);
  const top = rnd(h * 0.2, h * 0.42);
  rockets.push({ x, y: h + 10, vx: rnd(-40, 40), vy: -(h + 10 - top) / 0.8, top, kind, trail: [] });
  if (!raf) {
    canvas.style.visibility = "visible";
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
}
function line(ctx, trail, color, width, alpha) {
  for (let i = 1; i < trail.length; i++) {
    ctx.globalAlpha = alpha * (i / trail.length);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(trail[i - 1][0], trail[i - 1][1]);
    ctx.lineTo(trail[i][0], trail[i][1]);
    ctx.stroke();
  }
}
function frame(now) {
  const dt = Math.min(0.033, (now - last) / 1e3);
  last = now;
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const busy = rockets.length > 0 || parts.some((p) => p.age < p.life * 0.7);
  veil += ((busy ? 0.78 : 0) - veil) * Math.min(1, dt * 6);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = veil;
  ctx.fillStyle = "#08102a";
  ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  ctx.lineCap = "round";
  rockets = rockets.filter((r) => {
    r.x += r.vx * dt;
    r.y += r.vy * dt;
    r.trail.push([r.x, r.y]);
    if (r.trail.length > 12) r.trail.shift();
    line(ctx, r.trail, "#ffe2a0", 2.5, 1);
    if (r.y > r.top) return true;
    KINDS[r.kind](r.x, r.y, Math.min(1.3, h / 800));
    return false;
  });
  const born = [];
  parts = parts.filter((p) => {
    p.age += dt;
    if (p.age >= p.life) {
      if (p.split) born.push(p);
      return false;
    }
    const slow = Math.exp(-p.drag * dt);
    p.vx *= slow;
    p.vy = p.vy * slow + p.g * dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.trail.push([p.x, p.y]);
    if (p.trail.length > p.len) p.trail.shift();
    let a = 1 - (p.age / p.life) ** 2;
    if (p.twinkle) a *= Math.random() < 0.35 ? 0.15 : 1;
    line(ctx, p.trail, p.color, p.size, a * 0.8);
    ctx.globalAlpha = a;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size * 0.8, 0, 6.283);
    ctx.fill();
    return true;
  });
  for (const p of born) for (let i = 0; i < 12; i++) spark(p.x, p.y, rnd(0, 6.283), rnd(40, 130), p.color, { life: rnd(0.4, 0.8), size: 1.6, len: 3, twinkle: true });
  ctx.globalAlpha = 1;
  if (rockets.length || parts.length || veil > 0.02) raf = requestAnimationFrame(frame);
  else {
    raf = 0;
    veil = 0;
    canvas.style.visibility = "hidden";
  }
}

  canvas.className = "ny-sky";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  const button = el("button", "btn ny-salute", hero.querySelector(".btns"));
  button.type = "button";
  button.textContent = kk ? "✦ Отшашу" : "✦ Салют";
  button.addEventListener("click", launch);
})();
