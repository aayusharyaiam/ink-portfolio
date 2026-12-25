import { ME } from "@/data/portfolio";

export function Nav() {
  return (
    <nav className="fade" aria-label="Main">
      <a className="logo" href="#hero">{ME.fullName}</a>
      <div className="links">
        <a href="#about">About</a><a href="#process">Process</a><a href="#work">Work</a><a href="#contact">Contact</a>
      </div>
      <a className="btn" href="#contact">Let&apos;s talk ↗</a>
    </nav>
  );
}
