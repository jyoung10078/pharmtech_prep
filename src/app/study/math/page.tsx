import Link from "next/link";
import { publishedLessons } from "@/lib/published-lessons";
import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/ModePracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/math",
  "Pharmacy Math Practice with Worked Solutions",
  "Generate pharmacy calculation problems, check your answers and follow worked solutions for days supply, conversions and IV flow rates.",
);

export default function Page({ searchParams }: Query) {
  return (
    <>
      {publishedLessons.length > 0 && (
        <nav aria-label="Math lessons" className="mx-auto max-w-2xl p-4 space-y-2">
          {publishedLessons.map(lesson => (
            <Link className="block underline text-blue-800" key={lesson.slug} href={`/study/math/${lesson.slug}`}>
              {lesson.title}
            </Link>
          ))}
        </nav>
      )}
      <PracticeGate mode="math" searchParams={searchParams}>
        <Practice />
      </PracticeGate>
    </>
  );
}
