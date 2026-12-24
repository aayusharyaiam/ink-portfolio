import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// Single registration point: import gsap and useGSAP from here, not from the packages.
gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
