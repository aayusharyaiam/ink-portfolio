import { HEADINGS, ME, SKILLS } from "@/data/portfolio";
import { Write } from "../ui/Write";

export function About() {
  return (
    <section id="about">
      <p className="kicker fade">ABOUT ME</p>
      <h2 className="write" data-write="about"><Write text={HEADINGS.about} /></h2>
      <div className="about-body fade">
        <p>{ME.about}</p>
        <ul className="pills" aria-label="What I do">{SKILLS.map((s) => <li key={s}>{s}</li>)}</ul>
      </div>
    </section>
  );
}
