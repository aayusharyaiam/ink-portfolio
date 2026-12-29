/* All page content lives here. */

export type IconName = "talk" | "sketch" | "build" | "launch";
export interface Step { title: string; line: string; icon: IconName }
export interface Project {
  id: string;
  name: string;
  line: string;
  /** Full URL, or null for no link. */
  link: string | null;
  /** 960 x 600 image in public/work. */
  image: string;
  /** Shows a small DEMO tag. */
  demo?: boolean;
}

export const ME = {
  name: "aayush",
  fullName: "Aayush Arya",
  role: "Full stack developer",
  /** The part between asterisks is set in italic. */
  headline: "I make websites you want to *touch*.",
  subline: "Full stack developer building interactive, scalable web experiences, crafted with motion and precision.",
  about:
    "I'm a full stack developer from Patna, India, studying ECE at BIT Mesra's Patna campus. I build websites for festivals, conferences and student communities, and I'm working on Eventrr, a ticketing platform for college events. When an AI agent keeps me waiting, Nudgepet, the open-source desktop pet I made, lets me know.",
  email: "connect@aayusharya.tech",
};

export const LINKS = [
  { label: "@aayusharya_i_am", href: "https://www.instagram.com/aayusharya_i_am" },
  { label: ME.email, href: `mailto:${ME.email}` },
  { label: "GitHub", href: "https://github.com/aayusharyaiam" },
  { label: "LinkedIn", href: "https://linkedin.com/in/aayusharyaiam" },
];

export const SUPPORT = {
  note: "enjoyed this? keep the ink flowing",
  links: [
    { id: "kofi", label: "Ko-fi", href: "https://ko-fi.com/M7W22C5JNI" },
    { id: "coffee", label: "Buy me a coffee", href: "https://buymeacoffee.com/aayusharyaiam" },
  ],
} as const;

/** Headings the pen writes. */
export const HEADINGS = {
  hi: `hi, i'm ${ME.name}`,
  about: "Part designer, part builder, fully caffeinated.",
  process: "Talk, sketch, build, launch.",
  work: "Things I've made.",
  experience: "Where I learned to ship.",
  wins: "And a few podiums.",
  contact: "Let's make something people want to touch.",
};

export const SKILLS = ["Full stack web apps", "Interactive websites", "React & Next.js", "Motion with GSAP", "Node.js APIs", "UI design", "Event websites"];

export const STEPS: Step[] = [
  { title: "Talk", line: "Before I touch code, I work out who it's for and what done actually means.", icon: "talk" },
  { title: "Sketch", line: "I prototype the hard interactions while they're still cheap to change.", icon: "sketch" },
  { title: "Build", line: "Production code, typed end to end, and fast on a mid-range phone.", icon: "build" },
  { title: "Launch", line: "The last 10% is the part people actually feel, so I sweat it before it ships.", icon: "launch" },
];

export const WORK: Project[] = [
  { id: "technika-27", name: "Technika '27", link: "https://technika.bitmesra.ac.in/", line: "BIT Patna's festival, 15–17 January 2027, with a scroll-driven castle and 3D common rooms.", image: "/work/technika-27.webp" },
  { id: "ivdc-27", name: "IVDC '27", link: "https://ivdc-27.vercel.app/", line: "A conference platform for BIT Mesra's research tracks, speakers and submissions.", image: "/work/ivdc-27.webp" },
  { id: "elyssia", name: "Elyssia 3.0", link: "https://www.elyssia.in/", line: "A cinematic festival site for AIIMS Kalyani.", image: "/work/elyssia.webp" },
  { id: "eventrr", name: "Eventrr", link: "https://projectx-portfolio.vercel.app/", line: "Studio site for our festival work and college ticketing platform.", image: "/work/eventrr.webp" },
  { id: "nudgepet", name: "Nudgepet", link: "https://aayusharyaiam.github.io/Nudgepet/", line: "An open-source desktop pet that tells you when your AI agent is waiting.", image: "/work/nudgepet.webp" },
  { id: "technika-26", name: "Technika '26", link: "https://technikna-2-k25.vercel.app/", line: "The official site for BIT Mesra's annual tech fest.", image: "/work/technika-26.webp" },
  { id: "prakrida-26", name: "Prakrida '26", link: "https://prakrida.in/", line: "The official site for BIT Mesra's sports festival.", image: "/work/prakrida-26.webp" },
  { id: "ieee-bitp", name: "IEEE BITP", link: "https://www.ieeebitp.in/", line: "Home of the IEEE student branch at BIT Patna.", image: "/work/ieee-bitp.webp" },
  { id: "impact-25", name: "IMPACT", link: "https://impact.bitmesra.ac.in/", line: "A web portal for an international conference at BIT Mesra.", image: "/work/impact-25.webp" },
  { id: "safetourist", name: "SafeTourist", link: "https://commit-chaos-frontend.vercel.app/", line: "A tourist safety system. Second place in a 24-hour hackathon.", image: "/work/safetourist.webp" },
];

export const EXPERIENCE = [
  { when: "2026 – now", role: "Web Development & Management Head", where: "Technika '27, BIT Mesra, Patna", line: "I lead development and deployment of the festival's website, and the people building it." },
  { when: "2026 – now", role: "Student leadership", where: "BIT Mesra, Patna", line: "Secretary of the IEEE Student Branch, Technical Secretary of Ignite Club and Vice-President of DIVYA." },
  { when: "Jun – Jul 2026", role: "Summer Research Intern", where: "Aerospace Engineering, BIT Mesra", line: "Built a digital twin that tracks how a structure vibrates, using two sensors, an ESP32 and a live Python dashboard. Accepted as a talk at ISME 2026, IIT Guwahati." },
  { when: "Jan – Mar 2026", role: "Web Development Co-Head", where: "Prakrida '26, BIT Mesra, Patna", line: "Team registration, fixtures and live results for the sports festival." },
  { when: "Oct 2025 – Jan 2026", role: "Web Development Co-Head", where: "Technika '26, BIT Mesra, Patna", line: "Event listings, delegate registration and QR-based dashboards." },
];

export const WINS = [
  { place: "1st place", event: "Algo Apex, solo" },
  { place: "1st runner-up", event: "BIT Mesra Cybersecurity Hackathon, with Sentinel" },
  { place: "2nd place", event: "DevConquest, with SafeTourist" },
  { place: "2nd place", event: "Xordium, with VerifyAI" },
  { place: "National finalist", event: "AtomQuest 1.0 by Atomberg" },
];

export const LINKS_OUT = { resume: "/Aayush-Arya-Resume.pdf", caseStudies: "https://work.aayusharya.tech" };

export const INKS = [
  { name: "blue-black", hex: "#1b2560" },
  { name: "cobalt", hex: "#2343c4" },
  { name: "tomato", hex: "#ff5a36" },
  { name: "emerald", hex: "#1f6f54" },
];
