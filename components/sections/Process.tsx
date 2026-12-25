import { HEADINGS, STEPS } from "@/data/portfolio";
import { Write } from "../ui/Write";

export function Process() {
  return (
    <section id="process">
      <p className="kicker fade">HOW I BUILD</p>
      <h2 className="write" data-write="process"><Write text={HEADINGS.process} /></h2>
      <ol className="steps">
        {STEPS.map((s, i) => (
          <li className="step" key={s.title}>
            <div className="num" aria-hidden="true">{i + 1}</div>
            <div>
              <h3 className="write" data-write={`step${i}`}><Write text={s.title} /></h3>
              <p className="fade">{s.line}</p>
            </div>
            <div className="icon" aria-hidden="true" />
          </li>
        ))}
      </ol>
    </section>
  );
}
