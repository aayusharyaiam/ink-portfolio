"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Reading progress along the top edge, above the nav, in the ink the pen holds now. */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = bar.current!;
    let shown = -1;
    const tick = () => {
      const max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      if (Math.abs(p - shown) < 0.0005) return;
      shown = p;
      el.style.transform = `scaleX(${p})`;
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, []);
  return <div className="progress" aria-hidden="true"><div ref={bar} /></div>;
}
