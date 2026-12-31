import * as T from "three";

// Trace the original mark at runtime, keeping the two small cutouts in the shell.
function silhouette(image: HTMLImageElement) {
  const c = document.createElement("canvas");
  c.width = c.height = 400;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, 400, 400).data;
  const dark = (i: number) => pixels[4 * i] < 125;
  const edges = new Map<number, number>();
  for (let i = 401; i < 159599; i++) {
    if (!dark(i)) continue;
    if (!dark(i - 400)) edges.set(i, i + 1);
    if (!dark(i + 1)) edges.set(i + 1, i + 401);
    if (!dark(i + 400)) edges.set(i + 401, i + 400);
    if (!dark(i - 1)) edges.set(i + 400, i);
  }
  const contours: T.Vector2[][] = [];
  while (edges.size) {
    const start = edges.keys().next().value!;
    let k = start;
    const pts = [];
    do {
      pts.push(
        new T.Vector2(
          ((k % 400) - 193) * 0.0102,
          (208 - Math.floor(k / 400)) * 0.0102,
        ),
      );
      const next = edges.get(k);
      edges.delete(k);
      if (next === undefined) break;
      k = next;
    } while (k !== start && edges.has(k));
    if (pts.length > 20) contours.push(pts);
  }
  contours.sort((a, b) => b.length - a.length);
  const smooth = (pts: T.Vector2[]) =>
    pts
      .filter((_, i) => i % 3 === 0)
      .map((pt, i) => {
        const j = i * 3;
        return pt
          .clone()
          .add(pts[(j + 1) % pts.length])
          .add(pts[(j + pts.length - 1) % pts.length])
          .divideScalar(3);
      });
  const shape = new T.Shape(smooth(contours[0]));
  for (const pts of contours.slice(1)) {
    if (!T.ShapeUtils.isClockWise(pts))
      shape.holes.push(new T.Path(smooth(pts)));
  }
  const geo = new T.ExtrudeGeometry(shape, {
    depth: 0.115,
    bevelThickness: 0.012,
    bevelSize: 0.007,
    bevelSegments: 2,
  });
  const mark = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      color: 0x161616,
      metalness: 0.12,
      roughness: 0.36,
    }),
  );
  mark.geometry.center();
  return mark;
}

export function mount(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const crab = silhouette(image);
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const camera = new T.OrthographicCamera(-2.1, 2.1, 2.1, -2.1, 0.1, 12);
  camera.position.z = 6;
  const scene = new T.Scene();
  const light = new T.DirectionalLight(0xffffff, 2);
  light.position.set(-3, 6, 4);
  scene.add(crab, light, new T.AmbientLight(0xffffff, 1));
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  let x = 0,
    y = 0,
    frame = 0;
  let visible = false,
    lost = false;
  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function queue() {
    if (visible && !lost && !frame) frame = requestAnimationFrame(animate);
  }
  function animate() {
    frame = 0;
    if (!visible || lost || renderer.getContext().isContextLost()) return;
    crab.rotation.x += (x - crab.rotation.x) * 0.14;
    crab.rotation.y += (y - crab.rotation.y) * 0.14;
    renderer.render(scene, camera);
    canvas.classList.add("drawn");
    frame =
      Math.abs(x - crab.rotation.x) + Math.abs(y - crab.rotation.y) > 0.001
        ? requestAnimationFrame(animate)
        : 0;
  }
  function aim(a: number, b: number) {
    if (x === a && y === b) return;
    x = a;
    y = b;
    queue();
  }
  function follow(e: PointerEvent) {
    const rect = canvas.getBoundingClientRect();
    aim(
      ((e.clientY - rect.top) / rect.height) * 0.45 - 0.225,
      ((e.clientX - rect.left) / rect.width) * 0.64 - 0.32,
    );
  }
  function reset() {
    if (!visible || lost) return;
    const progress = Math.min(1, Math.max(0, scrollY / 620));
    aim(progress * 0.19, Math.sin(progress * Math.PI) * 0.52);
  }
  function resize() {
    if (!visible || lost || !canvas.clientWidth || !canvas.clientHeight) return;
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    reset();
    queue();
  }
  function onLoss(e: Event) {
    e.preventDefault();
    lost = true;
    stop();
    canvas.classList.remove("drawn");
  }
  function onRestore() {
    lost = false;
    resize();
  }
  const bounds = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) {
      window.addEventListener("scroll", reset, { passive: true });
      resize();
    } else {
      window.removeEventListener("scroll", reset);
      stop();
    }
  });
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  bounds.observe(canvas);
  canvas.addEventListener("webglcontextlost", onLoss);
  canvas.addEventListener("webglcontextrestored", onRestore);
  canvas.addEventListener("pointermove", follow);
  canvas.addEventListener("pointerdown", follow);
  canvas.addEventListener("pointerleave", reset);
  canvas.addEventListener("pointercancel", reset);
  canvas.addEventListener("pointerup", reset);
  return () => {
    bounds.disconnect();
    canvas.removeEventListener("webglcontextlost", onLoss);
    canvas.removeEventListener("webglcontextrestored", onRestore);
    observer.disconnect();
    window.removeEventListener("scroll", reset);
    cancelAnimationFrame(frame);
    canvas.removeEventListener("pointermove", follow);
    canvas.removeEventListener("pointerdown", follow);
    canvas.removeEventListener("pointerleave", reset);
    canvas.removeEventListener("pointercancel", reset);
    canvas.removeEventListener("pointerup", reset);
    canvas.classList.remove("drawn");
    crab.geometry.dispose();
    crab.material.dispose();
    renderer.dispose();
  };
}
