import { HEADINGS, ME } from "@/data/portfolio";
import { InkBottle } from "../ui/InkBottle";
import { Write } from "../ui/Write";

export function Hero() {
  return (
    <header id="hero">
      <canvas id="doodle" aria-hidden="true" />
      <div className="in">
        <p className="hi"><Write text={HEADINGS.hi} /></p>
        <h1 className="sr">{`${ME.fullName}, ${ME.role.toLowerCase()}: portfolio`}</h1>
        <canvas id="word" role="img" aria-label="portfolio, handwritten" />
        <p className="headline fade intro">{ME.headline.split("*").map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</p>
        <p className="sub fade intro">{ME.subline}</p>
        <div className="acts fade intro">
          <a className="btn" href="#work">See my work</a>
          <a className="btn ghost" href="#contact">Let&apos;s talk ↗</a>
        </div>
      </div>
      <p className="hint fade intro">
        <span className="fine">psst… draw anywhere up here, then scroll. the pen keeps going ✎</span>
        <span className="coarse">scroll down. the pen keeps writing ✎</span>
      </p>
      <button id="clear" type="button">clear ✕</button>
      <button id="bottle" className="fade intro" type="button" aria-label="Dip the pen to change the ink.">
        <span className="note" aria-hidden="true">dip me</span>
        <InkBottle />
      </button>
    </header>
  );
}
