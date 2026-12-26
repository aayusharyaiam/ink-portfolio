"use client";

import { useGSAP } from "@/lib/gsap";
import { startInk } from "@/lib/ink/engine";
import { FountainPen } from "./ui/FountainPen";

/** The ink layer and the pen. The engine measures the server-rendered sections and draws over them. */
export function InkPen() {
  useGSAP(() => startInk(), []);
  return (
    <>
      <svg id="ink" aria-hidden="true" />
      <div id="penlayer" aria-hidden="true">
        <div id="drop" />
        <div id="pen"><FountainPen /></div>
      </div>
      <p className="sr" id="live" aria-live="polite" />
    </>
  );
}
