/** Simple ideal-solution utilities. These are educational approximations, not lab protocols. */
export function molarity(moles: number, volumeLitres: number): number {
  if (moles < 0 || volumeLitres <= 0) throw new RangeError("Moles must be non-negative and volume positive.");
  return moles / volumeLitres;
}

export function dilutionFinalConcentration(c1: number, v1: number, v2: number): number {
  if (c1 < 0 || v1 < 0 || v2 <= 0) throw new RangeError("Invalid dilution values.");
  return c1 * v1 / v2;
}

export function idealStrongAcidPH(concentrationM: number): number {
  if (concentrationM <= 0 || concentrationM > 1) throw new RangeError("Concentration must be between 0 and 1 M.");
  return -Math.log10(concentrationM);
}