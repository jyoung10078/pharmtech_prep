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
];
