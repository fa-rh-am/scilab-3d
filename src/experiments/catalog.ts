import type { ExperimentDefinition } from "../types";

export const experiments: ExperimentDefinition[] = [
  { id: "pendulum", title: "Simple Pendulum", category: "Mechanics", description: "Explore period, length and gravity.", status: "available" },
  { id: "projectile", title: "Projectile Motion", category: "Mechanics", description: "Launch an object and inspect its trajectory.", status: "available" },
  { id: "freefall", title: "Free Fall", category: "Mechanics", description: "Compare falling motion under different gravity.", status: "coming-soon" },
  { id: "chemistry", title: "Solutions & pH", category: "Chemistry", description: "Explore concentration and ideal dilution.", status: "coming-soon" }
];