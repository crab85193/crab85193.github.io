"use client";
import { useEffect, useRef } from "react";
import { pixels } from "../illustrations/Pixels";
import { setupCoast } from "../animations/landscape";
export default function Shore() {
  const coast = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (coast.current) return setupCoast(coast.current);
  }, []);
  return (
    <div className="shore" ref={coast} aria-hidden="true">
      <canvas />
      {pixels.walkingCrab}
    </div>
  );
}
