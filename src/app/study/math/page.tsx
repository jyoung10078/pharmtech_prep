import { StudyBreadcrumbs } from "@/components/StructuredData";
import { pageMetadata } from "@/lib/site";
import PracticeGate, { type Query } from "@/components/PracticeGate";
import Practice from "./Practice";

export const metadata = pageMetadata(
  "/study/math",
  "Pharmacy Math Practice with Worked Solutions",
  "Generate pharmacy calculation problems, check your answers and follow worked solutions for days supply, conversions and IV flow rates.",
);

export default function Page({ searchParams }: Query) {
  return (
    <>
      <StudyBreadcrumbs mode="math" />
      <PracticeGate mode="math" searchParams={searchParams}>
        <Practice />
      </PracticeGate>
    </>
  );
}
