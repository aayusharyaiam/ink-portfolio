import Image from "next/image";
import type { CSSProperties } from "react";
import { HEADINGS, WORK } from "@/data/portfolio";
import { Write } from "../ui/Write";

const TILT = ["-1.6deg", "1.2deg", "-.6deg"];

export function Work() {
  return (
    <section id="work">
      <p className="kicker fade">SELECTED WORK</p>
      <h2 className="write" data-write="work"><Write text={HEADINGS.work} /></h2>
      <ul className="cards">
        {WORK.map((w, i) => (
          <li className="card" key={w.id} style={{ "--r": TILT[i % 3] } as CSSProperties}>
            <a {...(w.link && { href: w.link, target: "_blank", rel: "noopener" })}>
              <div className="photo">
                <Image src={w.image} alt={`Screenshot of ${w.name}`} width={960} height={600} />
                {w.demo && <span className="demo-tag">DEMO</span>}
              </div>
              <h3>{w.name}</h3>
              <p>{w.line}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
