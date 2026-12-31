// Keep the seeded coastline fixed as the sea and sky move.
function landscape(canvas: HTMLCanvasElement, t = 0) {
  const w = Math.round(
    canvas.clientWidth / (canvas.clientWidth > 650 ? 2.5 : 1.8),
  );
  const h = 94;
  if (canvas.width !== w) canvas.width = w;
  if (canvas.height !== h) canvas.height = h;
  const c = canvas.getContext("2d");
  if (!c || !w) return;
  let seed = 47;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rect = (x: number, y: number, a: number, b: number, color: string) => {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b));
  };
  const ink = "#191919",
    shade = "#606060",
    fog = "#acacac",
    sun = "#fff";
  const disk = (x: number, y: number, r: number, color: string) => {
    for (let i = -r; i <= r; i++) {
      const dx = Math.round(Math.sqrt(r * r - i * i));
      rect(x - dx, y + i, dx * 2 + 1, 1, color);
    }
  };
  rect(0, 0, w, h, "#d8d8d8");
  disk(w * 0.69, 32, 16, sun);
  for (let i = 0; i < 14; i++) {
    const x = random() * w,
      y = 6 + random() * 36;
    rect(x - 22, y, 44, 1, sun);
    for (let j = 0; j < 7; j++) {
      const k = j * 4 - 12,
        r = Math.ceil(random() * (14 - Math.abs(k)) * 0.9);
      disk(x + k, y - r, r, sun);
      rect(x + k - r, y - r, r * 2, r, sun);
    }
  }
  for (let i = 0; i < 5; i++) {
    const x = ((w * 0.39 + i * 8 + 20 + t * 4) % (w + 40)) - 20,
      y = 17 + Math.sin(i * 8) * 5 + 2 * Math.sin(t * 1.6 + i);
    const wing = Math.round(1.3 * Math.sin(7 * t + i));
    rect(x, y, 1, 1, ink);
    rect(x - 2, y + wing, 2, 1, ink);
    rect(x + 1, y + wing, 2, 1, ink);
  }
  for (let i = 0; i < w; i++) {
    const y = 48 + 6 * Math.sin(i / 37) + 3 * Math.cos(i / 9) + random() * 2;
    rect(i, y, 1, 60 - y, fog);
    if (i < w * 0.38 || i > w * 0.82) {
      const roof = 42 + random() * 9;
      if (i % 5 === 0) {
        rect(i, roof, 5, 60 - roof, shade);
        rect(i + 1, roof + 1, 3, 12, sun);
        for (let j = 0; j < 3; j++) rect(i + 1, roof + 2 + j * 3, 2, 1, shade);
      }
    }
  }
  rect(0, 57, w, 25, "#989898");
  for (let i = 0; i < w * 1.2; i++) {
    const y = random() * 21 + 1;
    const drift = Math.sin(t * 2 + y * 1.2 + i) * 2;
    rect(
      random() * w + drift,
      57 + y,
      random() * 10 + 1,
      1,
      random() > 0.55 ? "#dedede" : "#797979",
    );
    rect(
      w * 0.69 + drift + (random() - 0.5) * (y + 9),
      57 + y,
      random() * 4,
      1,
      sun,
    );
  }
  // Bridge, deck and piers.
  for (let x = 0; x < w * 0.62; x++) {
    const y = 48 + Math.sin((x / w) * 3) * 4;
    rect(x, y, 1, 2, ink);
    rect(x, y - 2, 1, 1, shade);
    if (x % 12 === 0) {
      rect(x, y, 2, 64 - y, ink);
      rect(x - 2, y + 2, 6, 1, ink);
      rect(x - 2, 65, 5, 1, shade);
    }
  }
  c.save();
  c.translate(
    Math.round(0.065 * w * Math.sin(t * 0.24)),
    Math.round(1.3 * Math.sin(t * 1.8)),
  );
  const boat = w * 0.76;
  for (let y = 0; y < 10; y++) rect(boat - y * 0.53, 56 + y, y * 0.54, 1, sun);
  rect(boat + 1, 56, 1, 11, ink);
  rect(boat - 7, 67, 14, 1, ink);
  rect(boat - 5, 68, 10, 1, ink);
  c.restore();
  const wind = t * 1.5;
  function palm(x: number, y: number, s: number) {
    for (let i = 0; i <= 80 - y; i++) {
      const z = x - s * (i * i * 0.003);
      rect(z, y + i, 3 + i * 0.055, 1, ink);
      if (i % 5 === 0) rect(z - 1, y + i, 3, 1, shade);
    }
    for (const sign of [-1, 1])
      for (let j = 0; j < 4; j++) {
        const len = [17, 31, 26, 13][j];
        for (let i = 0; i < len; i++) {
          const t = i / len;
          const dy = [-18, -9, 0, 10][j] * t + 28 * t * (t - 0.78);
          rect(
            x + sign * i,
            y + dy + t * t * 1.8 * Math.sin(wind + j * 0.4),
            2,
            (1 - t) * 5 + random() * 4,
            ink,
          );
        }
      }
    disk(x, y + 4, 3, ink);
  }
  palm(w * 0.075, 23, 1);
  palm(w * 0.94, 32, -1);
  for (let x = 0; x < w; x++) {
    const y = 78 - random() * Math.max(0, 12 - Math.min(x, w - x) * 0.3);
    rect(x, y, 1, 83 - y, ink);
  }
  rect(0, 79, w, 15, ink);
  rect(0, 81, w, 1, sun);
  for (let i = 0; i < w; i += 14) rect(i, 88, 7, 1, fog);
}

export function setupCoast(container: HTMLDivElement) {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const shore = container.querySelector("canvas")!;
  const walker = container.querySelector<SVGSVGElement>(".crab")!;
  function drawWalker(elapsed: number) {
    const distance = Math.min(180, shore.clientWidth * 0.35);
    const phase = (elapsed * 44) / Math.max(1, distance);
    const x = Math.round(distance * Math.sin(phase));
    const step = Math.floor(x / 4) % 2 === 0 ? 0 : 1;
    walker.style.transform = `translate(calc(-50% + ${x}px), ${-step}px)`;
    walker.style.setProperty("--stride", `${step}px`);
  }
  // Each layer gets its own playback window, even during a slow scroll.
  function playOnEntry(target: Element, draw: (seconds: number) => void) {
    const threshold = target === walker ? 0.5 : 0.01;
    const duration = 4.8;
    let elapsed = 0;
    let visible = false;
    let timer: number | undefined;

    function sync() {
      clearInterval(timer);
      if (media.matches || !visible) elapsed = 0;
      draw(elapsed);
      if (!visible || media.matches || document.hidden || elapsed >= duration)
        return;

      const start = performance.now() - elapsed * 1000;
      timer = window.setInterval(() => {
        elapsed = Math.min(duration, (performance.now() - start) / 1000);
        draw(elapsed);
        if (elapsed >= duration) clearInterval(timer);
      }, 100);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Avoid restarting when a walking step crosses the threshold.
          if (entry.intersectionRatio >= threshold) visible = true;
          else if (!entry.isIntersecting) visible = false;
        }
        sync();
      },
      { threshold: [0, threshold] },
    );
    observer.observe(target);
    document.addEventListener("visibilitychange", sync);
    media.addEventListener("change", sync);
    const resize = new ResizeObserver(() => draw(elapsed));
    resize.observe(shore);
    return () => {
      observer.disconnect();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", sync);
      media.removeEventListener("change", sync);
      resize.disconnect();
    };
  }

  const stopCoast = playOnEntry(shore, (seconds) => landscape(shore, seconds));
  const stopWalker = playOnEntry(walker, drawWalker);
  return () => {
    stopCoast();
    stopWalker();
  };
}
