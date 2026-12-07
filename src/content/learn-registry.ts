import type { Pathway, Quiz, LessonPlan, PrismItem } from "@/lib/types";
import { pathways as pathwayData, quizzes as quizData } from "./learn";
import { lessonPlans as lessonData } from "./lessons";

/** Learning content registry (pathways, quizzes, lessons, PRISM-Bench). */
export interface PrismMethodology {
  overview: string[];
  dimensions: { name: string; description: string }[];
  protocol: string[];
  metrics: { name: string; definition: string }[];
  limitations: string[];
  ethics: string[];
  status: string;
}

export const pathways: Pathway[] = pathwayData;
export const quizzes: Quiz[] = quizData;
export const lessonPlans: LessonPlan[] = lessonData;
export const prismItems: PrismItem[] = [];
export const prismMethodology: PrismMethodology | null = null;

export const getPathway = (id: string) => pathways.find((p) => p.id === id);
export const getQuiz = (id: string) => quizzes.find((q) => q.id === id);
export const getLesson = (id: string) => lessonPlans.find((l) => l.id === id);
export const getPrismItem = (id: string) => prismItems.find((p) => p.id === id);
