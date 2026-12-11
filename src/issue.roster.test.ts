import { describe, expect, it } from "vitest";
import { WAX_101, alreadyRecorded, hasPrerequisite, isFullRoster, record, rowsLeft, sampleDecisions } from "./issue";

describe("course roster", () => {
  it("records alice and refuses bob, then fills at 20", () => {
    expect(hasPrerequisite(WAX_101, ["intro"])).toBe(true);
    expect(sampleDecisions()).toEqual({ alice: true, bob: false });
    const first = record([], "alice", WAX_101, ["intro"]);
    expect(first.ok).toBe(true);
    if (!first.ok) return;
    expect(alreadyRecorded(first.rows, "alice", "wax-101")).toBe(true);
    expect(rowsLeft(first.rows)).toBe(19);
    const full = Array.from({ length: 20 }, (_, i) => ({
      learner: `learner${i}`.slice(0, 12),
      course: "other",
    }));
    expect(isFullRoster(full)).toBe(true);
    expect(rowsLeft(full)).toBe(0);
  });
});
