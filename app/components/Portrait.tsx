"use client";

import { useEffect, useRef } from "react";
export default function Portrait() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const media = matchMedia(
      "(prefers-reduced-motion: reduce), (max-height: 560px)",
    );
    let dispose: (() => void) | undefined;
    let active = true;
    function update() {
      dispose?.();
      dispose = undefined;
      const img = new Image();
      img.src = "/images/crab.jpg";
      if (!media.matches)
        Promise.all([import("../animations/crab"), img.decode()])
          .then(([{ mount }]) => {
            if (active && !media.matches && !dispose)
              dispose = mount(canvas, img);
          })
          .catch(() => canvas.classList.remove("drawn"));
    }
    update();
    media.addEventListener("change", update);
    return () => {
      active = false;
      media.removeEventListener("change", update);
      dispose?.();
    };
  }, []);
  return <canvas aria-hidden="true" ref={ref} />;
}
