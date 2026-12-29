import { EXPERIENCE, HEADINGS, LINKS_OUT, WINS } from "@/data/portfolio";
import { Write } from "../ui/Write";

export function Experience() {
  return (
    <section id="experience">
      <p className="kicker fade">EXPERIENCE</p>
      <h2 className="write" data-write="experience"><Write text={HEADINGS.experience} /></h2>
      <ol className="path">
        {EXPERIENCE.map((e) => (
          <li className="job fade" key={e.where}>
            <p className="when">{e.when}</p>
            <div>
              <h3>{e.role}</h3>
              <p className="where">{e.where}</p>
              <p>{e.line}</p>
            </div>
          </li>
        ))}
      </ol>
      <h3 className="write wins-title" data-write="wins"><Write text={HEADINGS.wins} /></h3>
      <ul className="wins fade">
        {WINS.map((w) => <li key={w.event}><strong>{w.place}</strong><span>{w.event}</span></li>)}
      </ul>
      <div className="acts fade">
        <a className="btn" href={LINKS_OUT.resume} target="_blank" rel="noopener">Read my resume</a>
        <a className="btn ghost" href={LINKS_OUT.caseStudies} target="_blank" rel="noopener">See the case studies ↗</a>
      </div>
    </section>
  );
}
