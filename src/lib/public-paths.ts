import { publishedLessons } from "./published-lessons";

// Only include published, indexable routes. Never derive these from request URLs.
import { published, testPath } from "@/data/mixed-test";
export const publicPaths: readonly string[] = [
  ...(published ? [testPath] : []),
  "/",
  "/study",
  "/study/math",
  "/study/pharmacology",
  "/study/sig",
  "/study/federal-law",
  "/study/case-vignette",
  ...publishedLessons.map(({ slug }) => `/study/math/${slug}`),
];

export function publicPath(path: string) {
  const published = publicPaths.find(candidate => candidate === path);
  if (!published) throw new Error("Missing public path for " + path);
  return published;
}
