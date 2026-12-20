import { describe, expect, it } from "vitest";
import { dilutionFinalConcentration, idealStrongAcidPH, molarity } from "../src/chemistry/solutions";

describe("basic solution calculations", () => {
  it("calculates molarity", () => expect(molarity(0.5, 1)).toBe(0.5));
  it("calculates dilution using C1V1=C2V2", () => expect(dilutionFinalConcentration(2, 0.1, 0.5)).toBeCloseTo(0.4));
  it("calculates ideal pH for a strong acid", () => expect(idealStrongAcidPH(0.01)).toBeCloseTo(2));
});