export function setupScroll(track: HTMLDivElement) {
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector("header");
  const crab = track.querySelector("svg")!;
  const items = [
    ...document.querySelectorAll(
      ".folio article,.folio section h2,footer h2,dl>div,.shore",
    ),
  ];
  const nearby = new Set<HTMLElement>();
  let frame = 0;
  const clamp = (x: number) => Math.min(1, Math.max(0, x));
  function clearMotion(el: HTMLElement) {
    for (const key of ["--step", "--rise", "--light", "--slide", "--tilt"])
      el.style.removeProperty(key);
  }
  function draw() {
    frame = 0;
    if (media.matches) return;
    const read = clamp(
      scrollY /
        Math.max(1, document.documentElement.scrollHeight - innerHeight),
    );
    const width = track.clientWidth;
    const measures = Array.from(nearby, (el) => {
      const top =
        el.getBoundingClientRect().top -
        parseFloat(el.style.getPropertyValue("--rise") || "0");
      return [el, clamp((top / innerHeight - 0.69) / 0.31)] as const;
    });
    header?.style.setProperty(
      "--sky",
      Math.round(clamp(scrollY / 900) * 150) + "px",
    );
    track.style.setProperty("--read", String(read));
    crab.style.transform =
      "translateX(calc(" + Math.round(width * read) + "px - 50%))";
    for (const [el, v] of measures) {
      const step = Math.round(v * 8);
      el.style.setProperty("--step", String(step));
      el.style.setProperty("--rise", v * 20 + "px");
      el.style.setProperty("--light", String(1 - v * 0.23));
      el.style.setProperty("--slide", -v * 22 + "px");
      el.style.setProperty("--tilt", -v * 6 + "deg");
    }
  }
  function queue() {
    if (!frame && !media.matches) frame = requestAnimationFrame(draw);
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!(entry.target instanceof HTMLElement)) continue;
        if (entry.isIntersecting) {
          nearby.add(entry.target);
        } else {
          nearby.delete(entry.target);
          clearMotion(entry.target);
        }
      }
      queue();
    },
    { rootMargin: "100px" },
  );
  items.forEach((item) => observer.observe(item));
  // Each part of the tall illustration starts independently. Reset only
  // after it leaves the viewport so a bobbing boat cannot restart itself.
  const details = document.querySelectorAll(".study [data-motion]");
  const sceneObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.3) entry.target.classList.add("in-view");
        else if (!entry.isIntersecting) entry.target.classList.remove("in-view");
      }
    },
    { threshold: [0, 0.3] },
  );
  details.forEach((detail) => sceneObserver.observe(detail));
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  media.addEventListener("change", queue);
  queue();
  return () => {
    observer.disconnect();
    sceneObserver.disconnect();
    details.forEach((detail) => detail.classList.remove("in-view"));
    nearby.forEach(clearMotion);
    header?.style.removeProperty("--sky");
    track.style.removeProperty("--read");
    crab.style.removeProperty("transform");
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
    media.removeEventListener("change", queue);
  };
}
