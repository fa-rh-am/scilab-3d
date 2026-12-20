import { describe, expect, it } from "vitest";
import { pendulumPeriod, projectileAtTime, projectileFlightTime, projectileRange } from "../src/physics/mechanics";

describe("mechanics models", () => {
  it("calculates the period of a 1 m pendulum near 2 seconds", () => {
    expect(pendulumPeriod(1)).toBeCloseTo(2.006, 2);
  });
  it("rejects non-positive pendulum length", () => {
    expect(() => pendulumPeriod(0)).toThrow(RangeError);
  });
  it("returns zero vertical displacement at ideal landing time", () => {
    const t = projectileFlightTime(10, 45);
    expect(projectileAtTime(t, 10, 45).y).toBeCloseTo(0, 8);
  });
  it("has maximum ideal range near 45 degrees", () => {
    expect(projectileRange(10, 45)).toBeGreaterThan(projectileRange(10, 30));
    expect(projectileRange(10, 45)).toBeGreaterThan(projectileRange(10, 60));
  });
});