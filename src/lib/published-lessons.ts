import { isReviewed } from "./editorial.ts";
import { lessons } from "./math-lessons.ts";

export const publishedLessons = lessons.filter(({ review }) => isReviewed(review));
