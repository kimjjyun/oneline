import gratitude from "@/questions/gratitude.json";
import morning from "@/questions/morning.json";
import night from "@/questions/night.json";
import random from "@/questions/random.json";
import relationship from "@/questions/relationship.json";
import school from "@/questions/school.json";
import stress from "@/questions/stress.json";
import travel from "@/questions/travel.json";
import work from "@/questions/work.json";
import type { Question, QuestionCategory } from "@/types/question";

export const questionLibrary = [
  ...morning,
  ...night,
  ...gratitude,
  ...stress,
  ...school,
  ...work,
  ...travel,
  ...relationship,
  ...random,
] as Question[];

export const questionCategories: QuestionCategory[] = [
  "morning",
  "night",
  "gratitude",
  "stress",
  "school",
  "work",
  "travel",
  "relationship",
  "random",
];
