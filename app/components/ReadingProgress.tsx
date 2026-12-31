"use client";
import { useEffect, useRef } from "react";
import { pixels } from "../illustrations/Pixels";
import { setupScroll } from "../animations/scroll";
export default function ReadingProgress() {
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (track.current) return setupScroll(track.current);
  }, []);
  return (
    <div className="progress" aria-hidden="true">
      <div ref={track}>{pixels.crab}</div>
    </div>
  );
}
