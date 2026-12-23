import { publishedLessons } from "./published-lessons";

// Only include published, indexable routes. Never derive these from request URLs.
export const publicPaths: readonly string[] = [
  "/",
  "/study",
  "/study/math",
  "/study/pharmacology",
  "/study/sig",
  "/study/federal-law",
  "/study/case-vignette",
  ...publishedLessons.map(({ slug }) => `/study/math/${slug}`),
];
