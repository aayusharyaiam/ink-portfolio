import { InkPen } from "@/components/InkPen";
import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Work } from "@/components/sections/Work";
import { ME } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <div id="grain" aria-hidden="true" />
      <ScrollProgress />
      <Nav />
      <main><Hero /><About /><Process /><Work /><Experience /><Contact /></main>
      <footer>
        <span>© {ME.name} · written by hand</span>
        <a href="#hero">scroll back up, the pen rewinds ↑</a>
      </footer>
      <InkPen />
    </>
  );
}
