import { useReducer } from "react";

export type Phase = "away" | "walkIn" | "talk" | "celebrate" | "walkOut";
export type VisitEvent = "call" | "drank" | "later" | "actEnded";

export interface Visit {
  phase: Phase;
  sips: number;
  /** How often Sippy has walked in. */
  visits: number;
}

const AFTER: Partial<Record<Phase, Phase>> = {
  walkIn: "talk",
  celebrate: "walkOut",
  walkOut: "away",
};

function nextVisit(visit: Visit, event: VisitEvent): Visit {
  const { phase, sips, visits } = visit;
  switch (event) {
    case "call":
      return phase === "away"
        ? { phase: "walkIn", sips, visits: visits + 1 }
        : visit;
    case "drank":
      return phase === "talk"
        ? { phase: "celebrate", sips: sips + 1, visits }
        : visit;
    case "later":
      return phase === "talk" ? { phase: "walkOut", sips, visits } : visit;
    case "actEnded":
      return { ...visit, phase: AFTER[phase] ?? phase };
  }
}

/** The steps of one reminder, in the same order as in the app. */
export function useVisit() {
  return useReducer(nextVisit, { phase: "away", sips: 0, visits: 0 });
}
