import type { Pt } from "./lib/ink/geometry";
import type { Piece } from "./lib/ink/route";
import type { PenTarget } from "./lib/ink/writing";

declare global {
  interface Window {
    /** Read-only view of the pen, used by the tests in e2e/. */
    __ink?: {
      readonly pieces: Piece[]; readonly colors: Record<string, string>; readonly introDone: boolean; readonly dipping: boolean;
      readonly doodles: number; readonly maxScroll: number; readonly ink: string; readonly wordInk: string;
      readonly pos: Pt & { lift: number }; readonly target: PenTarget;
    };
  }
}
