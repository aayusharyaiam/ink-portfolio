import { HEADINGS, LINKS, ME } from "@/data/portfolio";
import { WaxSeal } from "../ui/WaxSeal";
import { Write } from "../ui/Write";

const subject = `Hi ${ME.name[0].toUpperCase()}${ME.name.slice(1)} 👋`;

export function Contact() {
  return (
    <section id="contact">
      <p className="kicker fade">CONTACT</p>
      <h2 className="write" data-write="contact"><Write text={HEADINGS.contact} /></h2>
      <div className="cta">
        <a className="btn fade" id="mail" href={`mailto:${ME.email}?subject=${encodeURIComponent(subject)}`}>say hi to {ME.name} ↗</a>
        <div className="sign" aria-hidden="true"><div className="heart" /><WaxSeal /></div>
      </div>
      <p className="socials fade">
        {LINKS.map((l) => <a key={l.label} href={l.href} {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener" })}>{l.label}</a>)}
      </p>
    </section>
  );
}
