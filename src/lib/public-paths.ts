import { published, testPath } from "../data/mixed-test.ts";
import { publishedLessons } from "./published-lessons.ts";

// Only include published, indexable routes. Never derive these from request URLs.
export const publicPaths: readonly string[] = [
  ...(published ? [testPath] : []),
  "/",
  "/about",
  "/editorial-policy",
  "/contact",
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
