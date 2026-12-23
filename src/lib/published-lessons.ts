import { isReviewed } from "./editorial";
import { lessons } from "./math-lessons";

export const publishedLessons = lessons.filter(({ review }) => isReviewed(review));
