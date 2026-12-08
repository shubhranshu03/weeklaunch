// Three short answers every maker is asked for a launch: who the product is
// for, the problem it solves, and how. Shown on the product page.

export type Pitch = { audience: string; problem: string; solution: string };

export const PITCH_MAX = 280;

export const emptyPitch: Pitch = { audience: "", problem: "", solution: "" };

// Trims each answer; null when all three are empty
export function cleanPitch(input: Partial<Pitch> | null | undefined): Pitch | null {
  const one = (v: unknown) =>
    typeof v === "string" ? v.trim().slice(0, PITCH_MAX) : "";
  const pitch = {
    audience: one(input?.audience),
    problem: one(input?.problem),
    solution: one(input?.solution),
  };
  return pitch.audience || pitch.problem || pitch.solution ? pitch : null;
}
