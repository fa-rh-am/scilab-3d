export type ExperimentId = "pendulum" | "projectile" | "freefall" | "chemistry";
export type Locale = "en" | "fa";

export interface ExperimentDefinition {
  id: ExperimentId;
  title: string;
  category: "Mechanics" | "Chemistry";
  description: string;
  status: "available" | "coming-soon";
}