import { StudyBreadcrumbs } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/PracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/pharmacology",
  "Brand and Generic Drug Flashcards",
  "Study common medications with interactive pharmacology flashcards and practice matching brand names with generic names.",
);

export default function Page({ searchParams }: Query) {
  return (
    <>
      <StudyBreadcrumbs mode="pharmacology" />
      <PracticeGate mode="pharmacology" searchParams={searchParams}>
        <Practice />
      </PracticeGate>
    </>
  );
}
