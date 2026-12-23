import LessonCalculator from "@/components/LessonCalculator";
import Link from "next/link";
import { notFound } from "next/navigation";
import PracticeGate, { type Query } from "@/components/PracticeGate";
import { findLesson, lessons } from "@/lib/math-lessons";
import { publishedLessons } from "@/lib/published-lessons";
import { pageMetadata } from "@/lib/site";
import Practice from "../Practice";

type Params = { params: Promise<{ topic: string }> };

// Cache Components needs a nonempty parameter list. Prerender pending slugs as 404s.
export function generateStaticParams() {
  return lessons.map(({ slug }) => ({ topic: slug }));
}

async function getLesson(params: Params["params"]) {
  const lesson = findLesson(publishedLessons, (await params).topic);
  if (!lesson) notFound();
  return lesson;
}

export async function generateMetadata({ params }: Params) {
  const lesson = await getLesson(params);
  return pageMetadata(`/study/math/${lesson.slug}`, lesson.title, lesson.description);
}

export default async function Page({ params, searchParams }: Params & Query) {
  const lesson = await getLesson(params);
  const { review } = lesson;
  return (
    <main>
      <article className="max-w-2xl mx-auto px-4 py-8 space-y-4 text-slate-800">
        <h1 className="text-3xl font-bold">{lesson.title}</h1>
        <p>{lesson.description}</p>
        <p className="font-semibold">{lesson.formula}</p>
        <h2 className="text-xl font-semibold">Worked examples</h2>
        {lesson.examples.map(example => <p key={example}>{example}</p>)}
        <h2 className="text-xl font-semibold">Common mistake</h2>
        <p>{lesson.mistake}</p>
        <p>For study only. Do not use these exercises to guide patient care.</p>
        <p className="text-sm">
          <a href={review.url} className="underline">{review.title}</a> ({review.scope}).
          {" "}Written by {review.author}. Reviewed by {review.reviewer} on {review.reviewedOn}.
        </p>
        <LessonCalculator key={lesson.id} topic={lesson.id} />
        <nav aria-label="Related lessons" className="flex flex-col gap-2 text-blue-800 underline">
          <Link href="/study/math">Mixed pharmacy math practice</Link>
          {publishedLessons.filter(item => item.id !== lesson.id).map(item => (
            <Link key={item.slug} href={`/study/math/${item.slug}`}>{item.title}</Link>
          ))}
        </nav>
      </article>
      <div id="practice" tabIndex={-1}>
        <PracticeGate mode="math" searchParams={searchParams}>
          <Practice templateId={lesson.id} />
        </PracticeGate>
      </div>
    </main>
  );
}
